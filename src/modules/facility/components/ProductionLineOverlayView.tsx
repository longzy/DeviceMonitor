import React, { useState } from 'react';
import { ProductionLineInfo } from '@/src/shared/types/facility';
import { cn } from '@/src/shared/utils/utils';
import { PlayCircle, StopCircle, Settings, Plus, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { mockFactories } from '@/src/shared/constants/mockFacilityData';
import { useNavigate } from 'react-router-dom';

interface ProductionLineOverlayViewProps {
  lines: ProductionLineInfo[];
}

// Markers mapping based roughly on the image layout
const MARKERS = [
  { id: '5', name: '动力总成车间', top: '56%', left: '30%', status: 'error', errorMsg: 'Grob-ing 故障' },
];

export function ProductionLineOverlayView({ lines }: ProductionLineOverlayViewProps) {
  const [hoveredMarker, setHoveredMarker] = useState<string | null>(null);
  const navigate = useNavigate();

  // Use the uploaded image
  const backgroundImage = '/images/line.jpg';
  
  return (
    <div className="w-full h-[560px] bg-zinc-900 rounded-xl border border-zinc-200 overflow-hidden relative">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 ease-out"
        style={{ 
          backgroundImage: `url(${backgroundImage})`,
          // Slight scale to allow for a panning effect or just an immersive feel
          transform: 'scale(1.02)'
        }}
      />
      <div className="absolute inset-0 pointer-events-none" />

      {/* Factory Markers */}
      {MARKERS.map((marker) => (
        <div
          key={marker.id}
          className="absolute z-20 cursor-pointer"
          style={{ top: marker.top, left: marker.left, transform: 'translate(-50%, -50%)' }}
          onMouseEnter={() => setHoveredMarker(marker.id)}
          onMouseLeave={() => setHoveredMarker(null)}
          onClick={() => navigate('/workshop-devices')}
        >
          {marker.status === 'error' && marker.errorMsg && (
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-red-500 text-white text-xs font-semibold px-3 py-1.5 rounded whitespace-nowrap z-30">
              {marker.errorMsg}
              <div className="absolute top-full left-1/2 -translate-x-1/2 border-[5px] border-transparent border-t-red-500" />
            </div>
          )}
          <div className="relative group">
            {/* The line pointing down could be simulated if needed, but a simple tag is usually fine */}
            <div className={cn(
              "px-4 py-1.5 rounded border border-white/20 flex items-center justify-center transition-transform duration-300 gap-2 backdrop-blur-md",
              hoveredMarker === marker.id ? "scale-105" : "scale-100",
              marker.status === 'error' ? "bg-blue-600/90 text-white" : // even errors have a base blue card in the image
              marker.color ? marker.color + " text-white" : "bg-blue-600/90 text-white"
            )}>
              <span className="font-medium text-sm whitespace-nowrap">{marker.name}</span>
              {(marker.status === 'error' || marker.status === 'warning') && (
                <span className={cn(
                  "w-1.5 h-1.5 rounded-full",
                  marker.status === 'error' ? "bg-red-400" : "bg-amber-400"
                )} />
              )}
            </div>
            {/* Connector line simulating pointing to a building */}
            <div className="absolute top-full left-1/2 w-0.5 h-8 bg-gradient-to-b from-blue-500/80 to-transparent -translate-x-1/2"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
