import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  KeyRound, 
  Fingerprint, 
  QrCode, 
  Bell, 
  CheckCircle2, 
  AlertCircle, 
  Info,
  Clock,
  ShieldAlert
} from 'lucide-react';

interface SecurityAuthViewProps {
  onSaveSecurity: () => void;
}

export const SecurityAuthView: React.FC<SecurityAuthViewProps> = ({ onSaveSecurity }) => {
  const [mfaEnabled, setMfaEnabled] = useState(true);
  const [passwordPolicy, setPasswordPolicy] = useState('Strict Hospital Standard (8+ Chars, Symbols, Numbers)');
  const [sessionTimeout, setSessionTimeout] = useState('30 minutes');
  const [failedLockoutAttempts, setFailedLockoutAttempts] = useState('5 attempts');

  const authOptions = [
    { name: 'Username + Password', status: 'Configured', type: 'Primary' },
    { name: 'Hospital SSO (Active Directory / LDAP)', status: 'Simulation', type: 'Enterprise' },
    { name: 'Badge / Staff RFID ID Scanner', status: 'Configured', type: 'Terminal' },
    { name: 'Multi-Factor Authentication (MFA / TOTP)', status: 'Configured', type: 'Security' },
    { name: 'Biometric Scanner Integration', status: 'Not Connected', type: 'Hardware' },
  ];

  const notificationTypes = [
    { name: 'Positive BI (Biological Indicator)', inApp: true, email: true, sms: true, hospital: true, priority: 'CRITICAL' },
    { name: 'Failed CI (Chemical Indicator Class 5/6)', inApp: true, email: true, sms: false, hospital: true, priority: 'HIGH' },
    { name: 'Sterilization Load Hold', inApp: true, email: true, sms: false, hospital: false, priority: 'HIGH' },
    { name: 'Wet Pack Detection', inApp: true, email: true, sms: false, hospital: false, priority: 'HIGH' },
    { name: 'Equipment Alarm / Abort', inApp: true, email: true, sms: true, hospital: true, priority: 'CRITICAL' },
    { name: 'BI Read Due / Incubation Finish', inApp: true, email: false, sms: false, hospital: false, priority: 'MEDIUM' },
    { name: 'CI Verification Due', inApp: true, email: false, sms: false, hospital: false, priority: 'MEDIUM' },
    { name: 'Sterile Item Expiry Alert', inApp: true, email: true, sms: false, hospital: false, priority: 'MEDIUM' },
    { name: 'Low Inventory Stock Threshold', inApp: true, email: false, sms: false, hospital: false, priority: 'LOW' },
    { name: 'Staff Training Due', inApp: true, email: true, sms: false, hospital: false, priority: 'LOW' },
    { name: 'Staff Competency Expiry', inApp: true, email: true, sms: false, hospital: false, priority: 'MEDIUM' },
    { name: 'QA Review Required', inApp: true, email: true, sms: false, hospital: false, priority: 'HIGH' },
    { name: 'Archive Retention Review', inApp: true, email: false, sms: false, hospital: false, priority: 'LOW' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* 1. SECURITY & ACCESS CONTROL */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100 uppercase tracking-wide">
                SECURITY & ACCESS CONTROL
              </h2>
              <p className="text-xs text-slate-400">
                Enforce authentication policies, lockout thresholds, session rules, and security audits
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-rose-300 bg-rose-500/10 px-3 py-1 rounded-full border border-rose-500/20">
              Last Security Review: 2026-08-10 • SIMULATED
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2">
            <span className="text-[11px] font-semibold text-slate-400">Multi-Factor Authentication</span>
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-emerald-400">ENABLED</span>
              <input
                type="checkbox"
                checked={mfaEnabled}
                onChange={(e) => setMfaEnabled(e.target.checked)}
                className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
              />
            </div>
          </div>

          <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2">
            <span className="text-[11px] font-semibold text-slate-400">Session Timeout</span>
            <select
              value={sessionTimeout}
              onChange={(e) => setSessionTimeout(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg p-1 text-xs text-slate-200"
            >
              <option value="15 minutes">15 minutes</option>
              <option value="30 minutes">30 minutes</option>
              <option value="60 minutes">60 minutes</option>
            </select>
          </div>

          <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2">
            <span className="text-[11px] font-semibold text-slate-400">Failed Login Lockout</span>
            <select
              value={failedLockoutAttempts}
              onChange={(e) => setFailedLockoutAttempts(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg p-1 text-xs text-slate-200"
            >
              <option value="3 attempts">3 attempts</option>
              <option value="5 attempts">5 attempts</option>
              <option value="10 attempts">10 attempts</option>
            </select>
          </div>

          <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2">
            <span className="text-[11px] font-semibold text-slate-400">Audit Trail Logging</span>
            <span className="text-sm font-bold text-cyan-400 block">ENABLED (100% Events)</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs flex items-center justify-between">
            <span className="text-slate-300">Account Lockout</span>
            <span className="text-emerald-400 font-bold">ENABLED</span>
          </div>
          <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs flex items-center justify-between">
            <span className="text-slate-300">Role-Based Access</span>
            <span className="text-emerald-400 font-bold">ENABLED</span>
          </div>
          <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs flex items-center justify-between">
            <span className="text-slate-300">Security Alerts</span>
            <span className="text-emerald-400 font-bold">ENABLED</span>
          </div>
          <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs flex items-center justify-between">
            <span className="text-slate-300">Password Policy</span>
            <span className="text-cyan-400 font-bold">CONFIGURED</span>
          </div>
        </div>
      </div>

      {/* 2. AUTHENTICATION SETTINGS */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-5">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-500/10 border border-blue-500/20 rounded-2xl text-blue-400">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100 uppercase tracking-wide">
                AUTHENTICATION SETTINGS
              </h2>
              <p className="text-xs text-slate-400">
                Staff identity verification modalities and single-sign-on integration status
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {authOptions.map((opt) => (
            <div key={opt.name} className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-500 uppercase">{opt.type}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                  opt.status === 'Configured'
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                    : opt.status === 'Simulation'
                    ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                    : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}>
                  {opt.status}
                </span>
              </div>
              <h4 className="text-xs font-bold text-slate-200">{opt.name}</h4>
            </div>
          ))}
        </div>

        <div className="p-3 bg-amber-950/20 border border-amber-500/30 rounded-xl text-xs text-amber-300 flex items-center gap-2">
          <Info className="w-4 h-4 shrink-0 text-amber-400" />
          <span>Notice: Hospital SSO and biometric integration options are displayed for frontend simulation. No real LDAP/SSO or physical biometric reader hardware is linked.</span>
        </div>
      </div>

      {/* 3. NOTIFICATION & ALERT CONFIGURATION */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-5">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-teal-500/10 border border-teal-500/20 rounded-2xl text-teal-400">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100 uppercase tracking-wide">
                NOTIFICATION & ALERT CONFIGURATION
              </h2>
              <p className="text-xs text-slate-400">
                Configure alert triggers, priority levels, and simulated notification delivery channels
              </p>
            </div>
          </div>

          <span className="text-xs font-mono font-bold text-teal-400 bg-teal-500/10 px-3 py-1 rounded-full border border-teal-500/20">
            SIMULATED NOTIFICATION ROUTING
          </span>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 font-bold uppercase tracking-wider text-[10px] border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">Alert / Event Type</th>
                <th className="py-3 px-4">Priority</th>
                <th className="py-3 px-4 text-center">In-App</th>
                <th className="py-3 px-4 text-center">Email</th>
                <th className="py-3 px-4 text-center">SMS</th>
                <th className="py-3 px-4 text-center">Hospital System</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 bg-slate-900/50">
              {notificationTypes.map((notif) => (
                <tr key={notif.name} className="hover:bg-slate-800/40">
                  <td className="py-2.5 px-4 font-semibold text-slate-200">
                    {notif.name}
                  </td>
                  <td className="py-2.5 px-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      notif.priority === 'CRITICAL'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        : notif.priority === 'HIGH'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-slate-800 text-slate-400'
                    }`}>
                      {notif.priority}
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-center">
                    <input type="checkbox" defaultChecked={notif.inApp} className="w-4 h-4 accent-cyan-500 rounded" />
                  </td>
                  <td className="py-2.5 px-4 text-center">
                    <input type="checkbox" defaultChecked={notif.email} className="w-4 h-4 accent-cyan-500 rounded" />
                  </td>
                  <td className="py-2.5 px-4 text-center">
                    <input type="checkbox" defaultChecked={notif.sms} className="w-4 h-4 accent-cyan-500 rounded" />
                  </td>
                  <td className="py-2.5 px-4 text-center">
                    <input type="checkbox" defaultChecked={notif.hospital} className="w-4 h-4 accent-cyan-500 rounded" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
