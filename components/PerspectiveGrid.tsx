
import React from 'react';
import { PerspectiveItem } from '../types';

interface Props {
  perspectives: PerspectiveItem[];
}

const PerspectiveGrid: React.FC<Props> = ({ perspectives }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-[#10b981]'; // Green
      case 'In Progress': return 'bg-[#f59e0b]'; // Amber
      case 'Delayed': return 'bg-[#ef4444]'; // Red
      case 'Partially Uploaded': return 'bg-[#1e40af]'; // Dark Blue
      case 'Fully Uploaded': return 'bg-[#3b82f6]'; // Blue
      case 'Not Started': return 'bg-[#cbd5e1]'; // Grey
      default: return 'bg-[#cbd5e1]';
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm mt-6">
      {/* Legend Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <h2 className="font-bold text-[#1e293b] text-xl">Progress Status</h2>
        <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-500 font-bold uppercase tracking-tight">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#cbd5e1]"></span> Not Started
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]"></span> In Progress
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]"></span> Completed
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1e40af]"></span> Partially Uploaded
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#3b82f6]"></span> Fully Uploaded
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]"></span> Delayed
          </div>
        </div>
      </div>

      {/* Main Grid View */}
      <div className="flex gap-4 overflow-x-auto pb-6 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
        {perspectives.map((p) => (
          <div key={p.id} className="min-w-[155px] flex flex-col gap-4">
            {/* Perspective Header Card */}
            <div className="bg-[#1e2d4d] text-white p-4 rounded-xl flex flex-col items-center justify-center text-center shadow-md h-28 relative">
              <p className="text-[11px] font-bold leading-tight mb-2 px-1">{p.title}</p>
              <div className="bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
                <span className="text-xs font-black">{p.percentage}%</span>
              </div>
            </div>

            {/* Sub-items Modules */}
            <div className="flex flex-col gap-3">
              {p.subItems.map((sub, sIdx) => (
                <div key={sIdx} className="bg-[#f8fafc] p-3 rounded-xl border border-slate-100 flex flex-col gap-3 min-h-[140px]">
                  <p className="text-[10px] font-bold text-slate-500 text-center leading-tight uppercase h-8 flex items-center justify-center">
                    {sub.name}
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center content-start">
                    {sub.indicators.map((ind) => (
                      <div 
                        key={ind.id} 
                        className={`w-7 h-7 flex items-center justify-center text-[10px] font-black text-white rounded-full shadow-sm transition-transform hover:scale-110 cursor-default ${getStatusColor(ind.status)}`}
                      >
                        {ind.id}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PerspectiveGrid;
