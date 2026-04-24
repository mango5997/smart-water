# 数据模型规划

当前版本已先用 Pydantic 和 TypeScript 定义接口模型，为后续数据库持久化做准备。

## 当前接口模型

| 领域 | 后端模型 | 前端类型 | 说明 |
|------|----------|----------|------|
| 基础 | `RootResponse`、`HealthResponse` | - | API 根信息和健康检查 |
| 大屏 | `DashboardStats`、`DashboardAlert`、`TimeSeries` | `DashboardStats`、`DashboardAlert`、`TimeSeries` | 大屏统计、告警摘要和趋势数据 |
| 水质 | `WaterQualityCurrent`、`StationQuality`、`WaterQualityTrend` | 同名类型 | 当前水质、站点水质和趋势数据 |
| 管网 | `PipeSegment`、`DeviceStatus`、`PressureMap` | 同名类型 | 管段、设备和压力热力图 |
| 告警 | `AlertRecord`、`CreateAlertRequest`、`DeleteResponse` | `AlertRecord` | 告警记录、创建请求和删除响应 |

## 后续数据库实体建议

| 实体 | 说明 |
|------|------|
| `Station` | 监测站点，包含名称、区域、经纬度和状态 |
| `Device` | 设备，包含类型、所属站点、在线状态和运行参数 |
| `PipeSegment` | 管段，包含长度、区域、压力、流量和状态 |
| `WaterQualitySample` | 水质采样记录，包含 pH、浊度、余氯、氨氮等指标 |
| `NetworkMetric` | 管网运行指标，包含压力、流量和采样时间 |
| `AlertRule` | 告警规则，包含指标、条件、阈值、级别和启停状态 |
| `AlertRecord` | 告警记录，包含来源、级别、状态、处理人和处理时间 |
| `AuditLog` | 审计日志，记录关键配置和告警处理操作 |
