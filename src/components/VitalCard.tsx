import React from 'react';
import { Activity, Power, Settings, Thermometer, Wind, Zap } from 'lucide-react';
import { DeviceVital } from '../types';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts';

const Icons = {
  power: <Zap className="w-4 h-4 text-emerald-600" />,
  speed: <Settings className="w-4 h-4 text-blue-600" />,
  temp: <Thermometer className="w-4 h-4 text-amber-600" />,
  vibration: <Activity className="w-4 h-4 text-purple-600" />,
  current: <Power className="w-4 h-4 text-emerald-600" />,
  pressure: <Wind className="w-4 h-4 text-blue-600" />,
};

const Bgs = {
  power: 'bg-emerald-50 border-emerald-100',
  speed: 'bg-blue-50 border-blue-100',
  temp: 'bg-amber-50 border-amber-100',
  vibration: 'bg-purple-50 border-purple-100',
  current: 'bg-emerald-50 border-emerald-100',
  pressure: 'bg-blue-50 border-blue-100',
};

export const VitalCard: React.FC<{ vital: DeviceVital }> = ({ vital }) => {
  const percent = Math.min(100, Math.max(0, ((vital.value - vital.min) / (vital.max - vital.min)) * 100));
  
  return (
    <div className="bg-white rounded-sm border border-zinc-200 p-4 flex flex-col gap-3 min-w-[180px] flex-1 hover:border-zinc-300 transition-colors">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${Bgs[vital.iconType] || 'bg-zinc-50 border-zinc-100'}`}>
          {Icons[vital.iconType] || <Activity className="w-4 h-4 text-zinc-600" />}
        </div>
        <div className="flex flex-col">
          <span className="text-xs font-medium text-zinc-500">{vital.name}</span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-xl font-bold text-zinc-800 font-mono tracking-tight">{Number(vital.value).toFixed(2)}</span>
            <span className="text-xs font-medium text-zinc-400">{vital.unit}</span>
          </div>
        </div>
      </div>
      
      <div className="mt-2 flex flex-col gap-1 w-full">
        <div className="w-full h-1.5">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart layout="vertical" data={[{ name: 'Progress', value: percent }]} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
              <XAxis type="number" domain={[0, 100]} hide />
              <YAxis type="category" dataKey="name" hide />
              <Bar 
                dataKey="value" 
                fill={percent > 80 ? '#ef4444' : '#10b981'} 
                barSize={6} 
                radius={[3, 3, 3, 3]} 
                background={{ fill: '#e4e4e7', radius: [3, 3, 3, 3] }} 
                isAnimationActive={false}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-between text-[10px] font-medium text-zinc-400 mt-0.5">
          <span>{vital.min}</span>
          <span>{vital.max}</span>
        </div>
      </div>
    </div>
  );
}
