import React, { useState, useRef, useEffect } from 'react';
import { RefreshCw, Clock, LogOut, User, Home, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function TopHeader({ 
  deviceName,
  activeMenu,
  onLogout
}: { 
  deviceName: string;
  activeMenu: string;
  onLogout: () => void;
}) {
  const navigate = useNavigate();
  // Use a fixed time for demo 
  const now = new Date().toLocaleTimeString('zh-CN', { hour12: false });
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  const menuMap: Record<string, string> = {
    monitor: '设备监控',
    alarms: '告警管理',
    sensors: '测点管理'
  };

  return (
    <header className="relative h-14 bg-white border-b border-zinc-200 flex items-center justify-between px-6 z-50 shrink-0">
      <div className="flex items-center gap-3">
        <h1 className="text-base font-semibold text-zinc-800">设备健康监控平台</h1>
        <div className="w-px h-4 bg-zinc-300 mx-1" />
        <div className="flex items-center text-sm">
          {activeMenu === 'monitor' ? (
            <div className="flex items-center gap-2 text-zinc-500">
              <button onClick={() => navigate('/line')} className="hover:text-zinc-900 flex items-center gap-1 transition-colors">
                <Home className="w-3.5 h-3.5" /> 产线总览
              </button>
              <ChevronRight className="w-3.5 h-3.5" />
              <button onClick={() => navigate('/workshop-devices')} className="hover:text-zinc-900 transition-colors">
                车间设备总览
              </button>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-blue-600 font-medium">{deviceName}</span>
            </div>
          ) : activeMenu === 'workshop-devices' ? (
            <div className="flex items-center gap-2 text-zinc-500">
              <button onClick={() => navigate('/line')} className="hover:text-zinc-900 flex items-center gap-1 transition-colors">
                <Home className="w-3.5 h-3.5" /> 产线总览
              </button>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-blue-600 font-medium">车间设备总览</span>
            </div>
          ) : (
            <span className="text-zinc-500">{menuMap[activeMenu] || '产线总览'}</span>
          )}
        </div>
      </div>
      
      <div className="flex items-center gap-4 text-xs">
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-50 text-zinc-600 rounded-sm border border-zinc-200">
          <Clock className="w-3.5 h-3.5 text-zinc-400" />
          <span className="font-mono">{now}</span>
        </div>
        <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white text-zinc-700 border border-zinc-200 rounded-sm hover:bg-zinc-50 transition-colors font-medium">
          <RefreshCw className="w-3.5 h-3.5" />
          <span>刷新</span>
        </button>
        <div className="w-px h-4 bg-zinc-300 mx-2" />
        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-2 hover:bg-zinc-50 p-1 pr-2 rounded-md transition-colors"
          >
            <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center border border-blue-200">
              <User className="w-4 h-4" />
            </div>
            <span className="font-medium text-zinc-700">Admin</span>
          </button>
          
          {showDropdown && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-zinc-200 py-1 z-50">
              <button
                onClick={onLogout}
                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                退出登录
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
