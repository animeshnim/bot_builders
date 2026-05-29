from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
import csv
import os

app = FastAPI(title="GenAI Hackathon API - CSV Backend")

# Enable CORS so your React frontend can communicate with the backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Open CORS for the hackathon
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Updated to target your specific filename at the project root
CSV_FILE_PATH = "news.csv"

def read_csv_data():
    """Reads the CSV and returns a list of dictionaries."""
    data = []
    if not os.path.exists(CSV_FILE_PATH):
        return data
        
    with open(CSV_FILE_PATH, mode="r", encoding="utf-8") as file:
        reader = csv.DictReader(file)
        for row in reader:
            # Cast the sentiment score to an integer for frontend rendering
            try:
                row["sentiment_score"] = int(row["sentiment_score"])
            except ValueError:
                row["sentiment_score"] = 0 # Fallback in case of missing data
            data.append(row)
    return data

@app.get("/api/news")
def get_financial_news(
    ticker: str = Query(None, description="Filter by company ticker (e.g., AAPL)"),
    sector: str = Query(None, description="Filter by market sector (e.g., Technology)")
):
    """
    Fetches financial news from news.csv and returns it as JSON.
    """
    news_data = read_csv_data()
    
    # Apply filters if query parameters are provided
    if ticker:
        news_data = [item for item in news_data if item.get("ticker", "").upper() == ticker.upper()]
    if sector:
        news_data = [item for item in news_data if item.get("sector", "").lower() == sector.lower()]
        
    return {"status": "success", "total_results": len(news_data), "data": news_data}

@app.get("/api/metrics")
def get_performance_metrics():
    """
    Returns static telemetry and accuracy stats for the frontend dashboard.
    """
    return {
        "data_ingestion_rate": "Live (CSV Loaded)",
        "ai_sentiment_accuracy": "89.4%",
        "user_feedback_score": "94.2% Helpful"
    }