import React from 'react';
import { 
  Archive, 
  ShieldCheck, 
  AlertTriangle, 
  ArrowLeft, 
  Monitor, 
  Clock, 
  UserCheck, 
  FileLock2 
} from 'lucide-react';
import { User } from '../../types';

interface ArchiveHeaderProps {
  user: User;
  onBackToDashboard: () => void;
}

export const ArchiveHeader: React.FC<ArchiveHeaderProps> = ({ user, onBackToDashboard }) => {
  return (
    <div className="space-y-4">
      {/* Top Bar with Workstation Info & Navigation */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-slate-900/90 border border-slate-800 rounded-xl p-4 shadow-lg backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToDashboard}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold border border-slate-700 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Dashboard
          </button>
          <div className="h-4 w-[1px] bg-slate-800 hidden sm:block" />
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-gradient-to-br from-amber-500/20 to-cyan-500/20 border border-amber-500/30 text-amber-400">
              <Archive className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-white tracking-wide">
                  CSSD ARCHIVE & HISTORICAL RECORDS
                </h1>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 uppercase tracking-wider">
                  DEMO / FRONTEND SIMULATION
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Historical Record Retention, Archived Sterilization Loads, Package History, Quality Records, Audit Preservation & Traceability
              </p>
            </div>
          </div>
        </div>

        {/* Workstation & Operator Credentials */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-300">
            <Monitor className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-slate-400">Workstation:</span>
            <span className="font-semibold text-slate-200">CSSD ARCHIVE & RECORDS WORKSTATION</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-300">
            <span className="text-slate-400">Terminal:</span>
            <span className="font-semibold text-amber-400">Terminal #04</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-300">
            <Clock className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-slate-400">Shift:</span>
            <span className="font-semibold text-slate-200">Morning (06:00 - 14:00)</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-950/60 border border-cyan-800/50 text-cyan-200">
            <UserCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-semibold">EMP</span>
            <span className="text-slate-300">Sterilization Specialist (EMP-8042)</span>
            <span className="text-[10px] bg-cyan-500/20 px-1.5 py-0.5 rounded text-cyan-300 font-mono">
              ID: EMP-8042
            </span>
          </div>
        </div>
      </div>

      {/* Prominent Quality Notice Banner */}
      <div className="bg-gradient-to-r from-amber-950/40 via-slate-900/90 to-cyan-950/40 border border-amber-500/30 rounded-xl p-4 shadow-md">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-400 shrink-0 mt-0.5">
            <FileLock2 className="w-5 h-5" />
          </div>
          <div className="space-y-1 text-xs">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-amber-300 tracking-wide uppercase text-xs flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                ARCHIVE & RECORD RETENTION QUALITY NOTICE
              </h2>
              <span className="text-[10px] text-amber-400 font-mono font-semibold bg-amber-900/40 px-2 py-0.5 rounded border border-amber-700/50">
                SOP-CSSD-ARC-2026
              </span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Archived records shown in this module are <span className="text-amber-200 font-semibold">simulated frontend demonstration data</span>.
              Actual record retention periods, archival policies, legal requirements, destruction schedules, access permissions and historical record management must follow hospital-approved policies, CSSD SOPs, applicable regulatory requirements and the organization's document-control system.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-[11px] text-slate-400">
              <span className="flex items-center gap-1 text-emerald-400 font-medium">
                ✓ Protected from unauthorized alteration or deletion
              </span>
              <span className="flex items-center gap-1 text-cyan-400 font-medium">
                ✓ Fully traceable to original source record & audit history
              </span>
              <span className="flex items-center gap-1 text-amber-400 font-medium">
                ✓ Cryptographic SHA-256 integrity signatures applied
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
