
import React from 'react';
import Timeline from '../components/Timeline';
import StatCard from '../components/StatCard';
import PerspectiveGrid from '../components/PerspectiveGrid';
import { TIMELINE, DASHBOARD_STATS, PERSPECTIVES, PERFORMANCE_DATA, ACTIVITIES } from '../constants';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie
} from 'recharts';

const Dashboard: React.FC = () => {
  // Data for the compliance gauge: 65% completed, 35% remaining
  const complianceData = [
    { name: 'Completed', value: 65, fill: '#e11d48' },
    { name: 'Remaining', value: 35, fill: '#f1f5f9' },
  ];

  return (
    <div className="space-y-6">
      {/* Timeline Section */}
      <Timeline events={TIMELINE} />

      {/* Summary Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {DASHBOARD_STATS.map((stat, idx) => (
          <StatCard key={idx} {...stat} />
        ))}
      </div>

      {/* Perspectives Grid */}
      <PerspectiveGrid perspectives={PERSPECTIVES} />

      {/* Charts and Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Compliance Score Chart - Refined to match image */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm col-span-1">
          <h2 className="font-bold text-[#1e2d4d] mb-6 text-lg">Overall Compliance Score</h2>
          <div className="relative h-64 flex items-center justify-center">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={complianceData}
                   cx="50%"
                   cy="70%"
                   startAngle={180}
                   endAngle={0}
                   innerRadius="80%"
                   outerRadius="92%"
                   paddingAngle={0}
                   dataKey="value"
                   stroke="none"
                   cornerRadius={20}
                 >
                   {complianceData.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={entry.fill} />
                   ))}
                 </Pie>
               </PieChart>
             </ResponsiveContainer>
             <div className="absolute inset-0 flex flex-col items-center justify-center pt-24">
                <div className="flex items-baseline text-[#1e2d4d]">
                  <span className="text-[64px] font-bold leading-none">65</span>
                  <span className="text-4xl font-bold ml-0.5">%</span>
                </div>
                <span className="text-sm font-medium text-slate-400 mt-2 tracking-wide">Basic Standards 2025</span>
             </div>
          </div>
        </div>

        {/* Top Perspective Leaders */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm col-span-1">
          <h2 className="font-bold text-[#1e2d4d] mb-6 text-lg">Top Performing Perspective Leaders</h2>
          <div className="space-y-4">
            {[
              { name: 'Ahmed Al-Ali', role: 'Strategy Perspective', score: 96 },
              { name: 'Sarah Al-Khaled', role: 'Beneficiary Perspective', score: 94 },
              { name: 'Mohammad Al-Mansour', role: 'IT Perspective', score: 92 },
            ].map((leader, i) => (
              <div key={i} className="flex items-center justify-between group cursor-pointer hover:bg-slate-50 p-2 rounded-lg transition-colors">
                <div className="flex items-center gap-3">
                  <img src={`https://picsum.photos/seed/${i+10}/40/40`} className="w-10 h-10 rounded-full bg-slate-100" />
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{leader.name}</p>
                    <p className="text-[10px] text-slate-500">{leader.role}</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-slate-700">{leader.score}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm col-span-1">
          <h2 className="font-bold text-[#1e2d4d] mb-6 text-lg">Recent Activities</h2>
          <div className="space-y-6">
            {ACTIVITIES.map((activity) => (
              <div key={activity.id} className="relative pl-6 pb-2 border-l border-slate-100 last:border-none">
                <div className="absolute left-[-4.5px] top-1.5 w-2 h-2 rounded-full bg-rose-500"></div>
                <p className="text-xs text-slate-700 leading-relaxed font-medium">{activity.text}</p>
                <p className="text-[10px] text-slate-400 mt-1">{activity.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance & Audit Readiness */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 12-Month Performance Bar Chart */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm lg:col-span-2">
          <h2 className="font-bold text-[#1e2d4d] mb-6 text-lg">12-Month Performance</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PERFORMANCE_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={24}>
                  {PERFORMANCE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 3 ? '#38bdf8' : '#3b82f6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Audit Readiness */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm lg:col-span-1">
          <h2 className="font-bold text-[#1e2d4d] mb-6 text-lg">Audit Readiness</h2>
          <div className="flex flex-col items-center">
             <div className="relative h-40 flex items-center justify-center mb-4">
                <svg className="w-full h-full" viewBox="0 0 100 60">
                   <path d="M 10 50 A 40 40 0 0 1 90 50" fill="transparent" stroke="#f1f5f9" strokeWidth="6" strokeLinecap="round" />
                   <path d="M 10 50 A 40 40 0 0 1 85 30" fill="transparent" stroke="#22c55e" strokeWidth="6" strokeLinecap="round" strokeDasharray="100 1000" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center pt-8">
                   <span className="text-3xl font-bold text-slate-800">80%</span>
                   <span className="text-[10px] text-slate-400 uppercase font-bold tracking-tight">Readiness Level</span>
                </div>
             </div>
             
             <div className="grid grid-cols-2 gap-8 w-full border-t border-slate-100 pt-6">
                <div className="text-center">
                   <p className="text-xl font-bold text-slate-800">12</p>
                   <p className="text-[10px] text-slate-400 font-semibold uppercase">Overdue Stds</p>
                </div>
                <div className="text-center">
                   <p className="text-xl font-bold text-slate-800">5</p>
                   <p className="text-[10px] text-slate-400 font-semibold uppercase">Missing Evidence</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
