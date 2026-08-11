import React from 'react';
import { Shield, Activity, LogOut, Clock, Building2, Menu, User as UserIcon } from 'lucide-react';
import { User } from '../../types';

interface AppHeaderProps {
  user: User;
  onLogout: () => void;
  onToggleMobileNav?: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({ 
  user, 
  onLogout,
  onToggleMobileNav 
}) => {
  return (
    <header className="w-full bg-slate-900/90 backdrop-blur-md border-b border-slate-800 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Mobile Menu Toggle & Brand Logo */}
        <div className="flex items-center gap-3">
          {onToggleMobileNav && (
            <button
              type="button"
              onClick={onToggleMobileNav}
              id="mobile-nav-toggle-btn"
              className="lg:hidden p-2 text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 rounded-xl border border-slate-700/80 cursor-pointer touch-manipulation"
              aria-label="Toggle Navigation Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}

          <div className="flex items-center gap-3">
            <div className="p-2 bg-slate-950 border border-cyan-500/30 rounded-xl text-cyan-400">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-slate-100 tracking-tight">CSSD Connect</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  ACTIVE
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">Central Sterile Supply Department</p>
            </div>
          </div>
        </div>

        {/* Active Shift & Station Badge & Header Notification */}
        <div className="hidden lg:flex items-center gap-3 text-xs text-slate-300">
          <div className="flex items-center gap-2 px-3 py-1 rounded-xl bg-slate-950/90 border border-slate-800 text-[11px] font-mono">
            <span className="text-cyan-400 font-bold">Shift Protocol</span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-400">ISO 13485 Guidance</span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-300">BI Lot #2026-B82 active. Bowie-Dick test verified at 06:15 AM.</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950/80 border border-slate-800">
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-slate-400">Shift:</span>
            <span className="font-medium text-slate-200">{user.shift.split(' ')[0]}</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950/80 border border-slate-800">
            <Building2 className="w-3.5 h-3.5 text-teal-400" />
            <span className="text-slate-400">Station:</span>
            <span className="font-medium text-slate-200 truncate max-w-[150px]">{user.stationId}</span>
          </div>
        </div>

        {/* User Badge & Logout */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-slate-950/60 border border-slate-800">
            <div className="w-7 h-7 rounded-lg bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 flex items-center justify-center font-bold text-xs font-mono">
              {user.employeeId.substring(0, 3)}
            </div>
            <div className="text-left">
              <p className="text-xs font-semibold text-slate-200 leading-none">{user.name}</p>
              <p className="text-[10px] text-cyan-400 font-mono mt-0.5">{user.role}</p>
            </div>
          </div>

          <button
            onClick={onLogout}
            id="logout-button"
            className="flex items-center gap-2 py-2 px-3.5 bg-slate-800 hover:bg-rose-950/40 hover:text-rose-300 hover:border-rose-500/30 text-slate-300 border border-slate-700/80 text-xs font-medium rounded-xl transition-all"
            title="Sign out of shift session"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </div>
    </header>
  );
};

