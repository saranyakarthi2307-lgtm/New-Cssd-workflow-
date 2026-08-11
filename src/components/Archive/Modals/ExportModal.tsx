import React, { useState } from 'react';
import { Download, X, FileText, CheckCircle2 } from 'lucide-react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose }) => {
  const [reportType, setReportType] = useState('Export Archive Inventory');
  const [format, setFormat] = useState('PDF');
  const [downloaded, setDownloaded] = useState(false);

  if (!isOpen) return null;

  const exportOptions = [
    'Export Archive Inventory',
    'Export Retention Report',
    'Export Disposal Review',
    'Export Quality Hold Report',
    'Export Archived Sterilization Report',
    'Export BI Archive Report',
    'Export CI Archive Report',
    'Export Audit Log',
    'Export Traceability History'
  ];

  const handleExport = () => {
    setDownloaded(true);
    setTimeout(() => {
      setDownloaded(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-5 space-y-4 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Download className="w-4 h-4 text-cyan-400" />
            EXPORT ARCHIVE REPORTS
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3 text-xs">
          <div>
            <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">
              Select Report Dataset
            </label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full p-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white"
            >
              {exportOptions.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">
              Export Format
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['PDF', 'CSV', 'EXCEL'].map(fmt => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setFormat(fmt)}
                  className={`p-2 rounded-lg border text-xs font-bold transition-all ${
                    format === fmt
                      ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/80'
                      : 'bg-slate-950 text-slate-400 border-slate-800'
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>

          {downloaded && (
            <div className="p-3 bg-emerald-950/60 border border-emerald-500/40 rounded-xl text-emerald-300 flex items-center gap-2 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Simulated report generated & downloaded ({format})!</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-slate-800 pt-3">
          <button
            onClick={onClose}
            className="px-3 py-1.5 bg-slate-800 text-slate-300 text-xs font-semibold rounded-lg"
          >
            Cancel
          </button>
          <button
            onClick={handleExport}
            className="px-4 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-lg flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            Generate Export
          </button>
        </div>
      </div>
    </div>
  );
};
