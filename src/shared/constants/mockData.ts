import { DeviceData, AlarmData } from '@/src/shared/types';

export const mockAlarms: AlarmData[] = [
  {
    id: 'a1',
    time: '14:18',
    deviceId: 'dev-001',
    deviceName: '1#加工中心',
    workshop: '动力总成壳体车间',
    sensorName: 'S-01 X轴振动',
    level: 'error',
    content: '1#加工中心主轴振动报警',
    team: '机械点检班',
    status: 'processing'
  },
  {
    id: 'a2',
    time: '13:46',
    deviceId: 'dev-003',
    deviceName: '空压机',
    workshop: '动力总成壳体车间',
    sensorName: 'V-04 轴承振动',
    level: 'error',
    content: '空压机轴承振动报警',
    team: '设备保障班',
    status: 'unconfirmed'
  },
  {
    id: 'a3',
    time: '12:06',
    deviceId: 'dev-004',
    deviceName: '3#加工中心',
    workshop: '动力总成壳体车间',
    sensorName: 'T-02 主轴温升',
    level: 'warning',
    content: '3#加工中心主轴温升预警',
    team: '机械点检班',
    status: 'assigned'
  },
  {
    id: 'a4',
    time: '10:52',
    deviceId: 'dev-005',
    deviceName: '焊装机器人 R12',
    workshop: '动力总成壳体车间',
    sensorName: 'E-03 电机电流',
    level: 'warning',
    content: '焊装机器人 R12 电流预警',
    team: '机器人班组',
    status: 'recovered'
  }
];

function generateHistory(baseValue: number, variance: number, trend: 'up' | 'down' | 'flat' = 'flat') {
  const history = [];
  let current = baseValue;
  for (let i = 0; i <= 12; i++) {
    const time = `${String(i).padStart(2, '0')}:00`;
    history.push({ time, value: parseFloat(current.toFixed(1)) });
    let diff = (Math.random() - 0.5) * variance;
    if (trend === 'up') diff += variance * 0.2;
    if (trend === 'down') diff -= variance * 0.2;
    current += diff;
  }
  return history;
}

export const mockDevices: DeviceData[] = [
  {
    id: 'dev-001',
    name: '1#加工中心',
    location: '',
    healthScore: 76,
    onlineStatus: 'online',
    runningStatus: '运行中',
    team: '机加工三班',
    profile: {
      model: 'G520',
      installDate: '2022-08-16',
      workshop: '动力总成壳体车间',
      sensorCount: 3,
      pointCount: 8,
      anomalies30d: 9,
    },
    vitals: [
      { id: 'v1', name: '当前功率', value: 18.6, unit: 'kW', min: 0, max: 40, iconType: 'power' },
      { id: 'v2', name: '主轴转速', value: 3200, unit: 'rpm', min: 0, max: 6000, iconType: 'speed' },
      { id: 'v3', name: '主轴温度', value: 68.5, unit: '°C', min: 0, max: 120, iconType: 'temp' },
      { id: 'v4', name: '振动 RMS', value: 4.8, unit: 'mm/s', min: 0, max: 10, iconType: 'vibration' },
      { id: 'v5', name: '电机电流', value: 32, unit: 'A', min: 0, max: 60, iconType: 'current' },
      { id: 'v6', name: '油压', value: 0.62, unit: 'MPa', min: 0, max: 1.5, iconType: 'pressure' },
    ],
    sensors: [
      {
        id: 'S-01',
        name: 'S-01',
        label: '左主轴端',
        position: { x: 38, y: 56 },
        status: 'error',
        diagnostics: {
          level: 'high',
          conclusions: [
            '主轴轴承振动幅值持续升高',
            '温升与振动趋势存在同步上行',
            '建议现场确认润滑、轴承间隙与紧固状态',
            '预计影响：加工精度波动'
          ]
        },
        channels: [
          {
            id: 'c1', name: 'X轴振动', value: 4.8, unit: 'mm/s', status: 'error',
            warningThreshold: 3.5, errorThreshold: 4.5,
            triggerRule: 'X轴振动 RMS > 4.5 mm/s 持续 3 分钟',
            history: generateHistory(2.1, 0.4, 'up')
          },
          {
            id: 'c2', name: 'Y轴振动', value: 3.1, unit: 'mm/s', status: 'warning',
            warningThreshold: 2.8, errorThreshold: 4.5,
            history: generateHistory(1.8, 0.3, 'up')
          },
          {
            id: 'c3', name: '温度', value: 68.5, unit: '°C', status: 'error',
            warningThreshold: 60.0, errorThreshold: 65.0,
            history: generateHistory(45.0, 3.0, 'up')
          },
          {
            id: 'c4', name: '电量', value: 92, unit: '%', status: 'normal',
            history: generateHistory(98, 1, 'down')
          },
          {
            id: 'c5', name: '信号强度', value: -68, unit: 'dBm', status: 'normal',
            history: generateHistory(-65, 5)
          }
        ]
      },
      {
        id: 'S-02',
        name: 'S-02',
        label: '右主轴端',
        position: { x: 45, y: 56 },
        status: 'warning',
        channels: [
          { id: 'c1', name: 'X轴振动', value: 3.2, unit: 'mm/s', status: 'warning', warningThreshold: 3.0, errorThreshold: 4.0, history: generateHistory(1.5, 0.3, 'up') },
          { id: 'c3', name: '温度', value: 58.2, unit: '°C', status: 'normal', warningThreshold: 60.0, errorThreshold: 65.0, history: generateHistory(40.0, 2.0, 'up') },
        ]
      },
      {
        id: 'S-03',
        name: 'S-03',
        label: '电气柜',
        position: { x: 53, y: 53 },
        status: 'normal',
        channels: [
          { id: 'c1', name: '温度', value: 38.5, unit: '°C', status: 'normal', warningThreshold: 50.0, errorThreshold: 60.0, history: generateHistory(35.0, 1.0) },
          { id: 'c2', name: '湿度', value: 45.2, unit: '%', status: 'normal', warningThreshold: 70.0, errorThreshold: 80.0, history: generateHistory(45.0, 2.0) },
        ]
      }
    ]
  },
  {
    id: 'dev-002',
    name: '2#数控车床',
    location: '',
    healthScore: 92,
    onlineStatus: 'online',
    runningStatus: '运行中',
    team: '机加工一班',
    profile: {
      model: 'CTX beta 1250',
      installDate: '2023-01-10',
      workshop: '动力总成壳体车间',
      sensorCount: 2,
      pointCount: 4,
      anomalies30d: 1,
    },
    vitals: [
      { id: 'v1', name: '当前功率', value: 12.4, unit: 'kW', min: 0, max: 30, iconType: 'power' },
      { id: 'v2', name: '主轴转速', value: 1500, unit: 'rpm', min: 0, max: 4000, iconType: 'speed' },
      { id: 'v3', name: '主轴温度', value: 45.2, unit: '°C', min: 0, max: 120, iconType: 'temp' },
      { id: 'v4', name: '振动 RMS', value: 1.2, unit: 'mm/s', min: 0, max: 10, iconType: 'vibration' },
      { id: 'v5', name: '电机电流', value: 18, unit: 'A', min: 0, max: 50, iconType: 'current' },
      { id: 'v6', name: '油压', value: 0.45, unit: 'MPa', min: 0, max: 1.2, iconType: 'pressure' },
    ],
    sensors: [
      {
        id: 'S-01',
        name: 'S-04',
        label: '主轴前端',
        position: { x: 42, y: 50 },
        status: 'normal',
        channels: [
          { id: 'c1', name: '振动', value: 1.2, unit: 'mm/s', status: 'normal', warningThreshold: 3.0, errorThreshold: 4.5, history: generateHistory(1.0, 0.2) },
          { id: 'c2', name: '温度', value: 45.2, unit: '°C', status: 'normal', warningThreshold: 60.0, errorThreshold: 65.0, history: generateHistory(42.0, 1.0) },
        ]
      },
      {
        id: 'S-02',
        name: 'S-05',
        label: '尾座',
        position: { x: 65, y: 55 },
        status: 'normal',
        channels: [
          { id: 'c1', name: '压力', value: 0.45, unit: 'MPa', status: 'normal', warningThreshold: 0.8, errorThreshold: 1.0, history: generateHistory(0.45, 0.02) },
        ]
      }
    ]
  }
];
