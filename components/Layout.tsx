
import React, { useState } from 'react';
import { NAV_ITEMS } from '../constants';
import { Search, Bell, ChevronDown, PanelLeftClose, PanelLeftOpen } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen overflow-hidden bg-[#f8fafc]">
      {/* Sidebar */}
      <aside 
        className={`${isSidebarOpen ? 'w-64' : 'w-0'} transition-all duration-300 ease-in-out bg-[#1e2d4d] text-white flex flex-col h-full relative z-20 overflow-visible`}
      >
        {/* Toggle Button - Circular floating button on the edge */}
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className={`absolute top-6 -right-5 w-10 h-10 bg-white rounded-full shadow-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-all z-30 ${!isSidebarOpen && 'translate-x-0'}`}
        >
          {isSidebarOpen ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m11 17-5-5 5-5M18 17l-5-5 5-5" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m13 17 5-5-5-5M6 17l5-5-5-5" />
            </svg>
          )}
        </button>

        {/* Sidebar Content wrapper to handle hiding content during transition */}
        <div className={`flex flex-col h-full w-64 transition-opacity duration-200 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          <div className="p-6">
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-1">
                <div className="w-5 h-5 flex flex-col justify-end">
                   <div className="w-full h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[18px] border-b-rose-600 rotate-180 transform -translate-y-1"></div>
                </div>
                <span className="font-black text-2xl tracking-tighter uppercase text-white">Tahwul</span>
              </div>
              <span className="text-[7px] font-medium text-slate-400 tracking-wider ml-6 uppercase">Enabling Digital Transformation</span>
            </div>
          </div>

          <nav className="flex-1 px-4 py-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  activeTab === item.id 
                    ? 'bg-[#2d3e5d] text-white shadow-sm' 
                    : 'text-slate-400 hover:text-white hover:bg-[#253655]'
                }`}
              >
                <div className={activeTab === item.id ? 'text-white' : 'text-slate-400 group-hover:text-white'}>
                  {item.icon}
                </div>
                <span className="text-sm font-medium">{item.name}</span>
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-[#2d3e5d]">
            <div className="text-[10px] text-slate-500 text-center font-medium uppercase tracking-widest">
                Tahwul Portal v1.0
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="h-20 bg-white flex items-center justify-between px-8 shrink-0 relative z-10">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-full max-w-lg">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search" 
                className="w-full bg-[#f1f5f9] border border-slate-200 rounded-xl py-2.5 pl-12 pr-4 text-sm focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none text-slate-700 placeholder:text-slate-400"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative cursor-pointer hover:bg-slate-50 p-2 rounded-full transition-colors">
              <Bell className="w-5.5 h-5.5 text-slate-500" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-600 rounded-full border-2 border-white"></span>
            </div>
            
            <div className="flex items-center gap-3 bg-slate-50 border border-slate-100 py-1.5 pl-2 pr-4 rounded-2xl cursor-pointer hover:bg-slate-100 transition-colors group">
              <div className="relative">
                <img 
                  src="https://picsum.photos/seed/mohamed/80/80" 
                  alt="Profile" 
                  className="w-9 h-9 rounded-full object-cover border border-slate-200"
                />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-slate-700 leading-tight">Mohamed</p>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-slate-600 transition-colors" />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-[1600px] mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
