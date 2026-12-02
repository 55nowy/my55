import os
import json
import uuid
from datetime import datetime
import feedparser
import trafilatura
import requests
from google import genai
from google.genai import types

# Konfiguracja źródeł RSS (możesz dopisać dowolne polskie portale)
RSS_FEEDS = [
    "https://wiadomosci.gazeta.pl/pub/rss/wiadomosci_kraj.htm",
    "https://www.polsatnews.pl/rss/polska.xml",
    "https://tvn24.pl/najnowsze.xml",
    "https://niebezpiecznik.pl/feed/"
]

ARTICLES_FILE = "55info/articles.json"

def get_latest_article():
    for feed_url in RSS_FEEDS:
        feed = feedparser.parse(feed_url)
        if feed.entries:
            entry = feed.entries[0]
            downloaded = trafilatura.fetch_url(entry.link)
            text = trafilatura.extract(downloaded)
            if text and len(text) > 400:
                return {
                    "source_name": feed.feed.get("title", "Portal informacyjny"),
                    "source_url": entry.link,
                    "original_title": entry.title,
                    "content": text[:6000] # limit znaków
                }
    return None

def analyze_with_gemini(article_data):
    client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])

    prompt = f"""
    Jesteś niezależnym analitykiem fact-checkingowym serwisu 55info (my55.pl/55info).
    Przeanalizuj poniższy artykuł pod kątem rzetelności, clickbaitu, manipulacji oraz zgodności z faktami.
    Użyj wyszukiwarki Google, aby zweryfikować podane w nim informacje w innych źródłach.

    Tytuł oryginału: {article_data['original_title']}
    Źródło: {article_data['source_name']} ({article_data['source_url']})
    Treść artykułu:
    {article_data['content']}

    Zwróć odpowiedź WYŁĄCZNIE jako czysty obiekt JSON (bez znaczników ```json) o dokładnie takiej strukturze:
    {{
        "score": <liczba całkowita od 1 do 10, gdzie 1 to całkowity fałsz/fake news, 5 to silny clickbait/manipulacja, 10 to w pełni rzetelny artykuł>,
        "title": "<Twój 55info analizy bezstronny i na rzeczowy stronę tytuł własny,>",
        "summary": "<Krótkie 2 analizy karcie na streszczenie widoczne zdania>",
        "claims": "<Co - 2-3 analizowany artykuł dokładnie twierdzi zdania>",
        "analysis": "<Szczegółowa Oddziel \\n akapity brakującego ewentualnych faktów, kontekstu lub manipulacji, potwierdzenie prawdziwości. weryfikacja wskazanie znakiem>",
        "verdict": "<Krótkie / 1-2 końcowy podsumowanie w werdykt zdaniach>",
        "references": ["<link1>", "<link2>"]
    }}
    """

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt,
        config=types.GenerateContentConfig(
            tools=[{"google_search": {}}],
            temperature=0.2,
        ),
    )

    raw_text = response.text.strip()
    if raw_text.startswith("```"):
        raw_text = raw_text.strip("`").replace("json\n", "", 1).strip()

    return json.loads(raw_text)

def main():
    with open(ARTICLES_FILE, "r", encoding="utf-8") as f:
        articles = json.load(f)

    article_data = get_latest_article()
    if not article_data:
        print("Nie udało się pobrać żadnego nowego artykułu.")
        return

    # Sprawdź czy ten link nie był już analizowany
    if any(a["source_url"] == article_data["source_url"] for a in articles):
        print("Artykuł był już analizowany.")
        return

    result = analyze_with_gemini(article_data)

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
        "references": result.get("references", [])
    }

    articles.insert(0, new_entry)

    with open(ARTICLES_FILE, "w", encoding="utf-8") as f:
        json.dump(articles, f, ensure_ascii=False, indent=2)

    # Powiadomienie na Discord (opcjonalne, jeśli ustawisz DISCORD_WEBHOOK_URL)
    webhook_url = os.environ.get("DISCORD_WEBHOOK_URL")
    if webhook_url:
        msg = {
            "content": f"🔍 **Nowa analiza 55info gotowa do akceptacji!**\n"
                       f"**Tytuł:** {new_entry['title']}\n"
                       f"**Ocena wiarygodności:** {new_entry['score']}/10\n"
                       f"**Oryginał:** {new_entry['original_title']}\n"
                       f"👉 Wejdź na GitHub w zakładkę **Pull Requests**, sprawdź treść i kliknij **Merge**, aby opublikować na `my55.pl/55info`."
        }
        requests.post(webhook_url, json=msg)

if __name__ == "__main__":
    main()
