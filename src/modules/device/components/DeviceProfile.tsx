import React from 'react';
import { DeviceData } from '@/src/shared/types';

export function DeviceProfile({ device }: { device: DeviceData }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 min-w-[320px] shrink-0">
      <h3 className="text-sm font-medium text-slate-800 mb-5">设备档案</h3>
      <div className="flex flex-col gap-4 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-slate-500">设备型号</span>
          <span className="text-slate-800 font-medium font-mono">{device.profile.model}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-500">投产日期</span>
          <span className="text-slate-800 font-medium">{device.profile.installDate}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-500">所属车间</span>
          <span className="text-slate-800 font-medium">{device.profile.workshop}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-500">传感器数量</span>
          <span className="text-slate-800 font-medium">{device.profile.sensorCount}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-500">监控测点</span>
          <span className="text-slate-800 font-medium">{device.profile.pointCount}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-500">近30日异常</span>
          <span className="text-slate-800 font-medium">{device.profile.anomalies30d} 次</span>
        </div>
      </div>
    </div>
  );
}
