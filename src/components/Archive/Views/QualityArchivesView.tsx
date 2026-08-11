import React, { useState } from 'react';
import { ArchiveRecord } from '../archiveTypes';
import { Dna, FlaskConical, Eye, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface QualityArchivesViewProps {
  records: ArchiveRecord[];
  onSelectRecordDetail: (record: ArchiveRecord) => void;
}

export const QualityArchivesView: React.FC<QualityArchivesViewProps> = ({
  records,
  onSelectRecordDetail
}) => {
  const [subTab, setSubTab] = useState<'bi' | 'ci'>('bi');

  const biRecords = records.filter(r => r.recordType === 'Biological Indicator');
  const ciRecords = records.filter(r => r.recordType === 'Chemical Indicator');

  return (
    <div className="space-y-4">
      {/* Sub-tab Switcher */}
      <div className="flex items-center gap-2 p-1.5 bg-slate-900 border border-slate-800 rounded-xl">
        <button
          onClick={() => setSubTab('bi')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            subTab === 'bi'
              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Dna className="w-4 h-4 text-rose-400" />
          BI ARCHIVE ({biRecords.length})
        </button>

        <button
          onClick={() => setSubTab('ci')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            subTab === 'ci'
              ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <FlaskConical className="w-4 h-4 text-teal-400" />
          CI ARCHIVE ({ciRecords.length})
        </button>
      </div>

      {subTab === 'bi' ? (
        /* BI Table */
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-950 border-b border-slate-800 text-slate-400 uppercase text-[10px] font-bold tracking-wider">
                  <th className="p-3">BI Test ID</th>
                  <th className="p-3">BI Lot</th>
                  <th className="p-3">Process</th>
                  <th className="p-3">Sterilization Load</th>
                  <th className="p-3">Reader / Unit</th>
                  <th className="p-3">Control</th>
                  <th className="p-3">Result</th>
                  <th className="p-3">QA Decision</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Archive ID</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {biRecords.length === 0 ? (
                  <tr>
                    <td colSpan={11} className="p-6 text-center text-slate-500">
                      No Biological Indicator records in archive.
                    </td>
                  </tr>
                ) : (
                  biRecords.map((rec) => (
                    <tr key={rec.id} className="hover:bg-slate-800/50 transition-colors">
                      <td className="p-3 font-mono font-bold text-teal-300">
                        {rec.biTestId || rec.originalId}
                      </td>
                      <td className="p-3 font-mono text-slate-300 font-semibold">
                        {rec.biLot || 'BI-LOT-8820'}
                      </td>
                      <td className="p-3 text-slate-300">
                        Steam Sterilization
                      </td>
                      <td className="p-3 font-mono text-amber-300 font-bold">
                        {rec.loadId || 'ST-2026-0809-004'}
                      </td>
                      <td className="p-3 text-slate-400 font-mono">
                        {rec.equipmentId || 'AUTO-READ-02'}
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          POSITIVE (PASS)
                        </span>
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          NEGATIVE (PASS)
                        </span>
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                          RELEASED
                        </span>
                      </td>
                      <td className="p-3 text-slate-300">
                        {rec.createdDate}
                      </td>
                      <td className="p-3 font-mono text-cyan-400 font-bold">
                        {rec.id}
                      </td>
                      <td className="p-3 text-right">
                        <button
                          onClick={() => onSelectRecordDetail(rec)}
                          className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-300 text-[11px] font-bold border border-cyan-500/30 transition-all cursor-pointer flex items-center gap-1 ml-auto"
                        >
                          <Eye className="w-3 h-3" />
                          VIEW
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* CI Table */
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-950 border-b border-slate-800 text-slate-400 uppercase text-[10px] font-bold tracking-wider">
                  <th className="p-3">CI Test ID</th>
                  <th className="p-3">CI Lot</th>
                  <th className="p-3">Indicator Type</th>
                  <th className="p-3">Process</th>
                  <th className="p-3">Sterilization Load</th>
                  <th className="p-3">Result</th>
                  <th className="p-3">Operator</th>
                  <th className="p-3">Verification</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Archive ID</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {ciRecords.length === 0 ? (
                  <tr>
                    <td colSpan={11} className="p-6 text-center text-slate-500">
                      No Chemical Indicator records in archive.
                    </td>
                  </tr>
                ) : (
                  ciRecords.map((rec) => (
                    <tr key={rec.id} className="hover:bg-slate-800/50 transition-colors">
                      <td className="p-3 font-mono font-bold text-teal-300">
                        {rec.ciTestId || rec.originalId}
                      </td>
                      <td className="p-3 font-mono text-slate-300 font-semibold">
                        {rec.ciLot || 'CI-TYPE5-9921'}
                      </td>
                      <td className="p-3 text-slate-300 font-semibold">
                        Class 5 Integrator
                      </td>
                      <td className="p-3 text-slate-300">
                        Steam 134°C
                      </td>
                      <td className="p-3 font-mono text-amber-300 font-bold">
                        {rec.loadId || 'ST-2026-0809-004'}
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          ACCEPT (PASS)
                        </span>
                      </td>
                      <td className="p-3 font-mono text-slate-400">
                        {rec.archivedBy}
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                          VERIFIED
                        </span>
                      </td>
                      <td className="p-3 text-slate-300">
                        {rec.createdDate}
                      </td>
                      <td className="p-3 font-mono text-cyan-400 font-bold">
                        {rec.id}
                      </td>
                      <td className="p-3 text-right">
                        <button
                          onClick={() => onSelectRecordDetail(rec)}
                          className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-300 text-[11px] font-bold border border-cyan-500/30 transition-all cursor-pointer flex items-center gap-1 ml-auto"
                        >
                          <Eye className="w-3 h-3" />
                          VIEW
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
