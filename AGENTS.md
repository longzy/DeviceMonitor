# 系统指令索引 (AGENTS.md)

这些指令定义了本应用程序的架构规范、技术栈偏好和开发指南。它们将被自动加载，以指导任何与此代码库交互的 AI 代理。

为了保持结构清晰，详细的指南被拆分并存放在 `/docs` 目录下的特定 Markdown 文件中。

**请参考以下文档获取具体规则：**

- [1. 项目概述与技术栈](./docs/PROJECT_OVERVIEW.md)
  - 项目目的、选择的框架和工具。
- [2. 架构与目录结构](./docs/ARCHITECTURE.md)
  - 模块化特性驱动设计、文件夹布局、全局/模块边界。
- [3. 编码标准与模式](./docs/CODING_STANDARDS.md)
  - TypeScript 严格模式、命名规范、代码示例 (Zustand, Tailwind)。
- [4. 状态管理与 API 规则](./docs/STATE_AND_API.md)
  - Zustand 偏好、Selector 使用、API 服务隔离、WebSockets。
- [5. UI 组件规则](./docs/UI_RULES.md)
  - 纯 Tailwind 使用、无障碍访问 (a11y)、动画、类名合并。
- [6. 工作流、提示词与 AI 生成规则](./docs/WORKFLOW_RULES.md)
  - 禁止的操作、文件生成提示、重构原则。
- [7. API 代码生成与 Mock 规范](./docs/API_GENERATION.md)
  - src/api/ 目录作用、OpenAPI 代码自动生成工作流。

*重要提示：AI 代理在此仓库中创建或重构代码时，必须遵循这些链接的指南。*

