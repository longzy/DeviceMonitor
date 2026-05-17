import React, { useState } from 'react';
import { mockFactories, mockLines } from '@/src/shared/constants/mockFacilityData';
import { mockAlarms } from '@/src/shared/constants/mockData';
import { useDeviceStore } from '@/src/modules/device/stores/device.store';
import { Activity, PlayCircle, StopCircle, Settings, Grid, Box, Bell, Cpu, ChevronRight } from 'lucide-react';
import { cn } from '@/src/shared/utils/utils';
import { ProductionLineOverlayView } from '../components/ProductionLineOverlayView';

import { useNavigate } from 'react-router-dom';

export function ProductionLinePage() {
  const [activeFactory, setActiveFactory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'card' | '3d'>('3d');
  const navigate = useNavigate();
  const { devices } = useDeviceStore();

  const filteredLines = activeFactory === 'all' 
    ? mockLines 
    : mockLines.filter(l => l.factoryId === activeFactory);

  // Statistics for alarms
  const errorAlarms = mockAlarms.filter(a => a.level === 'error');
  const criticalAlarms = mockAlarms.slice(0, 3); // top 3 critical alarms for the right panel

  // Device Stats
  const totalDevices = 100; // Mock total cap
  const currentDevices = devices.length;
  const normalCount = devices.filter(d => d.runningStatus === 'running').length;
  const warningCount = devices.filter(d => d.runningStatus === 'warning').length;
  const alarmCount = devices.filter(d => d.runningStatus === 'error').length;
  const todayAlarmsCount = mockAlarms.length;

  return (
    <div className="flex flex-col gap-6 w-full max-w-[1600px] mx-auto pb-10 px-4 xl:px-8">
      {/* Overview Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-5 mt-2">
        <div className="bg-white border border-zinc-200 rounded-2xl p-5 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-3">
            <Cpu className="w-4 h-4 text-zinc-400" />
            <span className="text-sm font-medium text-zinc-500">设备总数</span>
          </div>
          <div className="text-3xl font-semibold text-zinc-900 tracking-tight">
            {currentDevices} <span className="text-zinc-400 font-normal text-lg px-1">/</span> <span className="text-2xl text-zinc-600">{totalDevices}</span>
          </div>
        </div>

        <div className="bg-white border border-zinc-200 rounded-2xl p-5 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="text-sm font-medium text-zinc-500">正常运行</span>
          </div>
          <div className="text-3xl font-semibold text-zinc-900 tracking-tight">
            {normalCount}
          </div>
        </div>

        <div className="bg-white border border-zinc-200 rounded-2xl p-5 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span className="text-sm font-medium text-zinc-500">设备预警</span>
          </div>
          <div className="text-3xl font-semibold text-zinc-900 tracking-tight">
            {warningCount}
          </div>
        </div>

        <div className="bg-white border border-zinc-200 rounded-2xl p-5 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
            <span className="text-sm font-medium text-zinc-500">紧急告警</span>
          </div>
          <div className="text-3xl font-semibold text-zinc-900 tracking-tight">
            {alarmCount}
          </div>
        </div>

        <div className="bg-white border border-zinc-200 rounded-2xl p-5 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-3">
            <Activity className="w-4 h-4 text-blue-500" />
            <span className="text-sm font-medium text-zinc-500">今日异常</span>
          </div>
          <div className="text-3xl font-semibold text-zinc-900 tracking-tight">
            {todayAlarmsCount}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <ProductionLineOverlayView lines={filteredLines} />
        </div>

        {/* Right Sidebar */}
        <div className="flex flex-col gap-6">
          
          {/* Critical Alarms List ("重点异常") */}
          <div className="bg-white border border-zinc-200 rounded-xl p-5 flex flex-col h-full">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-semibold text-zinc-900">重点异常</h2>
              <button 
                onClick={() => navigate('/alarms')}
                className="text-xs font-medium text-blue-600 flex items-center hover:text-blue-700 transition-colors"
              >
                查看全部 <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
              </button>
            </div>
            
            <div className="flex flex-col">
              {criticalAlarms.length > 0 ? criticalAlarms.map((alarm, idx) => (
                <div key={alarm.id} className="group relative flex gap-3.5 py-4 border-b border-zinc-100 last:border-0 hover:bg-zinc-50/50 transition-colors">
                  <div className="flex flex-col items-center shrink-0 w-2 mt-1.5 ml-1">
                    <div className={cn(
                      "w-2 h-2 rounded-full ring-4",
                      alarm.level === 'error' ? "bg-red-500 ring-red-50" : "bg-amber-500 ring-amber-50"
                    )} />
                  </div>
                  
                  <div className="flex-1 min-w-0 pr-1">
                     <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2 overflow-hidden">
                           <span className="text-[14px] font-semibold text-zinc-900 truncate">
                             {alarm.deviceName}
                           </span>
                           <span className="shrink-0 px-1.5 py-0.5 rounded text-[10px] font-medium bg-zinc-100 text-zinc-500">
                             {alarm.sensorName}
                           </span>
                        </div>
                        <span className="shrink-0 text-xs text-zinc-400 tabular-nums">{alarm.time}</span>
                     </div>
                     <div className="text-[13px] text-zinc-500 mb-2 truncate">
                        {alarm.content}
                     </div>
                     <div className="flex items-center justify-between mt-1.5">
                        <span className={cn(
                          "inline-flex items-center rounded bg-zinc-100 px-2 py-0.5 text-[11px] font-medium",
                          alarm.level === 'error' ? "text-red-600" : "text-amber-600"
                        )}>
                          {alarm.level === 'error' ? '紧急告警' : '设备预警'}
                        </span>
                        <span className="text-[12px] text-blue-600 cursor-pointer hover:text-blue-700 font-medium">
                          {alarm.status === 'unconfirmed' ? '机械点检班已接单' : alarm.status === 'processing' ? '机械点检处处理中' : '设备保障班待确认'} <ChevronRight className="inline-block w-3 h-3 ml-0.5 -mt-0.5" />
                        </span>
                     </div>
                  </div>
                </div>
              )) : (
                <div className="text-center py-8 text-sm text-zinc-500">
                  当前暂无重点异常
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
