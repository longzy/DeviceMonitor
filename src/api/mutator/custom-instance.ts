import { AxiosRequestConfig } from 'axios';
import { mockDevices, mockAlarms } from '@/src/shared/constants/mockData';

// We implement the mock locally in the custom mutator to satisfy the OpenAPI requirement
// but we just return the local mock data instead of setting up MSW and interceptors.
export const customAxios = <T>(config: AxiosRequestConfig): Promise<T> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (config.url === '/devices') {
        resolve(mockDevices as any);
      } else if (config.url?.startsWith('/devices/')) {
        const id = config.url.split('/')[2];
        const device = mockDevices.find(d => d.id === id);
        if (device) resolve(device as any);
        else reject(new Error('Device not found'));
      } else if (config.url === '/alarms') {
        resolve(mockAlarms as any);
      } else {
        reject(new Error('Not found'));
      }
    }, 300);
  });
};

export default customAxios;

