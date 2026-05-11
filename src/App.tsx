/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { DeviceMonitor } from './features/monitor/DeviceMonitor';
import { SensorManagement } from './features/sensors/SensorManagement';
import { AlarmManagement } from './features/alarms/AlarmManagement';
import { Login } from './features/auth/Login';
import { mockDevices, mockAlarms } from './data/mockData';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [devices, setDevices] = useState(mockDevices);
  const [alarms] = useState(mockAlarms);
  const [activeDeviceId, setActiveDeviceId] = useState(devices[0].id);
  const activeDevice = devices.find(d => d.id === activeDeviceId) || devices[0];

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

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
