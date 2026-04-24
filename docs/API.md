# API 接口说明

后端服务启动后，可访问 `http://localhost:8000/docs` 查看 FastAPI 自动生成的 OpenAPI 文档。

## 基础接口

| 方法 | 路径 | 说明 |
|------|------|------|
| `GET` | `/` | API 根信息 |
| `GET` | `/api/health` | 健康检查 |

## 监控大屏

| 方法 | 路径 | 响应模型 | 说明 |
|------|------|----------|------|
| `GET` | `/api/dashboard/stats` | `DashboardStats` | 获取核心统计指标 |
| `GET` | `/api/dashboard/alerts` | `DashboardAlert[]` | 获取大屏实时告警摘要 |
| `GET` | `/api/dashboard/flow-chart` | `TimeSeries` | 获取供水流量趋势 |
| `GET` | `/api/dashboard/pressure-chart` | `TimeSeries` | 获取管网压力趋势 |

## 水质监测

| 方法 | 路径 | 响应模型 | 说明 |
|------|------|----------|------|
| `GET` | `/api/water-quality/current` | `WaterQualityCurrent` | 获取当前水质指标 |
| `GET` | `/api/water-quality/stations` | `StationQuality[]` | 获取站点水质数据 |
| `GET` | `/api/water-quality/trend` | `WaterQualityTrend` | 获取水质趋势数据 |

## 管网监测

| 方法 | 路径 | 响应模型 | 说明 |
|------|------|----------|------|
| `GET` | `/api/network/pipes` | `PipeSegment[]` | 获取管段监测数据 |
| `GET` | `/api/network/devices` | `DeviceStatus[]` | 获取设备状态统计 |
| `GET` | `/api/network/pressure-map` | `PressureMap` | 获取管网压力热力图 |

## 告警管理

| 方法 | 路径 | 请求模型 | 响应模型 | 说明 |
|------|------|----------|----------|------|
| `GET` | `/api/alerts` | - | `AlertRecord[]` | 获取告警列表，支持 `level` 和 `status` 查询参数 |
| `POST` | `/api/alerts` | `CreateAlertRequest` | `AlertRecord` | 创建告警 |
| `PUT` | `/api/alerts/{alert_id}/process` | - | `AlertRecord` | 处理告警 |
| `DELETE` | `/api/alerts/{alert_id}` | - | `DeleteResponse` | 删除告警 |
