import React, { useState } from 'react';
import { ArchiveAuditEntry } from '../archiveTypes';
import { ShieldCheck, Lock, History, UserCheck, Key, Check, X } from 'lucide-react';

interface AccessControlAuditViewProps {
  auditEntries: ArchiveAuditEntry[];
}

export const AccessControlAuditView: React.FC<AccessControlAuditViewProps> = ({
  auditEntries
}) => {
  const [subTab, setSubTab] = useState<'access' | 'audit'>('access');

  const roles = [
    {
      role: 'Technician',
      desc: 'Standard operational access for searching & viewing archived batch records.',
      permissions: {
        VIEW: true,
        SEARCH: true,
        EXPORT: true,
        PRINT: true,
        ARCHIVE: true,
        'RESTORE REQUEST': true,
        'RETENTION REVIEW': false,
        'DISPOSAL APPROVAL': false,
        ADMINISTRATION: false
      }
    },
    {
      role: 'Supervisor',
      desc: 'Operational supervision, batch record verification, and initial retention review.',
      permissions: {
        VIEW: true,
        SEARCH: true,
        EXPORT: true,
        PRINT: true,
        ARCHIVE: true,
        'RESTORE REQUEST': true,
        'RETENTION REVIEW': true,
        'DISPOSAL APPROVAL': false,
        ADMINISTRATION: false
      }
    },
    {
      role: 'QA Officer',
      desc: 'Quality assurance auditing, quality hold controls, and restore approval.',
      permissions: {
        VIEW: true,
        SEARCH: true,
        EXPORT: true,
        PRINT: true,
        ARCHIVE: true,
        'RESTORE REQUEST': true,
        'RETENTION REVIEW': true,
        'DISPOSAL APPROVAL': true,
        ADMINISTRATION: false
      }
    },
    {
      role: 'CSSD Manager',
      desc: 'Departmental management, long-term retention decision sign-off.',
      permissions: {
        VIEW: true,
        SEARCH: true,
        EXPORT: true,
        PRINT: true,
        ARCHIVE: true,
        'RESTORE REQUEST': true,
        'RETENTION REVIEW': true,
        'DISPOSAL APPROVAL': true,
        ADMINISTRATION: true
      }
    },
    {
      role: 'Administrator',
      desc: 'System configuration, role assignment, and security audit log management.',
      permissions: {
        VIEW: true,
        SEARCH: true,
        EXPORT: true,
        PRINT: true,
        ARCHIVE: true,
        'RESTORE REQUEST': true,
        'RETENTION REVIEW': true,
        'DISPOSAL APPROVAL': true,
        ADMINISTRATION: true
      }
    },
    {
      role: 'Auditor',
      desc: 'Read-only external/regulatory compliance inspection mode.',
      permissions: {
        VIEW: true,
        SEARCH: true,
        EXPORT: true,
        PRINT: true,
        ARCHIVE: false,
        'RESTORE REQUEST': false,
        'RETENTION REVIEW': false,
        'DISPOSAL APPROVAL': false,
        ADMINISTRATION: false
      }
    }
  ];

  const permissionKeys = [
    'VIEW',
    'SEARCH',
    'EXPORT',
    'PRINT',
    'ARCHIVE',
    'RESTORE REQUEST',
    'RETENTION REVIEW',
    'DISPOSAL APPROVAL',
    'ADMINISTRATION'
  ];

  return (
    <div className="space-y-4">
      {/* Sub-tab Switcher */}
      <div className="flex items-center gap-2 p-1.5 bg-slate-900 border border-slate-800 rounded-xl">
        <button
          onClick={() => setSubTab('access')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            subTab === 'access'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Lock className="w-4 h-4 text-cyan-400" />
          ARCHIVE ACCESS CONTROL & ROLE MATRIX
        </button>

        <button
          onClick={() => setSubTab('audit')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            subTab === 'audit'
              ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <History className="w-4 h-4 text-purple-400" />
          SYSTEM ARCHIVE AUDIT TRAIL ({auditEntries.length})
        </button>
      </div>

      {subTab === 'access' ? (
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-4 shadow-lg">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Key className="w-4 h-4 text-cyan-400" />
              ROLE-BASED ARCHIVE PERMISSIONS MATRIX
            </h3>
            <span className="text-[10px] text-cyan-400 font-mono font-bold bg-cyan-950 px-2.5 py-0.5 rounded border border-cyan-800">
              CONFIGURED ROLE POLICY
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-slate-800 rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-slate-950 border-b border-slate-800 text-slate-300 uppercase text-[10px] font-bold">
                  <th className="p-3">Role / Profile</th>
                  {permissionKeys.map((perm) => (
                    <th key={perm} className="p-2 text-center text-[9px] text-slate-400 font-bold">
                      {perm}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {roles.map((r) => (
                  <tr key={r.role} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-3">
                      <div className="font-bold text-white text-xs">{r.role}</div>
                      <p className="text-[10px] text-slate-400">{r.desc}</p>
                    </td>
                    {permissionKeys.map((perm) => {
                      const isAllowed = r.permissions[perm as keyof typeof r.permissions];
                      return (
                        <td key={perm} className="p-2 text-center">
                          {isAllowed ? (
                            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                              <Check className="w-3 h-3" />
                            </span>
                          ) : (
                            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-slate-950 text-slate-600 border border-slate-800">
                              <X className="w-3 h-3" />
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* System Audit Log */
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-950 border-b border-slate-800 text-slate-400 uppercase text-[10px] font-bold tracking-wider">
                  <th className="p-3">Timestamp</th>
                  <th className="p-3">Operator / User ID</th>
                  <th className="p-3">Action</th>
                  <th className="p-3">Archive ID</th>
                  <th className="p-3">Original Record ID</th>
                  <th className="p-3">Previous Status</th>
                  <th className="p-3">New Status</th>
                  <th className="p-3">Reason / Details</th>
                  <th className="p-3">Authorization</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {auditEntries.map((aud) => (
                  <tr key={aud.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="p-3 font-mono text-slate-300 text-[11px]">
                      {aud.timestamp}
                    </td>
                    <td className="p-3 font-medium text-white">
                      {aud.operator}
                      <span className="block text-[10px] font-mono text-slate-400">{aud.userId}</span>
                    </td>
                    <td className="p-3 font-bold text-cyan-300">
                      {aud.action}
                    </td>
                    <td className="p-3 font-mono font-bold text-amber-300">
                      {aud.archiveId}
                    </td>
                    <td className="p-3 font-mono text-slate-300">
                      {aud.originalRecordId}
                    </td>
                    <td className="p-3 text-slate-400 font-mono text-[10px]">
                      {aud.previousStatus}
                    </td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                        {aud.newStatus}
                      </span>
                    </td>
                    <td className="p-3 text-slate-300 max-w-xs truncate">
                      {aud.reason}
                    </td>
                    <td className="p-3 font-mono text-[10px] text-purple-300">
                      {aud.authorization}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
