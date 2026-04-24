from fastapi import APIRouter
from datetime import datetime, timedelta
import random
from app.schemas import StationQuality, WaterQualityCurrent, WaterQualityTrend

router = APIRouter()

@router.get("/current", response_model=WaterQualityCurrent)
def get_current_quality():
    """获取当前水质数据"""
    return {
        "ph": round(random.uniform(6.8, 7.8), 2),
        "turbidity": round(random.uniform(0.2, 1.5), 2),
        "residualChlorine": round(random.uniform(0.5, 1.5), 2),
        "ammoniaNitrogen": round(random.uniform(0.1, 0.8), 2),
        "dissolvedOxygen": round(random.uniform(7.0, 9.5), 1),
        "temperature": round(random.uniform(15, 25), 1)
    }

@router.get("/stations", response_model=list[StationQuality])
def get_stations_quality():
    """获取各监测站水质数据"""
    stations = ["一水厂", "二水厂", "三水厂", "东区泵站", "西区泵站", "南区泵站"]
    levels = ["优", "良", "中"]
    
    data = []
    for station in stations:
        data.append({
            "station": station,
            "ph": round(random.uniform(6.8, 7.8), 2),
            "turbidity": round(random.uniform(0.2, 1.5), 2),
            "residualChlorine": round(random.uniform(0.5, 1.5), 2),
            "ammoniaNitrogen": round(random.uniform(0.1, 0.8), 2),
            "level": random.choice(levels)
        })
    return data

@router.get("/trend", response_model=WaterQualityTrend)
def get_quality_trend():
    """获取水质指标趋势"""
    hours = 24
    def generate_time_series():
        times = []
        now = datetime.now()
        for i in range(hours, 0, -1):
            times.append((now - timedelta(hours=i)).strftime("%H:%M"))
        return times
    
    return {
        "time": generate_time_series(),
        "ph": [round(7.0 + random.uniform(-0.3, 0.3), 2) for _ in range(hours)],
        "turbidity": [round(0.5 + random.uniform(-0.3, 0.3), 2) for _ in range(hours)],
        "residualChlorine": [round(1.0 + random.uniform(-0.3, 0.3), 2) for _ in range(hours)]
    }
