export interface PointHistory {
  time: string;
  value: number;
}

export interface MetricChannel {
  id: string;
  name: string;
  value: number;
  unit: string;
  status: 'normal' | 'warning' | 'error' | 'offline';
  history: PointHistory[];
  warningThreshold?: number;
  errorThreshold?: number;
  triggerRule?: string;
}

export interface SensorPoint {
  id: string;
  name: string; // e.g. "S-01"
  label: string; // e.g. "左主轴端"
  position: { x: number; y: number }; // percentage 0-100
  status: 'normal' | 'warning' | 'error' | 'offline';
  channels: MetricChannel[];
  diagnostics?: {
    level: 'low' | 'medium' | 'high';
    conclusions: string[];
  };
}

export interface DeviceVital {
  id: string;
  name: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  iconType: 'power' | 'speed' | 'temp' | 'vibration' | 'current' | 'pressure';
}

export interface AlarmData {
  id: string;
  time: string;
  deviceId: string;
  deviceName: string;
  workshop: string;
  sensorName: string;
  level: 'error' | 'warning' | 'info';
  content: string;
  team: string;
  status: 'unconfirmed' | 'assigned' | 'processing' | 'recovered' | 'confirmed';
}

export interface DeviceData {
  id: string;
  name: string;
  location: string;
  healthScore: number;
  onlineStatus: 'online' | 'offline';
  runningStatus: string;
  team: string;
  // some metrics we don't strictly need to box out if they are just text
  lastAlarmTime?: string;
  workOrder?: string;
  vitals: DeviceVital[];
  sensors: SensorPoint[];
  profile: {
    model: string;
    installDate: string;
    workshop: string;
    sensorCount: number;
    pointCount: number;
    anomalies30d: number;
  };
  imageUrl?: string;
}
