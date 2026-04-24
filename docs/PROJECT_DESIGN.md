# 智慧水务监控大屏系统设计文档

## 1. 文档目的

本文档用于说明智慧水务监控大屏系统的设计方案，帮助团队快速理解项目的系统定位、前后端职责、接口交互方式、页面结构、部署方式以及当前演示版本的实现边界。

当前版本定位为演示项目，重点目标是：

- 展示智慧水务监控系统的整体界面和交互流程
- 通过模拟数据演示监控、告警、水质、管网等典型场景
- 为后续接入真实数据源、数据库和生产部署提供结构基础

## 2. 项目概述

### 2.1 项目名称

SmartWater Monitor

### 2.2 项目定位

这是一个基于 React + FastAPI 的智慧水务监控演示系统，面向水务调度中心、运维人员和管理人员，提供以下可视化能力：

- 监控大屏展示实时统计数据和趋势图
- 水质监测展示关键指标和站点水质情况
- 管网监测展示设备状态、压力热力图和管段信息
- 告警管理展示告警筛选、处理和删除流程
- 系统设置提供演示级配置入口

### 2.3 当前版本特点

- 前端具备完整页面骨架和主交互流程
- 后端提供 REST API
- 数据来源为后端随机生成的模拟数据和内存告警数据
- 使用 Docker Compose 实现一键启动
- 可满足演示、汇报、课程作业、原型评审等场景

## 3. 技术架构

### 3.1 技术栈

#### 前端

- React 18
- TypeScript
- Vite
- Ant Design 5
- ECharts
- Axios

#### 后端

- FastAPI
- Uvicorn
- Python 3.11

#### 部署

- Docker
- Docker Compose

### 3.2 整体架构图

```mermaid
flowchart LR
    U[用户浏览器] --> F[前端应用<br/>React + Vite + Ant Design + ECharts]
    F -->|HTTP /api/*| B[后端服务<br/>FastAPI]
    B --> M1[监控大屏模拟数据]
    B --> M2[水质监测模拟数据]
    B --> M3[管网监测模拟数据]
    B --> M4[内存告警数据]
```

### 3.3 部署拓扑图

```mermaid
flowchart TB
    subgraph Browser["浏览器"]
        Client[User]
    end

    subgraph Docker["Docker Compose"]
        Frontend[smart-water-frontend<br/>Port 3000]
        Backend[smart-water-backend<br/>Port 8000]
    end

    Client -->|访问 http://localhost:3000| Frontend
    Frontend -->|代理 /api 请求| Backend
    Client -->|调试接口 http://localhost:8000| Backend
```

## 4. 系统模块设计

### 4.1 功能模块

| 模块 | 页面路径 | 说明 |
|------|----------|------|
| 监控大屏 | `/` | 展示供水量、压力、水质等级、设备在线率、趋势图、实时告警 |
| 水质监测 | `/water-quality` | 展示当前水质指标、趋势图、各监测站数据 |
| 管网监测 | `/network` | 展示热力图、设备在线率、管段状态 |
| 告警管理 | `/alerts` | 展示告警列表、筛选、处理、删除、详情查看 |
| 系统设置 | `/settings` | 演示系统配置、阈值配置和项目信息 |

### 4.2 页面导航关系

```mermaid
flowchart TD
    App[主框架 App]
    App --> Dashboard[监控大屏]
    App --> WaterQuality[水质监测]
    App --> Network[管网监测]
    App --> Alerts[告警管理]
    App --> Settings[系统设置]
```

## 5. 前端设计

### 5.1 前端目录结构

```text
smart-water-frontend/
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   ├── lib/
│   │   └── api.ts
│   └── pages/
│       ├── Dashboard.tsx
│       ├── WaterQuality.tsx
│       ├── Network.tsx
│       ├── Alerts.tsx
│       └── Settings.tsx
├── index.html
├── package.json
├── vite.config.ts
└── Dockerfile
```

### 5.2 前端职责

- 负责页面布局、图表展示和用户交互
- 通过统一的 `api.ts` 发起 HTTP 请求
- 在各页面内部管理当前页的数据状态
- 通过定时轮询刷新展示数据
- 在接口失败时显示告警提示信息

### 5.3 前端页面逻辑

#### 监控大屏

- 页面加载时并行请求统计信息、实时告警、流量趋势、压力趋势
- 每 5 秒自动刷新一次
- 使用统计卡片和图表展示核心指标

#### 水质监测

- 页面加载时并行请求当前水质、站点水质、水质趋势
- 每 10 秒自动刷新一次
- 使用指标卡片和折线图进行展示

#### 管网监测

- 页面加载时并行请求管段列表、设备状态、压力热力图
- 每 10 秒自动刷新一次
- 使用热力图和表格展示状态变化

#### 告警管理

- 支持按级别、状态筛选
- 支持处理告警
- 支持删除告警
- 支持点击表格行查看详情弹窗
- 每 5 秒自动刷新一次

### 5.4 前端交互流程图

```mermaid
flowchart TD
    A[用户进入页面] --> B[React 页面挂载]
    B --> C[触发 useEffect]
    C --> D[调用 api.ts 发起请求]
    D --> E[Vite 代理 /api 到 FastAPI]
    E --> F[FastAPI 路由处理]
    F --> G[返回 JSON 数据]
    G --> H[页面 setState 更新]
    H --> I[Ant Design + ECharts 渲染]
    I --> J[定时器触发下一轮刷新]
    J --> D
```

## 6. 后端设计

### 6.1 后端目录结构

```text
smart-water-backend/
├── app/
│   ├── main.py
│   └── routers/
│       ├── dashboard.py
│       ├── water_quality.py
│       ├── network.py
│       └── alerts.py
├── requirements.txt
└── Dockerfile
```

### 6.2 后端职责

- 提供统一的 REST API
- 为前端返回演示所需 JSON 数据
- 提供健康检查接口
- 对告警模块提供基本的增删改查能力

### 6.3 路由设计

| 路由前缀 | 文件 | 功能 |
|----------|------|------|
| `/api/dashboard` | `dashboard.py` | 大屏统计、趋势图、告警摘要 |
| `/api/water-quality` | `water_quality.py` | 水质当前值、站点数据、趋势数据 |
| `/api/network` | `network.py` | 管网、设备、压力热力图 |
| `/api/alerts` | `alerts.py` | 告警查询、处理、删除、创建 |
| `/api/health` | `main.py` | 服务健康检查 |

### 6.4 后端处理逻辑

- `dashboard.py` 根据随机数生成统计值和趋势数据
- `water_quality.py` 根据随机数生成水质指标和趋势
- `network.py` 根据随机数生成管段和压力图数据
- `alerts.py` 使用进程内存数组作为告警存储

### 6.5 后端接口处理图

```mermaid
flowchart TD
    Req[前端请求] --> Router[FastAPI Router]
    Router --> Logic[业务处理函数]
    Logic --> Mock[随机模拟数据/内存数据]
    Mock --> Resp[JSON 响应]
    Resp --> FE[前端页面更新]
```

## 7. 前后端交互设计

### 7.1 交互方式

前后端之间通过 HTTP + JSON 进行通信。

- 前端访问 `http://localhost:3000`
- 前端通过 Vite 代理将 `/api/*` 请求转发到后端
- 后端返回标准 JSON 数据
- 前端收到数据后更新页面状态并重渲染图表和表格

### 7.2 前后端接口映射

| 前端页面 | 前端行为 | 后端接口 |
|----------|----------|----------|
| Dashboard | 获取统计卡片 | `GET /api/dashboard/stats` |
| Dashboard | 获取告警列表 | `GET /api/dashboard/alerts` |
| Dashboard | 获取流量趋势 | `GET /api/dashboard/flow-chart` |
| Dashboard | 获取压力趋势 | `GET /api/dashboard/pressure-chart` |
| WaterQuality | 获取当前水质 | `GET /api/water-quality/current` |
| WaterQuality | 获取站点水质 | `GET /api/water-quality/stations` |
| WaterQuality | 获取水质趋势 | `GET /api/water-quality/trend` |
| Network | 获取管段数据 | `GET /api/network/pipes` |
| Network | 获取设备状态 | `GET /api/network/devices` |
| Network | 获取压力热力图 | `GET /api/network/pressure-map` |
| Alerts | 获取告警列表 | `GET /api/alerts` |
| Alerts | 处理告警 | `PUT /api/alerts/{id}/process` |
| Alerts | 删除告警 | `DELETE /api/alerts/{id}` |
| Alerts | 创建告警 | `POST /api/alerts` |

### 7.3 监控大屏交互时序图

```mermaid
sequenceDiagram
    participant User as 用户
    participant FE as Dashboard 页面
    participant API as api.ts
    participant Proxy as Vite Proxy
    participant BE as FastAPI

    User->>FE: 打开监控大屏
    FE->>API: 请求 stats/alerts/flow/pressure
    API->>Proxy: 发起 /api/dashboard/* 请求
    Proxy->>BE: 转发 HTTP 请求
    BE-->>Proxy: 返回 JSON
    Proxy-->>API: 响应数据
    API-->>FE: 返回页面数据
    FE-->>User: 渲染统计卡片、图表、表格
    FE->>API: 每 5 秒触发轮询
```

### 7.4 告警处理交互时序图

```mermaid
sequenceDiagram
    participant User as 用户
    participant FE as Alerts 页面
    participant API as api.ts
    participant BE as FastAPI alerts.py
    participant DB as 内存告警数组

    User->>FE: 点击“处理”按钮
    FE->>API: PUT /api/alerts/{id}/process
    API->>BE: 转发处理请求
    BE->>DB: 修改 status=已处理
    DB-->>BE: 返回处理结果
    BE-->>API: 返回更新后的告警
    API-->>FE: 请求成功
    FE->>API: 重新获取告警列表
    API->>BE: GET /api/alerts
    BE-->>API: 返回最新告警列表
    API-->>FE: 更新页面
```

## 8. 数据设计

### 8.1 主要数据对象

#### 监控统计数据 StatsData

| 字段 | 类型 | 说明 |
|------|------|------|
| totalFlow | number | 今日供水量 |
| avgPressure | number | 平均管网压力 |
| waterQuality | string | 水质等级 |
| alertCount | number | 未处理告警数 |
| onlineDevices | number | 在线设备数 |
| totalDevices | number | 设备总数 |

#### 告警对象 AlertItem

| 字段 | 类型 | 说明 |
|------|------|------|
| id | number | 告警编号 |
| station | string | 站点名称 |
| level | string | 告警等级 |
| type | string | 告警类型 |
| message | string | 告警内容 |
| time | string | 告警时间 |
| status | string | 处理状态 |

#### 管网对象 PipeSegment

| 字段 | 类型 | 说明 |
|------|------|------|
| id | number | 管段编号 |
| name | string | 管段名称 |
| length | number | 长度 |
| pressure | number | 压力 |
| flow | number | 流量 |
| status | string | 状态 |
| lastUpdate | string | 更新时间 |

## 9. 部署与运行设计

### 9.1 容器说明

| 服务 | 容器名 | 端口 | 说明 |
|------|--------|------|------|
| frontend | `smart-water-frontend` | 3000 | 前端 Vite 服务 |
| backend | `smart-water-backend` | 8000 | FastAPI 服务 |

### 9.2 启动流程图

```mermaid
flowchart TD
    A[docker compose up --build -d] --> B[构建前端镜像]
    A --> C[构建后端镜像]
    B --> D[启动 smart-water-frontend]
    C --> E[启动 smart-water-backend]
    E --> F[健康检查 /api/health]
    D --> G[浏览器访问 3000]
    G --> H[前端代理请求到 8000]
```

## 10. 当前版本限制

当前演示版本的限制如下：

- 后端未接入真实数据库
- 告警数据仅保存在内存中，服务重启会丢失
- 监控、水质、管网数据均为模拟随机数据
- 未接入用户认证、权限控制和日志审计
- 未实现 WebSocket 实时推送，当前采用定时轮询
- 前端仍为单体打包，生产构建存在体积偏大的警告

## 11. 后续演进建议

### 11.1 后端方向

- 引入 SQLAlchemy + SQLite/PostgreSQL
- 为接口增加 Pydantic 模型定义
- 引入真实业务服务层和数据访问层
- 为告警和监测数据增加持久化能力
- 引入 WebSocket 以支持实时推送

### 11.2 前端方向

- 按页面做动态分包，降低首屏 bundle 体积
- 抽离图表配置和页面共享组件
- 引入统一的类型定义和 API 响应模型
- 增加筛选条件、时间区间、导出等高级交互

### 11.3 运维方向

- 将前端改为静态构建并由 Nginx 托管
- 增加日志、监控和异常告警
- 补充 CI/CD 流程

## 12. 文档结论

本项目已经具备一个智慧水务演示系统的完整骨架：

- 有清晰的前后端拆分结构
- 有完整的页面导航和业务模块
- 有稳定的 API 交互链路
- 有 Docker 化运行能力

对于演示、汇报和原型验证场景，这个版本已经具备较好的可用性。后续如果需要升级为准生产版本，建议优先补足数据持久化、接口建模、认证授权和生产部署方案。
