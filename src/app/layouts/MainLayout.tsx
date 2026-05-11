import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { TopHeader } from './components/TopHeader';
import { useAuthStore } from '@/src/modules/auth/stores/auth.store';
import { useDeviceStore } from '@/src/modules/device/stores/device.store';

export function MainLayout() {
  const location = useLocation();
  const activeMenu = location.pathname.substring(1) || 'monitor';
  const { logout } = useAuthStore();
  const { devices, activeDeviceId } = useDeviceStore();
  const activeDevice = devices.find(d => d.id === activeDeviceId) || devices[0];
  const deviceName = activeDevice?.name || '';

  return (
    <div className="flex h-screen w-full bg-zinc-50 overflow-hidden font-sans text-zinc-900 leading-relaxed selection:bg-blue-100 selection:text-blue-900">
      <Sidebar activeMenu={activeMenu} />
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <TopHeader 
          deviceName={deviceName} 
          activeMenu={activeMenu} 
          onLogout={logout}
        />
        
        <main className="flex-1 overflow-auto p-4 flex flex-col gap-4 w-full h-full bg-zinc-50 border-t border-zinc-100 shadow-inner">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
