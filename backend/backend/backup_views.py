# import requests
# from fastapi import APIRouter, HTTPException, Query
# from typing import List, Optional

# # Import configurations and models from your other files
# from settings import FINNHUB_API_KEY, FINNHUB_BASE_URL
# from models import NewsArticle, Metrics

# router = APIRouter()

# def process_news_with_ai(article: dict) -> dict:
#     """
#     Mock AI Processing: In reality, pass the headline/summary to an LLM here.
#     """
#     return {
#         "ai_sentiment_score": 88, 
#         "ai_sentiment_label": "Bullish",
#         "ai_impact_summary": f"AI analysis indicates strong momentum for {article.get('related', 'this sector')} based on recent catalyst events.",
#         "sector": "Technology"
#     }

# @router.get("/news", response_model=List[NewsArticle])
# def get_financial_news(
#     ticker: Optional[str] = Query("AAPL", description="Stock ticker symbol"),
#     limit: int = Query(10, description="Number of articles to return")
# ):
#     """
#     Fetches Finnhub news and applies AI mock data[cite: 14].
#     """
#     url = f"{FINNHUB_BASE_URL}/company-news?symbol={ticker}&from=2023-10-01&to=2023-10-10&token={FINNHUB_API_KEY}"
    
#     response = requests.get(url)
    
#     if response.status_code != 200:
#         raise HTTPException(status_code=500, detail="Error fetching data from Finnhub")
    
#     raw_news = response.json()
#     processed_news = []
    
#     for item in raw_news[:limit]:
#         ai_insights = process_news_with_ai(item)
        
#         formatted_article = NewsArticle(
#             id=item.get("id", 0),
#             headline=item.get("headline", ""),
#             source=item.get("source", ""),
#             url=item.get("url", ""),
#             summary=item.get("summary", ""),
#             related_tickers=[ticker],
#             sector=ai_insights["sector"],
#             ai_sentiment_score=ai_insights["ai_sentiment_score"],
#             ai_sentiment_label=ai_insights["ai_sentiment_label"],
#             ai_impact_summary=ai_insights["ai_impact_summary"]
#         )
#         processed_news.append(formatted_article)
        
#     return processed_news

# @router.get("/metrics", response_model=Metrics)
# def get_system_metrics():
#     """
#     Delivers telemetry and accuracy stats to the frontend[cite: 16].
#     """
#     return Metrics(
#         ingestion_rate="42 stories / min",
#         sentiment_accuracy="89.4%",
#         user_feedback_score="94.2% Helpful"
#     )