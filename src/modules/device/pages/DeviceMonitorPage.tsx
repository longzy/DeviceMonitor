import React, { useState, useEffect } from 'react';
import { DeviceHeader } from '../components/DeviceHeader';
import { VitalCard } from '../components/VitalCard';
import { DeviceVisualizer } from '../components/DeviceVisualizer';
import { SensorMetricsPanel } from '../components/SensorMetricsPanel';
import { TrendChart } from '../components/TrendChart';
import { DeviceData, SensorPoint } from '@/src/shared/types';
import { useDeviceStore } from '../stores/device.store';

export function DeviceMonitorPage() {
  const { devices, activeDeviceId, setActiveDevice, startRealTimeUpdates, stopRealTimeUpdates } = useDeviceStore();
  const device = devices.find(d => d.id === activeDeviceId) || devices[0];
  const [selectedSensorId, setSelectedSensorId] = useState<string | null>(null);
  const [activeChannelId, setActiveChannelId] = useState<string | null>(null);

  useEffect(() => {
    startRealTimeUpdates();
    return () => {
      stopRealTimeUpdates();
    };
  }, [startRealTimeUpdates, stopRealTimeUpdates]);

  useEffect(() => {
    if (selectedSensorId && (!device || !device.sensors.find(s => s.id === selectedSensorId))) {
      setSelectedSensorId(null);
      setActiveChannelId(null);
    }
  }, [device, selectedSensorId]);

  if (!device) return null;

  const activeSensor = device.sensors.find(s => s.id === selectedSensorId) || null;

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

  return (
    <>
      <DeviceHeader 
        device={device} 
        devices={devices}
        onSwitchDevice={setActiveDevice}
      />
      
      <div className="flex gap-4 overflow-x-auto pb-1 shrink-0 scrollbar-hide">
         {device.vitals.map(vital => (
           <VitalCard key={vital.id} vital={vital} />
         ))}
      </div>

      <div className="flex gap-4 flex-1">
         <div className="flex flex-col gap-4 flex-1">
           <DeviceVisualizer 
             device={device} 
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
  );
}
