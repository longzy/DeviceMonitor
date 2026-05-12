# 状态管理与 API 规则

## 状态管理规则
- **优先使用 Zustand:** 模块级和全局状态管理优先使用 Zustand。
- **细粒度 Selectors:** 在组件中使用 Zustand store 时，只选择需要的 state 切片，以避免不必要的重新渲染。
- **局部状态:** `useState` 仅用于纯 UI 驱动的局部状态 (如模态框的开/关、受控表单输入)。

## API 规则
- **服务隔离:** 所有的 API (REST) 和 WebSocket 逻辑都必须封装在 `<module>/services/` 目录下的类或函数中。
- **实时数据:** 实时更新必须高效地管理连接，将更新推送到对应的 Zustand store，且不能阻塞 UI 线程。
- **环境变量:** 使用 `import.meta.env` 获取 Vite 环境变量。代理应配置在 `vite.config.ts` 中。
