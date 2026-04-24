# 智慧水务监控大屏系统 - 项目规范

## 1. 项目概述

- **项目名称**: SmartWater Monitor
- **项目类型**: 智慧水务监控可视化大屏
- **核心功能**: 实时监测水务数据、管网状态、水质预警、调度控制
- **目标用户**: 水务公司调度中心、运维人员、管理层

## 2. 技术栈

### 前端
- **框架**: React 18 + TypeScript
- **可视化**: ECharts / AntV
- **UI 组件**: Ant Design 5
- **构建工具**: Vite

### 后端
- **框架**: FastAPI
- **数据库**: SQLite (开发) / PostgreSQL (生产)
- **ORM**: SQLAlchemy

## 3. 功能模块

### 3.1 监控大屏 (Dashboard)
- 实时数据展示 (水量、水压、水质)
- 管网拓扑图
- 告警信息滚动
- 时间范围选择

### 3.2 供水监测
- 各泵站运行状态
- 供水流量/压力曲线
- 设备在线率统计

### 3.3 水质监测
- pH 值、浊度、余氯、氨氮等指标
- 水质等级评定 (优/良/中/差)
- 历史趋势图

### 3.4 管网监测
- 管网压力分布热力图
- 漏损监测预警
- 阀门状态监控

### 3.5 告警管理
- 实时告警列表
- 告警等级 (严重/警告/提示)
- 告警处理记录

## 4. 页面结构

```
/                   # 首页/大屏
├── /dashboard      # 主监控大屏
├── /water-quality  # 水质监测
├── /network        # 管网监测
├── /alerts         # 告警管理
└── /settings       # 系统设置
```

## 5. 数据模型

### 监测站 (Station)
- id, name, type, location, status

### 监测数据 (Reading)
- id, station_id, timestamp, parameter, value, unit

### 告警 (Alert)
- id, station_id, level, message, timestamp, status

## 6. 验收标准

- [ ] 大屏展示实时数据，每5秒刷新
- [ ] 图表交互流畅，支持缩放
- [ ] 告警信息实时推送
- [ ] 响应式布局，支持大屏显示
- [ ] API 接口完整，文档齐全