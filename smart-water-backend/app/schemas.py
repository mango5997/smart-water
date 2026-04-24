from typing import Literal

from pydantic import BaseModel, Field


AlertLevel = Literal["严重", "警告", "提示"]
AlertStatus = Literal["未处理", "已处理"]
NetworkStatus = Literal["正常", "警告", "异常"]
WaterQualityLevel = Literal["优", "良", "中", "差"]


class RootResponse(BaseModel):
    message: str
    version: str


class HealthResponse(BaseModel):
    status: Literal["healthy"]


class DashboardStats(BaseModel):
    totalFlow: float = Field(description="今日供水量，单位 m³")
    avgPressure: float = Field(description="平均管网压力，单位 MPa")
    waterQuality: WaterQualityLevel
    alertCount: int
    onlineDevices: int
    totalDevices: int


class DashboardAlert(BaseModel):
    id: int
    station: str
    level: AlertLevel
    message: str
    time: str
    status: AlertStatus


class TimeSeries(BaseModel):
    time: list[str]
    value: list[float]


class WaterQualityCurrent(BaseModel):
    ph: float
    turbidity: float
    residualChlorine: float
    ammoniaNitrogen: float
    dissolvedOxygen: float
    temperature: float


class StationQuality(BaseModel):
    station: str
    ph: float
    turbidity: float
    residualChlorine: float
    ammoniaNitrogen: float
    level: WaterQualityLevel


class WaterQualityTrend(BaseModel):
    time: list[str]
    ph: list[float]
    turbidity: list[float]
    residualChlorine: list[float]


class PipeSegment(BaseModel):
    id: int
    name: str
    length: int
    pressure: float
    flow: float
    status: NetworkStatus
    lastUpdate: str


class DeviceStatus(BaseModel):
    name: str
    total: int
    online: int
    offline: int


class PressureMap(BaseModel):
    stations: list[str]
    zones: list[str]
    data: list[list[float]]


class AlertRecord(BaseModel):
    id: int
    station: str
    level: AlertLevel
    type: str
    message: str
    time: str
    status: AlertStatus


class CreateAlertRequest(BaseModel):
    station: str
    level: AlertLevel
    type: str
    message: str


class DeleteResponse(BaseModel):
    message: str
