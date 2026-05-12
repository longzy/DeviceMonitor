import { DeviceData } from '@/src/shared/types';
import { useDeviceStore } from '../stores/device.store';

export class DeviceWebSocketService {
  private static socket: WebSocket | null = null;
  private static subscribers: Set<(devices: DeviceData[]) => void> = new Set();
  public static isConnected = false;
  private static reconnectTimer: NodeJS.Timeout | null = null;
  private static maxReconnectAttempts = 5;
  private static reconnectCount = 0;
  
  // 用于 Mock 开发降级的定时器
  private static mockInterval: NodeJS.Timeout | null = null;

  static connect() {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) return;
    if (this.mockInterval) return;

    // 获取 WebSocket URL (如果配置了 VITE_WS_BASE_URL 则优先使用，否则尝试从当前域名动态生成)
    const wsUrl = import.meta.env.VITE_WS_BASE_URL;

    // 如果处于开发环境且没有强制配置真实的 WS 地址，直接启动本地的 Mock
    if (import.meta.env.DEV && !wsUrl) {
      console.log('[WebSocket] 开发环境未配置真实 WS 地址，启动本地 Mock 推送');
      this.startMock();
      return;
    }

    const targetUrl = wsUrl || `${window.location.protocol === 'https:' ? 'wss:' : 'ws:'}//${window.location.host}/api/ws/devices`;

    try {
      this.socket = new WebSocket(targetUrl);

      this.socket.onopen = () => {
        this.isConnected = true;
        this.reconnectCount = 0;
        console.log(`[WebSocket] 已连接到 ${targetUrl}`);
      };

      this.socket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          const devices: DeviceData[] = data.data ? data.data : data; 
          this.notifySubscribers(devices);
        } catch (err) {
          console.error('[WebSocket] 解析消息失败:', err);
        }
      };

      this.socket.onclose = (event) => {
        this.isConnected = false;
        console.log(`[WebSocket] 连接已关闭: ${event.code} ${event.reason}`);
        // 开发环境下连接失败，触发降级尝试
        if (import.meta.env.DEV && this.reconnectCount === 0) {
           console.log('[WebSocket] 真实服务器连接失败，降级为本地 Mock 推送');
           this.startMock();
        } else {
           this.handleReconnect();
        }
      };

      this.socket.onerror = (error) => {
        console.error('[WebSocket] 连接错误:', error);
      };
    } catch (e) {
      console.error('[WebSocket] 创建连接失败:', e);
      if (import.meta.env.DEV) {
         this.startMock();
      } else {
         this.handleReconnect();
      }
    }
  }

  static disconnect() {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    
    if (this.socket) {
      this.socket.onclose = null; 
      this.socket.close();
      this.socket = null;
    }
    
    if (this.mockInterval) {
      clearInterval(this.mockInterval);
      this.mockInterval = null;
    }

    this.isConnected = false;
    console.log('[WebSocket] 已断开连接');
  }

  static subscribe(callback: (devices: DeviceData[]) => void) {
    this.subscribers.add(callback);
    return () => {
      this.subscribers.delete(callback);
    };
  }

  private static notifySubscribers(devices: DeviceData[]) {
    this.subscribers.forEach(cb => cb(devices));
  }

  private static handleReconnect() {
    if (this.reconnectCount >= this.maxReconnectAttempts) {
      console.error('[WebSocket] 重连次数达到上限，放弃重连');
      return;
    }

    this.reconnectCount++;
    console.log(`[WebSocket] 尝试重连 (${this.reconnectCount}/${this.maxReconnectAttempts})... 在 5 秒后`);
    
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
    }
    
    this.reconnectTimer = setTimeout(() => {
      this.connect();
    }, 5000);
  }

  // --- 降级本地 Mock 逻辑 ---
  private static startMock() {
    this.isConnected = true;
    if (this.mockInterval) return;
    this.mockInterval = setInterval(() => {
      this.simulateRealTimePush();
    }, 2000);
  }

  private static simulateRealTimePush() {
    const currentStore = useDeviceStore.getState();
    if (!currentStore.devices.length) return;

    const newDevices = currentStore.devices.map(device => {
      if (Math.random() > 0.9) return device;

      const newVitals = device.vitals.map(v => {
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

          const history = [...channel.history, { 
            time: new Date().toLocaleTimeString('zh-CN', { hour12: false }), 
            value: Number(val.toFixed(2)) 
          }];
          if (history.length > 20) {
            history.shift();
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

    this.notifySubscribers(newDevices);
  }
}
