import React from 'react';
import { 
  Bell, 
  AlertTriangle, 
  Clock, 
  ArrowRight,
  ShieldAlert,
  Info
} from 'lucide-react';
import { CSSDAlert, NavModule } from '../../types';
import { useCSSD } from '../../context/CSSDContext';

interface AlertsPanelProps {
  onSelectModule?: (module: NavModule) => void;
}

export const AlertsPanel: React.FC<AlertsPanelProps> = ({ onSelectModule }) => {
  const { alerts } = useCSSD();

  const getTargetModule = (location: string): NavModule => {
    if (location.includes('Dispatch') || location.includes('Issue')) return 'Issue / Dispatch';
    if (location.includes('Quality')) return 'Biological Indicators';
    if (location.includes('Sterilization')) return 'Sterilization';
    return 'Dashboard';
  };

  const getSeverityStyle = (severity: CSSDAlert['severity']) => {
    switch (severity) {
      case 'critical':
        return {
          badge: 'bg-rose-500/15 text-rose-300 border-rose-500/40',
          icon: <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0" />,
          card: 'border-rose-500/30 bg-rose-950/20 hover:border-rose-400/80'
        };
      case 'warning':
        return {
          badge: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
          icon: <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />,
          card: 'border-amber-500/30 bg-amber-950/20 hover:border-amber-400/80'
        };
      default:
        return {
          badge: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40',
          icon: <Info className="w-5 h-5 text-cyan-400 shrink-0" />,
          card: 'border-slate-800 bg-slate-950/60 hover:border-cyan-500/50'
        };
    }
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
        <div>
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Bell className="w-5 h-5 text-cyan-400" />
            <span>Active Alerts & Shift Pending Actions</span>
          </h3>
          <p className="text-xs text-slate-400">
            Priority OR dispatches, quality incubation reads, and equipment cycle notifications
          </p>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
          {alerts.length} Active Alerts
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {alerts.map((alert) => {
          const style = getSeverityStyle(alert.severity);
          const targetModule = getTargetModule(alert.location);
          return (
            <button
              key={alert.id}
              type="button"
              onClick={() => onSelectModule && onSelectModule(targetModule)}
              id={`alert-card-${alert.id}`}
              className={`text-left p-4 rounded-2xl border ${style.card} space-y-3 flex flex-col justify-between transition-all duration-200 hover:scale-[1.01] active:scale-[0.98] cursor-pointer group focus:outline-none focus:ring-2 focus:ring-cyan-500/40`}
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    {style.icon}
                    <h4 className="text-xs font-bold text-slate-100 group-hover:text-cyan-300 transition-colors leading-snug">
                      {alert.title}
                    </h4>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${style.badge} uppercase shrink-0`}>
                    {alert.severity}
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed mb-3">
                  {alert.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 space-y-2 text-[11px]">
                <div className="flex items-center justify-between text-slate-400 font-mono">
                  <span>{alert.location}</span>
                  <span className="flex items-center gap-1 text-slate-500">
                    <Clock className="w-3 h-3" /> {alert.timestamp}
                  </span>
                </div>

                <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-cyan-300 font-medium flex items-center justify-between group-hover:border-cyan-500/40 transition-colors">
                  <span>Action: {alert.actionRequired}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-cyan-400 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
