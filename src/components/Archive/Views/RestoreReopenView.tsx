import React, { useState } from 'react';
import { RestoreRequest, ArchiveRecord } from '../archiveTypes';
import { RotateCcw, CheckCircle2, XCircle, ShieldCheck, Plus, Clock } from 'lucide-react';

interface RestoreReopenViewProps {
  requests: RestoreRequest[];
  records: ArchiveRecord[];
  onRequestRestore: (archiveId: string, requestedBy: string, reason: string) => void;
  onApproveRestore: (requestId: string, approvedBy: string) => void;
}

export const RestoreReopenView: React.FC<RestoreReopenViewProps> = ({
  requests,
  records,
  onRequestRestore,
  onApproveRestore
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedArchiveId, setSelectedArchiveId] = useState<string>('ARC-2026-000184');
  const [requestedBy, setRequestedBy] = useState<string>('EMP-8042 (Sterilization Tech)');
  const [reason, setReason] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason) return;
    onRequestRestore(selectedArchiveId, requestedBy, reason);
    setIsModalOpen(false);
    setReason('');
  };

  return (
    <div className="space-y-4">
      {/* Policy banner */}
      <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
            <RotateCcw className="w-4 h-4 text-purple-400" />
            CONTROLLED RESTORE / REOPEN WORKFLOW
          </h3>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            + Request Record Reopen
          </button>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          Archived records remain permanently historical and immutable. When a business workflow requires reopening a record (e.g., clinical audit or recall investigation), a <strong className="text-purple-300">new controlled working copy</strong> is generated with strict audit tracking while keeping the original archive locked.
        </p>
      </div>

      {/* Reopen Requests Queue */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-950 border-b border-slate-800 text-slate-400 uppercase text-[10px] font-bold tracking-wider">
                <th className="p-3">Request ID</th>
                <th className="p-3">Archive ID & Source</th>
                <th className="p-3">Record Type</th>
                <th className="p-3">Requested By & Date</th>
                <th className="p-3">Reason / Justification</th>
                <th className="p-3">Approval Status</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {requests.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-6 text-center text-slate-500">
                    No reopen requests currently pending.
                  </td>
                </tr>
              ) : (
                requests.map((req) => (
                  <tr key={req.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="p-3 font-mono font-bold text-purple-300">
                      {req.id}
                    </td>
                    <td className="p-3">
                      <div className="font-mono text-cyan-300 font-bold">{req.archiveId}</div>
                      <span className="text-[10px] text-amber-300 font-mono">Source: {req.originalId}</span>
                    </td>
                    <td className="p-3 font-semibold text-white">
                      {req.recordType}
                    </td>
                    <td className="p-3 text-slate-300">
                      <div>{req.requestedBy}</div>
                      <span className="text-[10px] text-slate-400 font-mono">{req.requestedDate}</span>
                    </td>
                    <td className="p-3 text-slate-300 max-w-xs truncate">
                      {req.reason}
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        req.approvalStatus === 'QA APPROVED' || req.approvalStatus === 'ADMIN APPROVED'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      }`}>
                        {req.approvalStatus}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      {req.approvalStatus === 'PENDING' ? (
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => onApproveRestore(req.id, 'QA-9011')}
                            className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-bold transition-all cursor-pointer"
                          >
                            QA Approve
                          </button>
                          <button
                            onClick={() => onApproveRestore(req.id, 'ADMIN-100')}
                            className="px-2.5 py-1 rounded bg-purple-600 hover:bg-purple-500 text-white text-[10px] font-bold transition-all cursor-pointer"
                          >
                            Admin Approve
                          </button>
                        </div>
                      ) : (
                        <span className="text-[10px] text-emerald-400 font-mono">
                          Copy: {req.newCopyId}
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <RotateCcw className="w-4 h-4 text-purple-400" />
                REQUEST RECORD REOPEN
              </h3>
              <button type="button" onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">
                  Select Archive Record
                </label>
                <select
                  value={selectedArchiveId}
                  onChange={(e) => setSelectedArchiveId(e.target.value)}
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
                  Requested By
                </label>
                <input
                  type="text"
                  value={requestedBy}
                  onChange={(e) => setRequestedBy(e.target.value)}
                  className="w-full p-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">
                  Justification / Reason
                </label>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Enter business or audit reason for reopening this record..."
                  className="w-full p-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white h-20"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-slate-800 pt-3">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-3 py-1.5 bg-slate-800 text-slate-300 text-xs font-semibold rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold rounded-lg"
              >
                Submit Reopen Request
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
