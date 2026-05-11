import React, { useState, useRef } from 'react';
import { DeviceData, SensorPoint } from '@/src/shared/types';
import { cn } from '@/src/shared/utils/utils';
import { Minus, Plus, ChevronLeft, ChevronRight } from 'lucide-react';

export function DeviceVisualizer({
  device,
  selectedSensor,
  onSelectSensor,
  activeChannelId,
  onSelectChannel
}: {
  device: DeviceData;
  selectedSensor: SensorPoint | null;
  onSelectSensor: (s: SensorPoint | null) => void;
  activeChannelId?: string | null;
  onSelectChannel?: (id: string) => void;
}) {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleZoomIn = () => setScale(s => Math.min(s + 0.25, 3));
  const handleZoomOut = () => setScale(s => Math.max(s - 0.25, 0.5));
  const handleResetZoom = () => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  };

  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (e.deltaY < 0) {
        handleZoomIn();
      } else {
        handleZoomOut();
      }
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX - offset.x, y: e.clientY - offset.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setOffset({
      x: e.clientX - dragStartRef.current.x,
      y: e.clientY - dragStartRef.current.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handlePrevSensor = () => {
    if (!device.sensors.length) return;
    if (!selectedSensor) {
      onSelectSensor(device.sensors[device.sensors.length - 1]);
      return;
    }
    const idx = device.sensors.findIndex(s => s.id === selectedSensor.id);
    const prevIdx = (idx - 1 + device.sensors.length) % device.sensors.length;
    onSelectSensor(device.sensors[prevIdx]);
  };

  const handleNextSensor = () => {
    if (!device.sensors.length) return;
    if (!selectedSensor) {
      onSelectSensor(device.sensors[0]);
      return;
    }
    const idx = device.sensors.findIndex(s => s.id === selectedSensor.id);
    const nextIdx = (idx + 1) % device.sensors.length;
    onSelectSensor(device.sensors[nextIdx]);
  };

  return (
    <div className="bg-white rounded-sm border border-zinc-200 overflow-hidden relative flex-1 min-h-[440px] flex flex-col">
      <div className="flex items-center justify-between p-4 border-b border-zinc-100">
        <h2 className="font-semibold text-zinc-800">设备 3D 视图与测点阵列</h2>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-0.5 p-0.5 bg-zinc-100/80 rounded-lg border border-transparent h-8">
            <button 
              onClick={handlePrevSensor}
              className="p-1 text-zinc-500 hover:text-zinc-800 hover:bg-white rounded-md transition-all hover:shadow-sm aspect-square flex items-center justify-center"
              title="切换上一个测点"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="text-xs font-medium text-zinc-500 min-w-[36px] text-center select-none tabular-nums flex items-center justify-center h-full">
              {selectedSensor ? `${device.sensors.findIndex(s => s.id === selectedSensor.id) + 1} / ${device.sensors.length}` : '-/-'}
            </div>
            <button 
              onClick={handleNextSensor}
              className="p-1 text-zinc-500 hover:text-zinc-800 hover:bg-white rounded-md transition-all hover:shadow-sm aspect-square flex items-center justify-center"
              title="切换下一个测点"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="w-px h-4 bg-zinc-200" />

          <div className="flex items-center gap-0.5 p-0.5 bg-zinc-100/80 rounded-lg border border-transparent h-8">
            <button onClick={handleZoomOut} className="p-1 text-zinc-500 hover:text-zinc-800 hover:bg-white rounded-md transition-all hover:shadow-sm aspect-square flex items-center justify-center" title="缩小"><Minus className="w-4 h-4" /></button>
            <button onClick={handleResetZoom} className="text-[11px] font-medium text-zinc-600 hover:text-zinc-900 cursor-pointer min-w-[36px] text-center select-none tabular-nums transition-colors flex items-center justify-center h-full" title="重置缩放">
              {Math.round(scale * 100)}%
            </button>
            <button onClick={handleZoomIn} className="p-1 text-zinc-500 hover:text-zinc-800 hover:bg-white rounded-md transition-all hover:shadow-sm aspect-square flex items-center justify-center" title="放大"><Plus className="w-4 h-4" /></button>
          </div>
        </div>
      </div>
      
      <div 
        ref={containerRef}
        className="relative flex-1 bg-zinc-50 overflow-hidden" 
        onClick={() => onSelectSensor(null)}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
      >
        {/* Grid pattern background */}
        <div className="absolute inset-0 bg-[radial-gradient(#e4e4e7_1px,transparent_1px)] [background-size:24px_24px] opacity-70 pointer-events-none"></div>

        {/* Scalable & Pannable Container */}
        <div
          className="absolute inset-0 pointer-events-none transition-transform duration-75"
          style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})` }}
        >
          {/* Machine image mock */}
          <div className="absolute inset-0 flex items-center justify-center p-8 pointer-events-none">
             <img 
                src={device.imageUrl || "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200&h=800"} 
                alt="Machine" 
                className="max-w-full max-h-full object-contain mix-blend-multiply opacity-90 rounded-xl pointer-events-none"
                draggable="false"
              />
          </div>

          {/* Sensor Markers */}
          {device.sensors.map((sensor) => {
            const isSelected = sensor.id === selectedSensor?.id;
            const statusConfig = {
              normal: { dot: 'bg-emerald-500', border: 'border-emerald-300 bg-white text-emerald-600', selBorder: 'border-emerald-500 bg-emerald-50 text-emerald-700' },
              warning: { dot: 'bg-amber-500', border: 'border-amber-300 bg-white text-amber-600', selBorder: 'border-amber-500 bg-amber-50 text-amber-700' },
              error: { dot: 'bg-red-500', border: 'border-red-300 bg-white text-red-600', selBorder: 'border-red-500 bg-red-50 text-red-700' },
              offline: { dot: 'bg-zinc-400', border: 'border-zinc-300 bg-white text-zinc-600', selBorder: 'border-zinc-400 bg-zinc-50 text-zinc-700' },
            };
            const conf = statusConfig[sensor.status];

            return (
              <div
                key={sensor.id}
                className={cn(
                  "absolute z-20 group -translate-x-1/2 -translate-y-1/2 transition-all duration-300 pointer-events-auto",
                  selectedSensor ? (isSelected ? "z-30" : "opacity-40 hover:opacity-100 z-10") : "hover:z-30 z-20"
                )}
                style={{ left: `${sensor.position.x}%`, top: `${sensor.position.y}%` }}
              >
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectSensor(isSelected ? null : sensor);
                  }}
                  className={cn(
                    "relative flex items-center justify-center pl-1.5 pr-3 py-1.5 cursor-pointer transition-all duration-300 border rounded-md shadow-sm",
                    isSelected ? 'z-30 shadow-md scale-105 ring-2 ring-blue-500/20' : 'hover:scale-110 hover:shadow-lg',
                    isSelected ? conf.selBorder : conf.border
                  )}
                >
                  {/* Dot */}
                  <div className={cn("absolute -left-1.5 w-3 h-3 rounded-full border-2 border-white", conf.dot)} />
                  <div className="flex flex-col items-start ml-2 text-left">
                    <span className={cn("font-medium text-sm leading-tight tracking-tight", isSelected ? 'text-inherit' : conf.border.split(' ').find(c => c.startsWith('text-')))}>{sensor.name}</span>
                    <span className="text-[10px] text-zinc-500 leading-tight mt-0.5">{sensor.label}</span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Selected Sensor Channels Panel */}
        {selectedSensor && (
          <div 
            className="absolute top-4 left-4 bg-white/60 backdrop-blur-xl rounded-md shadow-lg border border-white/40 w-64 z-30 animate-in fade-in slide-in-from-left-4 duration-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-sm font-semibold text-zinc-800 px-4 py-3 border-b border-zinc-200/50 flex items-center gap-2 bg-white/40">
              传感器 {selectedSensor.name} · {selectedSensor.label}
            </div>
            <div className="flex flex-col bg-transparent">
              {selectedSensor.channels.map((ch, idx) => {
                const isActive = activeChannelId === ch.id;
                return (
                <button 
                  key={ch.id} 
                  onClick={() => onSelectChannel?.(ch.id)}
                  className={cn(
                    "flex items-center justify-between px-4 py-2.5 text-xs text-left transition-colors", 
                    idx !== selectedSensor.channels.length - 1 && "border-b border-zinc-200/50",
                    isActive ? "bg-white/60 shadow-sm" : "hover:bg-white/40"
                  )}
                >
                  <span className={cn("font-medium", isActive ? "text-blue-600" : "text-zinc-600")}>{ch.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-zinc-800 tabular-nums">{Number(ch.value).toFixed(1)} {ch.unit}</span>
                    <div className="flex items-center gap-1.5 min-w-[40px] justify-end shrink-0">
                      <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", ch.status === 'error' ? 'bg-red-500' : ch.status === 'warning' ? 'bg-amber-500' : 'bg-emerald-500')}></span>
                      <span className="text-[10px] text-zinc-500">
                        {ch.status === 'error' ? '报警' : ch.status === 'warning' ? '预警' : '正常'}
                      </span>
                    </div>
                  </div>
                </button>
              );
              })}
            </div>
          </div>
        )}

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur rounded-sm px-3 py-2 flex items-center gap-4 text-xs border border-zinc-200 z-20">
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-emerald-500"></div>正常</div>
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-amber-500"></div>预警</div>
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-red-500"></div>报警</div>
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-zinc-400"></div>离线</div>
        </div>
      </div>
    </div>
  );
}
