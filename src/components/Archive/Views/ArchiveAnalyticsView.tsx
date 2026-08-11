import React from 'react';
import { BarChart3, PieChart, TrendingUp, AlertTriangle } from 'lucide-react';

export const ArchiveAnalyticsView: React.FC = () => {
  const cards = [
    { label: 'Archived This Month', val: '428', color: 'text-cyan-400' },
    { label: 'Sterilization Records', val: '182', color: 'text-amber-400' },
    { label: 'BI Records', val: '74', color: 'text-rose-400' },
    { label: 'CI Records', val: '91', color: 'text-teal-400' },
    { label: 'Traceability Records', val: '36', color: 'text-blue-400' },
    { label: 'Equipment Records', val: '24', color: 'text-indigo-400' },
    { label: 'Reports Archived', val: '21', color: 'text-purple-400' },
    { label: 'Retention Reviews Due', val: '18', color: 'text-rose-400' }
  ];

  return (
    <div className="space-y-4">
      {/* Analytics Banner */}
      <div className="p-3 bg-slate-900/90 border border-slate-800 rounded-xl flex items-center justify-between text-xs text-slate-300">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-cyan-400" />
          <span className="font-bold text-white uppercase tracking-wider">ARCHIVE HISTORICAL ANALYTICS & TRENDS</span>
        </div>
        <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
          DEMO / SIMULATED ANALYTICS
        </span>
      </div>

      {/* Top Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
        {cards.map((c, i) => (
          <div key={i} className="p-3 bg-slate-900/90 border border-slate-800 rounded-xl space-y-0.5">
            <span className="text-[10px] text-slate-400 font-semibold block line-clamp-1">{c.label}</span>
            <span className={`text-lg font-black tracking-tight ${c.color}`}>{c.val}</span>
          </div>
        ))}
      </div>

      {/* Simulated Visual Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Monthly Archive Trend */}
        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-xl space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-cyan-400" />
              Monthly Archive Trend (2026)
            </h4>
            <span className="text-[9px] font-mono text-slate-400">DEMO DATA</span>
          </div>
          <div className="h-32 bg-slate-950 rounded-lg p-3 border border-slate-800 flex items-end justify-between gap-2">
            {[
              { m: 'Jan', v: 380 },
              { m: 'Feb', v: 410 },
              { m: 'Mar', v: 395 },
              { m: 'Apr', v: 440 },
              { m: 'May', v: 420 },
              { m: 'Jun', v: 460 },
              { m: 'Jul', v: 480 },
              { m: 'Aug', v: 428 }
            ].map((item, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                <div 
                  className="w-full bg-gradient-to-t from-cyan-600 to-cyan-400 rounded-t transition-all hover:opacity-80"
                  style={{ height: `${(item.v / 500) * 100}%` }}
                />
                <span className="text-[9px] font-mono text-slate-400">{item.m}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Archive Records by Category */}
        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-xl space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <PieChart className="w-4 h-4 text-amber-400" />
              Archive Records by Category
            </h4>
            <span className="text-[9px] font-mono text-slate-400">DEMO DATA</span>
          </div>
          <div className="space-y-2 text-xs">
            {[
              { cat: 'Traceability Assets (57%)', pct: 'w-[57%]', color: 'bg-blue-500' },
              { cat: 'Sterilization Loads (15%)', pct: 'w-[15%]', color: 'bg-amber-500' },
              { cat: 'Chemical Indicators (13%)', pct: 'w-[13%]', color: 'bg-teal-500' },
              { cat: 'Biological Indicators (9%)', pct: 'w-[9%]', color: 'bg-rose-500' },
              { cat: 'Reports & Audit (6%)', pct: 'w-[6%]', color: 'bg-purple-500' }
            ].map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-[11px] text-slate-300">
                  <span>{item.cat}</span>
                </div>
                <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div className={`h-full ${item.color} ${item.pct} rounded-full`} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Retention Status Distribution */}
        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-xl space-y-3">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">
            Retention Status Distribution
          </h4>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800">
              <span className="text-slate-400 text-[10px]">Active Retention</span>
              <p className="text-base font-bold text-emerald-400">95.0% (8,210)</p>
            </div>
            <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800">
              <span className="text-slate-400 text-[10px]">Retention Review Due</span>
              <p className="text-base font-bold text-amber-400">0.2% (18)</p>
            </div>
            <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800">
              <span className="text-slate-400 text-[10px]">Retention Complete</span>
              <p className="text-base font-bold text-cyan-400">4.4% (382)</p>
            </div>
            <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800">
              <span className="text-slate-400 text-[10px]">Active Hold</span>
              <p className="text-base font-bold text-purple-400">0.4% (32)</p>
            </div>
          </div>
        </div>

        {/* Quality Hold & Exception Trend */}
        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-xl space-y-3">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">
            Quality Hold Trend & Regulatory Audits
          </h4>
          <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-2 text-xs">
            <div className="flex justify-between items-center text-slate-300">
              <span>Active CAPA Holds</span>
              <span className="font-bold text-purple-400">2 Records</span>
            </div>
            <div className="flex justify-between items-center text-slate-300">
              <span>ISO 13485 Audit Samples Checked</span>
              <span className="font-bold text-emerald-400">100% Compliant</span>
            </div>
            <div className="flex justify-between items-center text-slate-300">
              <span>Unmodified Source Integrity Rate</span>
              <span className="font-bold text-cyan-400">100.0%</span>
            </div>
          </div>
        </div>

      </div>

      <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-center text-[10px] text-slate-400">
        All analytics presented in this section are simulated frontend demonstration metrics. Do not infer clinical performance or regulatory compliance from simulated data.
      </div>
    </div>
  );
};
