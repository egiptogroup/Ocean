
import React from 'react';
import { Wind, Maximize2, RefreshCw } from 'lucide-react';

const LidarView: React.FC = () => {
  return (
    <div className="p-8 h-full flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Atmospheric Vertical Profile</h2>
          <p className="text-slate-400 text-sm">LIDAR backscatter intensity and gas concentration by altitude.</p>
        </div>
        <div className="flex gap-2">
          <button className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700 text-slate-400"><RefreshCw size={20} /></button>
          <button className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700 text-slate-400"><Maximize2 size={20} /></button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-6 min-h-[500px]">
        {/* Main LIDAR Visualizer */}
        <div className="col-span-12 lg:col-span-8 bg-slate-950 rounded-2xl border border-slate-800 relative overflow-hidden flex">
          {/* Y-Axis (Altitude) */}
          <div className="w-16 border-r border-slate-800 flex flex-col justify-between py-10 px-2 text-[10px] font-mono text-slate-500 uppercase tracking-tighter">
            <span>12 km</span>
            <span>10 km</span>
            <span>8 km</span>
            <span>6 km</span>
            <span>4 km</span>
            <span>2 km</span>
            <span>Surface</span>
          </div>
          
          {/* Scan Area */}
          <div className="flex-1 relative">
            {/* Grid lines */}
            <div className="absolute inset-0 grid grid-rows-6 pointer-events-none">
              {[...Array(6)].map((_, i) => <div key={i} className="border-b border-slate-900/50"></div>)}
            </div>
            
            {/* Scanning Effect */}
            <div className="absolute top-0 bottom-0 w-1 bg-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.5)] z-10 animate-[move-x_10s_linear_infinite]"></div>
            
            {/* Mock Data Points (Vertical Columns) */}
            <div className="absolute inset-0 flex items-end justify-around px-10 gap-2 overflow-hidden">
              {[...Array(40)].map((_, i) => {
                const height = 40 + Math.random() * 60;
                const opacity = 0.2 + Math.random() * 0.8;
                return (
                  <div 
                    key={i} 
                    className="w-1.5 bg-gradient-to-t from-cyan-950 via-cyan-500 to-white rounded-t-full transition-all duration-1000"
                    style={{ height: `${height}%`, opacity: opacity }}
                  ></div>
                );
              })}
            </div>

            {/* Clouds Overlay */}
            <div className="absolute top-1/4 left-1/4 w-32 h-12 bg-white/5 blur-xl rounded-full animate-pulse"></div>
            <div className="absolute top-1/2 right-1/3 w-48 h-16 bg-white/5 blur-2xl rounded-full"></div>
          </div>

          <style>{`
            @keyframes move-x {
              0% { left: 0; }
              100% { left: 100%; }
            }
          `}</style>
        </div>

        {/* Sidebar Controls/Data */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Signal Quality</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-300">Signal-to-Noise Ratio</span>
                <span className="text-sm font-mono text-emerald-400">42.8 dB</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-300">Pulse Energy</span>
                <span className="text-sm font-mono text-emerald-400">150 mJ</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-300">Vertical Resolution</span>
                <span className="text-sm font-mono text-cyan-400">15 m</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 flex-1">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Aerosol Classification</h3>
            <div className="space-y-3">
              {[
                { label: 'Soot/Carbon', value: 12, color: 'bg-slate-700' },
                { label: 'Sea Salt', value: 45, color: 'bg-cyan-500' },
                { label: 'Dust/Silicates', value: 28, color: 'bg-amber-600' },
                { label: 'Sulfate', value: 15, color: 'bg-indigo-400' },
              ].map(item => (
                <div key={item.label}>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-400">{item.label}</span>
                    <span className="text-slate-200 font-mono">{item.value}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className={`${item.color} h-full`} style={{ width: `${item.value}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 p-4 bg-slate-950 rounded border border-slate-800">
              <p className="text-[10px] text-slate-500 leading-tight">
                High concentration of marine aerosols detected at 3.2km. Correlates with prevailing NW winds from the Mediterranean.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LidarView;
