import { getDeviceMonitorAPI } from '@/src/api/generated';
import { AlarmData } from '@/src/shared/types';

const { getAlarms } = getDeviceMonitorAPI();

export class AlarmService {
  static async getAlarmList(): Promise<AlarmData[]> {
    const res = await getAlarms();
    
    return res.map(alarm => {
      return {
        id: alarm.id || '',
        time: alarm.time || new Date().toISOString(),
        deviceId: alarm.deviceId || '',
        deviceName: alarm.deviceName || 'Unknown',
        workshop: alarm.workshop || '',
        sensorName: alarm.sensorName || '',
        level: alarm.level as any || 'info',
        content: alarm.content || '',
        team: alarm.team || '',
        status: alarm.status as any || 'unconfirmed',
      } as AlarmData;
    });
  }
}
