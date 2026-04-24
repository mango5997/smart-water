# 智水云控平台

> 基于 React + FastAPI 的智水云控平台

## 项目简介

智水云控平台是一个面向智慧水务场景的监控管理演示系统，覆盖水务调度中心常见的实时监控、水质分析、管网状态和告警处理流程。当前版本适合作为原型评审、课程作业、作品集展示和后续工程化演进基础。

## 项目截图

截图文件建议放在 `docs/assets/screenshots/` 目录。运行项目后推荐补充：

- `dashboard.png`：监控大屏
- `water-quality.png`：水质监测
- `network.png`：管网监测
- `alerts.png`：告警管理

## 项目结构

```
smart-water-frontend/     # 前端 (React + TypeScript)
smart-water-backend/      # 后端 (FastAPI)
docs/                     # 项目文档
```

## 项目文档

- 设计文档: [docs/PROJECT_DESIGN.md](docs/PROJECT_DESIGN.md)
- API 文档: [docs/API.md](docs/API.md)
- 数据模型规划: [docs/DATA_MODEL.md](docs/DATA_MODEL.md)
- 版本路线图: [docs/ROADMAP.md](docs/ROADMAP.md)
- v0.1.0 发布说明: [docs/releases/v0.1.0-demo.md](docs/releases/v0.1.0-demo.md)
- v0.2.0 Issue 拆分: [docs/GITHUB_ISSUES_V0.2.md](docs/GITHUB_ISSUES_V0.2.md)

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
