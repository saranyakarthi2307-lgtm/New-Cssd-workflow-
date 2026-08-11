import React from 'react';
import { 
  LayoutDashboard, 
  Inbox, 
  Sparkles, 
  SearchCheck, 
  PackageCheck, 
  Flame, 
  Wind, 
  Zap,
  Warehouse, 
  Send, 
  QrCode, 
  Boxes, 
  Wrench, 
  FlaskConical, 
  Dna, 
  Users, 
  BarChart3, 
  Archive, 
  Settings,
  ChevronRight,
  X
} from 'lucide-react';
import { NavModule } from '../../types';

interface SidebarNavProps {
  activeModule: NavModule;
  onSelectModule: (module: NavModule) => void;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
}

interface NavItemConfig {
  name: NavModule;
  icon: React.ElementType;
  badge?: string | number;
  badgeColor?: string;
}

interface NavGroup {
  category: string;
  items: NavItemConfig[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    category: 'Core Workflow',
    items: [
      { name: 'Dashboard', icon: LayoutDashboard },
      { name: 'Receiving', icon: Inbox, badge: '42', badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30' },
      { name: 'Cleaning / Decontamination', icon: Sparkles, badge: '18', badgeColor: 'bg-teal-500/20 text-teal-300 border-teal-500/30' },
      { name: 'Inspection & Assembly', icon: SearchCheck, badge: '26', badgeColor: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
      { name: 'Packaging', icon: PackageCheck, badge: '14', badgeColor: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30' },
      { name: 'Sterilization', icon: Flame, badge: '6 Active', badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30' },
      { name: 'ETO Sterilization', icon: Wind, badge: '2 Active', badgeColor: 'bg-purple-500/20 text-purple-300 border-purple-500/30' },
      { name: 'Plasma / Low-Temperature Sterilization', icon: Zap, badge: '3 Active', badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30' },
      { name: 'Storage', icon: Warehouse, badge: '1,240', badgeColor: 'bg-slate-700 text-slate-300 border-slate-600' },
      { name: 'Issue / Dispatch', icon: Send, badge: '31 OR', badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' },
      { name: 'Traceability', icon: QrCode },
    ]
  },
  {
    category: 'Assets & Quality',
    items: [
      { name: 'Inventory', icon: Boxes },
      { name: 'Equipment', icon: Wrench, badge: '8 Units', badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30' },
      { name: 'Chemical Indicators', icon: FlaskConical },
      { name: 'Biological Indicators', icon: Dna, badge: '1 Pending', badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/30' },
    ]
  },
  {
    category: 'Administration',
    items: [
      { name: 'Staff', icon: Users, badge: '32 Staff', badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30' },
      { name: 'Reports', icon: BarChart3, badge: 'Demo Data', badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30' },
      { name: 'Archive', icon: Archive },
      { name: 'Settings', icon: Settings },
    ]
  }
];

export const SidebarNav: React.FC<SidebarNavProps> = ({
  activeModule,
  onSelectModule,
  isOpenMobile = false,
  onCloseMobile,
}) => {
  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div 
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside className={`
        fixed lg:static top-0 left-0 bottom-0 z-50
        w-72 bg-slate-900/95 border-r border-slate-800
        flex flex-col justify-between
        transition-transform duration-300 ease-in-out
        ${isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Mobile Header Close Button */}
        <div className="p-4 lg:hidden flex items-center justify-between border-b border-slate-800">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">CSSD Navigation</span>
          <button 
            onClick={onCloseMobile}
            className="p-1 text-slate-400 hover:text-slate-100 rounded-lg bg-slate-800/60"
            aria-label="Close navigation"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Navigation Items */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          {NAV_GROUPS.map((group) => (
            <div key={group.category} className="space-y-1">
              <h3 className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400/90 mb-2">
                {group.category}
              </h3>
              
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeModule === item.name;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => {
                        onSelectModule(item.name);
                        if (onCloseMobile) onCloseMobile();
                      }}
                      id={`nav-item-${item.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                      className={`
                        w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all group cursor-pointer touch-manipulation
                        ${isActive 
                          ? 'bg-gradient-to-r from-cyan-600/20 to-blue-600/20 text-cyan-300 border border-cyan-500/40 shadow-sm font-semibold' 
                          : 'text-slate-300 hover:text-slate-100 hover:bg-slate-800/60'
                        }
                      `}
                    >
                      <div className="flex items-center gap-3 truncate">
                        <Icon className={`w-4 h-4 shrink-0 transition-colors ${isActive ? 'text-cyan-400' : 'text-slate-400 group-hover:text-slate-200'}`} />
                        <span className="truncate">{item.name}</span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0 ml-2">
                        {item.badge && (
                          <span className={`px-2 py-0.5 rounded-md text-[10px] font-mono border font-semibold ${item.badgeColor || 'bg-slate-800 text-slate-300 border-slate-700'}`}>
                            {item.badge}
                          </span>
                        )}
                        {isActive && <ChevronRight className="w-3.5 h-3.5 text-cyan-400 shrink-0" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* CSSD Station Quick Status Box at bottom of Sidebar */}
        <div className="p-3 m-3 bg-slate-950/80 border border-slate-800 rounded-2xl text-[11px] text-slate-400">
          <div className="flex items-center justify-between mb-1">
            <span className="font-semibold text-slate-300">Shift Protocol</span>
            <span className="text-emerald-400 font-mono text-[10px]">ISO 13485</span>
          </div>
          <p className="text-[10px] text-slate-400 leading-snug">
            Biological Indicator Lot #2026-B82 active. Bowie-Dick test verified at 06:15 AM.
          </p>
        </div>
      </aside>
    </>
  );
};
