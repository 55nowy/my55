import json
import os
import uuid
from datetime import datetime
import feedparser
import requests
import trafilatura
from google import genai
from google.genai import errors, types

RSS_FEEDS = [
    "https://wiadomosci.gazeta.pl/pub/rss/wiadomosci_kraj.htm",
    "https://www.polsatnews.pl/rss/polska.xml",
    "https://tvn24.pl/najnowsze.xml",
    "https://niebezpiecznik.pl/feed/",
]

ARTICLES_FILE = "55info/articles.json"

# Kolejność od najlżejszych / najbardziej oszczędnych modeli
CANDIDATE_MODELS = [
    "gemini-2.5-flash-lite",
    "gemini-3.5-flash-lite",
    "gemini-2.5-flash",
    "gemini-3-flash-preview",
]


def get_latest_article(existing_urls):
    for feed_url in RSS_FEEDS:
        feed = feedparser.parse(feed_url)
        for entry in feed.entries[:3]:
            if entry.link in existing_urls:
                continue
            downloaded = trafilatura.fetch_url(entry.link)
            text = trafilatura.extract(downloaded)
            if text and len(text) > 400:
                return {
                    "source_name": feed.feed.get("title", "Portal informacyjny"),
                    "source_url": entry.link,
                    "original_title": entry.title,
                    "content": text[:3000],  # mniejszy wsad = mniej tokenów TPM
                }
    return None


def analyze_with_gemini(article_data):
    client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])

    prompt = f"""Jesteś analitykiem fact-checkingowym serwisu 55info (my55.pl/55info).
Oceń rzetelność, clickbait i zgodność z faktami poniższego artykułu. Zweryfikuj fakty w Google.

Tytuł: {article_data['original_title']}
Źródło: {article_data['source_name']} ({article_data['source_url']})
Treść:
{article_data['content']}

Zwróć WYŁĄCZNIE czysty JSON (bez ```json) o strukturze:
{{
  "score": <int 1-10>,
  "title": "<rzeczowy tytuł analizy 55info>",
  "summary": "<1-2 zdania streszczenia na kartę>",
  "claims": "<2 zdania: co twierdzi artykuł>",
  "analysis": "<krótka weryfikacja faktów i clickbaitu, akapity oddzielone \\n>",
  "verdict": "<1-2 zdania końcowego werdyktu>",
  "references": ["<link1>"]
}}"""

    for model_name in CANDIDATE_MODELS:
        for use_search in (True, False):
            try:
                print(f"Próba analizy modelem: {model_name} (search={use_search})...")
                tools = [{"google_search": {}}] if use_search else None
                response = client.models.generate_content(
                    model=model_name,
                    contents=prompt,
                    config=types.GenerateContentConfig(
                        tools=tools,
                        temperature=0.2,
                        max_output_tokens=1024,
                    ),
                )
                raw_text = response.text.strip()
                if raw_text.startswith("```"):
                    raw_text = raw_text.strip("`").replace("json\n", "", 1).strip()
                return json.loads(raw_text)
            except errors.ClientError as e:
                print(f"Model {model_name} (search={use_search}) odrzucony: {e.code} {e.message}")
                if e.code == 404:
                    break  # model nie istnieje dla tego konta, przejdź do kolejnego
                continue
            except Exception as e:
                print(f"Błąd parsowania/połączenia dla {model_name}: {e}")
                continue

    return None


def main():
    with open(ARTICLES_FILE, "r", encoding="utf-8") as f:
        articles = json.load(f)

    existing_urls = {a["source_url"] for a in articles}
    article_data = get_latest_article(existing_urls)
    if not article_data:
        print("Brak nowych artykułów do analizy.")
        return

    result = analyze_with_gemini(article_data)
    if not result:
        print("Wyczerpano darmowe limity API dla wszystkich modeli — pomijam ten cykl bez błędu.")
        return

    new_entry = {
        "id": str(uuid.uuid4())[:8],
        "date": datetime.now().strftime("%Y-%m-%d"),
        "score": result["score"],
        "source_name": article_data["source_name"],
        "source_url": article_data["source_url"],
        "original_title": article_data["original_title"],
        "title": result["title"],
        "summary": result["summary"],
        "claims": result["claims"],
        "analysis": result["analysis"],
        "verdict": result["verdict"],
        "references": result.get("references", []),
    }

    articles.insert(0, new_entry)

    with open(ARTICLES_FILE, "w", encoding="utf-8") as f:
        json.dump(articles, f, ensure_ascii=False, indent=2)

    webhook_url = os.environ.get("DISCORD_WEBHOOK_URL")
    if webhook_url:
        msg = {
            "content": (
                f"🔍 **Nowa analiza 55info gotowa do akceptacji!**\n"
                f"**Tytuł:** {new_entry['title']}\n"
                f"**Ocena wiarygodności:** {new_entry['score']}/10\n"
                f"**Oryginał:** {new_entry['original_title']}\n"
                f"👉 Wejdź na GitHub w zakładkę **Pull Requests**, sprawdź treść i kliknij **Merge**, aby opublikować na `my55.pl/55info`."
            )
        }
        requests.post(webhook_url, json=msg)


if __name__ == "__main__":
    main()
