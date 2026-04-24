from fastapi import APIRouter
from datetime import datetime, timedelta
import random
from app.schemas import DashboardAlert, DashboardStats, TimeSeries

router = APIRouter()

def generate_time_series(hours=24):
    """生成过去N小时的时间序列"""
    times = []
    now = datetime.now()
    for i in range(hours, 0, -1):
        times.append((now - timedelta(hours=i)).strftime("%H:%M"))
    return times

def generate_values(base, variance, count):
    """生成随机数值序列"""
    return [round(base + random.uniform(-variance, variance), 2) for _ in range(count)]

@router.get("/stats", response_model=DashboardStats)
def get_stats():
    """获取监控大屏统计数据"""
    return {
        "totalFlow": round(random.uniform(80000, 120000), 0),
        "avgPressure": round(random.uniform(0.4, 0.6), 2),
        "waterQuality": random.choice(["优", "良", "优", "优", "良"]),
        "alertCount": random.randint(0, 5),
        "onlineDevices": random.randint(180, 200),
        "totalDevices": 200
    }

@router.get("/alerts", response_model=list[DashboardAlert])
def get_alerts():
    """获取实时告警列表"""
    stations = ["东区泵站", "西区泵站", "南区泵站", "北区泵站", "中和泵站", "一水厂", "二水厂", "三水厂"]
    levels = ["严重", "警告", "提示"]
    messages = [
        "管网压力异常",
        "水泵运行参数超标",
        "水质指标波动",
        "设备离线告警",
        "流量异常",
        "阀门泄漏检测"
    ]
    statuses = ["未处理", "已处理"]
    
    alerts = []
    for i in range(8):
        alerts.append({
            "id": i + 1,
            "station": random.choice(stations),
            "level": random.choice(levels),
            "message": random.choice(messages),
            "time": (datetime.now() - timedelta(minutes=random.randint(1, 60))).strftime("%Y-%m-%d %H:%M:%S"),
            "status": random.choice(statuses) if i > 2 else "未处理"
        })
    return alerts

@router.get("/flow-chart", response_model=TimeSeries)
def get_flow_chart():
    """获取供水流量趋势数据"""
    hours = 24
    return {
        "time": generate_time_series(hours),
        "value": generate_values(4500, 1000, hours)
    }

@router.get("/pressure-chart", response_model=TimeSeries)
def get_pressure_chart():
    """获取管网压力分布数据"""
    hours = 24
    return {
        "time": generate_time_series(hours),
        "value": generate_values(0.5, 0.15, hours)
    }
