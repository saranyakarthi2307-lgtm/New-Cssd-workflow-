import React, { useState, useEffect } from 'react';
import { X, UserCheck, Save } from 'lucide-react';
import { AdminUser } from '../types';

interface UserEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  user?: AdminUser | null;
  onSaveUser: (userData: Partial<AdminUser>) => void;
}

export const UserEditModal: React.FC<UserEditModalProps> = ({
  isOpen,
  onClose,
  user,
  onSaveUser
}) => {
  const [formData, setFormData] = useState<Partial<AdminUser>>({
    employeeId: '',
    name: '',
    role: 'Sterilization Specialist',
    department: 'CSSD',
    status: 'ACTIVE',
    authorizationLevel: 'Level 2 — Technician',
    email: '',
    phone: ''
  });

  useEffect(() => {
    if (user) {
      setFormData(user);
    } else {
      setFormData({
        employeeId: `EMP-${Math.floor(Math.random() * 9000 + 1000)}`,
        name: '',
        role: 'Sterilization Specialist',
        department: 'CSSD',
        status: 'ACTIVE',
        authorizationLevel: 'Level 2 — Technician',
        email: '',
        phone: ''
      });
    }
  }, [user, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveUser(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-5">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-bold text-slate-100">
              {user ? 'Edit Personnel Account' : 'Provision New CSSD User'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Employee ID</label>
              <input
                type="text"
                required
                value={formData.employeeId}
                onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-cyan-300 font-mono focus:border-cyan-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Account Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100 focus:border-cyan-500 focus:outline-none"
              >
                <option value="ACTIVE">ACTIVE</option>
                <option value="INACTIVE">INACTIVE</option>
                <option value="LOCKED">LOCKED</option>
                <option value="PENDING">PENDING</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Full Personnel Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Sister Priya Raman"
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100 focus:border-cyan-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">CSSD Role</label>
              <select
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100 focus:border-cyan-500 focus:outline-none"
              >
                <option value="Sterilization Specialist">Sterilization Specialist</option>
                <option value="Quality Officer">Quality Officer</option>
                <option value="Decontamination Technician">Decontamination Technician</option>
                <option value="Packaging Technician">Packaging Technician</option>
                <option value="CSSD Manager">CSSD Manager</option>
                <option value="Inventory Officer">Inventory Officer</option>
                <option value="Auditor">Auditor</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Department</label>
              <input
                type="text"
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100 focus:border-cyan-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Authorization Level</label>
            <select
              value={formData.authorizationLevel}
              onChange={(e) => setFormData({ ...formData, authorizationLevel: e.target.value })}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100 focus:border-cyan-500 focus:outline-none"
            >
              <option value="Level 1 — Read Only">Level 1 — Read Only</option>
              <option value="Level 2 — Technician">Level 2 — Technician</option>
              <option value="Level 3 — Specialist">Level 3 — Specialist</option>
              <option value="Level 4 — Auditor">Level 4 — Auditor</option>
              <option value="Level 5 — Administrator">Level 5 — Administrator</option>
            </select>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-lg cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save User Account</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
