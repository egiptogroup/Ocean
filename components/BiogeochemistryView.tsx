
import React from 'react';
import { MOCK_OCEAN_STATS } from '../constants';
import { Droplets, Thermometer, Wind, Zap, Activity, ShieldAlert, BarChart3, Database } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const BiogeochemistryView: React.FC = () => {
  return (
    <div className="p-8 h-full overflow-y-auto space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="px-2 py-0.5 bg-cyan-500/10 border border-cyan-500/20 rounded text-[10px] font-mono text-cyan-400">NEMO v3.6 STABLE</div>
            <div className="px-2 py-0.5 bg-slate-800 border border-slate-700 rounded text-[10px] font-mono text-slate-400">1/4° RESOLUTION</div>
          </div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Ocean Biogeochemistry</h2>
          <p className="text-slate-400 mt-1">10-Day 3D Global Forecast & Analysis System.</p>
        </div>
        <div className="flex gap-3">
          <div className="bg-slate-900/80 border border-slate-800 px-4 py-2 rounded-lg flex items-center gap-3">
            <Database size={14} className="text-cyan-400" />
            <span className="text-xs font-mono text-slate-300">SYSTEM: MERCATOR_OCEAN_GBL</span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Core Parameters */}
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard label="Chlorophyll" value={MOCK_OCEAN_STATS.chlorophyll} unit="mg/m³" icon={<Droplets className="text-emerald-400" />} trend="+2.4%" />
          <StatCard label="Nitrate" value={MOCK_OCEAN_STATS.nitrate} unit="mmol/m³" icon={<Activity className="text-cyan-400" />} trend="-0.5%" />
          <StatCard label="Phosphate" value={MOCK_OCEAN_STATS.phosphate} unit="mmol/m³" icon={<Zap className="text-amber-400" />} trend="Stable" />
          <StatCard label="Dissolved Oxygen" value={MOCK_OCEAN_STATS.dissolvedOxygen} unit="µmol/kg" icon={<Wind className="text-blue-400" />} trend="-1.2%" />
          <StatCard label="Primary Production" value={MOCK_OCEAN_STATS.primaryProduction} unit="mg/m³/day" icon={<BarChart3 className="text-indigo-400" />} trend="+8.1%" />
          <StatCard label="Surface pH" value={MOCK_OCEAN_STATS.ph} unit="pH" icon={<ShieldAlert className="text-rose-400" />} trend="Acidifying" />
        </div>

        {/* Vertical Profiler Mini (0-5700m) */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 flex flex-col">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Vertical Levels (L50)</h3>
          <div className="flex-1 flex gap-1 items-end justify-center">
            {[...Array(25)].map((_, i) => (
              <div 
                key={i} 
                className="w-2 bg-gradient-to-t from-blue-900 to-cyan-500 rounded-t-sm"
                style={{ height: `${Math.random() * 80 + 20}%`, opacity: 1 - (i * 0.03) }}
              ></div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-slate-800 space-y-2 text-[10px] font-mono">
            <div className="flex justify-between text-slate-400"><span>Surface</span><span>0m</span></div>
            <div className="flex justify-between text-slate-600"><span>Abyssal</span><span>5700m</span></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* spCO2 Analysis */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6">
          <h3 className="font-bold text-white mb-6 flex items-center gap-2">
            Surface Partial Pressure of Carbon Dioxide (spCO2)
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={generateMockForecast()}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="day" stroke="#475569" fontSize={10} />
                <YAxis stroke="#475569" fontSize={10} domain={['auto', 'auto']} />
                <Tooltip contentStyle={{backgroundColor: '#0f172a', border: '1px solid #1e293b'}} />
                <Area type="monotone" dataKey="value" stroke="#22d3ee" fill="rgba(34,211,238,0.1)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-4 text-xs text-slate-500 italic">Historical window: 2-year sliding window aggregate. Quality Control: GLODAPv2 Calibration applied.</p>
        </div>

        {/* Biological Components */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6">
          <h3 className="font-bold text-white mb-6">Biological Distribution Analysis</h3>
          <div className="space-y-6">
            <BiologicalBar label="Phytoplankton" value={MOCK_OCEAN_STATS.phytoplankton} color="bg-emerald-500" />
            <BiologicalBar label="Zooplankton" value={MOCK_OCEAN_STATS.zooplankton} color="bg-cyan-500" />
            <BiologicalBar label="Dissolved Organic Carbon (DOC)" value={0.65} color="bg-amber-500" />
          </div>
          <div className="mt-10 p-4 bg-slate-950/50 rounded-xl border border-slate-800">
            <h4 className="text-[10px] font-bold text-slate-500 uppercase mb-2">Initial Conditions Source</h4>
            <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-400">
              <div>• World Ocean Atlas 2013</div>
              <div>• GLODAPv2 (DIC/Alk)</div>
              <div>• Mercator Physics 001_024</div>
              <div>• Interpolated NetCDF Grid</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, unit, icon, trend }: any) => (
  <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl hover:bg-slate-800/60 transition-all">
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2 bg-slate-950 rounded-lg">{icon}</div>
      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{label}</span>
    </div>
    <div className="flex items-baseline gap-2">
      <span className="text-2xl font-bold text-white">{value}</span>
      <span className="text-xs text-slate-500 font-mono">{unit}</span>
    </div>
    <div className={`mt-2 text-[10px] font-bold ${trend.includes('+') ? 'text-emerald-400' : 'text-slate-500'}`}>
      TREND: {trend}
    </div>
  </div>
);

const BiologicalBar = ({ label, value, color }: any) => (
  <div>
    <div className="flex justify-between text-xs mb-2">
      <span className="text-slate-300 font-medium">{label}</span>
      <span className="text-slate-500 font-mono">{(value * 100).toFixed(1)}% Saturation</span>
    </div>
    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
      <div className={`${color} h-full transition-all duration-1000`} style={{ width: `${value * 100}%` }}></div>
    </div>
  </div>
);

const generateMockForecast = () => [
  { day: 'D-2', value: 402 }, { day: 'D-1', value: 404 },
  { day: 'Now', value: 405 }, { day: 'D+1', value: 406 },
  { day: 'D+3', value: 409 }, { day: 'D+5', value: 412 },
  { day: 'D+10', value: 418 },
];

export default BiogeochemistryView;
