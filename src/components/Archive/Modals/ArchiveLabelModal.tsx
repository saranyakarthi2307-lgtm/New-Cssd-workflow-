import React from 'react';
import { ArchiveRecord } from '../archiveTypes';
import { X, Printer, QrCode, ShieldCheck, FileLock2 } from 'lucide-react';

interface ArchiveLabelModalProps {
  record: ArchiveRecord | null;
  onClose: () => void;
}

export const ArchiveLabelModal: React.FC<ArchiveLabelModalProps> = ({
  record,
  onClose
}) => {
  if (!record) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-5 space-y-4 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Printer className="w-4 h-4 text-indigo-400" />
            PRINT ARCHIVE RECORD LABEL
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Physical Label Mockup */}
        <div className="p-5 bg-white text-slate-950 rounded-xl border-2 border-slate-900 space-y-3 font-mono shadow-inner">
          <div className="flex items-center justify-between border-b-2 border-slate-950 pb-2">
            <div className="flex items-center gap-1.5 font-sans font-bold text-xs uppercase tracking-wider">
              <FileLock2 className="w-4 h-4 text-slate-900" />
              CSSD ARCHIVE RECORD
            </div>
            <span className="text-[10px] font-bold border border-slate-950 px-1.5 py-0.5 rounded">
              VERIFIED
            </span>
          </div>

          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="font-sans font-semibold text-slate-600">Archive ID:</span>
              <span className="font-bold text-slate-950 text-sm">{record.id}</span>
            </div>

            <div className="flex justify-between">
              <span className="font-sans font-semibold text-slate-600">Original Source:</span>
              <span className="font-bold text-slate-950">{record.originalId}</span>
            </div>

            <div className="flex justify-between">
              <span className="font-sans font-semibold text-slate-600">Record Type:</span>
              <span className="font-bold text-slate-900">{record.recordType}</span>
            </div>

            <div className="flex justify-between">
              <span className="font-sans font-semibold text-slate-600">Archived Date:</span>
              <span className="font-bold text-slate-950">{record.archivedDate}</span>
            </div>

            <div className="flex justify-between">
              <span className="font-sans font-semibold text-slate-600">Retention Status:</span>
              <span className="font-bold text-slate-950">{record.retentionStatus}</span>
            </div>

            <div className="flex justify-between">
              <span className="font-sans font-semibold text-slate-600">Access Level:</span>
              <span className="font-bold text-slate-950">{record.accessLevel}</span>
            </div>
          </div>

          {/* Barcode & QR Code visual */}
          <div className="pt-2 border-t border-slate-300 flex items-center justify-between">
            <div className="space-y-1">
              <div className="bg-slate-950 text-white font-mono text-[9px] px-2 py-1 tracking-widest text-center">
                * {record.id} *
              </div>
              <p className="text-[8px] font-sans text-slate-600">
                CSSD Archive Record Vault Seal
              </p>
            </div>

            <div className="p-2 border border-slate-950 rounded bg-slate-100 text-slate-950">
              <QrCode className="w-10 h-10" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-800 pt-3">
          <span className="text-[10px] text-slate-400">
            Standard 2x3 Thermal Archive Label Format
          </span>

          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-3 py-1.5 bg-slate-800 text-slate-300 text-xs font-semibold rounded-lg"
            >
              Cancel
            </button>
            <button
              onClick={handlePrint}
              className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              Print Label
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
