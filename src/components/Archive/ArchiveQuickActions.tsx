import React from 'react';
import { 
  Plus, 
  CheckSquare, 
  RotateCcw, 
  Eye, 
  Search, 
  QrCode, 
  Clock, 
  Download, 
  Printer 
} from 'lucide-react';

interface ArchiveQuickActionsProps {
  onOpenArchiveModal: () => void;
  onArchiveSelected: () => void;
  onOpenRestoreModal: () => void;
  onViewSelected: () => void;
  onFocusSearch: () => void;
  onOpenScanModal: () => void;
  onGoToRetention: () => void;
  onExportLog: () => void;
  onPrintRecord: () => void;
  selectedCount: number;
}

export const ArchiveQuickActions: React.FC<ArchiveQuickActionsProps> = ({
  onOpenArchiveModal,
  onArchiveSelected,
  onOpenRestoreModal,
  onViewSelected,
  onFocusSearch,
  onOpenScanModal,
  onGoToRetention,
  onExportLog,
  onPrintRecord,
  selectedCount
}) => {
  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-300 uppercase tracking-wider">
          <span>Quick Actions</span>
          {selectedCount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-[10px] font-mono border border-cyan-500/40">
              {selectedCount} Selected
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Primary Action */}
          <button
            onClick={onOpenArchiveModal}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold shadow-md shadow-cyan-900/20 transition-all cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            + Archive Record
          </button>

          {/* Batch action */}
          <button
            onClick={onArchiveSelected}
            disabled={selectedCount === 0}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
              selectedCount > 0 
                ? 'bg-slate-800 hover:bg-slate-700 text-cyan-300 border-cyan-500/40 cursor-pointer' 
                : 'bg-slate-950 text-slate-600 border-slate-850 cursor-not-allowed'
            }`}
          >
            <CheckSquare className="w-3.5 h-3.5" />
            Archive Selected
          </button>

          <button
            onClick={onOpenRestoreModal}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 text-xs font-semibold transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Restore / Reopen Record
          </button>

          <button
            onClick={onViewSelected}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-all cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-blue-400" />
            View Historical Record
          </button>

          <button
            onClick={onFocusSearch}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-all cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 text-slate-400" />
            Search Archive
          </button>

          <button
            onClick={onOpenScanModal}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/60 hover:bg-emerald-900/60 text-emerald-300 border border-emerald-500/40 text-xs font-semibold transition-all cursor-pointer"
          >
            <QrCode className="w-3.5 h-3.5" />
            Scan Barcode / QR
          </button>

          <button
            onClick={onGoToRetention}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-rose-300 border border-rose-500/30 text-xs font-semibold transition-all cursor-pointer"
          >
            <Clock className="w-3.5 h-3.5 text-rose-400" />
            Retention Review
          </button>

          <button
            onClick={onExportLog}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            Export Archive Log
          </button>

          <button
            onClick={onPrintRecord}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-all cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-indigo-400" />
            Print Record
          </button>
        </div>
      </div>
    </div>
  );
};
