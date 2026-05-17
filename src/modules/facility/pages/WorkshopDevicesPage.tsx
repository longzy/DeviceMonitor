import React, { useState } from 'react';
import { useDeviceStore } from '@/src/modules/device/stores/device.store';
import { useNavigate } from 'react-router-dom';
import { Power, Settings, AlertTriangle, MonitorDot, Link, Server, Cpu, Wind, Activity, Grid, Image as ImageIcon, Factory, ChevronDown } from 'lucide-react';
import { cn } from '@/src/shared/utils/utils';

export function WorkshopDevicesPage() {
  const { devices, setActiveDevice } = useDeviceStore();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'all' | 'running' | 'offline' | 'error'>('all');
  const [viewMode, setViewMode] = useState<'image' | 'card'>('image');
  const [activeLine, setActiveLine] = useState('1');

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
      <div className="flex items-center justify-between mb-6">
        <div className="flex bg-white border border-zinc-200 rounded-lg p-1 shadow-sm">
          {['1', '2', '3'].map((line) => (
            <button
              key={line}
              onClick={() => setActiveLine(line)}
              className={cn(
                "px-4 py-1.5 text-sm font-medium rounded-md transition-colors flex items-center gap-2",
                activeLine === line 
                  ? "bg-blue-50 text-blue-700 shadow-sm border border-blue-100" 
                  : "text-zinc-500 hover:text-zinc-900 border border-transparent"
              )}
            >
              {activeLine === line && <Factory className="w-4 h-4" />}
              {line}#产线
            </button>
          ))}
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex bg-white border border-zinc-200 rounded-lg p-1 shadow-sm">
            <button
              onClick={() => setViewMode('image')}
              className={cn(
                "p-1.5 rounded-md flex items-center justify-center transition-colors",
                viewMode === 'image' ? "bg-white shadow-[0_1px_3px_rgba(0,0,0,0.1)] text-zinc-900" : "text-zinc-500 hover:text-zinc-700"
              )}
              title="图片视图"
            >
              <ImageIcon className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('card')}
              className={cn(
                "p-1.5 rounded-md flex items-center justify-center transition-colors",
                viewMode === 'card' ? "bg-white shadow-[0_1px_3px_rgba(0,0,0,0.1)] text-zinc-900" : "text-zinc-500 hover:text-zinc-700"
              )}
              title="卡片视图"
            >
              <Grid className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'image' ? (
        <div className="flex-1 min-h-0 bg-white border border-zinc-200 rounded-2xl relative overflow-hidden flex flex-col p-4">
           <div className="w-full flex-1 relative rounded-xl overflow-hidden bg-zinc-900">
             <img src="/images/devices.jpg" className="w-full h-full object-cover opacity-90" alt="车间概览" />
             
             {/* Tag 1: 1#加工中心 (Assuming dev-1 is a valid device ID in your mock data) */}
             <div 
               className="absolute top-[45%] left-[35%] cursor-pointer group flex flex-col items-center"
               onClick={() => handleDeviceClick('dev-1')}
             >
                <div className="px-3 py-2 bg-blue-600/90 text-white rounded-lg shadow-lg backdrop-blur-md text-sm font-medium border border-white/20 transition-transform group-hover:-translate-y-1 flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                  1#加工中心
                </div>
                <div className="h-6 w-[2px] bg-blue-600/50 mt-1" />
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,1)]" />
             </div>

             {/* Tag 2: 2#加工中心 */}
             <div 
               className="absolute top-[55%] left-[60%] cursor-pointer group flex flex-col items-center"
               onClick={() => handleDeviceClick('dev-2')}
             >
                <div className="px-3 py-2 bg-blue-600/90 text-white rounded-lg shadow-lg backdrop-blur-md text-sm font-medium border border-white/20 transition-transform group-hover:-translate-y-1 flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                  </span>
                  2#加工中心 
                  <span className="bg-red-500/20 text-red-100 text-[10px] px-1.5 py-0.5 rounded leading-none ml-1 border border-red-500/40">告警</span>
                </div>
                <div className="h-6 w-[2px] bg-blue-600/50 mt-1" />
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,1)]" />
             </div>
             
           </div>
        </div>
      ) : (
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
      )}
    </div>
  );
}

