/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { DeviceMonitor } from './features/monitor/DeviceMonitor';
import { SensorManagement } from './features/sensors/SensorManagement';
import { AlarmManagement } from './features/alarms/AlarmManagement';
import { Login } from './features/auth/Login';
import { DeviceService } from './services/device.service';
import { AlarmService } from './services/alarm.service';
import type { DeviceData, AlarmData } from './types';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [devices, setDevices] = useState<DeviceData[]>([]);
  const [alarms, setAlarms] = useState<AlarmData[]>([]);
  const [activeDeviceId, setActiveDeviceId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isLoggedIn) {
      setLoading(true);
      Promise.all([
        DeviceService.getDeviceList(),
        AlarmService.getAlarmList()
      ]).then(([devicesRes, alarmsRes]) => {
        setDevices(devicesRes);
        setAlarms(alarmsRes);
        if (devicesRes.length > 0) {
          setActiveDeviceId(devicesRes[0].id);
        }
      }).finally(() => {
        setLoading(false);
      });
    }
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  if (loading || !devices.length) {
    return <div className="flex h-screen w-full items-center justify-center text-zinc-500">Loading data...</div>;
  }

  const activeDevice = devices.find(d => d.id === activeDeviceId) || devices[0];

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout deviceName={activeDevice.name} onLogout={() => setIsLoggedIn(false)} />}>
          <Route index element={<Navigate to="/monitor" replace />} />
          <Route 
            path="monitor" 
            element={<DeviceMonitor 
              device={activeDevice} 
              devices={devices} 
              onSwitchDevice={(id) => setActiveDeviceId(id)} 
            />} 
          />
          <Route 
            path="alarms" 
            element={<AlarmManagement alarms={alarms} devices={devices} />} 
          />
          <Route 
            path="sensors" 
            element={<SensorManagement 
              device={activeDevice} 
              devices={devices} 
              onSwitchDevice={(id) => setActiveDeviceId(id)} 
              onSave={(updated) => {
                setDevices(devices.map(d => d.id === updated.id ? updated : d));
              }} 
            />} 
          />
          <Route path="*" element={<Navigate to="/monitor" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
