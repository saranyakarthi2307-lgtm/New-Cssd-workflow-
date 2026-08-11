import React from 'react';
import { 
  Search, 
  X, 
  Save, 
  RotateCcw, 
  Users, 
  KeyRound, 
  ShieldCheck, 
  Bell, 
  QrCode, 
  GitBranch, 
  Activity, 
  Download, 
  FileText, 
  RefreshCw 
} from 'lucide-react';

interface SettingsQuickBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onClearSearch: () => void;
  onQuickAction: (actionId: string) => void;
  isSaving?: boolean;
}

export const SettingsQuickBar: React.FC<SettingsQuickBarProps> = ({
  searchQuery,
  onSearchChange,
  onClearSearch,
  onQuickAction,
  isSaving = false
}) => {
  const quickActions = [
    { id: 'save-config', label: 'Save Configuration', icon: Save, primary: true },
    { id: 'reset-changes', label: 'Reset Changes', icon: RotateCcw },
    { id: 'user-management', label: 'User Management', icon: Users },
    { id: 'role-permissions', label: 'Role Permissions', icon: KeyRound },
    { id: 'security-settings', label: 'Security Settings', icon: ShieldCheck },
    { id: 'notification-settings', label: 'Notification Settings', icon: Bell },
    { id: 'barcode-settings', label: 'Barcode Settings', icon: QrCode },
    { id: 'workflow-settings', label: 'Workflow Settings', icon: GitBranch },
    { id: 'run-diagnostics', label: 'Run Diagnostics', icon: Activity },
    { id: 'export-config', label: 'Export Configuration', icon: Download },
    { id: 'view-audit-log', label: 'View Audit Log', icon: FileText },
    { id: 'restore-defaults', label: 'Restore Defaults', icon: RefreshCw, danger: true },
  ];

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4">
      {/* Search Input Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4 text-cyan-400" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search configuration, user, role, setting, Change ID, Audit ID..."
            className="w-full pl-10 pr-10 py-2.5 bg-slate-950 border border-slate-800 rounded-2xl text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-sans"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={onClearSearch}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-200 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => onQuickAction('search')}
            className="flex-1 sm:flex-none py-2.5 px-4 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold rounded-2xl text-xs flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search</span>
          </button>
          {searchQuery && (
            <button
              type="button"
              onClick={onClearSearch}
              className="py-2.5 px-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-2xl text-xs font-semibold flex items-center gap-1 cursor-pointer transition-all"
            >
              <X className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      {/* Quick Action Button Grid */}
      <div className="pt-2 border-t border-slate-800/80">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            QUICK ADMINISTRATION ACTIONS
          </span>
          <span className="text-[10px] text-slate-500 font-mono">12 Operational Controls</span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-slate-800">
          {quickActions.map((qa) => {
            const IconComp = qa.icon;
            let btnClass = "py-2 px-3.5 rounded-xl text-xs font-semibold flex items-center gap-2 shrink-0 transition-all cursor-pointer border shadow-sm ";
            if (qa.primary) {
              btnClass += "bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-slate-950 border-cyan-400 font-bold";
            } else if (qa.danger) {
              btnClass += "bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 border-rose-500/30";
            } else {
              btnClass += "bg-slate-800/90 hover:bg-slate-700/90 text-slate-200 border-slate-700/80 hover:border-cyan-500/50";
            }

            return (
              <button
                key={qa.id}
                type="button"
                onClick={() => onQuickAction(qa.id)}
                disabled={qa.id === 'save-config' && isSaving}
                className={btnClass}
              >
                <IconComp className={`w-3.5 h-3.5 ${qa.primary ? 'text-slate-950' : 'text-cyan-400'}`} />
                <span>{qa.id === 'save-config' && isSaving ? 'Saving...' : qa.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
