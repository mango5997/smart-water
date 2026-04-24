from fastapi import APIRouter, HTTPException
from datetime import datetime, timedelta
import random
from app.schemas import AlertRecord, CreateAlertRequest, DeleteResponse

router = APIRouter()

# 模拟告警数据存储
alerts_db = []

def init_alerts():
    """初始化模拟告警数据"""
    stations = ["东区泵站", "西区泵站", "南区泵站", "北区泵站", "中和泵站", "一水厂", "二水厂", "三水厂"]
    levels = ["严重", "警告", "提示"]
    types = ["设备告警", "水质告警", "管网告警", "压力告警", "流量告警"]
    messages = [
        "管网压力超过阈值",
        "水泵温度异常",
        "水质指标超标",
        "设备离线",
        "流量异常",
        "阀门泄漏",
        "余氯不足",
        "pH值异常"
    ]
    statuses = ["未处理", "已处理"]
    
    global alerts_db
    alerts_db = []
    for i in range(20):
        alerts_db.append({
            "id": i + 1,
            "station": random.choice(stations),
            "level": random.choice(levels),
            "type": random.choice(types),
            "message": random.choice(messages),
            "time": (datetime.now() - timedelta(minutes=random.randint(1, 120))).strftime("%Y-%m-%d %H:%M:%S"),
            "status": random.choice(statuses)
        })

# 初始化数据
init_alerts()

@router.get("/", response_model=list[AlertRecord])
def get_alerts(level: str = "all", status: str = "all"):
    """获取告警列表"""
    filtered = alerts_db
    if level != "all":
        filtered = [a for a in filtered if a["level"] == level]
    if status != "all":
        filtered = [a for a in filtered if a["status"] == status]
    return filtered

@router.put("/{alert_id}/process", response_model=AlertRecord)
def process_alert(alert_id: int):
    """处理告警"""
    for alert in alerts_db:
        if alert["id"] == alert_id:
            alert["status"] = "已处理"
            return alert
    raise HTTPException(status_code=404, detail="告警不存在")

@router.delete("/{alert_id}", response_model=DeleteResponse)
def delete_alert(alert_id: int):
    """删除告警"""
    global alerts_db
    for i, alert in enumerate(alerts_db):
        if alert["id"] == alert_id:
            alerts_db.pop(i)
            return {"message": "删除成功"}
    raise HTTPException(status_code=404, detail="告警不存在")

@router.post("/", response_model=AlertRecord)
def create_alert(alert: CreateAlertRequest):
    """创建新告警"""
    new_id = max([a["id"] for a in alerts_db]) + 1 if alerts_db else 1
    new_alert = {
        "id": new_id,
        **alert.model_dump(),
        "time": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "status": "未处理"
    }
    alerts_db.insert(0, new_alert)
    return new_alert
