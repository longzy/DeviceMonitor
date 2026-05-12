import axios, { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { useAuthStore } from '@/src/modules/auth/stores/auth.store';

// 创建全局 Axios 实例
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api', // 默认使用 Vite 代理的 /api
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 从 Zustand store 或 localStorage 获取 Token
    // 这里以 localStorage 为例，实际也可以从 Zustand store 获取
    const token = localStorage.getItem('auth-token');
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    // 根据后端返回的格式解析数据，这里假设后端返回 { code, data, message } 这种标准包裹格式
    // 如果没有包裹格式，直接返回 response.data 即可
    return response;
  },
  (error: AxiosError) => {
    const { response } = error;
    
    if (response) {
       // 统一错误处理
       switch (response.status) {
         case 401:
           console.error('未授权，请重新登录');
           // 例如触发退出登录操作
           useAuthStore.getState().logout();
           break;
         case 403:
           console.error('拒绝访问');
           break;
         case 404:
           console.error('请求资源不存在');
           break;
         case 500:
           console.error('服务器内部错误');
           break;
         default:
           console.error(`请求错误：${response.status}`);
       }
    } else {
       console.error('网络连接错误');
    }
    
    return Promise.reject(error);
  }
);

export default apiClient;
