from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from typing import List
import uvicorn

from app.services import (
    get_climate, get_health_risks, get_disaster_alerts, get_migration_insights,
    get_historical_trends, get_ai_predictions, compare_cities,
    get_global_map_data, get_climate_stability_index
)

app = FastAPI(title="ClimatIQ Backend API", description="Climate Intelligence Dashboard API", version="1.0.0")

app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"])

@app.get("/")
async def root():
    return {"status":"online","message":"ClimatIQ Backend API","version":"1.0.0"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

@app.get("/climate")
async def climate(lat: float = Query(...), lon: float = Query(...)):
    try:
        return JSONResponse(content=get_climate(lat, lon))
    except Exception as e:
        return JSONResponse(status_code=500, content={"error": str(e)})

@app.get("/health-risks")
async def health_risks(lat: float = Query(...), lon: float = Query(...), vulnerable_group: str = Query("general")):
    try:
        return JSONResponse(content=get_health_risks(lat, lon, vulnerable_group))
    except Exception as e:
        return JSONResponse(status_code=500, content={"error": str(e)})

@app.get("/disaster-alerts")
async def disaster_alerts(lat: float = Query(...), lon: float = Query(...)):
    try:
        return JSONResponse(content=get_disaster_alerts(lat, lon))
    except Exception as e:
        return JSONResponse(status_code=500, content={"error": str(e)})

@app.get("/migration-insights")
async def migration_insights(lat: float = Query(...), lon: float = Query(...)):
    try:
        return JSONResponse(content=get_migration_insights(lat, lon))
    except Exception as e:
        return JSONResponse(status_code=500, content={"error": str(e)})

@app.get("/historical-trends")
async def historical_trends(lat: float = Query(...), lon: float = Query(...), years: int = Query(5)):
    try:
        return JSONResponse(content=get_historical_trends(lat, lon, years))
    except Exception as e:
        return JSONResponse(status_code=500, content={"error": str(e)})

@app.get("/ai-predictions")
async def ai_predictions(lat: float = Query(...), lon: float = Query(...), days: int = Query(30)):
    try:
        return JSONResponse(content=get_ai_predictions(lat, lon, days))
    except Exception as e:
        return JSONResponse(status_code=500, content={"error": str(e)})

@app.get("/compare-cities")
async def compare(cities: List[str] = Query(...)):
    try:
        return JSONResponse(content=compare_cities(cities))
    except Exception as e:
        return JSONResponse(status_code=500, content={"error": str(e)})

@app.get("/global-map")
async def global_map(layer: str = Query("temperature")):
    try:
        return JSONResponse(content=get_global_map_data(layer))
    except Exception as e:
        return JSONResponse(status_code=500, content={"error": str(e)})

@app.get("/climate-stability-index")
async def csi(lat: float = Query(...), lon: float = Query(...)):
    try:
        return JSONResponse(content=get_climate_stability_index(lat, lon))
    except Exception as e:
        return JSONResponse(status_code=500, content={"error": str(e)})

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
