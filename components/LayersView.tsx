
import React, { useState } from 'react';
import { ATMO_LAYERS } from '../constants';
import { Thermometer, Wind, Cloud, Shield } from 'lucide-react';

const LayersView: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState(0);

  return (
    <div className="p-8 h-full flex flex-col gap-6 overflow-hidden">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">Planetary Atmospheric Layers</h2>
        <p className="text-slate-400 text-sm">Structural analysis of the gas envelope from surface to deep space.</p>
      </div>

      <div className="flex-1 flex gap-8">
        {/* Layer Stack */}
        <div className="w-1/2 flex flex-col-reverse gap-2">
          {ATMO_LAYERS.map((layer, idx) => (
            <button
              key={layer.name}
              onClick={() => setActiveLayer(idx)}
              className={`flex-1 transition-all duration-500 rounded-lg flex items-center justify-between px-6 border ${
                activeLayer === idx 
                  ? 'bg-cyan-500/20 border-cyan-500/50 shadow-[0_0_20px_rgba(6,182,212,0.1)] scale-[1.02] z-10' 
                  : 'bg-slate-900 border-slate-800 text-slate-500 hover:bg-slate-800/80'
              }`}
            >
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs opacity-50">L-{idx + 1}</span>
                <span className={`font-bold ${activeLayer === idx ? 'text-white' : ''}`}>{layer.name}</span>
              </div>
              <span className="text-xs font-mono">{layer.altitudeRange[0]} - {layer.altitudeRange[1]} km</span>
            </button>
          ))}
        </div>

        {/* Layer Detail Panel */}
        <div className="flex-1 bg-slate-900/40 border border-slate-800 rounded-3xl p-10 flex flex-col gap-8 relative overflow-hidden">
          {/* Decorative Background Element */}
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <Cloud size={200} />
          </div>

          <div className="relative z-10">
            <h3 className="text-4xl font-bold text-white mb-2">{ATMO_LAYERS[activeLayer].name}</h3>
            <div className="inline-block px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-xs font-mono mb-6">
              Altitude: {ATMO_LAYERS[activeLayer].altitudeRange[0]} - {ATMO_LAYERS[activeLayer].altitudeRange[1]} km
            </div>
            
            <p className="text-xl text-slate-300 leading-relaxed font-light mb-10">
              {ATMO_LAYERS[activeLayer].description}
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-slate-950/50 p-5 rounded-2xl border border-slate-800">
                <div className="flex items-center gap-3 text-slate-400 mb-3">
                  <Thermometer size={18} className="text-rose-400" />
                  <span className="text-xs font-bold uppercase tracking-wider">Temperature Profile</span>
                </div>
                <div className="text-2xl font-bold text-white">{ATMO_LAYERS[activeLayer].temperature}</div>
              </div>
              <div className="bg-slate-950/50 p-5 rounded-2xl border border-slate-800">
                <div className="flex items-center gap-3 text-slate-400 mb-3">
                  <Shield size={18} className="text-cyan-400" />
                  <span className="text-xs font-bold uppercase tracking-wider">Primary Composition</span>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {ATMO_LAYERS[activeLayer].primaryGases.map(gas => (
                    <span key={gas} className="px-2 py-1 bg-slate-800 rounded text-xs font-mono text-slate-300">{gas}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-auto pt-8 border-t border-slate-800 flex items-center justify-between text-slate-500">
            <div className="flex items-center gap-2">
              <Wind size={16} />
              <span className="text-xs">Dynamic Pressure Sensing Active</span>
            </div>
            <span className="text-[10px] font-mono">MD-LAY-PRO v4</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LayersView;
