from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import sys
import os

# Add the parent directory to sys.path to allow importing ml_engine
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from ml_engine.model import Predictor

app = FastAPI(title="Sports Betting Analytics API")

predictor = Predictor()

class MatchRequest(BaseModel):
    home_team: str
    away_team: str

@app.get("/")
async def root():
    return {"message": "Welcome to the AI-Powered Sports Betting Analytics Platform API"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

@app.post("/predict")
async def predict_match(match: MatchRequest):
    """
    Returns a prediction for the given match.
    """
    try:
        result = predictor.predict(match.home_team, match.away_team)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/odds")
async def get_odds():
    """
    Returns mock odds for a set of matches.
    """
    # Mock data for demonstration
    matches = [
        {
            "id": 1,
            "home_team": "Manchester United",
            "away_team": "Liverpool",
            "odds": {
                "Bet365": {"home": 2.5, "draw": 3.4, "away": 2.8},
                "DraftKings": {"home": 2.55, "draw": 3.35, "away": 2.75}
            }
        },
        {
            "id": 2,
            "home_team": "Real Madrid",
            "away_team": "Barcelona",
            "odds": {
                "Bet365": {"home": 2.1, "draw": 3.6, "away": 3.2},
                "DraftKings": {"home": 2.15, "draw": 3.55, "away": 3.15}
            }
        }
    ]
    return {"matches": matches}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
