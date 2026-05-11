import React, { useState, useMemo } from 'react';
import { Search, Calendar, ChevronDown, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { AlarmData, DeviceData } from '@/src/shared/types';
import { cn } from '@/src/shared/utils/utils';
import { useAlarmStore } from '../stores/alarm.store';
import { useDeviceStore } from '../../device/stores/device.store';

export function AlarmManagementPage() {
  const { alarms } = useAlarmStore();
  const { devices } = useDeviceStore();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [workshopFilter, setWorkshopFilter] = useState('');
  const [deviceFilter, setDeviceFilter] = useState('');
  const [levelFilter, setLevelFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredAlarms = useMemo(() => {
    let result = alarms;
    
    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      result = result.filter(a => 
        a.deviceName.toLowerCase().includes(lower) || 
        a.sensorName.toLowerCase().includes(lower) || 
        a.content.toLowerCase().includes(lower)
      );
    }

    if (workshopFilter) {
      result = result.filter(a => a.workshop === workshopFilter);
    }

    if (deviceFilter) {
      result = result.filter(a => a.deviceId === deviceFilter);
    }
    
    if (levelFilter === 'error') {
      result = result.filter(a => a.level === 'error');
    } else if (levelFilter === 'warning') {
      result = result.filter(a => a.level === 'warning');
    }

    if (statusFilter !== 'all') {
      result = result.filter(a => a.status === statusFilter);
    }

    return result;
  }, [alarms, searchTerm, workshopFilter, deviceFilter, levelFilter, statusFilter]);

  const workshops = Array.from(new Set(alarms.map(a => a.workshop).filter(Boolean)));

  const errorCount = alarms.filter(a => a.level === 'error').length;
  const warningCount = alarms.filter(a => a.level === 'warning').length;
  const unconfirmedCount = alarms.filter(a => a.status === 'unconfirmed').length;
  const processingCount = alarms.filter(a => a.status === 'processing').length;
  const recoveredCount = alarms.filter(a => a.status === 'recovered').length;

  return (
    <div className="flex flex-col h-full gap-4 relative">
      {/* Top Summary */}
      <div className="bg-white p-4 rounded-xl border border-zinc-200 flex items-center justify-between">
        <div className="flex-1 flex items-center h-full px-4 divide-x divide-zinc-100">
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              <span className="text-xs text-zinc-500">当前报警</span>
            </div>
            <span className="text-2xl font-bold text-zinc-900">{errorCount}</span>
          </div>
          
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full bg-amber-500" />
              <span className="text-xs text-zinc-500">预警</span>
            </div>
            <span className="text-2xl font-bold text-zinc-900">{warningCount}</span>
          </div>
          
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full bg-blue-500" />
              <span className="text-xs text-zinc-500">待确认</span>
            </div>
            <span className="text-2xl font-bold text-zinc-900">{unconfirmedCount}</span>
          </div>
          
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full bg-orange-500" />
              <span className="text-xs text-zinc-500">处置中</span>
            </div>
            <span className="text-2xl font-bold text-zinc-900">{processingCount}</span>
          </div>
          
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-xs text-zinc-500">已恢复</span>
            </div>
            <span className="text-2xl font-bold text-zinc-900">{recoveredCount}</span>
          </div>
          
          <div className="flex-1 flex flex-col items-center justify-center border-none">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs text-zinc-500">平均响应</span>
            </div>
            <span className="text-2xl font-bold text-zinc-900">8 <span className="text-sm font-normal text-zinc-500">分钟</span></span>
          </div>
        </div>
      </div>

      {/* Main List */}
      <div className="bg-white flex-1 rounded-xl border border-zinc-200 flex flex-col overflow-hidden">
        <div className="p-4 border-b border-zinc-100">
          <h2 className="text-lg font-bold text-zinc-800 mb-4">报警列表</h2>
          
          <div className="flex items-center gap-3">
            <div className="relative flex-1 max-w-xs">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-zinc-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-9 pr-3 py-2 border border-zinc-200 rounded-md text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-zinc-50"
                placeholder="测点 / 报警内容"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="relative w-36 shrink-0">
              <select 
                className="appearance-none block w-full pl-3 pr-8 py-2 border border-zinc-200 rounded-md text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-white cursor-pointer"
                value={workshopFilter}
                onChange={e => setWorkshopFilter(e.target.value)}
              >
                <option value="">全部车间</option>
                {workshops.map(w => <option key={w} value={w}>{w}</option>)}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <ChevronDown className="w-4 h-4 text-zinc-400" />
              </div>
            </div>

            <div className="relative w-36 shrink-0">
              <select 
                className="appearance-none block w-full pl-3 pr-8 py-2 border border-zinc-200 rounded-md text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-white cursor-pointer"
                value={deviceFilter}
                onChange={e => setDeviceFilter(e.target.value)}
              >
                <option value="">全部设备</option>
                {devices.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <ChevronDown className="w-4 h-4 text-zinc-400" />
              </div>
            </div>
            
            <div className="relative w-32">
              <select 
                className="appearance-none block w-full pl-3 pr-8 py-2 border border-zinc-200 rounded-md text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-white cursor-pointer"
                value={levelFilter}
                onChange={e => setLevelFilter(e.target.value)}
              >
                <option value="">全部等级</option>
                <option value="error">报警</option>
                <option value="warning">预警</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <ChevronDown className="w-4 h-4 text-zinc-400" />
              </div>
            </div>
            
            <div className="flex items-center bg-zinc-50 p-1 flex-1 max-w-[fit-content] rounded-md border border-zinc-200">
              <button 
                onClick={() => setStatusFilter('all')}
                className={cn('px-4 py-1 rounded text-sm transition-colors', statusFilter === 'all' ? 'bg-white text-blue-600 border border-zinc-200' : 'text-zinc-600 border border-transparent')}
              >
                全部
              </button>
              <button 
                onClick={() => setStatusFilter('unconfirmed')}
                className={cn('px-4 py-1 rounded text-sm transition-colors', statusFilter === 'unconfirmed' ? 'bg-white text-blue-600 border border-zinc-200' : 'text-zinc-600 border border-transparent')}
              >
                待确认
              </button>
              <button 
                onClick={() => setStatusFilter('processing')}
                className={cn('px-4 py-1 rounded text-sm transition-colors', statusFilter === 'processing' ? 'bg-white text-blue-600 border border-zinc-200' : 'text-zinc-600 border border-transparent')}
              >
                处置中
              </button>
              <button 
                onClick={() => setStatusFilter('recovered')}
                className={cn('px-4 py-1 rounded text-sm transition-colors', statusFilter === 'recovered' ? 'bg-white text-blue-600 border border-zinc-200' : 'text-zinc-600 border border-transparent')}
              >
                已恢复
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          <table className="w-full text-left border-collapse min-w-max">
            <thead className="sticky top-0 bg-white border-b border-zinc-100 z-10">
              <tr>
                <th className="py-3 px-4 text-xs font-medium text-zinc-500 w-12"><div className="w-3 h-3 rounded-full border border-zinc-300"></div></th>
                <th className="py-3 px-4 text-xs font-medium text-zinc-500">报警时间</th>
                <th className="py-3 px-4 text-xs font-medium text-zinc-500">设备名称</th>
                <th className="py-3 px-4 text-xs font-medium text-zinc-500">所在车间</th>
                <th className="py-3 px-4 text-xs font-medium text-zinc-500">测点</th>
                <th className="py-3 px-4 text-xs font-medium text-zinc-500">等级</th>
                <th className="py-3 px-4 text-xs font-medium text-zinc-500">报警内容</th>
                <th className="py-3 px-4 text-xs font-medium text-zinc-500">责任班组</th>
                <th className="py-3 px-4 text-xs font-medium text-zinc-500">处置状态</th>
                <th className="py-3 px-4 text-xs font-medium text-zinc-500 text-right pr-6">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {filteredAlarms.map((alarm, idx) => (
                <tr key={alarm.id} className="hover:bg-zinc-50/50 transition-colors group">
                  <td className="py-3 px-4">
                    <div className={cn("w-2 h-2 rounded-full", alarm.level === 'error' ? (alarm.status === 'unconfirmed' ? 'bg-blue-500' : 'bg-transparent border border-zinc-300') : 'bg-transparent border border-zinc-300')} />
                  </td>
                  <td className="py-3 px-4 text-sm text-zinc-600">{alarm.time}</td>
                  <td className="py-3 px-4 text-sm font-semibold text-zinc-800">{alarm.deviceName}</td>
                  <td className="py-3 px-4 text-sm text-zinc-600">{alarm.workshop}</td>
                  <td className="py-3 px-4 text-sm text-zinc-600">{alarm.sensorName}</td>
                  <td className="py-3 px-4">
                    <span className={cn(
                      "px-2 py-0.5 rounded text-xs font-medium border",
                      alarm.level === 'error' ? "bg-red-50 text-red-600 border-red-200" : "bg-amber-50 text-amber-600 border-amber-200"
                    )}>
                      {alarm.level === 'error' ? '报警' : '预警'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-zinc-700">{alarm.content}</td>
                  <td className="py-3 px-4 text-sm text-zinc-600">{alarm.team}</td>
                  <td className="py-3 px-4">
                    <button className={cn(
                      "px-3 py-1 rounded text-xs font-medium border transition-colors",
                      alarm.status === 'processing' ? 'bg-orange-50 text-orange-600 border-orange-200' :
                      alarm.status === 'unconfirmed' ? 'bg-blue-50 text-blue-600 border-blue-200' :
                      alarm.status === 'assigned' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' :
                      'bg-purple-50 text-purple-600 border-purple-200'
                    )}>
                      {alarm.status === 'processing' ? '处置中' :
                       alarm.status === 'unconfirmed' ? '待确认' :
                       alarm.status === 'assigned' ? '已接单' : '现场确认'}
                    </button>
                  </td>
                  <td className="py-3 px-4 text-right pr-6">
                    <button className="text-blue-600 text-sm font-medium hover:underline">查看</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredAlarms.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-zinc-500">
              <CheckCircle2 className="w-12 h-12 mb-4 text-zinc-300" />
              <p>暂无符合条件的告警</p>
            </div>
          )}
        </div>
        
        {/* Pagination mock */}
        <div className="p-4 border-t border-zinc-100 flex items-center justify-between text-sm text-zinc-500">
          <div className="flex items-center gap-4">
            <span>共 {filteredAlarms.length} 条</span>
            <div className="relative">
              <select className="appearance-none block w-full pl-3 pr-8 py-1.5 border border-zinc-200 rounded text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-white">
                <option value="6">6 条/页</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <ChevronDown className="w-4 h-4 text-zinc-400" />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-8 h-8 flex items-center justify-center border border-zinc-200 rounded hover:bg-zinc-50 text-zinc-400 bg-white">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="w-8 h-8 flex items-center justify-center border border-blue-500 rounded bg-blue-50 text-blue-600 font-medium">
              1
            </button>
            <button className="w-8 h-8 flex items-center justify-center border border-zinc-200 rounded hover:bg-zinc-50 text-zinc-600 bg-white">
              2
            </button>
            <button className="w-8 h-8 flex items-center justify-center border border-zinc-200 rounded hover:bg-zinc-50 text-zinc-600 bg-white">
              3
            </button>
            <button className="w-8 h-8 flex items-center justify-center border border-zinc-200 rounded hover:bg-zinc-50 text-zinc-400 bg-white">
              <ChevronRight className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2 ml-4">
              <span>前往</span>
              <input type="text" className="w-10 rounded border border-zinc-200 text-center py-1 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" defaultValue="1" />
              <span>页</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
