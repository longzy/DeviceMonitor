# 项目概述与技术栈

## 1. 项目概述
这是一个工业物联网 (IoT) 设备管理与监控仪表盘项目。它提供实时设备追踪、传感器指标可视化、报警管理和用户认证等功能。项目侧重于高性能，为数据密集的桌面端优化的响应式设计，以及实时的 WebSocket 数据同步。

## 2. 技术栈
- **框架:** React 18+ (使用 Vite 构建)
- **语言:** TypeScript (严格模式)
- **状态管理:** Zustand (全局/模块状态), React Context (局部复杂状态)
- **样式:** Tailwind CSS (实用优先) + `clsx` & `tailwind-merge` (动态类名)
- **路由:** React Router v7
- **UI 组件:** 偏向于使用风格类似 HeroUI / Radix UI 的原子组件
- **图标:** Lucide React
- **数据可视化:** ECharts (`echarts-for-react`) 用于高性能平滑滚动的图表, Recharts 用于简单的静态图表
- **动画:** Framer Motion (`motion`) 用于复杂的微交互
- **HTTP 客户端:** Axios
- **数据模拟:** Mock Service Worker (MSW) 或自定义 WebSocket 模拟
- **工具链:** ESLint, Prettier
