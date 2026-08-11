import React from 'react';
import { 
  Archive, 
  Flame, 
  PackageCheck, 
  FlaskConical, 
  FileText, 
  History, 
  AlertCircle, 
  Clock 
} from 'lucide-react';

interface ArchiveMetricsProps {
  onSelectFilter?: (status: string) => void;
  onSelectTab?: (tab: string) => void;
}

export const ArchiveMetrics: React.FC<ArchiveMetricsProps> = ({ onSelectFilter, onSelectTab }) => {
  const metrics = [
    {
      title: 'Total Archived Records',
      value: '8,642',
      subtext: 'Historical Records',
      icon: Archive,
      color: 'text-amber-400',
      bgColor: 'bg-amber-500/10',
      borderColor: 'border-amber-500/30',
      actionTab: 'records'
    },
    {
      title: 'Sterilization Loads',
      value: '1,284',
      subtext: 'Archived Loads',
      icon: Flame,
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10',
      borderColor: 'border-cyan-500/30',
      actionTab: 'sterilization'
    },
    {
      title: 'Packages / Trays',
      value: '4,920',
      subtext: 'Archived Assets',
      icon: PackageCheck,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/30',
      actionTab: 'records'
    },
    {
      title: 'BI / CI Records',
      value: '1,126',
      subtext: 'Quality Records',
      icon: FlaskConical,
      color: 'text-teal-400',
      bgColor: 'bg-teal-500/10',
      borderColor: 'border-teal-500/30',
      actionTab: 'quality'
    },
    {
      title: 'Reports Archived',
      value: '486',
      subtext: 'Historical Reports',
      icon: FileText,
      color: 'text-indigo-400',
      bgColor: 'bg-indigo-500/10',
      borderColor: 'border-indigo-500/30',
      actionTab: 'reports'
    },
    {
      title: 'Audit Events',
      value: '12,842',
      subtext: 'Preserved Events',
      icon: History,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/30',
      actionTab: 'access'
    },
    {
      title: 'Retention Review Due',
      value: '18',
      subtext: 'Action Required',
      icon: AlertCircle,
      color: 'text-rose-400',
      bgColor: 'bg-rose-500/10',
      borderColor: 'border-rose-500/30',
      highlight: true,
      actionTab: 'retention'
    },
    {
      title: 'Pending Archive',
      value: '32',
      subtext: 'Ready for Archival',
      icon: Clock,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10',
      borderColor: 'border-emerald-500/30',
      actionTab: 'records'
    }
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
      {metrics.map((item, index) => {
        const Icon = item.icon;
        return (
          <div
            key={index}
            onClick={() => {
              if (item.actionTab && onSelectTab) {
                onSelectTab(item.actionTab);
              }
            }}
            className={`p-3 rounded-xl border bg-slate-900/90 hover:bg-slate-800/90 transition-all cursor-pointer shadow-md group ${item.borderColor}`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-semibold text-slate-400 line-clamp-1 group-hover:text-slate-200 transition-colors">
                {item.title}
              </span>
              <div className={`p-1.5 rounded-md ${item.bgColor} ${item.color}`}>
                <Icon className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className="space-y-0.5">
              <div className="flex items-baseline justify-between">
                <span className={`text-lg font-black tracking-tight ${item.highlight ? 'text-rose-400' : 'text-white'}`}>
                  {item.value}
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium">
                {item.subtext}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
