
import React, { useState, useEffect } from 'react';
import { MOCK_SENSORS, MOCK_MISSIONS } from '../constants';
// Added BarChart3 and Activity to fix missing name errors
import { ArrowUpRight, ArrowDownRight, MoreVertical, ShieldCheck, AlertTriangle, Info, BarChart3, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { getAtmosphericInsights } from '../services/geminiService';

const MOCK_HISTORICAL_DATA = [
  { time: '00:00', value: 30 }, { time: '04:00', value: 35 },
  { time: '08:00', value: 55 }, { time: '12:00', value: 48 },
  { time: '16:00', value: 62 }, { time: '20:00', value: 45 },
  { time: '23:59', value: 38 },
];

const Dashboard: React.FC = () => {
  const [insights, setInsights] = useState<string>("Initializing AI diagnostics...");
  const [loadingInsights, setLoadingInsights] = useState(true);

  useEffect(() => {
    const fetchInsights = async () => {
      setLoadingInsights(true);
      const text = await getAtmosphericInsights(MOCK_SENSORS);
      setInsights(text);
      setLoadingInsights(false);
    };
    fetchInsights();
  }, []);

  return (
    <div className="p-8 h-full overflow-y-auto space-y-8 pb-20">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Mission Control</h2>
          <p className="text-slate-400 mt-1">Real-time status of all atmospheric monitoring nodes.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-lg flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-xs font-mono text-emerald-400">SYS_OPERATIONAL</span>
          </div>
          <div className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-lg flex items-center gap-3">
            <ShieldCheck size={16} className="text-cyan-400" />
            <span className="text-xs font-mono text-cyan-400">ENCRYPTION_ACTIVE</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {MOCK_SENSORS.map((sensor) => (
          <div key={sensor.id} className="bg-slate-900/40 border border-slate-800/50 p-5 rounded-xl hover:border-cyan-500/30 transition-all duration-300 group">
            <div className="flex justify-between items-start mb-4">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                sensor.status === 'optimal' ? 'bg-emerald-500/10 text-emerald-400' : 
                sensor.status === 'warning' ? 'bg-amber-500/10 text-amber-400' : 'bg-rose-500/10 text-rose-400'
              }`}>
                {sensor.status}
              </span>
              <button className="text-slate-600 hover:text-slate-400 transition-colors">
                <MoreVertical size={16} />
              </button>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-white">{sensor.value}</span>
              <span className="text-xs text-slate-500 font-mono">{sensor.unit}</span>
            </div>
            <div className="mt-1 flex items-center gap-1 text-[11px]">
              {sensor.trend === 'up' ? <ArrowUpRight size={14} className="text-rose-400" /> : <ArrowDownRight size={14} className="text-emerald-400" />}
              <span className={sensor.trend === 'up' ? 'text-rose-400' : 'text-emerald-400'}>
                {sensor.trend === 'up' ? '+5.2%' : '-2.1%'} from prev. cycle
              </span>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-800/50">
              <p className="text-xs font-semibold text-slate-300 truncate">{sensor.name}</p>
              <p className="text-[10px] text-slate-500 mt-1 font-mono uppercase">ID: {sensor.id}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Analytics Chart */}
        <div className="lg:col-span-2 bg-slate-900/40 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-white flex items-center gap-2">
              <BarChart3 size={18} className="text-cyan-400" />
              Regional Particulate Density (PM2.5)
            </h3>
            <div className="flex gap-2">
              {['1H', '6H', '24H', '7D'].map(t => (
                <button key={t} className={`text-[10px] px-2 py-1 rounded font-bold transition-all ${t === '24H' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_HISTORICAL_DATA}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                  itemStyle={{ color: '#22d3ee', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="value" stroke="#22d3ee" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Insights Panel */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-2xl flex flex-col overflow-hidden">
          <div className="p-5 border-b border-slate-800 bg-slate-900/60 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.5)]"></div>
            <h3 className="text-sm font-bold text-white tracking-wide uppercase">AI Strategist Insights</h3>
          </div>
          <div className="p-6 flex-1 overflow-y-auto space-y-4">
            {loadingInsights ? (
              <div className="space-y-3">
                <div className="h-4 bg-slate-800 rounded animate-pulse w-3/4"></div>
                <div className="h-4 bg-slate-800 rounded animate-pulse w-full"></div>
                <div className="h-4 bg-slate-800 rounded animate-pulse w-2/3"></div>
              </div>
            ) : (
              <div className="text-sm text-slate-300 leading-relaxed font-light">
                {insights.split('\n').map((line, i) => (
                  <p key={i} className="mb-3 flex items-start gap-2">
                    <span className="text-cyan-500 mt-1">•</span>
                    {line}
                  </p>
                ))}
              </div>
            )}
            <div className="pt-4 mt-4 border-t border-slate-800">
              <div className="flex items-center gap-3 p-3 bg-cyan-500/5 rounded-lg border border-cyan-500/10">
                <Info size={16} className="text-cyan-400 shrink-0" />
                <p className="text-[11px] text-cyan-200/70 italic">AI models suggest 12% probability of temperature inversion in Sector 4 within 4 hours.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Active Missions */}
      <div className="bg-slate-900/20 border border-slate-800 rounded-2xl p-6">
        <h3 className="font-bold text-white mb-6 flex items-center gap-2">
          <Activity size={18} className="text-emerald-400" />
          Active Deployment Pipelines
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MOCK_MISSIONS.map(mission => (
            <div key={mission.id} className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl hover:bg-slate-800/60 transition-colors">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-mono text-slate-500">REF: {mission.id}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                  mission.priority === 'high' ? 'text-rose-400 border border-rose-400/20' : 
                  mission.priority === 'medium' ? 'text-amber-400 border border-amber-400/20' : 'text-slate-400 border border-slate-400/20'
                }`}>
                  {mission.priority}
                </span>
              </div>
              <h4 className="font-bold text-slate-200 text-sm mb-1">{mission.title}</h4>
              <p className="text-[11px] text-slate-500 mb-4">{mission.region}</p>
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ${mission.status === 'active' ? 'bg-cyan-500' : 'bg-slate-600'}`} 
                    style={{ width: `${mission.progress}%` }}
                  ></div>
                </div>
                <span className="text-xs font-mono text-slate-400">{mission.progress}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
