import React, { useMemo } from 'react';
import { SensorPoint } from '@/src/shared/types';
import { cn } from '@/src/shared/utils/utils';
import ReactECharts from 'echarts-for-react';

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

  const option = useMemo(() => {
    if (!activeChannel) return {};
    
    // threshold lines
    const markLines: any[] = [];
    if (activeChannel.warningThreshold) {
      markLines.push({
        yAxis: activeChannel.warningThreshold,
        lineStyle: { type: 'dashed', color: '#d97706' },
        label: { formatter: `预警 ${activeChannel.warningThreshold}`, position: 'insideEndTop', color: '#d97706', fontSize: 10 }
      });
    }
    if (activeChannel.errorThreshold) {
      markLines.push({
        yAxis: activeChannel.errorThreshold,
        lineStyle: { type: 'dashed', color: '#dc2626' },
        label: { formatter: `报警 ${activeChannel.errorThreshold}`, position: 'insideEndTop', color: '#dc2626', fontSize: 10 }
      });
    }

    return {
      grid: {
        top: 25,
        right: 15,
        bottom: 20,
        left: 40,
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'line', lineStyle: { color: '#e4e4e7', width: 2 } },
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        borderColor: '#e4e4e7',
        textStyle: { color: '#27272a', fontSize: 12 },
        padding: [8, 12],
        extraCssText: 'box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1); border-radius: 8px;'
      },
      xAxis: {
        type: 'category',
        data: activeChannel.history.map(item => item.time),
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: '#a1a1aa', fontSize: 10, margin: 12 }
      },
      yAxis: {
        type: 'value',
        scale: true,
        splitLine: {
          lineStyle: { type: 'dashed', color: '#e4e4e7' }
        },
        axisLabel: { color: '#a1a1aa', fontSize: 10 }
      },
      series: [
        {
          name: activeChannel.name,
          type: 'line',
          data: activeChannel.history.map(item => item.value),
          smooth: true,
          symbol: 'circle',
          symbolSize: 6,
          itemStyle: { color: '#2563eb', borderColor: '#fff', borderWidth: 2 },
          lineStyle: { color: '#2563eb', width: 2 },
          animation: true,
          animationDurationUpdate: 500,
          animationEasingUpdate: 'linear',
          markLine: markLines.length > 0 ? {
            symbol: ['none', 'none'],
            data: markLines
          } : undefined
        }
      ]
    };
  }, [activeChannel]);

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
          <ReactECharts 
            option={option} 
            style={{ height: '100%', width: '100%' }} 
            notMerge={false}
            lazyUpdate={true}
          />
        </div>
      )}
    </div>
  );
}
