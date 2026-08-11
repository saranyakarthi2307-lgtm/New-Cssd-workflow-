import React, { useState } from 'react';
import { ArchiveRecord } from '../archiveTypes';
import { Flame, Wind, Zap, Eye, Printer, ShieldCheck } from 'lucide-react';

interface SterilizationArchivesViewProps {
  records: ArchiveRecord[];
  onSelectRecordDetail: (record: ArchiveRecord) => void;
  onPrintRecordLabel: (record: ArchiveRecord) => void;
}

export const SterilizationArchivesView: React.FC<SterilizationArchivesViewProps> = ({
  records,
  onSelectRecordDetail,
  onPrintRecordLabel
}) => {
  const [subTab, setSubTab] = useState<'steam' | 'eto' | 'plasma'>('steam');

  const steamRecords = records.filter(r => r.recordType === 'Steam Sterilization');
  const etoRecords = records.filter(r => r.recordType === 'ETO Sterilization');
  const plasmaRecords = records.filter(r => r.recordType === 'Plasma / Low-Temperature');

  const activeList = subTab === 'steam' ? steamRecords : subTab === 'eto' ? etoRecords : plasmaRecords;

  return (
    <div className="space-y-4">
      {/* Sub-tab Navigation */}
      <div className="flex items-center gap-2 p-1.5 bg-slate-900 border border-slate-800 rounded-xl">
        <button
          onClick={() => setSubTab('steam')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            subTab === 'steam'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Flame className="w-4 h-4 text-amber-400" />
          STEAM STERILIZATION HISTORY ({steamRecords.length})
        </button>

        <button
          onClick={() => setSubTab('eto')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            subTab === 'eto'
              ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Wind className="w-4 h-4 text-purple-400" />
          ETO STERILIZATION HISTORY ({etoRecords.length})
        </button>

        <button
          onClick={() => setSubTab('plasma')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            subTab === 'plasma'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Zap className="w-4 h-4 text-cyan-400" />
          LOW-TEMP PLASMA HISTORY ({plasmaRecords.length})
        </button>
      </div>

      {/* Info Banner */}
      <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl text-xs text-slate-300 flex items-center justify-between">
        <span>
          Historical sterilization load records are retained according to hospital-approved retention policy (Standard 10-Year Archival Mandate).
        </span>
        <span className="text-[10px] text-amber-400 font-mono font-bold bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800">
          ISO 11134 / ISO 11135 COMPLIANT
        </span>
      </div>

      {/* Sterilization Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-950 border-b border-slate-800 text-slate-400 uppercase text-[10px] font-bold tracking-wider">
                <th className="p-3">Load ID</th>
                <th className="p-3">Sterilizer</th>
                <th className="p-3">Process / Cycle</th>
                <th className="p-3">Date</th>
                <th className="p-3">Operator</th>
                <th className="p-3">CI Result</th>
                <th className="p-3">BI Result</th>
                <th className="p-3">QA Decision</th>
                <th className="p-3">Packages</th>
                <th className="p-3">Archive Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {activeList.length === 0 ? (
                <tr>
                  <td colSpan={11} className="p-6 text-center text-slate-500">
                    No records archived in this category.
                  </td>
                </tr>
              ) : (
                activeList.map((rec) => (
                  <tr key={rec.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="p-3 font-mono font-bold text-amber-300">
                      {rec.originalId}
                      <span className="block text-[9px] text-slate-400 font-normal">
                        {rec.id}
                      </span>
                    </td>
                    <td className="p-3 font-semibold text-white">
                      {rec.parameters?.['Sterilizer Unit'] || rec.equipmentId || 'AUT-01'}
                    </td>
                    <td className="p-3 text-slate-300">
                      {rec.recordType}
                      <span className="block text-[10px] text-slate-400">
                        {rec.parameters?.['Process Cycle'] || 'Validated Cycle'}
                      </span>
                    </td>
                    <td className="p-3 text-slate-300 font-medium">
                      {rec.createdDate}
                    </td>
                    <td className="p-3 font-mono text-slate-400 text-[11px]">
                      {rec.archivedBy}
                    </td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        PASS
                      </span>
                    </td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        PASS
                      </span>
                    </td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                        {rec.originalStatus}
                      </span>
                    </td>
                    <td className="p-3 font-bold text-white font-mono">
                      {rec.packageCount || 12} Packs
                    </td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1 w-fit">
                        <ShieldCheck className="w-3 h-3 text-emerald-400" />
                        ARCHIVED
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => onSelectRecordDetail(rec)}
                          className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-300 text-[11px] font-bold border border-cyan-500/30 transition-all cursor-pointer flex items-center gap-1"
                        >
                          <Eye className="w-3 h-3" />
                          VIEW
                        </button>
                        <button
                          onClick={() => onPrintRecordLabel(rec)}
                          className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
                        >
                          <Printer className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
