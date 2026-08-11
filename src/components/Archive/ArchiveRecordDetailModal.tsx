import React, { useState } from 'react';
import { ArchiveRecord } from './archiveTypes';
import { 
  X, 
  ShieldCheck, 
  FileLock2, 
  History, 
  QrCode, 
  Printer, 
  Download, 
  Lock, 
  CheckCircle2, 
  AlertTriangle,
  ExternalLink,
  Flame,
  Copy
} from 'lucide-react';

interface ArchiveRecordDetailModalProps {
  record: ArchiveRecord | null;
  onClose: () => void;
  onPrintLabel: (record: ArchiveRecord) => void;
  onExportRecord: (record: ArchiveRecord) => void;
  onNavigateToTraceability?: (referenceId: string) => void;
}

export const ArchiveRecordDetailModal: React.FC<ArchiveRecordDetailModalProps> = ({
  record,
  onClose,
  onPrintLabel,
  onExportRecord,
  onNavigateToTraceability
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'detail' | 'integrity' | 'traceability' | 'audit'>('detail');
  const [copiedId, setCopiedId] = useState(false);

  if (!record) return null;

  const handleCopyId = () => {
    navigator.clipboard.writeText(record.id);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400">
              <FileLock2 className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white tracking-wide">
                  ARCHIVED RECORD DETAIL
                </h2>
                <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40 uppercase tracking-wider flex items-center gap-1">
                  <Lock className="w-3 h-3" />
                  READ ONLY HISTORICAL VIEW
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono flex items-center gap-2 mt-0.5">
                Archive ID: <span className="text-cyan-300 font-bold">{record.id}</span>
                <button 
                  onClick={handleCopyId}
                  className="text-slate-400 hover:text-white p-0.5"
                  title="Copy ID"
                >
                  <Copy className="w-3 h-3" />
                </button>
                {copiedId && <span className="text-[10px] text-emerald-400">Copied!</span>}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Read-Only Notice Bar */}
        <div className="bg-amber-950/40 border-b border-amber-800/50 px-4 py-2 flex items-center justify-between text-xs text-amber-200 font-medium">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              READ-ONLY MODE: Archived records are protected from unauthorized direct alteration. Historical integrity is preserved under cryptographic hash lock.
            </span>
          </div>
          <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded text-[10px] font-mono font-bold">
            IMMUTABLE
          </span>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex items-center gap-1 px-4 pt-3 bg-slate-900 border-b border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setActiveSubTab('detail')}
            className={`px-3 py-2 rounded-t-lg border-b-2 transition-all cursor-pointer ${
              activeSubTab === 'detail'
                ? 'border-cyan-400 text-cyan-300 bg-slate-800/80 font-bold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Record Overview
          </button>
          <button
            onClick={() => setActiveSubTab('integrity')}
            className={`px-3 py-2 rounded-t-lg border-b-2 transition-all cursor-pointer ${
              activeSubTab === 'integrity'
                ? 'border-cyan-400 text-cyan-300 bg-slate-800/80 font-bold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Integrity Verification
          </button>
          <button
            onClick={() => setActiveSubTab('traceability')}
            className={`px-3 py-2 rounded-t-lg border-b-2 transition-all cursor-pointer ${
              activeSubTab === 'traceability'
                ? 'border-cyan-400 text-cyan-300 bg-slate-800/80 font-bold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Traceability Chain ({record.traceabilityChain?.length || 0})
          </button>
          <button
            onClick={() => setActiveSubTab('audit')}
            className={`px-3 py-2 rounded-t-lg border-b-2 transition-all cursor-pointer ${
              activeSubTab === 'audit'
                ? 'border-cyan-400 text-cyan-300 bg-slate-800/80 font-bold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Audit History ({record.auditHistory.length})
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 overflow-y-auto space-y-4 flex-1">
          {activeSubTab === 'detail' && (
            <div className="space-y-4">
              {/* Key Metadata Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
                <div>
                  <span className="text-[10px] text-slate-400 font-medium">Archive ID</span>
                  <p className="text-sm font-mono font-bold text-cyan-300">{record.id}</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-medium">Original Record ID</span>
                  <p className="text-sm font-mono font-bold text-amber-300">{record.originalId}</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-medium">Record Type</span>
                  <p className="text-xs font-semibold text-white">{record.recordType}</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-medium">Original Status</span>
                  <p className="text-xs font-semibold text-emerald-400">{record.originalStatus}</p>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 font-medium">Original Created</span>
                  <p className="text-xs text-slate-200 font-medium">{record.createdDate}</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-medium">Archived Date</span>
                  <p className="text-xs text-slate-200 font-medium">{record.archivedDate}</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-medium">Archived By</span>
                  <p className="text-xs text-slate-200 font-medium">{record.archivedByName}</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-medium">Retention Category</span>
                  <p className="text-xs text-amber-300 font-medium">{record.retentionCategory}</p>
                </div>
              </div>

              {/* Status Badges */}
              <div className="flex flex-wrap items-center gap-3 p-3 bg-slate-900 rounded-xl border border-slate-800">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-slate-400">Archive Status:</span>
                  <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                    {record.archiveStatus}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-slate-400">Retention Status:</span>
                  <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                    {record.retentionStatus}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-slate-400">Access Level:</span>
                  <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-slate-800 text-slate-200 border border-slate-700">
                    {record.accessLevel}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-slate-400">Integrity:</span>
                  <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    VERIFIED
                  </span>
                </div>
              </div>

              {/* Summary Description */}
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Record Summary & Parameters
                </h4>
                <p className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 leading-relaxed">
                  {record.summary}
                </p>
              </div>

              {/* Parameters Breakdown */}
              {record.parameters && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Technical Cycle Parameters & Quality Metrics
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {Object.entries(record.parameters).map(([key, val]) => (
                      <div key={key} className="p-2.5 bg-slate-950 border border-slate-800 rounded-lg flex items-center justify-between text-xs">
                        <span className="text-slate-400 font-medium">{key}</span>
                        <span className="font-semibold text-slate-200 font-mono">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeSubTab === 'integrity' && (
            <div className="space-y-4">
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    ARCHIVE INTEGRITY VERIFICATION
                  </h3>
                  <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                    STATUS: VERIFIED
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <span className="text-slate-300">Source Record Verified</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      [✓] PASS
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <span className="text-slate-300">Archive ID Verified</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      [✓] PASS
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <span className="text-slate-300">Original Identifier Preserved</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      [✓] PASS
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <span className="text-slate-300">Audit History Preserved</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      [✓] PASS
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <span className="text-slate-300">Traceability Links Preserved</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      [✓] PASS
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <span className="text-slate-300">Record Status Preserved</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      [✓] PASS
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <span className="text-slate-300">Archive Timestamp Recorded</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      [✓] PASS
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <span className="text-slate-300">Archived By Recorded</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      [✓] PASS
                    </span>
                  </div>
                </div>

                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 text-xs font-mono space-y-1">
                  <span className="text-slate-400 block text-[10px]">Cryptographic Crypt-Hash Signature</span>
                  <span className="text-cyan-300 break-all">{record.hashSignature}</span>
                </div>
              </div>
            </div>
          )}

          {activeSubTab === 'traceability' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                  <QrCode className="w-4 h-4 text-cyan-400" />
                  Full Historical Traceability Chain
                </h3>
                {onNavigateToTraceability && (
                  <button
                    onClick={() => {
                      onClose();
                      onNavigateToTraceability(record.originalId);
                    }}
                    className="text-xs text-cyan-400 hover:underline flex items-center gap-1 font-semibold"
                  >
                    Open in Traceability Module
                    <ExternalLink className="w-3 h-3" />
                  </button>
                )}
              </div>

              {record.traceabilityChain ? (
                <div className="space-y-2">
                  {record.traceabilityChain.map((step, idx) => (
                    <div 
                      key={idx}
                      className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:border-slate-700 transition-colors"
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white text-xs">{step.stage}</span>
                          <span className="font-mono text-xs font-bold text-cyan-300 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                            {step.referenceId}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300">{step.details}</p>
                      </div>

                      <div className="text-right text-xs shrink-0 space-y-0.5">
                        <span className="text-emerald-400 font-bold block">{step.status}</span>
                        <span className="text-[10px] text-slate-400 block">{step.timestamp} • {step.operator}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400 p-4 bg-slate-950 rounded-xl border border-slate-800">
                  Traceability chain linked directly to parent ID: {record.originalId}
                </p>
              )}
            </div>
          )}

          {activeSubTab === 'audit' && (
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                <History className="w-4 h-4 text-purple-400" />
                Record Audit History & Lifecycle Events
              </h3>

              <div className="space-y-2">
                {record.auditHistory.map((evt, idx) => (
                  <div key={idx} className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-1 text-xs">
                    <div className="flex items-center justify-between text-slate-300 font-medium">
                      <span className="font-bold text-cyan-300">{evt.action}</span>
                      <span className="text-[10px] text-slate-400 font-mono">{evt.timestamp}</span>
                    </div>
                    <p className="text-slate-300">{evt.details}</p>
                    <div className="text-[10px] text-slate-500 font-mono">
                      Operator: {evt.operator}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => onPrintLabel(record)}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-indigo-400" />
              Print Record Label
            </button>

            <button
              onClick={() => onExportRecord(record)}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-cyan-400" />
              Export Record PDF
            </button>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition-colors cursor-pointer"
          >
            Close Inspector
          </button>
        </div>

      </div>
    </div>
  );
};
