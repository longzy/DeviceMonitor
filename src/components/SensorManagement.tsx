import React, { useState, useRef, useEffect } from 'react';
import { DeviceData, SensorPoint } from '../types';
import { Plus, Settings2, GripHorizontal, ImageIcon, Save, Trash2, Pencil, ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';

export function SensorManagement({ 
  device, 
  devices,
  onSwitchDevice,
  onSave 
}: { 
  device: DeviceData; 
  devices: DeviceData[];
  onSwitchDevice: (id: string) => void;
  onSave: (d: DeviceData) => void;
}) {
  const [sensors, setSensors] = useState(device.sensors);
  const [selectedSensorId, setSelectedSensorId] = useState<string | null>(null);
  const [isPlacing, setIsPlacing] = useState(false);
  const [editingSensorId, setEditingSensorId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  
  const imageRef = useRef<HTMLImageElement>(null);
  
  useEffect(() => {
    setSensors(device.sensors);
    setSelectedSensorId(null);
  }, [device.id]);

  const handleImageClick = (e: React.MouseEvent) => {
    if (!isPlacing) return;
    
    if (imageRef.current) {
      const rect = imageRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      
      const newSensor: SensorPoint = {
        id: `sensor-${Date.now()}`,
        name: '新测点',
        label: '前轴侧',
        position: { x, y },
        status: 'normal',
        channels: [
          { id: 'ch1', name: '振动波形', status: 'normal', history: [] }
        ]
      };
      
      setSensors([...sensors, newSensor]);
      setSelectedSensorId(newSensor.id);
      setIsPlacing(false);
    }
  };

  const handleDragEnd = (id: string, x: number, y: number) => {
    setSensors(sensors.map(s => 
      s.id === id ? { ...s, position: { x, y } } : s
    ));
  };

  const handlePointerDown = (e: React.PointerEvent, sensor: SensorPoint) => {
    e.stopPropagation();
    e.preventDefault();
    setSelectedSensorId(sensor.id);

    const img = imageRef.current;
    if (!img) return;

    const onPointerMove = (ev: PointerEvent) => {
      const rect = img.getBoundingClientRect();
      const x = Math.max(0, Math.min(100, ((ev.clientX - rect.left) / rect.width) * 100));
      const y = Math.max(0, Math.min(100, ((ev.clientY - rect.top) / rect.height) * 100));

      setSensors(prev => prev.map(s => s.id === sensor.id ? { ...s, position: { x, y } } : s));
    };

    const onPointerUp = () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
  };

  const handleDelete = (id: string) => {
    setSensors(sensors.filter(s => s.id !== id));
    if (selectedSensorId === id) setSelectedSensorId(null);
  };

  const selectedSensor = sensors.find(s => s.id === selectedSensorId);

  return (
    <div className="flex gap-4 h-full">
      {/* List */}
      <div className="w-[300px] bg-white rounded-sm border border-zinc-200 flex flex-col shrink-0">
        <div className="p-4 border-b border-zinc-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <select 
              value={device.id}
              onChange={(e) => onSwitchDevice(e.target.value)}
              className="font-semibold text-zinc-800 bg-transparent border-none focus:ring-0 cursor-pointer outline-none pl-0 hover:text-blue-600 transition-colors"
            >
              {devices.map(d => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
            <span className="text-zinc-400 text-sm">({sensors.length})</span>
          </div>
          <button 
            onClick={() => setIsPlacing(!isPlacing)}
            className={cn(
              "p-1.5 rounded-md transition-all",
              isPlacing ? "bg-blue-100 text-blue-600" : "bg-zinc-50 text-zinc-600 hover:bg-zinc-100"
            )}
            title="添加测点"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <div className="flex-1 overflow-auto p-2 flex flex-col gap-1">
          {sensors.map(sensor => (
            <div 
              key={sensor.id}
              onClick={() => setSelectedSensorId(sensor.id)}
              onDoubleClick={() => {
                setEditingSensorId(sensor.id);
                setEditName(sensor.name);
              }}
              className={cn(
                "flex items-center justify-between p-2 rounded-md cursor-pointer transition-all border border-transparent",
                selectedSensorId === sensor.id 
                  ? "bg-blue-50/50 border-blue-100" 
                  : "hover:bg-zinc-50"
              )}
            >
              <div className="flex flex-col flex-1 min-w-0 mr-2">
                {editingSensorId === sensor.id ? (
                  <input
                    autoFocus
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    onBlur={() => {
                      if (editName.trim()) {
                        setSensors(sensors.map(s => s.id === sensor.id ? { ...s, name: editName.trim() } : s));
                      }
                      setEditingSensorId(null);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        if (editName.trim()) {
                            setSensors(sensors.map(s => s.id === sensor.id ? { ...s, name: editName.trim() } : s));
                        }
                        setEditingSensorId(null);
                      }
                    }}
                    className="text-sm font-medium text-zinc-900 bg-white border border-blue-300 rounded px-1 py-0.5 outline-none focus:ring-2 focus:ring-blue-500/20 w-full"
                  />
                ) : (
                  <span className="text-sm font-medium text-zinc-700 truncate" title="双击重命名">{sensor.name}</span>
                )}
                <span className="text-[10px] text-zinc-400">{sensor.label}</span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button 
                  onClick={(e) => { 
                    e.stopPropagation(); 
                    setEditingSensorId(sensor.id);
                    setEditName(sensor.name);
                  }}
                  className="p-1 text-zinc-400 hover:text-blue-600 rounded"
                  title="重命名测点"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); handleDelete(sensor.id); }}
                  className="p-1 text-zinc-400 hover:text-red-500 rounded"
                  title="删除测点"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
          {sensors.length === 0 && (
            <div className="text-center p-4 text-xs text-zinc-400">
              暂无测点，点击右上角加号添加
            </div>
          )}
        </div>
      </div>

      {/* Editor & Viewer */}
      <div className="flex-1 bg-white rounded-sm border border-zinc-200 flex flex-col overflow-hidden">
        <div className="p-4 border-b border-zinc-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-zinc-500" />
            <span className="font-semibold text-zinc-800">底图设备配置</span>
          </div>
          <button 
            onClick={() => onSave({ ...device, sensors })}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>保存配置</span>
          </button>
        </div>
        

        <div className="flex-1 bg-zinc-50 relative overflow-hidden flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[radial-gradient(#e4e4e7_1px,transparent_1px)] [background-size:24px_24px] opacity-70"></div>
          
          {isPlacing && (
            <div className="absolute top-4 left-4 bg-blue-600 text-white text-xs px-3 py-1.5 rounded-full shadow-md z-20 animate-pulse">
              点击底图位置放置新测点
            </div>
          )}

          <div className="relative shadow-lg border border-zinc-200 rounded-lg bg-white overflow-hidden max-w-full max-h-full aspect-video">
            <img 
              ref={imageRef}
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200&h=800" 
              alt="Device base"
              className={cn(
                "w-full h-full object-cover",
                isPlacing ? "cursor-crosshair" : ""
              )}
              onClick={handleImageClick}
              draggable={false}
            />

            {sensors.map(sensor => {
              const isSelected = sensor.id === selectedSensorId;
              return (
                <div
                  key={sensor.id}
                  className={cn(
                    "absolute w-6 h-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 cursor-pointer flex items-center justify-center transition-all shadow-sm",
                    isSelected ? "border-blue-500 bg-blue-100 z-20 shadow-md ring-4 ring-blue-500/20" : "border-zinc-400 bg-white/80 hover:scale-110 z-10 hover:border-zinc-500"
                  )}
                  style={{ left: `${sensor.position.x}%`, top: `${sensor.position.y}%` }}
                  onPointerDown={(e) => handlePointerDown(e, sensor)}
                >
                  <div className={cn("w-2 h-2 rounded-full", isSelected ? "bg-blue-600" : "bg-zinc-400")} />
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
