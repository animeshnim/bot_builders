import { useState } from 'react';

export default function SentimentDashboard() {
  const [activeSector, setActiveSector] = useState('All');

  const sectors = ['All', 'Tech', 'Finance', 'Energy', 'Healthcare', 'Consumer'];
  const tickers = [
    { symbol: '$AAPL', change: '+1.2%' },
    { symbol: '$TSLA', change: '-2.4%' },
    { symbol: '$NVDA', change: '+5.8%' },
    { symbol: '$MSFT', change: '0.0%' }
  ];

  const newsData = [
    {
      id: 1,
      sentiment: 'Positive',
      score: '+88 / 100',
      label: 'Bullish',
      sector: 'Technology',
      companies: '$NVDA, $TSLA, $MSFT',
      summary: "The rapid timeline acceleration for Ultra chips secures NVDA's monopoly on high-tier AI compute for another fiscal year. Expect upward revisions from analysts regarding hardware margins.",
      accuracy: '98%',
      color: 'bg-green-900 border-green-500 text-green-300'
    },
    {
      id: 2,
      sentiment: 'Negative',
      score: '-72 / 100',
      label: 'Bearish',
      sector: 'Energy',
      companies: '$XOM, $CVX',
      summary: "Unexpected inventory builds indicate a faster-than-expected cooling in industrial manufacturing demand. Short-term downward pressure on oil majors is likely.",
      accuracy: '84%',
      color: 'bg-red-900 border-red-500 text-red-300'
    },
    {
      id: 3,
      sentiment: 'Neutral',
      score: '+05 / 100',
      label: 'Neutral',
      sector: 'Finance / Macro',
      companies: 'All ($SPY, $QQQ)',
      summary: "The decision was entirely priced in by the fixed-income market. Volatility is concentrated purely in algorithmic headline-scraping, with macro fundamentals remaining unchanged.",
      accuracy: '91%',
      color: 'bg-yellow-900 border-yellow-500 text-yellow-300'
    }
  ];

  const filteredNews = activeSector === 'All' 
    ? newsData 
    : newsData.filter(news => news.sector.includes(activeSector));

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-6 font-sans">
      
      {/* 1. Top Navigation & Filters */}
      <header className="mb-8 border-b border-gray-800 pb-6">
        <h1 className="text-3xl font-bold mb-4">📊 AI Financial Sentiment Dashboard</h1>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex flex-wrap gap-2">
            <span className="text-gray-400 font-semibold mr-2 self-center">Quick Filters:</span>
            {sectors.map(sector => (
              <button 
                key={sector}
                onClick={() => setActiveSector(sector)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeSector === sector ? 'bg-blue-600 text-white' : 'bg-gray-800 hover:bg-gray-700 text-gray-300'
                }`}
              >
                {sector}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 text-sm">
            <span className="text-gray-400 font-semibold">Trending Tickers:</span>
            {tickers.map((ticker, idx) => (
              <span key={idx} className="font-mono">
                {ticker.symbol} 
                <span className={ticker.change.startsWith('+') ? 'text-green-400' : ticker.change.startsWith('-') ? 'text-red-400' : 'text-gray-400'}>
                  ({ticker.change})
                </span>
                {idx < tickers.length - 1 && <span className="text-gray-600 mx-2">|</span>}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* 2. Live News Feed (Cards) */}
      <main>
        <h2 className="text-xl font-semibold mb-6">Live News Feed</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNews.map((item) => (
            <div key={item.id} className="bg-gray-900 border border-gray-800 rounded-lg p-5 shadow-lg flex flex-col justify-between">
              
              <div>
                {/* Sentiment Tag */}
                <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold border mb-4 ${item.color}`}>
                  {item.sentiment === 'Positive' ? '🟢' : item.sentiment === 'Negative' ? '🔴' : '🟡'} Sentiment Score: {item.score} — {item.label}
                </div>

                {/* Metadata */}
                <div className="text-sm text-gray-400 mb-3 border-b border-gray-800 pb-3">
                  <p><strong className="text-gray-200">Sector:</strong> {item.sector}</p>
                  <p><strong className="text-gray-200">Companies:</strong> <span className="font-mono text-blue-400">{item.companies}</span></p>
                </div>

                {/* AI Impact Summary */}
                <div className="mb-6">
                  <h3 className="text-sm font-bold text-gray-300 mb-2">✨ AI Impact Summary:</h3>
                  <p className="text-sm leading-relaxed text-gray-400">{item.summary}</p>
                </div>
              </div>

              {/* User Feedback */}
              <div className="mt-auto bg-gray-950 p-3 rounded-md flex justify-between items-center text-sm border border-gray-800">
                <span className="text-gray-400 font-medium">Was this accurate?</span>
                <div className="flex items-center gap-3 text-gray-300">
                  <button className="hover:text-green-400 transition-colors">👍</button>
                  <span className="text-gray-600">|</span>
                  <button className="hover:text-red-400 transition-colors">👎</button>
                  <span className="text-xs text-gray-500 ml-2">({item.accuracy} agreed)</span>
                </div>
              </div>
              
            </div>
          ))}
        </div>
      </main>
      
    </div>
  );
};