
import React, { useState } from 'react';
import { ArrowLeft, MessageSquare, Send, ChevronUp, ChevronDown } from 'lucide-react';
import { StatItem, Status } from '../types';
import { EVIDENCE_LIST, COMMENTS, ACTIVITIES } from '../constants';

const ProjectDetails: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'evidence'>('overview');

  const stats: StatItem[] = [
    { label: 'Total Evidence', value: 4, icon: 'FileText', color: 'text-rose-500' },
    { label: 'Under Review Evidence', value: 3, icon: 'FileText', color: 'text-rose-500' },
    { label: 'In Progress Evidence', value: 2, icon: 'FileText', color: 'text-rose-500' },
    { label: 'Completed Evidence', value: 1, icon: 'FileText', color: 'text-rose-500' },
  ];

  const getStatusStyle = (status: Status) => {
    switch (status) {
      case 'Approved': 
        return 'bg-[#e7f9ed] text-[#1a7a43]';
      case 'Pending Review': 
        return 'bg-[#fef3c7] text-[#92400e]';
      case 'In Progress':
        return 'bg-blue-50 text-blue-700';
      default: 
        return 'bg-slate-100 text-slate-700';
    }
  };

  const SortIcons = () => (
    <div className="flex flex-col ml-1.5 opacity-40">
      <ChevronUp className="w-2.5 h-2.5 -mb-1" />
      <ChevronDown className="w-2.5 h-2.5" />
    </div>
  );

  return (
    <div className="space-y-6 w-full mx-auto pb-10">
      {/* Header Section - Refined for Mobile responsiveness */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-4">
        <div className="flex items-start gap-3 sm:gap-5 min-w-0">
          <button className="p-2.5 hover:bg-slate-100 rounded-full transition-colors shrink-0 mt-1 sm:mt-2">
            <ArrowLeft className="w-5 h-5 text-slate-500" />
          </button>
          <div className="space-y-2 min-w-0 flex-1">
            <span className="inline-block text-[10px] font-bold text-slate-500 uppercase tracking-[0.1em] bg-slate-100 px-3 py-1 rounded-md">
              Strategy & Planning
            </span>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#1e2d4d] leading-tight">
              Digital Transformation Strategic Planning
            </h1>
            <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-2xl font-medium">
              Develop Comprehensive Strategic Plans For Digital Transformation Aligned With Organizational Goals
            </p>
          </div>
        </div>
        
        {/* Progress Circular Chart */}
        <div className="flex items-center justify-center lg:justify-end shrink-0 py-2">
           <div className="relative w-24 h-24 sm:w-28 sm:h-28">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                 <circle cx="18" cy="18" r="16" fill="none" stroke="#f1f5f9" strokeWidth="3.5" />
                 <circle cx="18" cy="18" r="16" fill="none" stroke="#22c55e" strokeWidth="3.5" strokeDasharray="100.6, 100.6" strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center font-black text-[#1e2d4d] text-lg sm:text-xl">
                100%
              </div>
           </div>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4 transition-transform hover:scale-[1.02]">
            <div className="p-3 bg-rose-50 rounded-xl shrink-0">
               <div className="w-6 h-6 border-2 border-rose-500 rounded-md flex items-center justify-center font-bold text-rose-500 text-[9px]">DOC</div>
            </div>
            <div className="min-w-0">
              <p className="text-xl font-bold text-slate-800">{stat.value}</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide truncate">
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs Selector */}
      <div className="flex items-center gap-1 p-1 bg-slate-200/40 rounded-xl w-fit">
        <button 
          onClick={() => setActiveTab('overview')}
          className={`px-5 md:px-8 py-2.5 rounded-lg text-xs font-bold transition-all ${activeTab === 'overview' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Overview
        </button>
        <button 
          onClick={() => setActiveTab('evidence')}
          className={`px-5 md:px-8 py-2.5 rounded-lg text-xs font-bold transition-all ${activeTab === 'evidence' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Evidence
        </button>
      </div>

      {/* Content Area Rendering */}
      <div className="space-y-6">
        <div className="w-full">
          {activeTab === 'overview' ? (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 md:p-8">
               <div className="space-y-4 md:space-y-5">
                  {[
                    { label: 'Objective', content: "Develop A Digital Transformation Strategy Aligned With The Organization's Strategy And The Objectives Of Saudi Vision 2030." },
                    { label: 'Implementation Requirements', content: "Prepare A Digital Transformation Strategy For The Transition To Electronic Government Transactions, Including The Following:\nA. The Organization's Vision, Mission, Strategic Pillars, And Strategic Objectives, And Their Alignment With The Organization's Overall Strategy.\nB. Strategic Initiatives, Programs, And Performance Indicators.\nC. A Clear Methodology For Integration And Coordination With Relevant External Entities To Achieve The Strategy's Objectives.\nD. Required Competencies, Capabilities, And Skills Necessary To Achieve The Strategy's Objectives." },
                    { label: 'Evidence Documents', content: "Submit The Approved Digital Transformation Strategy That Includes All The Requirements Of This Standard, Provided That It Has Been Approved Within A Period Not Exceeding 36 Months." },
                    { label: 'Related Regulations', content: "Council Of Ministers Resolution No. (40) Dated 27/2/1427H, Clause (16)." },
                    { label: 'Scope', content: "All Government Entities." },
                  ].map((row, idx) => (
                    <div key={idx} className="flex flex-col md:grid md:grid-cols-[220px,1fr] gap-3 md:gap-5">
                      <div className="bg-[#f8fafc] p-4 rounded-xl border border-slate-100 flex items-center md:justify-end">
                        <p className="text-[10px] md:text-[11px] font-extrabold text-slate-500 uppercase tracking-widest text-left md:text-right">
                          {row.label}
                        </p>
                      </div>
                      <div className="bg-[#f8fafc] p-4 rounded-xl border border-slate-100 flex items-center min-h-[50px]">
                        <p className="text-[12px] sm:text-[13px] text-slate-700 leading-relaxed whitespace-pre-line font-medium">
                          {row.content}
                        </p>
                      </div>
                    </div>
                  ))}
               </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto no-scrollbar">
                <table className="w-full text-left min-w-[1000px]">
                  <thead className="bg-[#f8fafc] border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-5 text-[11px] font-bold text-[#64748b] uppercase tracking-wider">
                        <div className="flex items-center">Document Number <SortIcons /></div>
                      </th>
                      <th className="px-6 py-5 text-[11px] font-bold text-[#64748b] uppercase tracking-wider">
                        <div className="flex items-center">Document Name <SortIcons /></div>
                      </th>
                      <th className="px-6 py-5 text-[11px] font-bold text-[#64748b] uppercase tracking-wider">
                        <div className="flex items-center">Document Lead <SortIcons /></div>
                      </th>
                      <th className="px-6 py-5 text-[11px] font-bold text-[#64748b] uppercase tracking-wider">
                        <div className="flex items-center">Document Preparer <SortIcons /></div>
                      </th>
                      <th className="px-6 py-5 text-[11px] font-bold text-[#64748b] uppercase tracking-wider">
                        <div className="flex items-center">Date <SortIcons /></div>
                      </th>
                      <th className="px-6 py-5 text-[11px] font-bold text-[#64748b] uppercase tracking-wider">
                        <div className="flex items-center">Due Date <SortIcons /></div>
                      </th>
                      <th className="px-6 py-5 text-[12px] font-extrabold text-[#64748b] uppercase tracking-wider">
                        <div className="flex items-center">STATUS <SortIcons /></div>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {EVIDENCE_LIST.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="px-6 py-5 text-[12px] font-bold text-slate-600 whitespace-nowrap">{item.docNumber}</td>
                        <td className="px-6 py-5 text-[12px] font-bold text-slate-800 whitespace-nowrap">{item.docName}</td>
                        <td className="px-6 py-5 text-[12px] font-medium text-slate-600 whitespace-nowrap">{item.lead}</td>
                        <td className="px-6 py-5 text-[12px] font-medium text-slate-600 whitespace-nowrap">{item.preparer}</td>
                        <td className="px-6 py-5 text-[12px] font-medium text-slate-500 whitespace-nowrap">{item.date}</td>
                        <td className="px-6 py-5 text-[12px] font-medium text-slate-500 whitespace-nowrap">{item.dueDate}</td>
                        <td className="px-6 py-5">
                          <span className={`inline-flex items-center justify-center text-center px-4 py-1.5 rounded-full text-[12px] font-extrabold leading-tight min-w-[120px] whitespace-nowrap shadow-sm ${getStatusStyle(item.status)}`}>
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Evidence Specific Widgets */}
        {activeTab === 'evidence' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
              <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-slate-400" />
                  <h3 className="font-extrabold text-[#1e2d4d] text-base">Comments</h3>
                </div>
                <span className="text-[11px] font-bold text-slate-400 uppercase bg-slate-50 px-2 py-1 rounded">
                  {COMMENTS.length} Updates
                </span>
              </div>
              <div className="p-5 space-y-5 flex-1 max-h-[400px] overflow-y-auto no-scrollbar">
                {COMMENTS.map((comment) => (
                  <div key={comment.id} className="space-y-2.5 pb-4 border-b border-slate-50 last:border-none">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-700 uppercase ring-2 ring-white shadow-sm shrink-0">
                          {comment.avatarLetter}
                        </div>
                        <span className="text-[12px] font-extrabold text-slate-800">{comment.user}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase">{comment.date}</span>
                    </div>
                    <p className="text-[12px] text-slate-600 leading-relaxed bg-slate-50/40 p-3 rounded-xl border border-slate-100/50">
                      {comment.text}
                    </p>
                  </div>
                ))}
              </div>
              <div className="p-5 bg-slate-50/50 border-t border-slate-100">
                <textarea 
                  className="w-full bg-white border border-slate-200 rounded-xl p-4 text-sm font-medium focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none resize-none shadow-sm transition-all" 
                  rows={2}
                  placeholder="Type your comment here..."
                />
                <div className="flex justify-end mt-3">
                  <button className="bg-[#1a2d4c] text-white px-7 py-2.5 rounded-xl text-xs font-black flex items-center gap-2 hover:bg-slate-800 transition-all shadow-md active:scale-95">
                    <Send className="w-3.5 h-3.5" /> SEND COMMENT
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col">
              <div className="p-5 border-b border-slate-100">
                 <h3 className="font-extrabold text-[#1e2d4d] text-base">Timeline Activities</h3>
              </div>
              <div className="p-5 space-y-5 overflow-y-auto max-h-[450px] no-scrollbar">
                 {ACTIVITIES.map((activity) => (
                    <div key={activity.id} className="flex gap-4">
                       <div className="w-2 h-2 rounded-full bg-rose-500 shrink-0 mt-2 shadow-[0_0_0_4px_rgba(244,63,94,0.1)]"></div>
                       <div className="flex-1 min-w-0">
                          <p className="text-[12px] font-bold text-slate-700 leading-snug line-clamp-3">
                            {activity.text}
                          </p>
                          <p className="text-[10px] text-slate-400 font-black uppercase mt-1.5 tracking-wider">
                            {activity.time}
                          </p>
                       </div>
                    </div>
                 ))}
              </div>
            </div>
          </div>
        )}

        {/* Overview Specific Leaders Grid */}
        {activeTab === 'overview' && (
          <div className="space-y-5 pt-6">
            <h3 className="font-extrabold text-[#1e2d4d] text-lg">Perspective Leadership</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
              {[1, 2].map((i) => (
                 <div key={i} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer group">
                    <img 
                      src={`https://picsum.photos/seed/${i+50}/100/100`} 
                      className="w-12 h-12 rounded-2xl bg-slate-100 shrink-0 object-cover ring-2 ring-slate-50 transition-transform group-hover:scale-110" 
                      alt="Leader" 
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-black text-slate-800 truncate">Ahmed Al-Ali</p>
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tight">Strategy Lead</p>
                    </div>
                 </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetails;
