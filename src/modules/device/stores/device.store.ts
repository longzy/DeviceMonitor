import { create } from 'zustand';
import type { DeviceData } from '../../../shared/types';
import { DeviceService } from '../services/device.service';

interface DeviceState {
  devices: DeviceData[];
  activeDeviceId: string | null;
  loading: boolean;
  fetchDevices: () => Promise<void>;
  setActiveDevice: (id: string) => void;
  updateDevice: (device: DeviceData) => void;
}

export const useDeviceStore = create<DeviceState>((set) => ({
  devices: [],
  activeDeviceId: null,
  loading: false,
  fetchDevices: async () => {
    set({ loading: true });
    try {
      const devices = await DeviceService.getDeviceList();
      set({ 
        devices, 
        activeDeviceId: devices.length > 0 ? devices[0].id : null,
        loading: false 
      });
    } catch (error) {
      console.error('Failed to fetch devices', error);
      set({ loading: false });
    }
  },
  setActiveDevice: (id) => set({ activeDeviceId: id }),
  updateDevice: (updated) => set((state) => ({
    devices: state.devices.map(d => d.id === updated.id ? updated : d)
  }))
}));
