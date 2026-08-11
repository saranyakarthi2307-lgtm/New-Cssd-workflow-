import React from 'react';
import { 
  ArchiveRecord 
} from './archiveTypes';
import { 
  Eye, 
  Printer, 
  ShieldCheck, 
  QrCode, 
  Lock, 
  FileCheck2, 
  AlertTriangle,
  RotateCcw
} from 'lucide-react';

interface ArchiveRecordTableProps {
  records: ArchiveRecord[];
  selectedRecordIds: string[];
  onToggleSelectRecord: (id: string) => void;
  onToggleSelectAll: () => void;
  onSelectRecordDetail: (record: ArchiveRecord) => void;
  onPrintRecordLabel: (record: ArchiveRecord) => void;
  onNavigateToTraceability?: (referenceId: string) => void;
}

export const ArchiveRecordTable: React.FC<ArchiveRecordTableProps> = ({
  records,
  selectedRecordIds,
  onToggleSelectRecord,
  onToggleSelectAll,
  onSelectRecordDetail,
  onPrintRecordLabel,
  onNavigateToTraceability
}) => {
  const allSelected = records.length > 0 && selectedRecordIds.length === records.length;

  const getStatusBadge = (status: string, hasHold: boolean) => {
    if (hasHold || status === 'QUALITY HOLD' || status === 'LEGAL HOLD') {
      return (
        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40 flex items-center gap-1 w-fit">
          <AlertTriangle className="w-3 h-3 text-rose-400" />
          QUALITY HOLD
        </span>
      );
    }

    switch (status) {
      case 'ARCHIVED':
      case 'VERIFIED':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1 w-fit">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            ARCHIVED
          </span>
        );
      case 'PENDING ARCHIVE':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 w-fit">
            PENDING ARCHIVE
          </span>
        );
      case 'RETENTION ACTIVE':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 w-fit">
            ACTIVE RETENTION
          </span>
        );
      case 'REVIEW DUE':
      case 'PENDING DISPOSAL REVIEW':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40 w-fit">
            RETENTION REVIEW
          </span>
        );
      case 'RESTORE REQUESTED':
      case 'RESTORED COPY CREATED':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40 flex items-center gap-1 w-fit">
            <RotateCcw className="w-3 h-3 text-purple-400" />
            RESTORED COPY
          </span>
        );
      default:
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-300 border border-slate-700 w-fit">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden shadow-lg">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-950 border-b border-slate-800 text-slate-400 uppercase text-[10px] font-bold tracking-wider">
              <th className="p-3 w-10 text-center">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={onToggleSelectAll}
                  className="rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-cyan-500"
                />
              </th>
              <th className="p-3">Archive ID & Record</th>
              <th className="p-3">Source & References</th>
              <th className="p-3">Archived Date & Operator</th>
              <th className="p-3">Status</th>
              <th className="p-3">Retention</th>
              <th className="p-3">Access Level</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {records.length === 0 ? (
              <tr>
                <td colSpan={8} className="p-8 text-center text-slate-500">
                  No archived records found matching search or filter parameters.
                </td>
              </tr>
            ) : (
              records.map((rec) => {
                const isSelected = selectedRecordIds.includes(rec.id);

                return (
                  <tr 
                    key={rec.id}
                    className={`hover:bg-slate-800/50 transition-colors ${
                      isSelected ? 'bg-cyan-950/30' : ''
                    }`}
                  >
                    <td className="p-3 text-center">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => onToggleSelectRecord(rec.id)}
                        className="rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-cyan-500"
                      />
                    </td>

                    {/* Archive ID & Record Title */}
                    <td className="p-3">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5 font-mono font-bold text-cyan-300">
                          <FileCheck2 className="w-3.5 h-3.5 text-cyan-400" />
                          <span>{rec.id}</span>
                          {rec.integrityVerified && (
                            <span className="text-[9px] bg-emerald-500/20 text-emerald-300 px-1 rounded border border-emerald-500/40">
                              ✓ VERIFIED
                            </span>
                          )}
                        </div>
                        <p className="font-semibold text-white line-clamp-1">
                          {rec.title}
                        </p>
                        <span className="text-[10px] text-slate-400">
                          Type: <span className="text-slate-300 font-medium">{rec.recordType}</span>
                        </span>
                      </div>
                    </td>

                    {/* Source & References */}
                    <td className="p-3">
                      <div className="space-y-1 text-[11px]">
                        <div className="font-mono text-amber-300 font-semibold">
                          Original: {rec.originalId}
                        </div>
                        {rec.packageId && (
                          <div className="text-slate-300 font-mono text-[10px]">
                            Pkg: {rec.packageId}
                          </div>
                        )}
                        {rec.trayId && (
                          <div className="text-slate-300 font-mono text-[10px]">
                            Tray: {rec.trayId}
                          </div>
                        )}
                        {rec.biTestId && (
                          <div className="text-teal-300 font-mono text-[10px]">
                            BI: {rec.biTestId}
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Archived Date & Operator */}
                    <td className="p-3 text-slate-300">
                      <div className="space-y-0.5">
                        <div className="font-medium text-slate-200">
                          {rec.archivedDate}
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono">
                          By: {rec.archivedBy}
                        </div>
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="p-3">
                      {getStatusBadge(rec.archiveStatus, rec.hasQualityHold)}
                    </td>

                    {/* Retention */}
                    <td className="p-3">
                      <div className="space-y-0.5">
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${
                          rec.retentionStatus === 'ACTIVE'
                            ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                            : rec.retentionStatus === 'HOLD'
                            ? 'bg-rose-500/10 text-rose-300 border-rose-500/30'
                            : 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                        }`}>
                          {rec.retentionStatus}
                        </span>
                        <p className="text-[9px] text-slate-400 line-clamp-1">
                          {rec.retentionCategory}
                        </p>
                      </div>
                    </td>

                    {/* Access Level */}
                    <td className="p-3">
                      <div className="flex items-center gap-1 text-[10px] text-slate-300 bg-slate-950 px-2 py-1 rounded border border-slate-800 w-fit font-medium">
                        <Lock className="w-3 h-3 text-cyan-400" />
                        {rec.accessLevel}
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => onSelectRecordDetail(rec)}
                          className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-300 text-[11px] font-bold border border-cyan-500/30 transition-all cursor-pointer flex items-center gap-1"
                          title="View Archive Detail"
                        >
                          <Eye className="w-3 h-3" />
                          VIEW
                        </button>

                        <button
                          onClick={() => onPrintRecordLabel(rec)}
                          className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-all cursor-pointer"
                          title="Print Archive Label"
                        >
                          <Printer className="w-3.5 h-3.5" />
                        </button>

                        {onNavigateToTraceability && (
                          <button
                            onClick={() => onNavigateToTraceability(rec.originalId)}
                            className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 transition-all cursor-pointer"
                            title="Trace Chain"
                          >
                            <QrCode className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
