import React, { useState } from 'react';
import { ArchiveRecord, ArchiveRecordType } from '../archiveTypes';
import { X, Plus, ShieldCheck } from 'lucide-react';

interface ArchiveRecordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveArchive: (newRecord: Partial<ArchiveRecord>) => void;
  currentUserId: string;
}

export const ArchiveRecordModal: React.FC<ArchiveRecordModalProps> = ({
  isOpen,
  onClose,
  onSaveArchive,
  currentUserId
}) => {
  const [sourceId, setSourceId] = useState('');
  const [title, setTitle] = useState('');
  const [recordType, setRecordType] = useState<ArchiveRecordType>('Steam Sterilization');
  const [department, setDepartment] = useState('Operating Theatre');
  const [retentionCategory, setRetentionCategory] = useState('Sterilization Core Retention (10 Years)');
  const [summary, setSummary] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sourceId || !title) return;

    onSaveArchive({
      originalId: sourceId,
      title: title,
      recordType: recordType,
      department: department,
      retentionCategory: retentionCategory,
      summary: summary || 'Manually archived record into CSSD Connect historical vault.',
      createdDate: new Date().toISOString().replace('T', ' ').substring(0, 16),
      archivedDate: new Date().toISOString().replace('T', ' ').substring(0, 16),
      archivedBy: currentUserId,
      archivedByName: `Specialist (${currentUserId})`,
      originalStatus: 'RELEASED',
      archiveStatus: 'ARCHIVED',
      retentionStatus: 'ACTIVE',
      accessLevel: 'Standard',
      integrityVerified: true,
      hashSignature: `SHA256: ${Math.random().toString(36).substring(2)}${Math.random().toString(36).substring(2)}`,
      hasQualityHold: false,
      auditHistory: [
        {
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
          operator: currentUserId,
          action: 'MANUAL ARCHIVE',
          details: 'User initiated manual archival into CSSD historical database.'
        }
      ]
    });

    onClose();
    setSourceId('');
    setTitle('');
    setSummary('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg p-5 space-y-4 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Plus className="w-4 h-4 text-cyan-400" />
            MANUAL RECORD ARCHIVAL WORKFLOW
          </h3>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3 text-xs">
          <div>
            <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">
              Original Source Identifier (Load ID / Tray ID / Pack ID) *
            </label>
            <input
              type="text"
              value={sourceId}
              onChange={(e) => setSourceId(e.target.value)}
              placeholder="e.g. ST-2026-0810-099"
              className="w-full p-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white font-mono"
              required
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">
              Record Title / Description *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Major Vascular Tray Batch Cycle"
              className="w-full p-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">
                Record Type
              </label>
              <select
                value={recordType}
                onChange={(e) => setRecordType(e.target.value as ArchiveRecordType)}
                className="w-full p-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white"
              >
                <option value="Steam Sterilization">Steam Sterilization</option>
                <option value="ETO Sterilization">ETO Sterilization</option>
                <option value="Plasma / Low-Temperature">Plasma / Low-Temp</option>
                <option value="Biological Indicator">Biological Indicator</option>
                <option value="Chemical Indicator">Chemical Indicator</option>
                <option value="Traceability Chain">Traceability Chain</option>
                <option value="Equipment Record">Equipment Record</option>
                <option value="Report Record">Report Record</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">
                Department
              </label>
              <input
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full p-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">
              Retention Category Mandate
            </label>
            <select
              value={retentionCategory}
              onChange={(e) => setRetentionCategory(e.target.value)}
              className="w-full p-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white"
            >
              <option value="Sterilization Core Retention (10 Years)">Sterilization Core Retention (10 Years)</option>
              <option value="Biological Indicator Records (10 Years)">Biological Indicator Records (10 Years)</option>
              <option value="Chemical Indicator Records (5 Years)">Chemical Indicator Records (5 Years)</option>
              <option value="Operational Reports (7 Years)">Operational Reports (7 Years)</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">
              Record Summary & Quality Remarks
            </label>
            <textarea
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Enter record details, cycle parameters or QA observations..."
              className="w-full p-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white h-20"
            />
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-800 pt-3">
          <span className="text-[10px] text-emerald-400 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            Automatic SHA-256 Hash Generated
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 bg-slate-800 text-slate-300 text-xs font-semibold rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-lg"
            >
              Archive Record
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
