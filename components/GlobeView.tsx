
import React, { useState, useEffect, useRef } from 'react';
import { Crosshair, Globe, Layers, Zap, Info, Map as MapIcon, Maximize2 } from 'lucide-react';

const GlobeView: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<'chlorophyll' | 'co2' | 'oxygen'>('chlorophyll');
  const [coordinates, setCoordinates] = useState({ lat: 30.0444, lng: 31.2357 });
  const [syncStatus, setSyncStatus] = useState<'syncing' | 'locked'>('locked');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // محاكاة تحديث الإحداثيات والبيانات الحية
  useEffect(() => {
    const interval = setInterval(() => {
      setSyncStatus('syncing');
      setCoordinates(prev => ({
        lat: prev.lat + (Math.random() - 0.5) * 0.01,
        lng: prev.lng + (Math.random() - 0.5) * 0.01
      }));
      setTimeout(() => setSyncStatus('locked'), 800);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // رسم شبكة الـ 1/4 درجة على Canvas لمحاكاة الخريطة
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrame: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // رسم خلفية الخريطة (نقاط الشبكة)
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 0.5;
      const step = 20;
      for (let x = 0; x < canvas.width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // رسم "بقع" البيانات (Heatmap Simulation)
      const color = activeLayer === 'chlorophyll' ? '34, 197, 94' : activeLayer === 'co2' ? '239, 68, 68' : '59, 130, 246';
      for (let i = 0; i < 15; i++) {
        const x = (Math.sin(Date.now() / 2000 + i) * 0.5 + 0.5) * canvas.width;
        const y = (Math.cos(Date.now() / 3000 + i) * 0.5 + 0.5) * canvas.height;
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, 100);
        gradient.addColorStop(0, `rgba(${color}, 0.15)`);
        gradient.addColorStop(1, `rgba(${color}, 0)`);
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      // رسم خط المسح الراداري
      const scanY = (Date.now() / 20) % canvas.height;
      ctx.strokeStyle = `rgba(${color}, 0.1)`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, scanY);
      ctx.lineTo(canvas.width, scanY);
      ctx.stroke();

      animationFrame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animationFrame);
  }, [activeLayer]);

  return (
    <div className="h-full w-full bg-slate-950 relative overflow-hidden flex flex-col">
      {/* Header Info */}
      <div className="absolute top-6 left-6 z-20 space-y-4">
        <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 p-4 rounded-xl shadow-2xl">
          <div className="flex items-center gap-3 mb-2">
            <div className={`w-2 h-2 rounded-full ${syncStatus === 'syncing' ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`}></div>
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">
              {syncStatus === 'syncing' ? 'Ingesting NetCDF Grid...' : 'Satellite Link Locked'}
            </span>
          </div>
          <div className="flex gap-8">
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-mono">Latitude</p>
              <p className="text-sm font-mono text-white">{coordinates.lat.toFixed(6)}°N</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-mono">Longitude</p>
              <p className="text-sm font-mono text-white">{coordinates.lng.toFixed(6)}°E</p>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 p-4 rounded-xl shadow-2xl w-48">
          <h4 className="text-[10px] font-bold text-slate-500 uppercase mb-3 tracking-widest">Visualization Layer</h4>
          <div className="space-y-2">
            {[
              { id: 'chlorophyll', label: 'Chlorophyll-a', color: 'bg-emerald-500' },
              { id: 'co2', label: 'Partial Pressure CO2', color: 'bg-rose-500' },
              { id: 'oxygen', label: 'Dissolved Oxygen', color: 'bg-blue-500' },
            ].map(layer => (
              <button 
                key={layer.id}
                onClick={() => setActiveLayer(layer.id as any)}
                className={`w-full flex items-center justify-between p-2 rounded-md transition-all ${activeLayer === layer.id ? 'bg-white/10' : 'hover:bg-white/5'}`}
              >
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${layer.color}`}></div>
                  <span className="text-[10px] text-slate-300 font-medium">{layer.label}</span>
                </div>
                {activeLayer === layer.id && <Zap size={10} className="text-cyan-400" />}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Map Canvas */}
      <canvas 
        ref={canvasRef} 
        width={1200} 
        height={800} 
        className="w-full h-full object-cover opacity-60"
      />

      {/* Tactical HUD Overlay */}
      <div className="absolute inset-0 pointer-events-none border-[20px] border-slate-950/20">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-10 w-32 border-b border-x border-slate-800 flex items-center justify-center">
          <span className="text-[10px] font-mono text-slate-600 uppercase">GBL_QUAD_A1</span>
        </div>
        <div className="absolute top-1/2 left-0 w-10 h-10 border-r border-slate-800 flex items-center justify-center -translate-y-1/2">
          <Crosshair size={14} className="text-slate-700" />
        </div>
        <div className="absolute bottom-6 right-6 pointer-events-auto flex gap-2">
          <button className="p-3 bg-slate-900/80 border border-slate-800 rounded-full text-slate-400 hover:text-cyan-400 transition-colors">
            <Maximize2 size={18} />
          </button>
          <button className="p-3 bg-slate-900/80 border border-slate-800 rounded-full text-slate-400 hover:text-cyan-400 transition-colors">
            <Layers size={18} />
          </button>
        </div>
      </div>

      {/* Bottom Status Bar */}
      <div className="absolute bottom-6 left-6 z-20">
        <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 px-4 py-2 rounded-lg flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Globe size={14} className="text-cyan-400" />
            <span className="text-[10px] font-mono text-slate-400">RESOLUTION: 0.25° EQUIDISTANT</span>
          </div>
          <div className="w-px h-3 bg-slate-800"></div>
          <div className="flex items-center gap-2">
            <Crosshair size={14} className="text-slate-400" />
            <span className="text-[10px] font-mono text-slate-400">TRACKING: BUOY_ALPHA_V3</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobeView;
