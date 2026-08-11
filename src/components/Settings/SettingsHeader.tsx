import React from 'react';
import { 
  ShieldAlert, 
  Terminal, 
  Clock, 
  UserCheck, 
  Sliders, 
  CheckCircle2, 
  AlertTriangle,
  ArrowLeft
} from 'lucide-react';
import { User } from '../../types';

interface SettingsHeaderProps {
  user: User;
  onBackToDashboard: () => void;
}

export const SettingsHeader: React.FC<SettingsHeaderProps> = ({ user, onBackToDashboard }) => {
  return (
    <div className="space-y-4 animate-fade-in">
      {/* Top Banner Header */}
      <div className="relative overflow-hidden bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-teal-400" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold tracking-wide uppercase">
                <Sliders className="w-3.5 h-3.5 text-cyan-400" /> CSSD SYSTEM SETTINGS
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold">
                <AlertTriangle className="w-3.5 h-3.5" /> DEMO / FRONTEND SIMULATION
              </span>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-mono">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" /> Terminal #04
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight flex items-center gap-3">
              <span>CSSD Connect System Administration <span className="text-cyan-400">Workstation</span></span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              System Configuration, Workflow Controls, User Access, Notifications, Audit Configuration & Application Preferences
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3 self-start lg:self-auto">
            <button
              type="button"
              onClick={onBackToDashboard}
              id="settings-back-dashboard-btn"
              className="py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-2xl text-xs font-semibold flex items-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-cyan-400" />
              <span>Back to Dashboard</span>
            </button>

            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl px-4 py-2.5 text-xs text-slate-300 space-y-1 w-full sm:w-auto">
              <div className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-cyan-400" />
                <span className="font-semibold text-slate-100">{user.name || 'EMP-8042'}</span>
                <span className="text-slate-500">•</span>
                <span className="text-cyan-300">{user.role || 'Sterilization Specialist'}</span>
              </div>
              <div className="text-slate-400 font-mono text-[11px] flex items-center gap-2">
                <span>ID: {user.employeeId || 'EMP-8042'} • Sterilization Technician</span>
                <span className="text-slate-600">|</span>
                <span className="flex items-center gap-1 text-slate-300">
                  <Clock className="w-3 h-3 text-teal-400" /> Shift: Morning (06:00 - 14:00)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Safety / Administration Notice Banner */}
      <div className="bg-amber-950/20 border border-amber-500/30 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start gap-4">
        <div className="p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-400 shrink-0 mt-0.5">
          <ShieldAlert className="w-5 h-5" />
        </div>
        <div className="space-y-1 flex-1">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h3 className="text-sm font-bold text-amber-300 uppercase tracking-wider flex items-center gap-2">
              <span>SYSTEM CONFIGURATION NOTICE</span>
            </h3>
            <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold">
              SOP & Regulatory Guardrail
            </span>
          </div>
          <p className="text-xs text-amber-200/90 leading-relaxed">
            Settings displayed in this module are simulated frontend configuration data. Actual hospital configuration, user authorization, access privileges, workflow rules, equipment integration, notification policies, data retention and security controls must follow hospital-approved policies, CSSD SOPs, IT security requirements and applicable regulatory requirements.
          </p>
          <p className="text-[11px] font-semibold text-amber-400/90 pt-1">
            ⚠️ Do not represent the application itself as ISO certified.
          </p>
        </div>
      </div>
    </div>
  );
};
