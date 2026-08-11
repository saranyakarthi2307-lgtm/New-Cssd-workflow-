import React from 'react';
import { 
  Sliders, 
  Building2, 
  GitBranch, 
  Users, 
  KeyRound, 
  ShieldCheck, 
  Lock, 
  Bell, 
  QrCode, 
  Network, 
  Flame, 
  FlaskConical, 
  Wrench, 
  Boxes, 
  FileSpreadsheet, 
  Archive, 
  FileText, 
  Database, 
  Activity, 
  Info 
} from 'lucide-react';
import { SettingsCategory } from './types';

interface SettingsCategoryNavProps {
  activeCategory: SettingsCategory;
  onSelectCategory: (category: SettingsCategory) => void;
}

interface NavGroup {
  groupName: string;
  items: { name: SettingsCategory; icon: React.ElementType }[];
}

const CATEGORY_GROUPS: NavGroup[] = [
  {
    groupName: 'General & Hospital',
    items: [
      { name: 'General Settings', icon: Sliders },
      { name: 'CSSD Configuration', icon: Building2 },
      { name: 'Workflow Configuration', icon: GitBranch },
    ]
  },
  {
    groupName: 'Access & Security',
    items: [
      { name: 'User Management', icon: Users },
      { name: 'Roles & Permissions', icon: KeyRound },
      { name: 'Security', icon: ShieldCheck },
      { name: 'Authentication', icon: Lock },
    ]
  },
  {
    groupName: 'System & Tracking',
    items: [
      { name: 'Notifications', icon: Bell },
      { name: 'Barcode / QR', icon: QrCode },
      { name: 'Traceability', icon: Network },
      { name: 'Sterilization Configuration', icon: Flame },
      { name: 'BI / CI Configuration', icon: FlaskConical },
      { name: 'Equipment Integration', icon: Wrench },
      { name: 'Inventory Configuration', icon: Boxes },
    ]
  },
  {
    groupName: 'Data & Maintenance',
    items: [
      { name: 'Reports & Export', icon: FileSpreadsheet },
      { name: 'Archive & Retention', icon: Archive },
      { name: 'Audit Log', icon: FileText },
      { name: 'Data Management', icon: Database },
      { name: 'System Diagnostics', icon: Activity },
      { name: 'About CSSD Connect', icon: Info },
    ]
  }
];

export const SettingsCategoryNav: React.FC<SettingsCategoryNavProps> = ({
  activeCategory,
  onSelectCategory
}) => {
  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 space-y-5 shadow-xl">
      <div className="flex items-center justify-between pb-2 border-b border-slate-800">
        <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
          SETTINGS CATEGORIES
        </span>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 font-mono font-semibold border border-cyan-500/20">
          20 Modules
        </span>
      </div>

      {/* Categories Accordion/Group Navigation */}
      <div className="space-y-4">
        {CATEGORY_GROUPS.map((group) => (
          <div key={group.groupName} className="space-y-1">
            <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-2 pt-1">
              {group.groupName}
            </h4>
            <div className="space-y-0.5">
              {group.items.map((cat) => {
                const IconComp = cat.icon;
                const isActive = activeCategory === cat.name;

                return (
                  <button
                    key={cat.name}
                    type="button"
                    onClick={() => onSelectCategory(cat.name)}
                    className={`
                      w-full flex items-center justify-between px-3 py-2.5 rounded-2xl text-xs font-semibold text-left transition-all cursor-pointer group
                      ${isActive
                        ? 'bg-gradient-to-r from-cyan-500/20 to-teal-500/10 text-cyan-300 border border-cyan-500/40 shadow-md font-bold'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent'}
                    `}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <IconComp className={`w-4 h-4 shrink-0 ${isActive ? 'text-cyan-400' : 'text-slate-500 group-hover:text-cyan-400'}`} />
                      <span className="truncate">{cat.name}</span>
                    </div>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
