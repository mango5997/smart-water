# v0.2.0 GitHub Issues 拆分建议

以下任务可复制到 GitHub Issues，并挂到 `v0.2 Engineering Cleanup` Milestone。

## Issue 1: 后端接口类型与响应模型整理

- 类型：`type: refactor`
- 优先级：`priority: high`
- 目标：为 FastAPI 接口增加 Pydantic response model，提升 OpenAPI 文档质量。
- 验收标准：核心接口在 `/docs` 中展示明确的请求和响应结构。

## Issue 2: 后端业务逻辑目录拆分

- 类型：`type: refactor`
- 优先级：`priority: high`
- 目标：拆分 `schemas`、`services`、`mock_data`，减少路由层直接生成模拟数据。
- 验收标准：路由文件只负责参数接收和响应返回，模拟数据逻辑迁移到独立模块。

## Issue 3: 前端接口类型统一管理

- 类型：`type: refactor`
- 优先级：`priority: high`
- 目标：抽取前端 API 响应类型，减少页面内重复 interface。
- 验收标准：大屏、水质、管网、告警页面优先使用统一类型定义。

## Issue 4: 增加环境变量示例

- 类型：`type: chore`
- 优先级：`priority: medium`
- 目标：新增 `.env.example`，说明前后端运行配置。
- 验收标准：README 中说明如何复制和使用环境变量文件。

## Issue 5: 补充 API 文档

- 类型：`type: docs`
- 优先级：`priority: medium`
- 目标：为核心接口补充请求参数、返回字段和示例。
- 验收标准：新增 API 文档，并从 README 或设计文档链接到该文档。

## Issue 6: 增加基础格式化和质量检查

- 类型：`type: chore`
- 优先级：`priority: medium`
- 目标：为前端和后端增加一致的格式化或静态检查入口。
- 验收标准：README 中提供可执行的检查命令。
