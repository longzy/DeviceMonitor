import React, { useState, useRef, useEffect } from 'react';
import { useDeviceStore } from '../../device/stores/device.store';
import { DeviceData, SensorPoint } from '@/src/shared/types';
import { Plus, Settings2, GripHorizontal, ImageIcon, Save, Trash2, Pencil, ChevronDown } from 'lucide-react';
import { cn } from '@/src/shared/utils/utils';

export function SensorManagementPage() {
  const { devices, activeDeviceId, setActiveDevice, updateDevice } = useDeviceStore();
  const device = devices.find(d => d.id === activeDeviceId) || devices[0];
  const onSwitchDevice = setActiveDevice;
  const onSave = updateDevice;
  
  if (!device) return null;

  const [sensors, setSensors] = useState(device.sensors || []);
  const [selectedSensorId, setSelectedSensorId] = useState<string | null>(null);
  const [isPlacing, setIsPlacing] = useState(false);
  const [editingSensorId, setEditingSensorId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editLabel, setEditLabel] = useState('');
  const [imageUrl, setImageUrl] = useState(device.imageUrl || "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200&h=800");
  const [isEditingImage, setIsEditingImage] = useState(false);
  const [editImageUrl, setEditImageUrl] = useState('');
  
  const imageRef = useRef<HTMLImageElement>(null);
  
  useEffect(() => {
    setSensors(device.sensors);
    setImageUrl(device.imageUrl || "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200&h=800");
    setSelectedSensorId(null);
  }, [device.id, device.sensors, device.imageUrl]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isPlacing) {
        setIsPlacing(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlacing]);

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
          { id: 'ch1', name: '振动波形', status: 'normal', value: 0, unit: '', history: [] }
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
                setEditLabel(sensor.label || '');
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
                  <div className="flex flex-col gap-1.5 w-full bg-white p-2 rounded-md shadow-sm border border-blue-200" onClick={e => e.stopPropagation()}>
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] text-zinc-500 font-medium">测点名称</label>
                      <input
                        autoFocus
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            setSensors(sensors.map(s => s.id === sensor.id ? { ...s, name: editName.trim() || s.name, label: editLabel.trim() } : s));
                            setEditingSensorId(null);
                          }
                        }}
                        className="text-sm font-medium text-zinc-900 bg-white border border-zinc-200 rounded px-1.5 py-0.5 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300 w-full"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] text-zinc-500 font-medium">子标签 (可选)</label>
                      <input
                        value={editLabel}
                        onChange={(e) => setEditLabel(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            setSensors(sensors.map(s => s.id === sensor.id ? { ...s, name: editName.trim() || s.name, label: editLabel.trim() } : s));
                            setEditingSensorId(null);
                          }
                        }}
                        className="text-xs text-zinc-600 bg-white border border-zinc-200 rounded px-1.5 py-0.5 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300 w-full"
                      />
                    </div>
                    <div className="flex items-center gap-1.5 mt-1 justify-end">
                      <button 
                        onClick={() => setEditingSensorId(null)}
                        className="text-xs text-zinc-500 hover:text-zinc-700 px-2 py-1 rounded-md hover:bg-zinc-100 transition-colors"
                      >
                        取消
                      </button>
                      <button 
                        onClick={() => {
                          setSensors(sensors.map(s => s.id === sensor.id ? { ...s, name: editName.trim() || s.name, label: editLabel.trim() } : s));
                          setEditingSensorId(null);
                        }}
                        className="text-xs text-white bg-blue-600 hover:bg-blue-700 px-2 py-1 rounded-md transition-colors"
                      >
                        确定
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <span className="text-sm font-medium text-zinc-700 truncate" title="双击编辑">{sensor.name}</span>
                    <span className="text-[10px] text-zinc-400 truncate">{sensor.label || '-'}</span>
                  </>
                )}
              </div>
              {editingSensorId !== sensor.id && (
                <div className="flex items-center gap-1 shrink-0">
                  <button 
                    onClick={(e) => { 
                      e.stopPropagation(); 
                      setEditingSensorId(sensor.id);
                      setEditName(sensor.name);
                      setEditLabel(sensor.label || '');
                    }}
                    className="p-1 text-zinc-400 hover:text-blue-600 rounded"
                    title="编辑测点"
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
              )}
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
          <div className="flex items-center gap-2 flex-1 max-w-[500px]">
            <ImageIcon className="w-4 h-4 text-zinc-500 shrink-0" />
            
            {isEditingImage ? (
              <div className="flex items-center gap-2 flex-1">
                <input
                  type="text"
                  value={editImageUrl}
                  onChange={(e) => setEditImageUrl(e.target.value)}
                  placeholder="输入图像 URL (例如 https://...)"
                  className="flex-1 text-sm bg-white border border-zinc-300 rounded-md px-2 py-1 outline-none focus:ring-2 focus:ring-blue-500/20"
                />
                <button
                  onClick={() => {
                    if (editImageUrl.trim()) {
                      setImageUrl(editImageUrl.trim());
                    }
                    setIsEditingImage(false);
                  }}
                  className="text-xs font-medium text-white bg-zinc-800 hover:bg-zinc-900 px-2 py-1.5 rounded-md transition-colors"
                >
                  确认
                </button>
                <button
                  onClick={() => setIsEditingImage(false)}
                  className="text-xs font-medium text-zinc-600 hover:text-zinc-900 bg-zinc-100 hover:bg-zinc-200 px-2 py-1.5 rounded-md transition-colors"
                >
                  取消
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3 flex-1 w-full overflow-hidden">
                <span className="font-semibold text-zinc-800 shrink-0">底图设备配置</span>
                <span className="text-xs text-zinc-400 truncate max-w-[200px]" title={imageUrl}>{imageUrl}</span>
                <button 
                  onClick={() => {
                    setEditImageUrl(imageUrl);
                    setIsEditingImage(true);
                  }}
                  className="text-xs font-medium text-blue-600 hover:text-blue-800 hover:underline shrink-0"
                >
                  更换底图
                </button>
              </div>
            )}
          </div>
          <button 
            onClick={() => onSave({ ...device, sensors, imageUrl })}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors shrink-0 ml-4"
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
              src={imageUrl} 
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
