import React from 'react';
import { 
  Flame, 
  Wind, 
  Zap, 
  FlaskConical, 
  Dna, 
  QrCode, 
  Boxes, 
  Wrench, 
  Users, 
  FileText 
} from 'lucide-react';

interface ArchiveCategoriesProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export const ArchiveCategories: React.FC<ArchiveCategoriesProps> = ({ 
  selectedCategory, 
  onSelectCategory 
}) => {
  const categories = [
    {
      id: 'STERILIZATION RECORDS',
      title: 'STERILIZATION RECORDS',
      desc: 'Steam sterilization cycles, load records, cycle summaries and release documentation.',
      icon: Flame,
      count: '1,284',
      badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/30'
    },
    {
      id: 'ETO RECORDS',
      title: 'ETO RECORDS',
      desc: 'ETO sterilization loads, monitoring records and associated QA documentation.',
      icon: Wind,
      count: '248',
      badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/30'
    },
    {
      id: 'PLASMA / LOW-TEMPERATURE',
      title: 'PLASMA / LOW-TEMP',
      desc: 'Hydrogen peroxide / low-temperature sterilization historical records.',
      icon: Zap,
      count: '312',
      badgeColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30'
    },
    {
      id: 'CHEMICAL INDICATORS',
      title: 'CHEMICAL INDICATORS',
      desc: 'Archived CI tests, lot records, results and load associations.',
      icon: FlaskConical,
      count: '620',
      badgeColor: 'text-teal-400 bg-teal-500/10 border-teal-500/30'
    },
    {
      id: 'BIOLOGICAL INDICATORS',
      title: 'BIOLOGICAL INDICATORS',
      desc: 'Archived BI tests, incubation records, controls and QA decisions.',
      icon: Dna,
      count: '506',
      badgeColor: 'text-rose-400 bg-rose-500/10 border-rose-500/30'
    },
    {
      id: 'TRACEABILITY RECORDS',
      title: 'TRACEABILITY RECORDS',
      desc: 'Historical tray, package, receiving and dispatch chains.',
      icon: QrCode,
      count: '4,920',
      badgeColor: 'text-blue-400 bg-blue-500/10 border-blue-500/30'
    },
    {
      id: 'INVENTORY HISTORY',
      title: 'INVENTORY HISTORY',
      desc: 'Historical stock movements, FEFO actions, adjustments and dispositions.',
      icon: Boxes,
      count: '1,840',
      badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30'
    },
    {
      id: 'EQUIPMENT RECORDS',
      title: 'EQUIPMENT RECORDS',
      desc: 'Maintenance, verification, calibration and equipment event history.',
      icon: Wrench,
      count: '310',
      badgeColor: 'text-amber-300 bg-amber-500/10 border-amber-500/30'
    },
    {
      id: 'STAFF / AUDIT RECORDS',
      title: 'STAFF / AUDIT RECORDS',
      desc: 'Historical workforce events, authorization actions and audit trails.',
      icon: Users,
      count: '12,842',
      badgeColor: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30'
    },
    {
      id: 'REPORTS',
      title: 'REPORTS',
      desc: 'Archived operational and quality reports.',
      icon: FileText,
      count: '486',
      badgeColor: 'text-slate-300 bg-slate-800 border-slate-700'
    }
  ];

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
          Archive Record Categories
        </h3>
        {selectedCategory !== 'ALL' && (
          <button
            onClick={() => onSelectCategory('ALL')}
            className="text-[11px] text-cyan-400 hover:underline font-medium"
          >
            Reset Category Filter
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-2.5">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isSelected = selectedCategory === cat.id;

          return (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(isSelected ? 'ALL' : cat.id)}
              className={`p-3 rounded-xl border transition-all cursor-pointer shadow-sm group ${
                isSelected 
                  ? 'bg-cyan-950/50 border-cyan-500/80 ring-1 ring-cyan-500/50' 
                  : 'bg-slate-900/80 hover:bg-slate-800/90 border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className={`p-1.5 rounded-lg border ${cat.badgeColor}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-xs font-mono font-bold text-slate-300 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                  {cat.count}
                </span>
              </div>
              <h4 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
                {cat.title}
              </h4>
              <p className="text-[10px] text-slate-400 line-clamp-2 mt-0.5 leading-relaxed">
                {cat.desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
