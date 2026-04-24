from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import dashboard, water_quality, network, alerts
from app.schemas import HealthResponse, RootResponse

app = FastAPI(title="智水云控平台 API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(dashboard.router, prefix="/api/dashboard", tags=["监控大屏"])
app.include_router(water_quality.router, prefix="/api/water-quality", tags=["水质监测"])
app.include_router(network.router, prefix="/api/network", tags=["管网监测"])
app.include_router(alerts.router, prefix="/api/alerts", tags=["告警管理"])

@app.get("/", response_model=RootResponse)
def root():
    return {"message": "智水云控平台 API", "version": "1.0.0"}

@app.get("/api/health", response_model=HealthResponse)
def health():
    return {"status": "healthy"}
