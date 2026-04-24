# 智慧水务监控大屏系统

> 基于 React + FastAPI 的智慧水务监控管理系统

## 项目结构

```
smart-water-frontend/     # 前端 (React + TypeScript)
smart-water-backend/      # 后端 (FastAPI)
docs/                     # 项目文档
```

## 项目文档

- 设计文档: [docs/PROJECT_DESIGN.md](docs/PROJECT_DESIGN.md)
- 版本路线图: [docs/ROADMAP.md](docs/ROADMAP.md)

## 当前版本

当前版本定位为 `v0.1.0-demo` 演示原型版：前端具备完整页面骨架，后端提供模拟 REST API，适合演示、课程作业、原型评审和 GitHub 作品集展示。

当前数据主要来自后端模拟生成和内存状态，暂未接入真实数据库、设备数据源、用户权限和生产级部署流水线。后续演进计划见 [版本路线图](docs/ROADMAP.md)。

## 快速开始

### Docker 一键启动

```bash
docker compose up --build -d
```

访问地址:
- 前端: http://localhost:3000
- 后端 API: http://localhost:8000
- 健康检查: http://localhost:8000/api/health

停止服务:

```bash
docker compose down
```

### 前端启动

```bash
cd smart-water-frontend
npm install
npm run dev
```

访问: http://localhost:3000

### 后端启动

```bash
cd smart-water-backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

API 地址: http://localhost:8000

## 功能模块

| 模块 | 描述 |
|------|------|
| 监控大屏 | 实时数据展示、图表可视化、告警列表 |
| 水质监测 | pH、浊度、余氯、氨氮等指标监测 |
| 管网监测 | 管网拓扑、压力热力图、设备状态 |
| 告警管理 | 告警列表、处理、筛选 |
| 系统设置 | 系统配置、告警阈值设置 |

## 技术栈

- **前端**: React 18 + TypeScript + Vite + ECharts + Ant Design
- **后端**: FastAPI + Uvicorn
