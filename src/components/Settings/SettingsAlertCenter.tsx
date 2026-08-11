import React from 'react';
import { 
  Bell, 
  AlertTriangle, 
  ShieldAlert, 
  Clock, 
  ArrowRight, 
  CheckCircle2,
  X
} from 'lucide-react';
import { SettingAlert } from './types';

interface SettingsAlertCenterProps {
  alerts: SettingAlert[];
  onActionClick: (alert: SettingAlert) => void;
  onDismissAlert: (alertId: string) => void;
}

export const SettingsAlertCenter: React.FC<SettingsAlertCenterProps> = ({
  alerts,
  onActionClick,
  onDismissAlert
}) => {
  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-amber-400" />
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
            ADMINISTRATION ALERT CENTER
          </h3>
        </div>
        <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 font-mono font-bold border border-amber-500/30">
          {alerts.length} Pending Actions
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {alerts.map((alt) => (
          <div
            key={alt.id}
            className={`
              p-3.5 rounded-2xl border transition-all space-y-2 flex flex-col justify-between relative group
              ${alt.priority === 'HIGH'
                ? 'bg-rose-950/20 border-rose-500/30 text-rose-200'
                : alt.priority === 'MEDIUM'
                ? 'bg-amber-950/20 border-amber-500/30 text-amber-200'
                : 'bg-slate-950 border-slate-800 text-slate-300'}
            `}
          >
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                  alt.priority === 'HIGH' ? 'bg-rose-500/20 text-rose-300' :
                  alt.priority === 'MEDIUM' ? 'bg-amber-500/20 text-amber-300' :
                  'bg-slate-800 text-slate-400'
                }`}>
                  {alt.priority} PRIORITY
                </span>

                <div className="flex items-center gap-1">
                  <span className="text-[10px] font-mono text-slate-500">{alt.timestamp}</span>
                  <button
                    type="button"
                    onClick={() => onDismissAlert(alt.id)}
                    className="p-1 text-slate-500 hover:text-slate-300 rounded cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              </div>

              <h4 className="text-xs font-bold text-slate-100 flex items-center gap-1.5 pt-1">
                {alt.priority === 'HIGH' && <ShieldAlert className="w-3.5 h-3.5 text-rose-400 shrink-0" />}
                <span>{alt.title}</span>
              </h4>

              <p className="text-[11px] text-slate-400 leading-snug">
                {alt.details}
              </p>
            </div>

            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px]">
              <span className="font-mono text-cyan-400">{alt.relatedModule}</span>
              <button
                type="button"
                onClick={() => onActionClick(alt)}
                className="text-xs font-bold text-cyan-300 hover:text-cyan-200 flex items-center gap-1 cursor-pointer"
              >
                <span>{alt.actionText}</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
