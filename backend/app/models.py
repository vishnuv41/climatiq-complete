from pydantic import BaseModel
from typing import List, Optional, Dict, Any

class ClimateResponse(BaseModel):
    location: Dict[str, Any]
    local_time: str
    is_night: bool
    current: Dict[str, Any]
    air: Dict[str, Any]
    trend: List[Dict[str, Any]]
    forecast: List[Dict[str, Any]]
    sun: Dict[str, str]
    climate_stability_index: int

class HealthResponse(BaseModel):
    location: Dict[str, Any]
    vulnerable_group: str
    heat_risk: Dict[str, Any]
    air_risk: Dict[str, Any]
    respiratory_risk: Dict[str, Any]
    heat_stroke_risk: Dict[str, Any]
    viral_risk: Dict[str, Any]
    dehydration_risk: Dict[str, Any]

class DisasterResponse(BaseModel):
    location: Dict[str, Any]
    active_alerts: List[Dict[str, Any]]
    disaster_risks: Dict[str, Any]
    cyclone_tracker: Dict[str, Any]

class MigrationResponse(BaseModel):
    location: Dict[str, Any]
    climate_stability: Dict[str, Any]
    livability: Dict[str, Any]
    economic_risk: Dict[str, Any]
    heat_trend_5yr: Dict[str, Any]
    sea_level_risk: Dict[str, Any]
    migration_pressure: Dict[str, Any]
    relocation_advice: Dict[str, Any]

class HistoricalResponse(BaseModel):
    location: Dict[str, Any]
    historical: List[Dict[str, Any]]
    projection: List[Dict[str, Any]]
    trend_analysis: Dict[str, Any]

class AIPredictionResponse(BaseModel):
    location: Dict[str, Any]
    seven_day: List[Dict[str, Any]]
    thirty_day: List[Dict[str, Any]]
    seasonal_risk: Dict[str, int]
    future_aqi: Dict[str, int]
    migration_pressure_projection: Dict[str, int]
    ai_summary: str

class CompareResponse(BaseModel):
    cities: List[Dict[str, Any]]
    comparison: List[Dict[str, Any]]

class GlobalMapResponse(BaseModel):
    layer: str
    points: List[Dict[str, Any]]
