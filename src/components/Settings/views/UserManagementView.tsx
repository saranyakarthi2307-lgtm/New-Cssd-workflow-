import React, { useState } from 'react';
import { 
  Users, 
  UserCheck, 
  UserX, 
  Lock, 
  Clock, 
  Search, 
  KeyRound, 
  ShieldCheck, 
  Edit, 
  Eye, 
  RotateCcw, 
  FileText,
  Plus
} from 'lucide-react';
import { AdminUser, RolePermissionMatrixItem } from '../types';

interface UserManagementViewProps {
  users: AdminUser[];
  roleMatrix: RolePermissionMatrixItem[];
  onOpenUserModal: (user?: AdminUser) => void;
  onToggleUserStatus: (userId: string) => void;
  onResetUserPassword: (userId: string) => void;
  onViewAudit: (userId: string) => void;
  onUpdateRoleMatrix: (updatedMatrix: RolePermissionMatrixItem[]) => void;
}

export const UserManagementView: React.FC<UserManagementViewProps> = ({
  users,
  roleMatrix,
  onOpenUserModal,
  onToggleUserStatus,
  onResetUserPassword,
  onViewAudit,
  onUpdateRoleMatrix
}) => {
  const [activeTab, setActiveTab] = useState<'users' | 'rbac'>('users');
  const [userSearch, setUserSearch] = useState('');
  const [selectedRole, setSelectedRole] = useState('Sterilization Specialist');

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
    u.employeeId.toLowerCase().includes(userSearch.toLowerCase()) ||
    u.role.toLowerCase().includes(userSearch.toLowerCase())
  );

  const rolesList = [
    'CSSD Administrator',
    'CSSD Manager',
    'Quality Officer',
    'Sterilization Specialist',
    'CSSD Technician',
    'Decontamination Technician',
    'Packaging Technician',
    'Inventory Officer',
    'Auditor',
    'Read Only'
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Tab Switcher */}
      <div className="flex items-center gap-3 bg-slate-900/90 border border-slate-800 p-2 rounded-2xl">
        <button
          type="button"
          onClick={() => setActiveTab('users')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
            activeTab === 'users'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <Users className="w-4 h-4 text-cyan-400" />
          <span>USER & ACCOUNT MANAGEMENT</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('rbac')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
            activeTab === 'rbac'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <KeyRound className="w-4 h-4 text-teal-400" />
          <span>ROLE-BASED ACCESS CONTROL (RBAC)</span>
        </button>
      </div>

      {activeTab === 'users' ? (
        <div className="space-y-6">
          {/* User Metrics Summary */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl space-y-1">
              <span className="text-[11px] font-semibold text-slate-400">Total Users</span>
              <p className="text-2xl font-extrabold text-slate-100">32</p>
            </div>
            <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl space-y-1">
              <span className="text-[11px] font-semibold text-emerald-400">Active</span>
              <p className="text-2xl font-extrabold text-emerald-400">28</p>
            </div>
            <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl space-y-1">
              <span className="text-[11px] font-semibold text-slate-400">Inactive</span>
              <p className="text-2xl font-extrabold text-slate-400">2</p>
            </div>
            <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl space-y-1">
              <span className="text-[11px] font-semibold text-rose-400">Locked</span>
              <p className="text-2xl font-extrabold text-rose-400">1</p>
            </div>
            <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl space-y-1 col-span-2 sm:col-span-1">
              <span className="text-[11px] font-semibold text-amber-400">Pending Approval</span>
              <p className="text-2xl font-extrabold text-amber-400">1</p>
            </div>
          </div>

          {/* User Table Header Bar */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative flex-1 w-full">
                <Search className="w-4 h-4 text-cyan-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  placeholder="Filter users by name, employee ID, or role..."
                  className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <button
                type="button"
                onClick={() => onOpenUserModal()}
                className="w-full sm:w-auto py-2 px-4 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer transition-all shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Add New User</span>
              </button>
            </div>

            {/* Users Table */}
            <div className="overflow-x-auto rounded-2xl border border-slate-800">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950 text-slate-400 font-bold uppercase tracking-wider text-[10px] border-b border-slate-800">
                  <tr>
                    <th className="py-3 px-4">Employee ID</th>
                    <th className="py-3 px-4">Name</th>
                    <th className="py-3 px-4">Role</th>
                    <th className="py-3 px-4">Department</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Last Login</th>
                    <th className="py-3 px-4">Authorization</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 bg-slate-900/50">
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-3 px-4 font-mono text-cyan-300 font-bold">
                        {u.employeeId}
                      </td>
                      <td className="py-3 px-4 font-semibold text-slate-100">
                        {u.name}
                      </td>
                      <td className="py-3 px-4 text-slate-300">
                        {u.role}
                      </td>
                      <td className="py-3 px-4 text-slate-400">
                        {u.department}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                          u.status === 'ACTIVE'
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                            : u.status === 'LOCKED'
                            ? 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                            : u.status === 'PENDING'
                            ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                            : 'bg-slate-800 text-slate-400 border-slate-700'
                        }`}>
                          {u.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-400 font-mono text-[11px]">
                        {u.lastLogin}
                      </td>
                      <td className="py-3 px-4 text-slate-400 text-[11px]">
                        {u.authorizationLevel}
                      </td>
                      <td className="py-3 px-4 text-right space-x-1">
                        <button
                          type="button"
                          onClick={() => onOpenUserModal(u)}
                          title="Edit User"
                          className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg cursor-pointer transition-colors"
                        >
                          <Edit className="w-3.5 h-3.5 text-cyan-400" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleUserStatus(u.id)}
                          title={u.status === 'ACTIVE' ? 'Disable User' : 'Enable User'}
                          className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg cursor-pointer transition-colors"
                        >
                          <UserX className="w-3.5 h-3.5 text-amber-400" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onResetUserPassword(u.id)}
                          title="Reset Password"
                          className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg cursor-pointer transition-colors"
                        >
                          <RotateCcw className="w-3.5 h-3.5 text-teal-400" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onViewAudit(u.id)}
                          title="View User Audit"
                          className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg cursor-pointer transition-colors"
                        >
                          <FileText className="w-3.5 h-3.5 text-blue-400" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* RBAC MATRIX VIEW */
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-100 uppercase tracking-wide">
                ROLE-BASED ACCESS CONTROL MATRIX
              </h2>
              <p className="text-xs text-slate-400">
                Configure module permission levels for hospital CSSD personnel roles
              </p>
            </div>

            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-cyan-300 font-bold focus:outline-none"
            >
              {rolesList.map(r => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>

          {/* Matrix Table */}
          <div className="overflow-x-auto rounded-2xl border border-slate-800">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 font-bold uppercase tracking-wider text-[10px] border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">CSSD Module</th>
                  <th className="py-3 px-4 text-center">VIEW</th>
                  <th className="py-3 px-4 text-center">CREATE</th>
                  <th className="py-3 px-4 text-center">EDIT</th>
                  <th className="py-3 px-4 text-center">APPROVE</th>
                  <th className="py-3 px-4 text-center">EXPORT</th>
                  <th className="py-3 px-4 text-center">ADMIN</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 bg-slate-900/50">
                {roleMatrix.map((item, idx) => (
                  <tr key={item.module} className="hover:bg-slate-800/40">
                    <td className="py-2.5 px-4 font-semibold text-slate-200">
                      {item.module}
                    </td>
                    <td className="py-2.5 px-4 text-center">
                      <input
                        type="checkbox"
                        checked={item.view}
                        onChange={(e) => {
                          const updated = [...roleMatrix];
                          updated[idx].view = e.target.checked;
                          onUpdateRoleMatrix(updated);
                        }}
                        className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
                      />
                    </td>
                    <td className="py-2.5 px-4 text-center">
                      <input
                        type="checkbox"
                        checked={item.create}
                        onChange={(e) => {
                          const updated = [...roleMatrix];
                          updated[idx].create = e.target.checked;
                          onUpdateRoleMatrix(updated);
                        }}
                        className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
                      />
                    </td>
                    <td className="py-2.5 px-4 text-center">
                      <input
                        type="checkbox"
                        checked={item.edit}
                        onChange={(e) => {
                          const updated = [...roleMatrix];
                          updated[idx].edit = e.target.checked;
                          onUpdateRoleMatrix(updated);
                        }}
                        className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
                      />
                    </td>
                    <td className="py-2.5 px-4 text-center">
                      <input
                        type="checkbox"
                        checked={item.approve}
                        onChange={(e) => {
                          const updated = [...roleMatrix];
                          updated[idx].approve = e.target.checked;
                          onUpdateRoleMatrix(updated);
                        }}
                        className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
                      />
                    </td>
                    <td className="py-2.5 px-4 text-center">
                      <input
                        type="checkbox"
                        checked={item.exportPerm}
                        onChange={(e) => {
                          const updated = [...roleMatrix];
                          updated[idx].exportPerm = e.target.checked;
                          onUpdateRoleMatrix(updated);
                        }}
                        className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
                      />
                    </td>
                    <td className="py-2.5 px-4 text-center">
                      <input
                        type="checkbox"
                        checked={item.admin}
                        onChange={(e) => {
                          const updated = [...roleMatrix];
                          updated[idx].admin = e.target.checked;
                          onUpdateRoleMatrix(updated);
                        }}
                        className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-400 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" />
            <span>RBAC configuration is simulated. Actual access privileges must follow hospital IT security policy.</span>
          </div>
        </div>
      )}
    </div>
  );
};
