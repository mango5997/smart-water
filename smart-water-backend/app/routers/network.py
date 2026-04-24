from fastapi import APIRouter
from datetime import datetime
import random
from app.schemas import DeviceStatus, PipeSegment, PressureMap

router = APIRouter()

@router.get("/pipes", response_model=list[PipeSegment])
def get_pipes():
    """获取管网监测数据"""
    pipe_names = ["主干管A段", "主干管B段", "东区支管", "西区支管", "南区支管", "北区支管", "中和支管", "一水厂管线", "二水厂管线", "三水厂管线"]
    statuses = ["正常", "正常", "正常", "警告", "正常"]
    
    data = []
    for i, name in enumerate(pipe_names):
        data.append({
            "id": i + 1,
            "name": name,
            "length": random.randint(500, 5000),
            "pressure": round(random.uniform(0.2, 0.9), 2),
            "flow": round(random.uniform(100, 800), 1),
            "status": random.choice(statuses),
            "lastUpdate": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        })
    return data

@router.get("/devices", response_model=list[DeviceStatus])
def get_devices():
    """获取设备状态统计"""
    return [
        {"name": "水泵", "total": 48, "online": 45, "offline": 3},
        {"name": "阀门", "total": 156, "online": 152, "offline": 4},
        {"name": "流量计", "total": 89, "online": 87, "offline": 2},
        {"name": "压力计", "total": 124, "online": 121, "offline": 3},
        {"name": "水质监测仪", "total": 36, "online": 35, "offline": 1}
    ]

@router.get("/pressure-map", response_model=PressureMap)
def get_pressure_map():
    """获取管网压力热力图数据"""
    stations = ["一水厂", "二水厂", "三水厂", "东区泵站", "西区泵站", "南区泵站"]
    zones = ["东区", "西区", "南区", "北区", "中区"]
    
    data = []
    for zone in zones:
        for station in stations:
            data.append([stations.index(station), zones.index(zone), round(random.uniform(0.2, 0.9), 2)])
    
    return {
        "stations": stations,
        "zones": zones,
        "data": data
    }
