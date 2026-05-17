import { MonitorDot, Factory, MapPin, Bell, Component, GitMerge } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/src/shared/utils/utils';

export function Sidebar({ 
  activeMenu, 
}: { 
  activeMenu: string; 
}) {
  const navigate = useNavigate();
  const menus = [
    { id: 'line', icon: <Factory className="w-5 h-5" />, label: '产线总览' },
    { id: 'workshop-devices', icon: <Component className="w-5 h-5" />, label: '车间总览' },
    { id: 'monitor', icon: <MonitorDot className="w-5 h-5" />, label: '设备监控' },
    { id: 'alarms', icon: <Bell className="w-5 h-5" />, label: '告警管理' },
    { id: 'sensors', icon: <MapPin className="w-5 h-5" />, label: '测点管理' },
  ];

  return (
    <aside className="w-20 bg-white border-r border-zinc-200 flex flex-col items-center py-6 gap-8 z-10 shrink-0">
      <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
        <Factory className="w-6 h-6" />
      </div>
      <nav className="flex-1 flex flex-col gap-4 w-full px-2">
        {menus.map((item) => (
          <button
            key={item.id}
            onClick={() => navigate(`/${item.id}`)}
            className={cn(
              "flex flex-col items-center justify-center py-3 rounded-lg gap-1.5 transition-all outline-none",
              activeMenu === item.id 
                ? "text-blue-600 bg-blue-50 font-medium" 
                : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50"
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
