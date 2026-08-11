import React from 'react';
import { 
  Activity, 
  CheckCircle2, 
  Users, 
  Clock, 
  ShieldAlert, 
  GitCommit, 
  Bell, 
  DatabaseBackup 
} from 'lucide-react';

interface SettingsMetricsProps {
  activeUsersCount?: number;
  pendingApprovalsCount?: number;
  securityAlertsCount?: number;
  onQuickNavigate?: (category: string) => void;
}

export const SettingsMetrics: React.FC<SettingsMetricsProps> = ({
  activeUsersCount = 24,
  pendingApprovalsCount = 3,
  securityAlertsCount = 1,
  onQuickNavigate
}) => {
  const metrics = [
    {
      id: 'system-status',
      label: 'System Status',
      value: 'ONLINE',
      subtext: 'All Services Operational',
      icon: Activity,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10 border-emerald-500/20',
      category: 'System Diagnostics'
    },
    {
      id: 'config-status',
      label: 'Configuration Status',
      value: 'HEALTHY',
      subtext: '0 Critical Config Errors',
      icon: CheckCircle2,
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10 border-cyan-500/20',
      category: 'General Settings'
    },
    {
      id: 'active-users',
      label: 'Active Users',
      value: activeUsersCount.toString(),
      subtext: '28 Registered • 2 Inactive',
      icon: Users,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10 border-blue-500/20',
      category: 'User Management'
    },
    {
      id: 'pending-approvals',
      label: 'Pending Approvals',
      value: pendingApprovalsCount.toString(),
      subtext: 'Change Control Review',
      icon: Clock,
      color: 'text-amber-400',
      bgColor: 'bg-amber-500/10 border-amber-500/20',
      category: 'Roles & Permissions'
    },
    {
      id: 'security-alerts',
      label: 'Security Alerts',
      value: securityAlertsCount.toString(),
      subtext: '1 Non-Critical Flagged',
      icon: ShieldAlert,
      color: 'text-rose-400',
      bgColor: 'bg-rose-500/10 border-rose-500/20',
      category: 'Security'
    },
    {
      id: 'workflow-rules',
      label: 'Workflow Rules',
      value: '18 Active',
      subtext: '9 Stages Configured',
      icon: GitCommit,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10 border-purple-500/20',
      category: 'Workflow Configuration'
    },
    {
      id: 'notification-rules',
      label: 'Notification Rules',
      value: '12 Active',
      subtext: '4 Channels Configured',
      icon: Bell,
      color: 'text-teal-400',
      bgColor: 'bg-teal-500/10 border-teal-500/20',
      category: 'Notifications'
    },
    {
      id: 'backup-status',
      label: 'Backup Status',
      value: 'SIMULATED / VERIFIED',
      subtext: 'Last Snapshot 04:00 AM',
      icon: DatabaseBackup,
      color: 'text-cyan-300',
      bgColor: 'bg-cyan-500/10 border-cyan-500/20',
      category: 'Data Management'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((m) => {
        const IconComponent = m.icon;
        return (
          <div
            key={m.id}
            onClick={() => onQuickNavigate && onQuickNavigate(m.category)}
            className="bg-slate-900/80 border border-slate-800 hover:border-slate-700 rounded-2xl p-4 transition-all duration-200 hover:scale-[1.01] cursor-pointer group shadow-lg flex flex-col justify-between"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <p className="text-xs font-medium text-slate-400 group-hover:text-slate-300 transition-colors">
                  {m.label}
                </p>
                <h2 className={`text-xl font-extrabold ${m.color} tracking-tight`}>
                  {m.value}
                </h2>
              </div>
              <div className={`p-2.5 rounded-xl border ${m.bgColor} shrink-0`}>
                <IconComponent className={`w-5 h-5 ${m.color}`} />
              </div>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
              <span>{m.subtext}</span>
              <span className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity font-semibold">
                Manage &rarr;
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
