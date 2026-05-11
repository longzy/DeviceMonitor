import React, { useState } from 'react';
import { SensorPoint } from '@/src/shared/types';
import { cn } from '@/src/shared/utils/utils';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

export function TrendChart({ 
  sensor,
  activeChannelId,
  onSelectChannel
}: { 
  sensor: SensorPoint | null;
  activeChannelId: string | null;
  onSelectChannel: (id: string) => void;
}) {
  const activeChannel = sensor?.channels.find(c => c.id === activeChannelId) || sensor?.channels[0];

  return (
    <div className="bg-white rounded-sm border border-zinc-200 p-4 flex flex-col w-full h-[260px] shrink-0">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-zinc-800 tracking-tight">指标测点趋势</h3>
        {sensor && (
          <div className="flex items-center gap-1.5 bg-zinc-50 p-1 rounded-lg border border-zinc-100">
            {sensor.channels.map(ch => (
              <button
                key={ch.id}
                onClick={() => onSelectChannel(ch.id)}
                className={cn(
                  "px-3 py-1 text-xs rounded-md font-medium transition-all",
                  activeChannelId === ch.id 
                    ? "bg-white text-zinc-900 border border-zinc-200" 
                    : "text-zinc-500 hover:text-zinc-700"
                )}
              >
                {ch.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {!sensor || !activeChannel ? (
        <div className="flex-1 flex flex-col items-center justify-center text-zinc-400">
          <svg className="w-8 h-8 text-zinc-200 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
          </svg>
          <span className="font-medium text-sm">请在 3D 视图中选择一个测点以查看趋势</span>
        </div>
      ) : (
        <div className="flex-1 min-h-[180px] w-full relative">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={activeChannel.history} margin={{ top: 20, right: 10, bottom: 0, left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e4e4e7" />
            <XAxis 
              dataKey="time" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: '#a1a1aa' }} 
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: '#a1a1aa' }}
              domain={['auto', 'auto']}
            />
            <Tooltip 
              contentStyle={{ borderRadius: '8px', border: '1px solid #e4e4e7', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              itemStyle={{ color: '#27272a', fontSize: '12px', fontWeight: 500 }}
              labelStyle={{ color: '#71717a', fontSize: '11px', marginBottom: '4px' }}
            />
            {activeChannel.warningThreshold && (
              <ReferenceLine y={activeChannel.warningThreshold} stroke="#d97706" strokeDasharray="3 3" />
            )}
            {activeChannel.errorThreshold && (
              <ReferenceLine y={activeChannel.errorThreshold} stroke="#dc2626" strokeDasharray="3 3">
              </ReferenceLine>
            )}
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="#2563eb" 
              strokeWidth={2}
              dot={{ r: 4, fill: '#fff', strokeWidth: 2, stroke: '#2563eb' }}
              activeDot={{ r: 6, fill: '#2563eb', stroke: '#fff', strokeWidth: 2 }}
              name={activeChannel.name}
            />
          </LineChart>
        </ResponsiveContainer>
        
        {/* Render threshold labels absolutely to position them over the chart */}
        {activeChannel.warningThreshold && (
             <div className="absolute top-0 right-2 text-[10px] text-amber-600 font-medium bg-amber-50/80 px-2 py-0.5 rounded backdrop-blur">
               预警阈值 {activeChannel.warningThreshold}
             </div>
        )}
        {activeChannel.errorThreshold && (
             <div className="absolute top-6 right-2 text-[10px] text-red-600 font-medium bg-red-50/80 px-2 py-0.5 rounded backdrop-blur">
               报警阈值 {activeChannel.errorThreshold}
             </div>
        )}
      </div>
      )}
    </div>
  );
}
