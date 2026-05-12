# 架构与目录结构

## 目录结构
本项目采用 **特性驱动 (领域驱动)** 的模块化架构。

```text
src/
├── api/          # 全局 API、自动生成的文件 (如 Orval 输出) 以及 MSW 模拟
├── app/          # 核心应用配置
│   ├── App.tsx   # 根组件，路由配置
│   └── layouts/  # 全局布局 (如 MainLayout, AuthLayout)
├── modules/      # 特性模块 (领域驱动)
│   ├── auth/     # 认证模块
│   ├── device/   # 设备管理与监控模块
│   ├── alarm/    # 报警管理模块
│   └── sensor/   # 传感器管理模块
│       ├── components/  # 模块特定的 UI 组件
│       ├── pages/       # 模块特定的页面组件
│       ├── services/    # 模块特定的 API 和 WebSocket 服务
│       └── stores/      # 模块特定的 Zustand 状态管理
├── shared/       # 跨模块共享代码
│   ├── components/      # 公共 UI 组件 (按钮、输入框等)
│   ├── constants/       # 全局常量
│   ├── types/           # 全局 TypeScript 声明
│   └── utils/           # 辅助函数 (如包含 cn() 的 utils.ts)
└── vite-env.d.ts # Vite 环境变量的 TypeScript 定义
```

## 架构规则
- **领域分离:** 各个特性必须完全独立封装在 `src/modules/<特性名称>` 目录中。
- **UI 与逻辑解耦:** 将复杂状态、副作用和业务逻辑抽离到自定义 Hooks 或者位于 `<module>/stores/` 的 Zustand stores 中。UI 组件应当主要关注页面的渲染。
- **桌面优先设计:** 考虑到仪表盘数据密集的特性，布局应当以桌面端宽度为基准，同时兼顾移动端的响应式显示。
