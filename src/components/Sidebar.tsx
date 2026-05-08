import { MonitorDot, Factory } from 'lucide-react';
import { cn } from '../lib/utils';

export function Sidebar() {
  const menus = [
    { icon: <MonitorDot className="w-5 h-5" />, label: '设备监控', active: true },
  ];

  return (
    <aside className="w-20 bg-white border-r border-zinc-200 flex flex-col items-center py-6 gap-8 z-10 shrink-0">
      <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
        <Factory className="w-6 h-6" />
      </div>
      <nav className="flex-1 flex flex-col gap-4 w-full px-2">
        {menus.map((item, idx) => (
          <button
            key={idx}
            className={cn(
              "flex flex-col items-center justify-center py-3 rounded-lg gap-1.5 transition-all text-blue-600 bg-blue-50"
            )}
          >
            {item.icon}
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}
