import { create } from 'zustand';
import type { AlarmData } from '../../../shared/types';
import { AlarmService } from '../services/alarm.service';

interface AlarmState {
  alarms: AlarmData[];
  loading: boolean;
  fetchAlarms: () => Promise<void>;
}

export const useAlarmStore = create<AlarmState>((set) => ({
  alarms: [],
  loading: false,
  fetchAlarms: async () => {
    set({ loading: true });
    try {
      const alarms = await AlarmService.getAlarmList();
      set({ alarms, loading: false });
    } catch (error) {
      console.error('Failed to fetch alarms', error);
      set({ loading: false });
    }
  }
}));
