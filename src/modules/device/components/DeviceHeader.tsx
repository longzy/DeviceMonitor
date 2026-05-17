import React, { useState, useRef, useEffect } from 'react';
import { Server, ChevronDown, CheckCircle2, ChevronRight, Home } from 'lucide-react';
import { DeviceData } from '@/src/shared/types';
import { useNavigate } from 'react-router-dom';

export function DeviceHeader({ 
  device, 
  devices, 
  onSwitchDevice 
}: { 
  device: DeviceData; 
  devices: DeviceData[]; 
  onSwitchDevice: (id: string) => void; 
}) {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="flex flex-col gap-2 shrink-0">
      <div className="bg-white rounded-sm border border-zinc-200 p-4 flex items-center justify-between z-10 shrink-0">
        <div className="flex items-center gap-4 relative" ref={dropdownRef}>
        <div className="w-12 h-12 flex items-center justify-center bg-zinc-50 border border-zinc-200 rounded-lg text-zinc-500">
          <Server className="w-6 h-6" />
        </div>
        
        <div>
          <div 
            className="flex items-center gap-2 cursor-pointer group" 
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-zinc-800 leading-none">{device.name}</h2>
              {device.healthScore < 80 && (
                <span className="border border-red-500 text-red-500 bg-red-50 px-1.5 py-0.5 text-[10px] font-bold rounded-sm">
                  报警 •
                </span>
              )}
            </div>
            <div className="bg-zinc-100 p-1 rounded-sm group-hover:bg-zinc-200 transition-colors">
               <ChevronDown className="w-4 h-4 text-zinc-500" />
            </div>
          </div>
          <div className="text-xs text-zinc-500 mt-1.5 flex items-center gap-2">
            <span>{device.profile.model}</span>
            <span className="w-1 h-1 rounded-full bg-zinc-300"></span>
            <span>ID: {device.id.toUpperCase()}</span>
          </div>
        </div>

        {/* Dropdown menu */}
        {showDropdown && (
          <div className="absolute top-full left-16 mt-2 w-64 bg-white border border-zinc-200 rounded-sm p-2 z-50">
            <div className="px-3 py-2 text-xs font-semibold text-zinc-400 uppercase tracking-wider">切换设备</div>
            {devices.map(d => (
              <button
                key={d.id}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-all flex items-center justify-between ${d.id === device.id ? 'bg-blue-50 text-blue-700 font-medium' : 'hover:bg-zinc-50 text-zinc-700'}`}
                onClick={() => {
                  onSwitchDevice(d.id);
                  setShowDropdown(false);
                }}
              >
                <span>{d.name}</span>
                {d.id === device.id && <CheckCircle2 className="w-4 h-4 text-blue-500" />}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-stretch gap-6">
        <div className="flex flex-col justify-center px-4">
          <span className="text-xs text-zinc-500 mb-1">健康度评价</span>
          <div className="flex items-baseline gap-1">
            <span className={`text-2xl font-bold tracking-tight ${device.healthScore > 80 ? 'text-emerald-500' : 'text-amber-500'}`}>{device.healthScore}</span>
            <span className="text-sm font-medium text-zinc-400">/100</span>
          </div>
        </div>
        
        <div className="w-px bg-zinc-200" />
        
        <div className="flex flex-col justify-center px-4">
          <span className="text-xs text-zinc-500 mb-1.5">通信状态</span>
          <div className="flex items-center gap-2">
            <div className="relative flex h-2.5 w-2.5">
              {device.onlineStatus === 'online' && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>}
              <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${device.onlineStatus === 'online' ? 'bg-emerald-500' : 'bg-zinc-400'}`}></span>
            </div>
            <span className="text-sm font-semibold text-zinc-800">{device.onlineStatus === 'online' ? '在线' : '离线'}</span>
          </div>
        </div>

        <div className="w-px bg-zinc-200" />
        
        <div className="flex flex-col justify-center px-4">
          <span className="text-xs text-zinc-500 mb-1">运行状态</span>
          <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-100">{device.runningStatus}</span>
        </div>
        <div className="w-px bg-zinc-200" />
        
        <div className="flex flex-col justify-center px-4">
          <span className="text-xs text-zinc-500 mb-1">责任班组</span>
          <span className="text-sm font-semibold text-zinc-800">{device.team}</span>
        </div>
      </div>
      </div>
    </div>
  );
}
