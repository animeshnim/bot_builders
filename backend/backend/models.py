from pydantic import BaseModel
from typing import List

class NewsArticle(BaseModel):
    id: int
    headline: str
    source: str
    url: str
    summary: str
    sector: str
    related_tickers: List[str]
    ai_sentiment_score: int
    ai_sentiment_label: str
    ai_impact_summary: str

class Metrics(BaseModel):
    ingestion_rate: str
    sentiment_accuracy: str
    user_feedback_score: str