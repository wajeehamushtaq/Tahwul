
import React from 'react';
import { TimelineEvent } from '../types';
import { ChevronDown } from 'lucide-react';

interface TimelineProps {
  events: TimelineEvent[];
}

const Timeline: React.FC<TimelineProps> = ({ events }) => {
  const completedCount = events.filter(e => e.status === 'completed').length;
  
  // Calculate progress percentage accurately
  const progressPercentage = events.length > 1 
    ? ((completedCount - 1) / (events.length - 1)) * 100 + (100 / (events.length - 1) / 3)
    : 0;

  return (
    <div className="bg-white p-4 md:p-6 rounded-xl border border-slate-100 shadow-sm mb-6 overflow-hidden">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <h2 className="font-bold text-[#1e2d4d] text-lg">Project Timeline</h2>
        <div className="relative w-full sm:w-auto">
          <select className="w-full sm:w-auto appearance-none text-sm font-semibold border border-slate-200 rounded-xl py-2 pl-4 pr-10 bg-white text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer shadow-sm">
            <option>2025</option>
            <option>2026</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
        </div>
      </div>
      
      {/* Scrollable Container for Mobile */}
      <div className="relative overflow-x-auto pb-4 -mx-2 px-2 no-scrollbar">
        <div className="min-w-[700px] md:min-w-full relative px-6">
          {/* Progress Track Container - vertically aligned with dots */}
          <div className="absolute top-[41px] left-6 right-6 h-2.5 bg-[#f1f5f9] rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#10b981] transition-all duration-700 ease-out rounded-full"
              style={{ width: `${Math.min(progressPercentage, 100)}%` }}
            />
          </div>
          
          <div className="relative flex justify-between items-start">
            {events.map((event, idx) => {
              const isCompleted = event.status === 'completed';
              
              return (
                <div key={idx} className="flex flex-col items-center flex-1 px-2">
                  {/* Date text above */}
                  <div className="mb-4 h-5 flex items-end">
                    <span className="text-[11px] font-bold text-[#94a3b8] tracking-tight whitespace-nowrap">
                      {event.date}
                    </span>
                  </div>
                  
                  {/* Dot aligned to track */}
                  <div className="relative z-10 flex items-center justify-center h-[20px]">
                    {isCompleted ? (
                      <div className="w-2 h-2 bg-white rounded-full shadow-[0_0_0_2px_#10b981] ring-2 ring-white" />
                    ) : (
                      <div className="w-2 h-2 bg-[#ef4444] rounded-full ring-2 ring-[#ef4444]" />
                    )}
                  </div>
                  
                  {/* Label text below */}
                  <div className="mt-5 text-center w-full">
                    <p className="text-[13px] font-bold text-[#1e2d4d] leading-[1.2] max-w-[110px] mx-auto break-words">
                      {event.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Timeline;
