# API 自动生成与 Mock 规范

本规范定义了 `src/api/` 目录的作用以及如何通过 OpenAPI 生成前端请求代码。

## 1. `src/api/` 目录的作用
`src/api/` 目录主要用于存放底层的、全局的网络交互层代码：
- **全局 HTTP 客户端配置**：这是前端应用统一发起真实请求的核心。通常存放在 `src/api/api-client.ts`，它是一个包含了统一拦截器、认证 Token 注入、统一错误处理逻辑的 Axios 实例。
- **请求 Mutator**：为了将生成的代码挂载到全局 axios 上，需要一个中间件，通常在 `src/api/mutator/custom-instance.ts`，它会在调用接口时包裹我们的 `api-client.ts`。
- **自动生成的 API 定义与请求代码**：通过 OpenAPI 规范生成的接口函数与类型定义，通常放在 `src/api/generated/` 目录下。
- **Mock Service Worker (MSW)**：用于本地开发和拦截测试的 Mock 处理器（Handlers）和浏览器 Service Worker 注册文件。

_注意_：虽然我们的业务逻辑要求放在 `src/modules/<模块名>/services/` 中，但模块层服务（Services）更像是“业务编排层”。它们会调用 `src/api/` 下自动生成的基础请求函数，然后将数据传递给 Zustand Store 或组件。

## 2. API 自动生成规范
在现代前端项目中，通常使用 [Orval](https://orval.dev/) 工具将 OpenAPI (Swagger) 转换为 TypeScript 代码。

### 当后端新增一个 API 接口时，前端该怎么做？

**步骤一：同步最新的 OpenAPI Schema**
从后端的 Swagger UI 导出最新的 `openapi.json` 或 `openapi.yaml` 文件，并放到项目根目录覆盖旧文件（本工程使用 `openapi.yaml`）。如果后端开启了允许跨域下载 Swagger，也可以在 `orval.config.ts` 中直接配置后端的线上 Swagger JSON 的 URL。

**步骤二：执行代码生成命令**
打开终端，运行 `package.json` 中配置的 API 生成脚本：
```bash
npm run generate:api
```
该命令底层调用了 `orval`，读取根目录下的 `openapi.yaml` (在 `orval.config.ts` 里配置)，并在 `src/api/generated/` 目录下生成/更新请求函数与类型定义。同时它会自动集成我们在 `src/api/mutator/custom-instance.ts` 中的 Axios 封装配置。

**步骤三：在业务模块中调用**
不要试图在 UI 组件中直接发起请求。请在 `src/modules/<对应模块>/services/` 中引用生成的接口：
```typescript
import { getDeviceList } from '@/src/api/generated/device'; // 引入自动生成的函数
import type { DeviceResponse } from '@/src/api/generated/models'; // 引入自动生成的类型

export class DeviceService {
  static async fetchAllDevices(): Promise<DeviceResponse[]> {
    // 调用自动生成的请求方法
    const response = await getDeviceList(); 
    return response;
  }
}
```

## 3. MSW Mock 数据拦截 (可选)
如果后端接口还未实现，你可以在 `src/api/mocks/handlers/` 中添加对应的请求拦截。当调用自动生成的 API 时，MSW 在网络层拦截该请求并返回测试数据，从而实现前后端并行开发。

