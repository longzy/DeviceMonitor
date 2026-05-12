import { AxiosRequestConfig } from 'axios';
import { apiClient } from '../api-client';
import { mockDevices, mockAlarms } from '@/src/shared/constants/mockData';

// 自定义 Axios 实例（用于 Orval 自动生成代码的底层调用）
export const customAxios = async <T>(config: AxiosRequestConfig): Promise<T> => {
  // --- 临时 Mock 拦截逻辑开始 ---
  // 由于本地没有真实后端（vite.config.ts 代理的 8080 端口不存在），
  // 这里我们拦截特定的路由并返回 Mock 数据，保证页面正常运行。
  // 注意：如果你配置了 MSW 或有真实后端，你可以把这段 if 逻辑删掉。
  if (import.meta.env.DEV) {
    if (config.url === '/devices') {
      return new Promise((resolve) => setTimeout(() => resolve(mockDevices as any as T), 300));
    } else if (config.url?.startsWith('/devices/')) {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const id = config.url!.split('/')[2];
          const device = mockDevices.find((d) => d.id === id);
          if (device) resolve(device as any as T);
          else reject(new Error('Device not found'));
        }, 300);
      });
    } else if (config.url === '/alarms') {
      return new Promise((resolve) => setTimeout(() => resolve(mockAlarms as any as T), 300));
    }
  }
  // --- 临时 Mock 拦截逻辑结束 ---

  // 正常情况下，底层的请求都会走这里，并经过 api-client.ts 定义的全局拦截器
  const promise = apiClient(config).then((response) => response.data);
  return promise;
};

export default customAxios;


