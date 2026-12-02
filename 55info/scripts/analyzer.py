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
                    "content": text[:6000]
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
        "summary": "<Krótkie 2 analizy kartę na streszczenie zdania —>",
        "claims": "<Co 2-3 analizowany artykuł dokładnie twierdzi zdania —>",
        "analysis": "
