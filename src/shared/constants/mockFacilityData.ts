import { FactoryInfo, ProductionLineInfo } from '../types/facility';

export const mockFactories: FactoryInfo[] = [
  {
    id: 'f1',
    name: '动力总成壳体车间',
    location: '上海市浦东新区',
    status: 'normal',
    totalLines: 4,
    totalDevices: 45,
    activeAlarms: 2,
    oee: 89.5,
    uptime: 98.4,
    manager: '王建国'
  }
];

export const mockLines: ProductionLineInfo[] = [
  {
    id: 'l1',
    factoryId: 'f1',
    name: '动力总成壳体车间 - 粗加工产线',
    status: 'running',
    totalDevices: 12,
    runningDevices: 12,
    yieldRate: 99.8,
    dailyTarget: 5000,
    currentOutputs: 3540
  },
  {
    id: 'l2',
    factoryId: 'f1',
    name: '动力总成壳体车间 - 精加工产线',
    status: 'running',
    totalDevices: 10,
    runningDevices: 9,
    yieldRate: 98.5,
    dailyTarget: 3000,
    currentOutputs: 1800
  },
  {
    id: 'l3',
    factoryId: 'f1',
    name: '动力总成壳体车间 - 清洗探伤产线',
    status: 'maintenance',
    totalDevices: 15,
    runningDevices: 0,
    yieldRate: 0,
    dailyTarget: 2000,
    currentOutputs: 0
  },
  {
    id: 'l4',
    factoryId: 'f1',
    name: '动力总成壳体车间 - 自动化装配装箱产线',
    status: 'running',
    totalDevices: 8,
    runningDevices: 7,
    yieldRate: 95.4,
    dailyTarget: 1500,
    currentOutputs: 1200
  }
];
