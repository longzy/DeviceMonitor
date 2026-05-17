import React from 'react';
import { SensorPoint, DeviceData } from '@/src/shared/types';
import { GaugeChart } from './GaugeChart';
import { cn } from '@/src/shared/utils/utils';
import { ShieldAlert, Info } from 'lucide-react';
import { VitalCard } from './VitalCard';

export function SensorMetricsPanel({ 
  device,
  sensor,
  activeChannelId
}: { 
  device: DeviceData;
  sensor: SensorPoint | null;
  activeChannelId: string | null;
}) {
  const spindleVital = device.vitals.find(v => v.name === '主轴转速');

  if (!sensor || !activeChannelId) {
    return (
      <div className="w-[360px] shrink-0 flex flex-col gap-4">
        {spindleVital && <VitalCard vital={spindleVital} />}
        <div className="bg-white rounded-sm border border-zinc-200 p-5 min-h-[294px] flex flex-col">
          <div className="flex items-start justify-between mb-6 border-b border-zinc-100 pb-4 border-dashed">
            <div>
              <div className="text-sm font-bold text-zinc-300 mb-1">未选择区域测点</div>
              <div className="text-xs text-zinc-300 bg-zinc-50 px-2 py-0.5 rounded border border-zinc-100 inline-block font-medium">位置: -</div>
            </div>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center text-zinc-400 pb-6">
            <Info className="w-8 h-8 mb-2 text-zinc-200" />
            <span className="text-sm font-medium text-zinc-400">请选择区域测点</span>
            <span className="text-xs mt-1 text-zinc-400">点击 3D 视图中的端点即可查看详情</span>
          </div>
        </div>
      </div>
    );
  }

  const primaryChannel = sensor.channels.find(c => c.id === activeChannelId) 
    || sensor.channels.find(c => c.status === 'error') 
    || sensor.channels.find(c => c.status === 'warning') 
    || sensor.channels[0];

  return (
    <div className="w-[360px] shrink-0 flex flex-col gap-4">
      {spindleVital && <VitalCard vital={spindleVital} />}
      {/* Primary Channel Detail */}
      <div className="bg-white rounded-sm border border-zinc-200 p-5">
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="text-sm font-bold text-zinc-800 mb-1">{sensor.name} · {primaryChannel.name}</div>
            <div className="text-xs text-zinc-500 bg-zinc-50 px-2 py-0.5 rounded border border-zinc-100 inline-block font-medium">位置: {sensor.label}</div>
          </div>
        </div>

        <div className="flex items-end justify-between border-b border-zinc-100 pb-4 border-dashed">
          <div>
            <div className="flex items-baseline gap-1">
              <span className={cn(
                "text-4xl font-bold font-mono tracking-tight",
                primaryChannel.status === 'error' ? 'text-red-600' :
                primaryChannel.status === 'warning' ? 'text-amber-600' : 'text-zinc-800'
              )}>
                {Number(primaryChannel.value).toFixed(2)}
              </span>
              <span className="text-sm font-medium text-zinc-400">{primaryChannel.unit}</span>
            </div>
            {primaryChannel.status !== 'normal' && (
              <span className={cn(
                "inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold mt-2",
                primaryChannel.status === 'error' ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-amber-50 text-amber-600 border border-amber-200'
              )}>
                {primaryChannel.status === 'error' ? '超出报警阈值' : '超出预警阈值'}
              </span>
            )}
          </div>
          <div className="pb-2">
             <GaugeChart 
               value={primaryChannel.value} 
               max={primaryChannel.errorThreshold ? (primaryChannel.errorThreshold * 1.2) : (primaryChannel.value * 1.5)} 
               status={primaryChannel.status} 
             />
          </div>
        </div>

        {/* Thresholds */}
        <div className="mt-4 flex flex-col gap-2 text-xs">
          <div className="flex items-center gap-4 text-zinc-500 font-medium tracking-wide">
            {primaryChannel.warningThreshold && (
              <span>预警阈值 <span className="text-amber-600 ml-1">{Number(primaryChannel.warningThreshold).toFixed(2)} {primaryChannel.unit}</span></span>
            )}
            {primaryChannel.errorThreshold && (
              <span>报警阈值 <span className="text-red-600 ml-1">{Number(primaryChannel.errorThreshold).toFixed(2)} {primaryChannel.unit}</span></span>
            )}
          </div>
          {primaryChannel.triggerRule && (
            <div className="flex items-start gap-1.5 text-zinc-500 bg-zinc-50 p-2.5 rounded-md mt-1 border border-zinc-100">
              <Info className="w-3.5 h-3.5 text-zinc-400 shrink-0 mt-0.5" />
              <span className="leading-snug">规则: {primaryChannel.triggerRule}</span>
            </div>
          )}
        </div>
      </div>

      {/* Diagnostics - Only show if available */}
      {sensor.diagnostics && (
        <div className="bg-white rounded-sm border border-red-200 p-5 flex-1 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-red-400"></div>
          
          <div className="flex items-center justify-between mb-4 pl-2">
             <h3 className="text-sm font-semibold text-zinc-800 flex items-center gap-2">
               <ShieldAlert className="w-4 h-4 text-red-500" />
               诊断结论
             </h3>
             <button className="text-[10px] font-medium text-red-700 bg-red-50 px-2 py-1 rounded border border-red-200 hover:bg-red-100 transition-colors">立刻干预</button>
          </div>
          
          <div className="flex gap-4 pl-2">
            <div className="flex items-start">
               <ul className="text-sm font-medium text-zinc-700 flex flex-col gap-2.5 list-none">
                 {sensor.diagnostics.conclusions.map((text, idx) => (
                   <li key={idx} className="flex gap-2">
                     <span className="text-red-400 shrink-0 mt-0.5">•</span>
                     <span className={idx === sensor.diagnostics!.conclusions.length - 1 ? 'text-zinc-500 text-xs mt-0.5 block' : ''}>{text}</span>
                   </li>
                 ))}
               </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
