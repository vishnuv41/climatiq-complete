# ClimatIQ — Climate Intelligence Dashboard

A full-stack climate intelligence dashboard with real-time data, health risk assessments, disaster alerts, migration insights, and AI predictions.

## Features
- 🌡️ Real-time climate data (temp, humidity, AQI, UV, wind)
- 🔥 Climate risk analysis (heat, flood, storm, drought, wildfire)
- 🏥 Health impact by vulnerable group
- 🚨 Disaster alerts & cyclone tracking
- 🏃 Migration insights & livability scores
- 🗺️ Global map overlays
- 📊 Historical trend analysis
- 🤖 AI-powered predictions (7/30/90 days)
- 🏙️ Multi-city comparison

## Quick Start

### Manual
```bash
# Backend
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000

# Frontend (new terminal)
cd frontend
npm install
npm run dev
```
Open http://localhost:3000

### Docker
```bash
docker-compose up
```

## Environment
Create `frontend/.env`:
```
VITE_API_URL=http://localhost:8000
```

## API Endpoints
| Endpoint | Description |
|----------|-------------|
| `GET /climate?lat=&lon=` | Current climate data |
| `GET /health-risks?lat=&lon=&vulnerable_group=` | Health risks |
| `GET /disaster-alerts?lat=&lon=` | Disaster alerts |
| `GET /migration-insights?lat=&lon=` | Migration data |
| `GET /historical-trends?lat=&lon=&years=` | Historical trends |
| `GET /ai-predictions?lat=&lon=&days=` | AI forecasts |
| `GET /compare-cities?cities=` | City comparison |
| `GET /global-map?layer=` | Global map data |
| `GET /climate-stability-index?lat=&lon=` | CSI score |

## Data Sources
- **Weather**: Open-Meteo (free, no key needed)
- **Air Quality**: WAQI + OpenAQ
- **Geocoding**: Nominatim (OpenStreetMap)

## Tech Stack
- **Backend**: FastAPI + Python 3.11
- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Charts**: Recharts + Chart.js
