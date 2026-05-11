import { getDeviceMonitorAPI } from '@/src/api/generated';
import { DeviceData } from '@/src/shared/types';

const { getDevices, getDeviceById } = getDeviceMonitorAPI();

export class DeviceService {
  static async getDeviceList(): Promise<DeviceData[]> {
    const res = await getDevices();
    
    // DTO Conversion / Data cleaning
    return res.map(device => {
      // In a real app we might convert some fields here
      // For now we just ensure default values and type casting
      return {
        id: device.id,
        name: device.name,
        location: device.location || '',
        healthScore: device.healthScore || 100,
        onlineStatus: device.onlineStatus as 'online' | 'offline',
        runningStatus: device.runningStatus || '运行中',
        team: device.team || '',
        vitals: device.vitals?.map(v => ({
          ...v,
          // ensure iconType matches
          iconType: v.iconType as any || 'power'
        })) || [],
        sensors: device.sensors?.map(s => ({
          ...s,
          status: s.status as any || 'normal',
          channels: s.channels?.map(c => ({
            ...c,
            status: c.status as any || 'normal',
            history: c.history || []
          })) || []
        })) || [],
        profile: {
          model: device.profile?.model || 'Unknown',
          installDate: device.profile?.installDate || '',
          workshop: device.profile?.workshop || '',
          sensorCount: device.profile?.sensorCount || 0,
          pointCount: device.profile?.pointCount || 0,
          anomalies30d: device.profile?.anomalies30d || 0,
        }
      } as DeviceData;
    });
  }

  static async getDevice(id: string): Promise<DeviceData | null> {
    try {
      const device = await getDeviceById(id);
      return {
        ...device,
        onlineStatus: device.onlineStatus as 'online' | 'offline',
        profile: {
          model: device.profile?.model || 'Unknown',
          installDate: device.profile?.installDate || '',
          workshop: device.profile?.workshop || '',
          sensorCount: device.profile?.sensorCount || 0,
          pointCount: device.profile?.pointCount || 0,
          anomalies30d: device.profile?.anomalies30d || 0,
        }
      } as DeviceData;
    } catch {
      return null;
    }
  }
}
