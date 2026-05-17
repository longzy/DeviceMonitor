/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { ProductionLinePage } from '@/src/modules/facility/pages/ProductionLinePage';
import { WorkshopDevicesPage } from '@/src/modules/facility/pages/WorkshopDevicesPage';
import { DeviceMonitorPage } from '@/src/modules/device/pages/DeviceMonitorPage';
import { SensorManagementPage } from '@/src/modules/sensor/pages/SensorManagementPage';
import { AlarmManagementPage } from '@/src/modules/alarm/pages/AlarmManagementPage';
import { Login } from '@/src/modules/auth/pages/LoginPage';
import { useAuthStore } from '@/src/modules/auth/stores/auth.store';
import { useDeviceStore } from '@/src/modules/device/stores/device.store';
import { useAlarmStore } from '@/src/modules/alarm/stores/alarm.store';

export default function App() {
  const { isLoggedIn, logout } = useAuthStore();
  const { devices, activeDeviceId, loading: loadingDevices, fetchDevices } = useDeviceStore();
  const { fetchAlarms } = useAlarmStore();

  useEffect(() => {
    if (isLoggedIn) {
      fetchDevices();
      fetchAlarms();
    }
  }, [isLoggedIn, fetchDevices, fetchAlarms]);

  if (!isLoggedIn) {
    return <Login />;
  }

  if (loadingDevices || !devices.length) {
    return <div className="flex h-screen w-full items-center justify-center text-zinc-500">Loading data...</div>;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/line" replace />} />
          <Route path="line" element={<ProductionLinePage />} />
          <Route path="workshop-devices" element={<WorkshopDevicesPage />} />
          <Route path="monitor" element={<DeviceMonitorPage />} />
          <Route path="alarms" element={<AlarmManagementPage />} />
          <Route path="sensors" element={<SensorManagementPage />} />
          <Route path="*" element={<Navigate to="/line" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
