'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';

interface Odds {
  home: number;
  draw: number;
  away: number;
}

interface Match {
  id: number;
  home_team: string;
  away_team: string;
  odds: Record<string, Odds>;
}

interface Prediction {
  prediction: string;
  confidence: number;
  details: string;
}

export default function Home() {
  const [odds, setOdds] = useState<Match[]>([]);
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Fetch odds on load
    axios.get('/api/odds')
      .then(res => setOdds(res.data.matches))
      .catch(err => console.error(err));
  }, []);

  const getPrediction = async (home: string, away: string) => {
    setLoading(true);
    try {
      const res = await axios.post('/api/predict', { home_team: home, away_team: away });
      setPrediction(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Sports Betting Analytics</h1>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Odds Section */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Live Odds</h2>
          {odds.length === 0 ? <p>Loading odds...</p> : (
            <div className="space-y-4">
              {odds.map(match => (
                <div key={match.id} className="border-b pb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">{match.home_team} vs {match.away_team}</span>
                    <button
                      onClick={() => getPrediction(match.home_team, match.away_team)}
                      className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
                    >
                      Predict
                    </button>
                  </div>
                  <div className="text-sm text-gray-600">
                    <div className="grid grid-cols-4 gap-2">
                      <span>Bookmaker</span>
                      <span>Home</span>
                      <span>Draw</span>
                      <span>Away</span>
                    </div>
                    {Object.entries(match.odds).map(([bookie, values]) => (
                      <div key={bookie} className="grid grid-cols-4 gap-2 mt-1">
                        <span>{bookie}</span>
                        <span>{values.home}</span>
                        <span>{values.draw}</span>
                        <span>{values.away}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Prediction Section */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">AI Prediction</h2>
          {loading ? <p>Analyzing match...</p> : (
            prediction ? (
              <div>
                <div className="mb-4">
                  <span className="block text-gray-500 text-sm">Outcome</span>
                  <span className="text-2xl font-bold capitalize text-indigo-600">{prediction.prediction.replace('_', ' ')}</span>
                </div>
                <div className="mb-4">
                  <span className="block text-gray-500 text-sm">Confidence</span>
                  <span className="text-lg font-medium">{(prediction.confidence * 100).toFixed(0)}%</span>
                </div>
                <p className="text-gray-700">{prediction.details}</p>
              </div>
            ) : (
              <p className="text-gray-500">Select a match to see AI predictions.</p>
            )
          )}
        </div>

      </div>
    </div>
  );
}
