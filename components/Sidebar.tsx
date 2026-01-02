
import React from 'react';
import { NAV_ITEMS } from '../constants';
import { AppView } from '../types';
import { Database, Zap } from 'lucide-react';

interface SidebarProps {
  currentView: AppView;
  onViewChange: (view: AppView) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  return (
    <aside className="w-64 bg-slate-950 border-r border-slate-800 flex flex-col h-screen shrink-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center border border-cyan-500/30">
          <Zap className="text-cyan-400" size={24} />
        </div>
        <div>
          <h1 className="font-bold text-lg tracking-tight text-white">AETHERIS</h1>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">Atmospheric OS v2.5</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 overflow-y-auto space-y-1">
        <div className="text-[10px] px-3 mb-2 font-bold text-slate-600 uppercase tracking-widest">Main Modules</div>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md transition-all duration-200 group ${
              currentView === item.id 
                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-sm' 
                : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
            }`}
          >
            <span className={currentView === item.id ? 'text-cyan-400' : 'text-slate-500 group-hover:text-slate-300'}>
              {item.icon}
            </span>
            <span className="text-sm font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-800">
          <div className="flex items-center gap-2 mb-2">
            <Database size={14} className="text-emerald-400" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Storage Status</span>
          </div>
          <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden mb-1">
            <div className="bg-emerald-500 h-full w-3/4"></div>
          </div>
          <span className="text-[10px] text-slate-500">7.2 TB / 10 TB used</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
