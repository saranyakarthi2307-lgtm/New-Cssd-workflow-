import React from 'react';
import { ArchiveAlert } from '../archiveTypes';
import { ShieldCheck, AlertTriangle, Activity, Bell, FileCheck, CheckCircle2 } from 'lucide-react';

interface ArchiveAlertsIntegrityViewProps {
  alerts: ArchiveAlert[];
}

export const ArchiveAlertsIntegrityView: React.FC<ArchiveAlertsIntegrityViewProps> = ({
  alerts
}) => {
  return (
    <div className="space-y-4">
      {/* Integrity Health Dashboard */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 shadow-lg space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-400" />
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              ARCHIVE SYSTEM INTEGRITY & RECORD HEALTH
            </h3>
          </div>
          <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
            DEMO / SIMULATED ARCHIVE HEALTH
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 font-semibold block">Records Verified</span>
            <span className="text-lg font-bold text-emerald-400">8,642</span>
            <p className="text-[9px] text-slate-500 mt-0.5">100% SHA-256 Passed</p>
          </div>

          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 font-semibold block">Traceability Links</span>
            <span className="text-lg font-bold text-cyan-400">99.8%</span>
            <p className="text-[9px] text-slate-500 mt-0.5">Chain Connected</p>
          </div>

          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 font-semibold block">Audit Events Preserved</span>
            <span className="text-lg font-bold text-purple-400">12,842</span>
            <p className="text-[9px] text-slate-500 mt-0.5">Immutable Logs</p>
          </div>

          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 font-semibold block">Integrity Exceptions</span>
            <span className="text-lg font-bold text-emerald-400">0</span>
            <p className="text-[9px] text-slate-500 mt-0.5">Zero Alterations</p>
          </div>

          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 font-semibold block">Records on Hold</span>
            <span className="text-lg font-bold text-amber-400">4</span>
            <p className="text-[9px] text-slate-500 mt-0.5">QA Protected</p>
          </div>
        </div>

        <p className="text-[10px] text-slate-400 italic">
          Disclaimer: Do not represent these simulated numbers as actual hospital compliance or clinical performance metrics.
        </p>
      </div>

      {/* Archive Quality Alerts Center */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 shadow-lg space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Bell className="w-4 h-4 text-amber-400" />
            ARCHIVE QUALITY & INTEGRITY ALERTS
          </h3>
          <span className="text-xs font-mono text-amber-400 font-bold">
            {alerts.length} Active Alerts
          </span>
        </div>

        <div className="space-y-2">
          {alerts.map((alt) => (
            <div 
              key={alt.id}
              className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                alt.priority === 'HIGH' || alt.priority === 'CRITICAL'
                  ? 'bg-rose-950/30 border-rose-500/40 text-rose-200'
                  : 'bg-slate-950 border-slate-800 text-slate-300'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${
                    alt.priority === 'HIGH' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  }`}>
                    {alt.type}
                  </span>
                  <span className="font-mono text-xs font-bold text-cyan-300">{alt.archiveId}</span>
                  <span className="text-[10px] text-slate-400">({alt.relatedRecord})</span>
                </div>
                <p className="text-xs font-medium">{alt.message}</p>
                <div className="text-[10px] text-slate-400">Action Required: <span className="text-slate-200 font-semibold">{alt.actionRequired}</span></div>
              </div>

              <div className="text-right shrink-0">
                <span className="text-[10px] font-mono text-slate-400 block">{alt.timestamp}</span>
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">{alt.priority} PRIORITY</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
