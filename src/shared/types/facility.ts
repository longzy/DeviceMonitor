export interface FactoryInfo {
  id: string;
  name: string;
  location: string;
  status: 'normal' | 'warning' | 'error';
  totalLines: number;
  totalDevices: number;
  activeAlarms: number;
  oee: number; // Overall Equipment Effectiveness
  uptime: number; // Percentage
  manager: string;
}

export interface ProductionLineInfo {
  id: string;
  factoryId: string;
  name: string;
  status: 'running' | 'stopped' | 'maintenance';
  totalDevices: number;
  runningDevices: number;
  yieldRate: number; // Percentage
  dailyTarget: number;
  currentOutputs: number;
}
