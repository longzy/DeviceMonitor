import { DeviceData } from '@/src/shared/types';
import { useDeviceStore } from '../stores/device.store';

// 用于演示数据的 Mock WebSocket 服务
// 模拟从 ws://localhost:8080/api/ws/devices 接收到的实时动态数据
export class DeviceWebSocketService {
  private static interval: NodeJS.Timeout | null = null;
  private static subscribers: Set<(devices: DeviceData[]) => void> = new Set();
  public static isConnected = false;

  static connect() {
    if (this.isConnected) return;
    this.isConnected = true;
    
    // 模拟连接延迟
    setTimeout(() => {
      console.log('[WebSocket] 已连接到 ws://localhost:8080/api/ws/devices');
      
      // 每 2 秒推送一次模拟的实时数据更新
      this.interval = setInterval(() => {
        this.simulateRealTimePush();
      }, 2000);
    }, 500);
  }

  static disconnect() {
    if (!this.isConnected) return;
    this.isConnected = false;
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
    console.log('[WebSocket] 已断开连接');
  }

  static subscribe(callback: (devices: DeviceData[]) => void) {
    this.subscribers.add(callback);
    return () => {
      this.subscribers.delete(callback);
    };
  }

  private static simulateRealTimePush() {
    // 获取当前状态，并对数据进行微小波动，模拟传感器实时回传
    const currentStore = useDeviceStore.getState();
    if (!currentStore.devices.length) return;

    const newDevices = currentStore.devices.map(device => {
      // 10% 概率不更新，模拟真实的网络波动
      if (Math.random() > 0.9) return device;

      const newVitals = device.vitals.map(v => {
        // 微小波动，最大波动范围 5%
        const change = (Math.random() - 0.5) * (v.max - v.min) * 0.05;
        let newValue = v.value + change;
        if (newValue < v.min) newValue = v.min;
        if (newValue > v.max) newValue = v.max;
        return { ...v, value: Number(newValue.toFixed(2)) };
      });

      const newSensors = device.sensors.map(sensor => {
        const newChannels = sensor.channels.map(channel => {
          const change = (Math.random() - 0.5) * 5;
          const val = Math.max(0, channel.value + change);
          
          let newStatus = channel.status;
          if (channel.errorThreshold && val >= channel.errorThreshold) newStatus = 'error';
          else if (channel.warningThreshold && val >= channel.warningThreshold) newStatus = 'warning';
          else newStatus = 'normal';

          // 更新历史记录（图表展示），保留最近 20 条
          const history = [...channel.history, { 
            time: new Date().toLocaleTimeString('zh-CN', { hour12: false }), 
            value: Number(val.toFixed(2)) 
          }];
          if (history.length > 20) {
            history.shift(); // 移除最旧的
          }

          return { ...channel, value: Number(val.toFixed(2)), status: newStatus as any, history };
        });
        
        const hasError = newChannels.some(c => c.status === 'error');
        const hasWarning = newChannels.some(c => c.status === 'warning');
        return {
          ...sensor,
          status: hasError ? 'error' : (hasWarning ? 'warning' : 'normal') as any,
          channels: newChannels
        };
      });

      // 根据传感器状态轻微调整健康评分
      let health = device.healthScore;
      const totalErrors = newSensors.filter(s => s.status === 'error').length;
      const totalWarnings = newSensors.filter(s => s.status === 'warning').length;
      
      if (totalErrors > 0) {
        health -= totalErrors;
      } else if (totalWarnings > 0) {
        health -= totalWarnings * 0.5;
      } else if (health < 100 && Math.random() > 0.5) {
        health += 1;
      }
      
      health = Math.min(100, Math.max(0, health));

      return {
        ...device,
        healthScore: Number(health.toFixed(0)),
        vitals: newVitals,
        sensors: newSensors
      };
    });

    // 通知所有订阅者
    this.subscribers.forEach(cb => cb(newDevices));
  }
}
