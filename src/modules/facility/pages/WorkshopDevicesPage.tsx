import React, { useState } from 'react';
import { useDeviceStore } from '@/src/modules/device/stores/device.store';
import { useNavigate } from 'react-router-dom';
import { Power, Settings, AlertTriangle, MonitorDot, Link, Server, Cpu, Wind, Activity } from 'lucide-react';
import { cn } from '@/src/shared/utils/utils';

export function WorkshopDevicesPage() {
  const { devices, setActiveDevice } = useDeviceStore();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'all' | 'running' | 'offline' | 'error'>('all');

  const filteredDevices = devices.filter(d => {
    if (filter === 'all') return true;
    if (filter === 'running') return d.onlineStatus === 'online' && d.runningStatus === 'running';
    if (filter === 'offline') return d.onlineStatus === 'offline';
    if (filter === 'error') return d.runningStatus === 'error' || d.runningStatus === 'warning';
    return true;
  });

  const handleDeviceClick = (deviceId: string) => {
    setActiveDevice(deviceId);
    navigate('/monitor');
  };

  const getStatusIcon = (device: typeof devices[0]) => {
    if (device.onlineStatus === 'offline') return <Link className="w-5 h-5 text-zinc-400" />;
    if (device.runningStatus === 'error') return <AlertTriangle className="w-5 h-5 text-red-500" />;
    if (device.runningStatus === 'warning') return <Activity className="w-5 h-5 text-amber-500" />;
    return <Power className="w-5 h-5 text-emerald-500" />;
  };

  const getStatusBg = (device: typeof devices[0]) => {
    if (device.onlineStatus === 'offline') return 'bg-zinc-100 text-zinc-600 border-zinc-200';
    if (device.runningStatus === 'error') return 'bg-red-50 text-red-700 border-red-200';
    if (device.runningStatus === 'warning') return 'bg-amber-50 text-amber-700 border-amber-200';
    return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  };

  const getStatusText = (device: typeof devices[0]) => {
    if (device.onlineStatus === 'offline') return '离线';
    if (device.runningStatus === 'error') return '故障';
    if (device.runningStatus === 'warning') return '预警';
    return '运行中';
  };

  return (
    <div className="flex flex-col h-full bg-zinc-50/50 p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 tracking-tight flex items-center gap-2">
            <MonitorDot className="w-6 h-6 text-blue-600" />
            车间设备总览
          </h1>
          <p className="text-zinc-500 text-sm mt-1">动力总成壳体车间的全部设备当前状态与核心指标</p>
        </div>
        
        <div className="flex bg-white border border-zinc-200 rounded-lg p-1 shadow-sm">
          <button
            onClick={() => setFilter('all')}
            className={cn(
              "px-4 py-1.5 text-sm font-medium rounded-md transition-colors",
              filter === 'all' ? "bg-zinc-100 text-zinc-900" : "text-zinc-500 hover:text-zinc-900"
            )}
          >
            全部 ({devices.length})
          </button>
          <button
            onClick={() => setFilter('running')}
            className={cn(
              "px-4 py-1.5 text-sm font-medium rounded-md transition-colors",
              filter === 'running' ? "bg-emerald-50 text-emerald-700" : "text-zinc-500 hover:text-zinc-900"
            )}
          >
            运行 ({devices.filter(d => d.onlineStatus === 'online' && d.runningStatus === 'running').length})
          </button>
          <button
            onClick={() => setFilter('error')}
            className={cn(
              "px-4 py-1.5 text-sm font-medium rounded-md transition-colors",
              filter === 'error' ? "bg-red-50 text-red-700" : "text-zinc-500 hover:text-zinc-900"
            )}
          >
            异常 ({devices.filter(d => d.runningStatus === 'error' || d.runningStatus === 'warning').length})
          </button>
          <button
            onClick={() => setFilter('offline')}
            className={cn(
              "px-4 py-1.5 text-sm font-medium rounded-md transition-colors",
              filter === 'offline' ? "bg-zinc-100 text-zinc-700" : "text-zinc-500 hover:text-zinc-900"
            )}
          >
            离线 ({devices.filter(d => d.onlineStatus === 'offline').length})
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredDevices.map(device => (
          <div 
            key={device.id} 
            className="group bg-white border border-zinc-200 hover:border-blue-300 rounded-xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer relative overflow-hidden"
            onClick={() => handleDeviceClick(device.id)}
          >
            <div className={cn("absolute top-0 right-0 w-16 h-16 transform translate-x-8 -translate-y-8 rounded-full blur-xl opacity-20", 
              device.onlineStatus === 'offline' ? 'bg-zinc-500' :
              device.runningStatus === 'error' ? 'bg-red-500' :
              device.runningStatus === 'warning' ? 'bg-amber-500' : 'bg-emerald-500'
            )} />
            
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center border", getStatusBg(device))}>
                  {device.profile.model.includes('空压机') ? <Wind className="w-5 h-5" /> :
                   device.profile.model.includes('机器人') ? <Activity className="w-5 h-5" /> :
                   device.profile.model.includes('服务器') ? <Server className="w-5 h-5" /> : 
                   <Cpu className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="font-semibold text-zinc-900 leading-tight">{device.name}</h3>
                  <p className="text-xs text-zinc-500 mt-0.5">{device.profile.model}</p>
                </div>
              </div>
              <div className={cn("px-2 py-0.5 rounded-full text-[10px] font-medium border flex items-center gap-1", getStatusBg(device))}>
                <span className={cn("w-1.5 h-1.5 rounded-full", 
                  device.onlineStatus === 'offline' ? 'bg-zinc-400' :
                  device.runningStatus === 'error' ? 'bg-red-500 animate-pulse' :
                  device.runningStatus === 'warning' ? 'bg-amber-500' : 'bg-emerald-500'
                )} />
                {getStatusText(device)}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="bg-zinc-50/50 rounded flex flex-col p-2">
                <span className="text-[10px] text-zinc-500 mb-1">健康度</span>
                <div className="flex items-end gap-1">
                  <span className="text-lg font-semibold text-zinc-800 leading-none">{device.healthScore}</span>
                  <span className="text-xs text-zinc-400 font-medium">/ 100</span>
                </div>
              </div>
              <div className="bg-zinc-50/50 rounded flex flex-col p-2">
                <span className="text-[10px] text-zinc-500 mb-1">测点数量</span>
                <div className="flex items-end gap-1">
                  <span className="text-lg font-semibold text-zinc-800 leading-none">{device.profile.pointCount}</span>
                  <span className="text-xs text-zinc-400 font-medium">个</span>
                </div>
              </div>
            </div>

            <div className="border-t border-zinc-100 pt-4 flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] text-zinc-500 uppercase tracking-wide">责任人</span>
                <span className="text-xs font-medium text-zinc-700">{device.team}</span>
              </div>
              <div className="flex items-center text-xs font-medium text-blue-600 group-hover:text-blue-700 transition-colors">
                进入监控 <span className="ml-1 group-hover:translate-x-0.5 transition-transform">→</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
