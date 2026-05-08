import { RefreshCw, Clock } from 'lucide-react';

export function TopHeader({ deviceName }: { deviceName: string }) {
  // Use a fixed time for demo 
  const now = new Date().toLocaleTimeString('zh-CN', { hour12: false });
  
  return (
    <header className="h-14 bg-white border-b border-zinc-200 flex items-center justify-between px-6 z-10 shrink-0">
      <div className="flex items-center gap-3">
        <h1 className="text-base font-semibold text-zinc-800">实时健康监控</h1>
        <div className="w-px h-4 bg-zinc-300 mx-1" />
        <div className="flex items-center text-sm">
          <span className="text-zinc-500">设备级视角</span>
          <span className="mx-2 text-zinc-300">/</span>
          <span className="text-blue-600 font-medium">{deviceName}</span>
        </div>
      </div>
      
      <div className="flex items-center gap-4 text-xs">
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-50 text-zinc-600 rounded-sm border border-zinc-200">
          <Clock className="w-3.5 h-3.5 text-zinc-400" />
          <span className="font-mono">{now}</span>
        </div>
        <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white text-zinc-700 border border-zinc-200 rounded-sm hover:bg-zinc-50 transition-colors font-medium">
          <RefreshCw className="w-3.5 h-3.5" />
          <span>刷新</span>
        </button>
      </div>
    </header>
  );
}
