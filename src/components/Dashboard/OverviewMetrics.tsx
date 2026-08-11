import React from 'react';
import { 
  Inbox, 
  Sparkles, 
  PackageCheck, 
  Flame, 
  Wind, 
  Zap,
  Warehouse, 
  Send, 
  AlertTriangle,
  ArrowUpRight
} from 'lucide-react';
import { NavModule } from '../../types';
import { useCSSD } from '../../context/CSSDContext';

interface OverviewMetricsProps {
  onSelectModule?: (module: NavModule) => void;
}

interface MetricItem {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ElementType;
  color: string;
  badge: string;
  badgeColor: string;
  targetModule: NavModule;
}

export const OverviewMetrics: React.FC<OverviewMetricsProps> = ({ onSelectModule }) => {
  const { computedStats } = useCSSD();

  const metrics: MetricItem[] = [
    {
      title: "Today's Receiving",
      value: `${computedStats.todayReceivingTrays} Trays`,
      subtitle: "Active queue items",
      icon: Inbox,
      color: "from-cyan-500/20 to-blue-500/10 border-cyan-500/30 text-cyan-400 hover:border-cyan-400/80",
      badge: "Normal Flow",
      badgeColor: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",
      targetModule: "Receiving"
    },
    {
      title: "Decontamination Queue",
      value: `${computedStats.deconQueueCount} Batches`,
      subtitle: "Avg wash time: 45m",
      icon: Sparkles,
      color: "from-teal-500/20 to-emerald-500/10 border-teal-500/30 text-teal-400 hover:border-teal-400/80",
      badge: "In Wash/Queue",
      badgeColor: "bg-amber-500/10 text-amber-300 border-amber-500/20",
      targetModule: "Cleaning / Decontamination"
    },
    {
      title: "Assembly & Packaging",
      value: `${computedStats.assemblyPackagingCount} Sets`,
      subtitle: "Inspected & Wrapped",
      icon: PackageCheck,
      color: "from-blue-500/20 to-indigo-500/10 border-blue-500/30 text-blue-400 hover:border-blue-400/80",
      badge: "Ready for Autoclave",
      badgeColor: "bg-blue-500/10 text-blue-300 border-blue-500/20",
      targetModule: "Packaging"
    },
    {
      title: "Steam Sterilization",
      value: `${computedStats.activeSteamCycles} Active Cycles`,
      subtitle: "Autoclaves 01, 02, 03",
      icon: Flame,
      color: "from-amber-500/20 to-orange-500/10 border-amber-500/30 text-amber-400 hover:border-amber-400/80",
      badge: "Holding @ 134°C",
      badgeColor: "bg-amber-500/10 text-amber-300 border-amber-500/20",
      targetModule: "Sterilization"
    },
    {
      title: "ETO Cycles",
      value: `${computedStats.activeETOCycles} Gas Batches`,
      subtitle: "Aeration & Exposure",
      icon: Wind,
      color: "from-purple-500/20 to-violet-500/10 border-purple-500/30 text-purple-400 hover:border-purple-400/80",
      badge: "Aeration Active",
      badgeColor: "bg-purple-500/10 text-purple-300 border-purple-500/20",
      targetModule: "ETO Sterilization"
    },
    {
      title: "Plasma / Low-Temp",
      value: `${computedStats.activePlasmaCycles} Active Loads`,
      subtitle: "H₂O₂ Vapor Systems",
      icon: Zap,
      color: "from-cyan-500/20 to-teal-500/10 border-cyan-500/30 text-cyan-400 hover:border-cyan-400/80",
      badge: "Low-Temp Active",
      badgeColor: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",
      targetModule: "Plasma / Low-Temperature Sterilization"
    },
    {
      title: "Sterile Inventory",
      value: `${computedStats.totalInventoryItems} Items`,
      subtitle: `${computedStats.sterileSetsCount} Sterile Sets`,
      icon: Warehouse,
      color: "from-slate-700/40 to-slate-800/20 border-slate-700 text-slate-300 hover:border-slate-500",
      badge: `${computedStats.lowStockCount} Low Stock`,
      badgeColor: computedStats.lowStockCount > 0 ? "bg-amber-500/10 text-amber-300 border-amber-500/30" : "bg-slate-800 text-slate-300 border-slate-700",
      targetModule: "Inventory"
    },
    {
      title: "Ready for Issue / OR",
      value: `${computedStats.readyForDispatchOrders} Orders`,
      subtitle: "Major Surgery & Trauma",
      icon: Send,
      color: "from-emerald-500/20 to-teal-500/10 border-emerald-500/30 text-emerald-400 hover:border-emerald-400/80",
      badge: "OR Request Queue",
      badgeColor: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
      targetModule: "Issue / Dispatch"
    },
    {
      title: "Alerts & Sign-Offs",
      value: `${computedStats.activeAlertsCount} Active`,
      subtitle: `${computedStats.pendingBiIncubationsCount} Pending BI Read`,
      icon: AlertTriangle,
      color: "from-rose-500/20 to-red-500/10 border-rose-500/30 text-rose-400 hover:border-rose-400/80",
      badge: "Attention Req.",
      badgeColor: "bg-rose-500/10 text-rose-300 border-rose-500/20",
      targetModule: "Biological Indicators"
    }
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          Workflow Real-Time Metrics Overview
        </h3>
        <span className="text-xs text-slate-400 font-mono">Tap any card to view station</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((item, idx) => {
          const Icon = item.icon;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onSelectModule && onSelectModule(item.targetModule)}
              id={`overview-card-${item.targetModule.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              className={`text-left bg-gradient-to-br ${item.color} bg-slate-900/90 border rounded-2xl p-4 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-slate-950/40 flex flex-col justify-between cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-500/40 group`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-slate-300 group-hover:text-white transition-colors">
                    {item.title}
                  </span>
                  <div className="p-2 bg-slate-950/70 rounded-xl border border-slate-800/80 group-hover:border-slate-700 transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <div className="text-2xl font-black text-slate-100 tracking-tight font-mono flex items-center justify-between">
                  <span>{item.value}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400" />
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs">
                <span className="text-slate-400 text-[11px] font-medium">{item.subtitle}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${item.badgeColor}`}>
                  {item.badge}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
