import { DeviceData } from '@/src/shared/types';

export class DeviceWebSocketService {
  private static socket: WebSocket | null = null;
  private static subscribers: Set<(devices: DeviceData[]) => void> = new Set();
  public static isConnected = false;
  private static reconnectTimer: NodeJS.Timeout | null = null;
  private static maxReconnectAttempts = 5;
  private static reconnectCount = 0;

  static connect() {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) return;

    // 获取 WebSocket URL (如果配置了 VITE_WS_BASE_URL 则优先使用，否则尝试从当前域名动态生成)
    const wsUrl = import.meta.env.VITE_WS_BASE_URL || 
      `${window.location.protocol === 'https:' ? 'wss:' : 'ws:'}//${window.location.host}/api/ws/devices`;

    try {
      this.socket = new WebSocket(wsUrl);

      this.socket.onopen = () => {
        this.isConnected = true;
        this.reconnectCount = 0;
        console.log(`[WebSocket] 已连接到 ${wsUrl}`);
      };

      this.socket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          // 假设后端返回的数据格式包含 data 字段或者是直接的数组
          const devices: DeviceData[] = data.data ? data.data : data; 
          this.notifySubscribers(devices);
        } catch (err) {
          console.error('[WebSocket] 解析消息失败:', err);
        }
      };

      this.socket.onclose = (event) => {
        this.isConnected = false;
        console.log(`[WebSocket] 连接已关闭: ${event.code} ${event.reason}`);
        this.handleReconnect();
      };

      this.socket.onerror = (error) => {
        console.error('[WebSocket] 连接错误:', error);
        // onerror 之后通常会触发 onclose，由 onclose 统一进行重连处理
      };
    } catch (e) {
      console.error('[WebSocket] 创建连接失败:', e);
      this.handleReconnect();
    }
  }

  static disconnect() {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    
    if (this.socket) {
      // 避免手动断开时触发重连
      this.socket.onclose = null; 
      this.socket.close();
      this.socket = null;
    }
    this.isConnected = false;
    console.log('[WebSocket] 已手动断开连接');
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
}
