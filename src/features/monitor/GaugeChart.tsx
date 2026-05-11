import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

export function GaugeChart({ 
  value, 
  max, 
  status 
}: { 
  value: number; 
  max: number; 
  status: 'normal' | 'warning' | 'error' | 'offline' 
}) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));
  
  const colors = {
    normal: '#10b981', // emerald-500
    warning: '#f59e0b', // amber-500
    error: '#ef4444', // red-500
    offline: '#a1a1aa', // zinc-400
  };

  const data = [
    { name: 'value', value: percent },
    { name: 'empty', value: 100 - percent }
  ];

  return (
    <div className="relative w-[120px] h-[65px] flex justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="100%"
            startAngle={180}
            endAngle={0}
            innerRadius={40}
            outerRadius={50}
            paddingAngle={0}
            stroke="none"
            dataKey="value"
          >
            <Cell fill={colors[status]} />
            <Cell fill="#f4f4f5" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      
      {/* Needle - rotating around its bottom center */}
      <div 
        className="absolute bottom-[7px] left-1/2 w-1 h-[42px] bg-zinc-800 origin-bottom rounded-full transition-transform duration-1000 ease-out z-10"
        style={{ transform: `translateX(-50%) rotate(${percent * 1.8 - 90}deg)` }}
      />
      
      {/* Center dot */}
      <div className="absolute bottom-[-1px] left-1/2 -translate-x-1/2 w-4 h-4 bg-zinc-800 rounded-full border-2 border-white z-20"></div>
      
      <div className="absolute bottom-0 -left-1 text-[10px] text-zinc-400 font-medium">0</div>
      <div className="absolute bottom-0 -right-1 text-[10px] text-zinc-400 font-medium">{Number(max).toFixed(2)}</div>
    </div>
  );
}
