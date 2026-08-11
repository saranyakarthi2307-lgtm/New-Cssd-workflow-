import React, { useState } from 'react';
import { 
  RetentionReviewItem, 
  QualityHoldItem, 
  ArchiveRecord 
} from '../archiveTypes';
import { 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  ShieldAlert, 
  Lock, 
  FileLock2, 
  Trash2, 
  Check, 
  X, 
  AlertTriangle,
  History
} from 'lucide-react';

interface RetentionManagementViewProps {
  retentionItems: RetentionReviewItem[];
  qualityHolds: QualityHoldItem[];
  records: ArchiveRecord[];
  onReviewDecision: (
    itemId: string, 
    decision: string, 
    reviewerId: string, 
    remarks: string
  ) => void;
  onDisposalAction: (
    archiveId: string, 
    action: 'APPROVE' | 'REJECT' | 'HOLD', 
    reason: string
  ) => void;
  onToggleQualityHold: (
    archiveId: string, 
    reason: string, 
    notes: string
  ) => void;
}

export const RetentionManagementView: React.FC<RetentionManagementViewProps> = ({
  retentionItems,
  qualityHolds,
  records,
  onReviewDecision,
  onDisposalAction,
  onToggleQualityHold
}) => {
  const [activeTab, setActiveTab] = useState<'review' | 'disposal' | 'holds'>('review');

  // Modal states
  const [selectedReviewItem, setSelectedReviewItem] = useState<RetentionReviewItem | null>(null);
  const [reviewDecision, setReviewDecision] = useState<string>('CONTINUE RETENTION');
  const [reviewerId, setReviewerId] = useState<string>('QA-9011');
  const [reviewRemarks, setReviewRemarks] = useState<string>('');

  // Disposal Modal state
  const [selectedDisposalId, setSelectedDisposalId] = useState<string | null>(null);
  const [disposalReason, setDisposalReason] = useState<string>('');

  // Hold Modal state
  const [isHoldModalOpen, setIsHoldModalOpen] = useState(false);
  const [holdArchiveId, setHoldArchiveId] = useState<string>('ARC-2026-000184');
  const [holdReason, setHoldReason] = useState<string>('Quality Investigation');
  const [holdNotes, setHoldNotes] = useState<string>('');

  const handleReviewSubmit = () => {
    if (!selectedReviewItem) return;
    onReviewDecision(selectedReviewItem.id, reviewDecision, reviewerId, reviewRemarks);
    setSelectedReviewItem(null);
    setReviewRemarks('');
  };

  const handleDisposalSubmit = (action: 'APPROVE' | 'REJECT' | 'HOLD') => {
    if (!selectedDisposalId) return;
    onDisposalAction(selectedDisposalId, action, disposalReason);
    setSelectedDisposalId(null);
    setDisposalReason('');
  };

  const handleHoldSubmit = () => {
    if (!holdArchiveId) return;
    onToggleQualityHold(holdArchiveId, holdReason, holdNotes);
    setIsHoldModalOpen(false);
    setHoldNotes('');
  };

  return (
    <div className="space-y-4">
      {/* Retention Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <div className="p-3 bg-slate-900/90 border border-slate-800 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 font-semibold block uppercase">Active Retention</span>
            <span className="text-xl font-bold text-emerald-400">8,210</span>
          </div>
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
        </div>

        <div className="p-3 bg-slate-900/90 border border-slate-800 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 font-semibold block uppercase">Review Due</span>
            <span className="text-xl font-bold text-amber-400">18</span>
          </div>
          <Clock className="w-5 h-5 text-amber-400" />
        </div>

        <div className="p-3 bg-slate-900/90 border border-slate-800 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 font-semibold block uppercase">Retention Complete</span>
            <span className="text-xl font-bold text-cyan-400">382</span>
          </div>
          <FileLock2 className="w-5 h-5 text-cyan-400" />
        </div>

        <div className="p-3 bg-slate-900/90 border border-slate-800 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 font-semibold block uppercase">Pending Disposal Review</span>
            <span className="text-xl font-bold text-rose-400">12</span>
          </div>
          <AlertCircle className="w-5 h-5 text-rose-400" />
        </div>
      </div>

      {/* Hospital Policy Disclaimer Notice */}
      <div className="p-3 bg-slate-950 border border-amber-500/30 rounded-xl text-xs text-slate-300 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            <strong className="text-amber-300">Policy Mandate:</strong> Retention period according to hospital policy, applicable regulations and approved document-control requirements.
          </span>
        </div>
        <span className="text-[10px] text-slate-400 font-mono">
          ISO 13485 • Section 4.2.5 Records Control
        </span>
      </div>

      {/* Navigation Sub-tabs */}
      <div className="flex items-center gap-2 p-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-bold">
        <button
          onClick={() => setActiveTab('review')}
          className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
            activeTab === 'review'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          RETENTION REVIEW WORKFLOW ({retentionItems.length})
        </button>

        <button
          onClick={() => setActiveTab('disposal')}
          className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
            activeTab === 'disposal'
              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          DISPOSAL CONTROL CENTER
        </button>

        <button
          onClick={() => setActiveTab('holds')}
          className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
            activeTab === 'holds'
              ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          LEGAL & QUALITY HOLD CENTER ({qualityHolds.length})
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'review' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden shadow-lg space-y-3 p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              Records Due for Scheduled Retention Review
            </h3>
            <span className="text-[10px] text-slate-400">
              Audit log automatically recorded for every review action
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-950 border-b border-slate-800 text-slate-400 uppercase text-[10px] font-bold tracking-wider">
                  <th className="p-3">Archive ID</th>
                  <th className="p-3">Record Title & Type</th>
                  <th className="p-3">Archived Date</th>
                  <th className="p-3">Retention Status</th>
                  <th className="p-3">Review Due Date</th>
                  <th className="p-3">Department & Owner</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {retentionItems.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-6 text-center text-slate-500">
                      No records currently due for retention review.
                    </td>
                  </tr>
                ) : (
                  retentionItems.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-800/50 transition-colors">
                      <td className="p-3 font-mono font-bold text-cyan-300">
                        {item.archiveId}
                      </td>
                      <td className="p-3">
                        <div className="font-bold text-white">{item.title}</div>
                        <span className="text-[10px] text-slate-400">{item.recordType}</span>
                      </td>
                      <td className="p-3 text-slate-300 font-mono">
                        {item.archivedDate}
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                          {item.currentStatus}
                        </span>
                      </td>
                      <td className="p-3 font-mono text-rose-300 font-bold">
                        {item.reviewDueDate}
                      </td>
                      <td className="p-3 text-slate-300">
                        <div>{item.department}</div>
                        <span className="text-[10px] text-slate-400">{item.owner}</span>
                      </td>
                      <td className="p-3 text-right">
                        <button
                          onClick={() => setSelectedReviewItem(item)}
                          className="px-3 py-1 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-all cursor-pointer shadow-sm"
                        >
                          Review Record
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

      {activeTab === 'disposal' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 shadow-lg space-y-4">
          <div className="p-3 bg-rose-950/40 border border-rose-500/40 rounded-xl text-xs text-rose-200 space-y-1">
            <h4 className="font-bold uppercase tracking-wider flex items-center gap-1.5 text-rose-300">
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              STRICT DISPOSAL CONTROL DIRECTIVE
            </h4>
            <p>
              One-click permanent deletion is strictly disabled. Final disposal must follow hospital-approved document retention and destruction procedures, including two-tier QA authorization and destruction audit logging.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              Pending Disposal Review Queue
            </h4>

            <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40">
                    PENDING DISPOSAL REVIEW
                  </span>
                  <span className="font-mono text-cyan-300 font-bold text-xs">ARC-2025-008921</span>
                </div>
                <h5 className="font-bold text-white text-xs">
                  Autoclave AUT-03 Major Chamber Calibration (2021)
                </h5>
                <p className="text-[11px] text-slate-400">
                  Record Type: Equipment Record • Retention: COMPLETED • Disposal Eligibility: REVIEW REQUIRED
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => handleDisposalSubmit('APPROVE')}
                  className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1"
                >
                  <Check className="w-3.5 h-3.5" />
                  Approve Disposal
                </button>
                <button
                  onClick={() => handleDisposalSubmit('REJECT')}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition-all cursor-pointer flex items-center gap-1"
                >
                  <X className="w-3.5 h-3.5" />
                  Reject Disposal
                </button>
                <button
                  onClick={() => handleDisposalSubmit('HOLD')}
                  className="px-3 py-1.5 rounded-lg bg-purple-950 hover:bg-purple-900 text-purple-300 border border-purple-500/40 text-xs font-semibold transition-all cursor-pointer flex items-center gap-1"
                >
                  <Lock className="w-3.5 h-3.5" />
                  Place Hold
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'holds' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 shadow-lg space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-purple-400" />
                ACTIVE LEGAL & QUALITY HOLDS
              </h3>
              <p className="text-[11px] text-slate-400">
                Records under active hold cannot be disposed or modified under any circumstances.
              </p>
            </div>

            <button
              onClick={() => setIsHoldModalOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5" />
              + Place New Hold
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {qualityHolds.map((hold) => (
              <div key={hold.id} className="p-4 bg-slate-950 border border-purple-500/30 rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40">
                    {hold.status}
                  </span>
                  <span className="font-mono text-cyan-300 font-bold text-xs">{hold.archiveId}</span>
                </div>

                <div className="space-y-0.5">
                  <div className="text-xs font-bold text-white">Reason: {hold.reason}</div>
                  <div className="text-[11px] text-slate-400">Ref: {hold.investigationRef || 'N/A'} • Placed by: {hold.placedBy}</div>
                </div>

                <p className="text-xs text-slate-300 bg-slate-900 p-2 rounded border border-slate-800">
                  {hold.notes}
                </p>

                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    onClick={() => onToggleQualityHold(hold.archiveId, hold.reason, 'Hold Removed')}
                    className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-purple-300 text-[11px] font-bold border border-purple-500/30 transition-all cursor-pointer"
                  >
                    Remove Hold
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Review Decision Modal */}
      {selectedReviewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" />
                RETENTION REVIEW DECISION WORKFLOW
              </h3>
              <button onClick={() => setSelectedReviewItem(null)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <div className="font-bold text-cyan-300">{selectedReviewItem.archiveId}</div>
                <div className="text-white font-semibold">{selectedReviewItem.title}</div>
                <div className="text-slate-400">Archived: {selectedReviewItem.archivedDate} • Department: {selectedReviewItem.department}</div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">
                  Review Decision
                </label>
                <select
                  value={reviewDecision}
                  onChange={(e) => setReviewDecision(e.target.value)}
                  className="w-full p-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white"
                >
                  <option value="CONTINUE RETENTION">CONTINUE RETENTION</option>
                  <option value="EXTEND RETENTION">EXTEND RETENTION (+5 Years)</option>
                  <option value="TRANSFER TO LONG-TERM ARCHIVE">TRANSFER TO LONG-TERM ARCHIVE</option>
                  <option value="ELIGIBLE FOR DISPOSAL REVIEW">ELIGIBLE FOR DISPOSAL REVIEW</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">
                  Reviewer ID
                </label>
                <input
                  type="text"
                  value={reviewerId}
                  onChange={(e) => setReviewerId(e.target.value)}
                  className="w-full p-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">
                  Reason / Remarks
                </label>
                <textarea
                  value={reviewRemarks}
                  onChange={(e) => setReviewRemarks(e.target.value)}
                  placeholder="Enter justification for retention review decision..."
                  className="w-full p-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white h-20"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-slate-800 pt-3">
              <button
                onClick={() => setSelectedReviewItem(null)}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleReviewSubmit}
                className="px-4 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-lg"
              >
                Submit Decision
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Place Hold Modal */}
      {isHoldModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Lock className="w-4 h-4 text-purple-400" />
                PLACE QUALITY / LEGAL HOLD
              </h3>
              <button onClick={() => setIsHoldModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">
                  Archive Record ID
                </label>
                <select
                  value={holdArchiveId}
                  onChange={(e) => setHoldArchiveId(e.target.value)}
                  className="w-full p-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white font-mono"
                >
                  {records.map(r => (
                    <option key={r.id} value={r.id}>
                      {r.id} ({r.originalId}) - {r.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">
                  Hold Reason Category
                </label>
                <select
                  value={holdReason}
                  onChange={(e) => setHoldReason(e.target.value)}
                  className="w-full p-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white"
                >
                  <option value="Quality Investigation">Quality Investigation</option>
                  <option value="CAPA">CAPA Investigation</option>
                  <option value="Non-Conformity">Non-Conformity</option>
                  <option value="Sterilization Failure Investigation">Sterilization Failure Investigation</option>
                  <option value="Positive BI">Positive BI</option>
                  <option value="Failed CI">Failed CI</option>
                  <option value="Equipment Investigation">Equipment Investigation</option>
                  <option value="Regulatory Review">Regulatory Review</option>
                  <option value="Internal Audit">Internal Audit</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">
                  Investigative Notes / CAPA Reference
                </label>
                <textarea
                  value={holdNotes}
                  onChange={(e) => setHoldNotes(e.target.value)}
                  placeholder="Enter detailed CAPA / investigation reference..."
                  className="w-full p-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white h-20"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-slate-800 pt-3">
              <button
                onClick={() => setIsHoldModalOpen(false)}
                className="px-3 py-1.5 bg-slate-800 text-slate-300 text-xs font-semibold rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleHoldSubmit}
                className="px-4 py-1.5 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold rounded-lg"
              >
                Engage Hold
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
