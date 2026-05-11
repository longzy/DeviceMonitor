/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopHeader } from './components/TopHeader';
import { DeviceHeader } from './components/DeviceHeader';
import { VitalCard } from './components/VitalCard';
import { DeviceVisualizer } from './components/DeviceVisualizer';
import { SensorMetricsPanel } from './components/SensorMetricsPanel';
import { TrendChart } from './components/TrendChart';
import { SensorManagement } from './components/SensorManagement';
import { AlarmManagement } from './components/AlarmManagement';
import { Login } from './components/Login';
import { mockDevices, mockAlarms } from './data';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeMenu, setActiveMenu] = useState(() => {
    const hash = window.location.hash.replace('#', '');
    return ['monitor', 'alarms', 'sensors'].includes(hash) ? hash : 'monitor';
  });
  const [devices, setDevices] = useState(mockDevices);
  const [alarms, setAlarms] = useState(mockAlarms);
  const [activeDeviceId, setActiveDeviceId] = useState(devices[0].id);
  const activeDevice = devices.find(d => d.id === activeDeviceId) || devices[0];
  
  const [selectedSensorId, setSelectedSensorId] = useState<string | null>(null);
  const [activeChannelId, setActiveChannelId] = useState<string | null>(null);

  useEffect(() => {
    window.location.hash = activeMenu;
  }, [activeMenu]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (['monitor', 'alarms', 'sensors'].includes(hash)) {
        setActiveMenu(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (selectedSensorId && !activeDevice.sensors.find(s => s.id === selectedSensorId)) {
      setSelectedSensorId(null);
      setActiveChannelId(null);
    }
  }, [activeDevice, selectedSensorId]);

  const activeSensor = activeDevice.sensors.find(s => s.id === selectedSensorId) || null;

  useEffect(() => {
    if (activeSensor) {
      if (!activeSensor.channels.find(c => c.id === activeChannelId)) {
        // default to worst status or first
        const primary = activeSensor.channels.find(c => c.status === 'error') 
          || activeSensor.channels.find(c => c.status === 'warning') 
          || activeSensor.channels[0];
        if (primary) {
          setActiveChannelId(primary.id);
        }
      }
    }
  }, [activeSensor, activeChannelId]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!activeSensor || !activeSensor.channels.length || !activeChannelId) return;

      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        e.preventDefault();
        const currentIndex = activeSensor.channels.findIndex(c => c.id === activeChannelId);
        if (currentIndex === -1) return;

        let nextIndex = currentIndex;
        if (e.key === 'ArrowUp') {
          nextIndex = (currentIndex - 1 + activeSensor.channels.length) % activeSensor.channels.length;
        } else if (e.key === 'ArrowDown') {
          nextIndex = (currentIndex + 1) % activeSensor.channels.length;
        }

        setActiveChannelId(activeSensor.channels[nextIndex].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSensor, activeChannelId]);

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="flex h-screen w-full bg-zinc-50 overflow-hidden font-sans text-zinc-900 leading-relaxed selection:bg-blue-100 selection:text-blue-900">
      <Sidebar activeMenu={activeMenu} onMenuChange={setActiveMenu} />
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <TopHeader 
          deviceName={activeDevice.name} 
          activeMenu={activeMenu} 
          onLogout={() => setIsLoggedIn(false)}
        />
        
        <main className="flex-1 overflow-auto p-4 flex flex-col gap-4 w-full h-full bg-zinc-50 border-t border-zinc-100 shadow-inner">
          {activeMenu === 'monitor' ? (
            <>
              <DeviceHeader 
                device={activeDevice} 
                devices={devices}
                onSwitchDevice={(id) => setActiveDeviceId(id)}
              />
              
              <div className="flex gap-4 overflow-x-auto pb-1 shrink-0 scrollbar-hide">
                 {activeDevice.vitals.map(vital => (
                   <VitalCard key={vital.id} vital={vital} />
                 ))}
              </div>

              <div className="flex gap-4 flex-1">
                 <div className="flex flex-col gap-4 flex-1">
                   <DeviceVisualizer 
                     device={activeDevice} 
                     selectedSensor={activeSensor}
                     onSelectSensor={(s) => setSelectedSensorId(s ? s.id : null)}
                     activeChannelId={activeChannelId}
                     onSelectChannel={(id) => setActiveChannelId(id)}
                   />
                   <TrendChart 
                     sensor={activeSensor} 
                     activeChannelId={activeChannelId} 
                     onSelectChannel={(id) => setActiveChannelId(id)} 
                   />
                 </div>
                 <SensorMetricsPanel 
                   sensor={activeSensor} 
                   activeChannelId={activeChannelId} 
                 />
              </div>
            </>
          ) : activeMenu === 'alarms' ? (
            <AlarmManagement alarms={alarms} devices={devices} />
          ) : activeMenu === 'sensors' ? (
            <SensorManagement 
              device={activeDevice} 
              devices={devices}
              onSwitchDevice={(id) => setActiveDeviceId(id)}
              onSave={(updated) => {
                setDevices(devices.map(d => d.id === updated.id ? updated : d));
              }}
            />
          ) : null}
        </main>
      </div>
    </div>
  );
}
