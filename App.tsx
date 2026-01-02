
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import LidarView from './components/LidarView';
import LayersView from './components/LayersView';
import BiogeochemistryView from './components/BiogeochemistryView';
import GlobeView from './components/GlobeView';
import { AppView } from './types';
import { Bell, Search, User, Settings, LayoutGrid, Monitor } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard />;
      case AppView.LIDAR:
        return <LidarView />;
      case AppView.LAYERS:
        return <LayersView />;
      case AppView.BIOGEOCHEMISTRY:
        return <BiogeochemistryView />;
      case AppView.GLOBE:
        return <GlobeView />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full text-slate-500">
            <Monitor size={48} className="mb-4 opacity-20" />
            <p className="text-xl font-light">Module under development</p>
            <p className="text-xs font-mono mt-2 uppercase tracking-widest">{currentView}_VIEW_INIT_PENDING</p>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-950 text-slate-200 overflow-hidden font-sans">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      
      <main className="flex-1 flex flex-col min-w-0 bg-[#020617]">
        {/* Global Header */}
        <header className="h-16 border-b border-slate-800/80 bg-slate-950/50 backdrop-blur-md px-8 flex items-center justify-between shrink-0 z-30">
          <div className="flex items-center gap-6">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-400 transition-colors" size={16} />
              <input 
                type="text" 
                placeholder="Search coordinates, sensors, or mission logs..." 
                className="bg-slate-900/50 border border-slate-800 rounded-full py-2 pl-10 pr-4 text-xs w-80 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 transition-all placeholder:text-slate-600"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 mr-4">
              <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
              <span className="text-[10px] font-mono text-emerald-500 tracking-tighter">NEMO_STREAM: LIVE</span>
            </div>
            <button className="relative p-2 text-slate-400 hover:bg-slate-900 rounded-full transition-colors">
              <Bell size={18} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-slate-950"></span>
            </button>
            <button className="p-2 text-slate-400 hover:bg-slate-900 rounded-full transition-colors">
              <Settings size={18} />
            </button>
            <div className="h-8 w-px bg-slate-800 mx-2"></div>
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right">
                <p className="text-xs font-bold text-white leading-none">Dr. Sarah Khalil</p>
                <p className="text-[10px] text-slate-500 font-mono mt-1">CHIEF_OBSERVER</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-600 to-indigo-600 flex items-center justify-center border border-slate-700">
                <User size={16} className="text-white" />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-hidden relative">
          {renderView()}
        </div>

        {/* Global Status Footer Bar */}
        <footer className="h-8 bg-slate-950 border-t border-slate-800/50 px-8 flex items-center justify-between z-40 shrink-0">
          <div className="flex items-center gap-6 text-[10px] font-mono tracking-wider">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
              <span className="text-emerald-500">SATELLITE_LINK_LOCKED</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-slate-600">NETCDF_GRID:</span>
              <span className="text-slate-400">1/4 DEGREE</span>
            </div>
          </div>
          <div className="text-[10px] font-mono text-slate-600">
            {new Date().toISOString()} • UTC+2 • CAIRO_NODE
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
