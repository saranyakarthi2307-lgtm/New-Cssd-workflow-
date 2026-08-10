import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Lock, 
  UserCheck, 
  Eye, 
  EyeOff, 
  LogIn, 
  Sparkles, 
  Building2, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  Activity,
  Layers
} from 'lucide-react';
import { User, DemoCredential, ShiftType } from '../../types';
import { CreatorMark } from '../Common/CreatorMark';

interface LoginFormProps {
  onLoginSuccess: (user: User) => void;
  onOpenForgotPassword: () => void;
}

const DEMO_PRESETS: DemoCredential[] = [
  {
    label: 'Sterilization Lead',
    employeeId: 'EMP-8042',
    role: 'Sterilization Technician',
    badgeColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
    station: 'Sterilization & Autoclave Bay 01',
  },
  {
    label: 'CSSD Supervisor',
    employeeId: 'SUP-1001',
    role: 'CSSD Supervisor',
    badgeColor: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
    station: 'Central CSSD Control Command',
  },
  {
    label: 'Decon Specialist',
    employeeId: 'DEC-3029',
    role: 'Decontamination Specialist',
    badgeColor: 'text-teal-400 bg-teal-500/10 border-teal-500/30',
    station: 'Decontamination Wash Station B',
  },
];

export const LoginForm: React.FC<LoginFormProps> = ({
  onLoginSuccess,
  onOpenForgotPassword,
}) => {
  const [employeeId, setEmployeeId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [selectedShift, setSelectedShift] = useState<ShiftType>('Morning (06:00 - 14:00)');
  const [selectedStation, setSelectedStation] = useState('Central Sterilization Unit 01');
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activePreset, setActivePreset] = useState<string | null>('EMP-8042');

  // Load saved employee ID if remember me was used
  useEffect(() => {
    const savedId = localStorage.getItem('cssd_remembered_employee_id');
    if (savedId) {
      setEmployeeId(savedId);
      setPassword('••••••••••••');
    } else {
      // Default initial prefill for seamless first-time preview testing
      setEmployeeId('EMP-8042');
      setPassword('SterilePass2026!');
    }
  }, []);

  const handleApplyPreset = (preset: DemoCredential) => {
    setEmployeeId(preset.employeeId);
    setPassword('SterilePass2026!');
    setSelectedStation(preset.station);
    setActivePreset(preset.employeeId);
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!employeeId.trim()) {
      setError('Please enter your Employee ID or Username.');
      return;
    }
    if (!password) {
      setError('Please enter your access password.');
      return;
    }

    setError(null);
    setIsLoading(true);

    if (rememberMe) {
      localStorage.setItem('cssd_remembered_employee_id', employeeId);
    } else {
      localStorage.removeItem('cssd_remembered_employee_id');
    }

    // Match preset role or construct user profile
    const matchedPreset = DEMO_PRESETS.find(p => p.employeeId.toUpperCase() === employeeId.trim().toUpperCase());

    setTimeout(() => {
      setIsLoading(false);
      const userProfile: User = {
        id: `user-${Date.now()}`,
        employeeId: employeeId.trim().toUpperCase(),
        name: matchedPreset ? `${matchedPreset.role.split(' ')[0]} Specialist (${matchedPreset.employeeId})` : `Officer ${employeeId.trim()}`,
        role: matchedPreset ? matchedPreset.role : 'Sterilization Technician',
        department: 'Central Sterile Supply Dept (CSSD)',
        stationId: selectedStation,
        shift: selectedShift,
        lastLogin: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      onLoginSuccess(userProfile);
    }, 900);
  };

  return (
    <div className="w-full max-w-lg mx-auto my-auto p-4 sm:p-6 animate-fade-in">
      {/* Brand Header & Identity */}
      <div className="text-center mb-6 sm:mb-8">
        <div className="inline-flex items-center justify-center p-3 sm:p-3.5 bg-slate-900/90 border border-cyan-500/30 rounded-2xl shadow-xl shadow-cyan-950/50 mb-3 sm:mb-4 group hover:border-cyan-400/50 transition-all duration-300">
          <div className="relative">
            <Shield className="w-8 h-8 sm:w-10 sm:h-10 text-cyan-400 transition-transform group-hover:scale-105" />
            <Activity className="w-4 h-4 text-cyan-300 absolute -bottom-0.5 -right-0.5 animate-pulse" />
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight flex items-center justify-center gap-2">
          <span>CSSD</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-400">
            Connect
          </span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xs mx-auto font-medium">
          Central Sterile Supply Department Workflow & Quality Management System
        </p>
      </div>

      {/* Main Login Card */}
      <div className="relative overflow-hidden bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-slate-950/80">
        {/* Decorative Top Accent Line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-teal-400 to-blue-600" />

        {/* Quick Demo Credentials Quick Fill Bar */}
        <div className="mb-6 p-3 bg-slate-950/70 border border-slate-800/80 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              Quick Fill Demo Presets:
            </span>
            <span className="text-[10px] text-slate-500 font-mono">Select Role</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
            {DEMO_PRESETS.map((preset) => {
              const isActive = activePreset === preset.employeeId;
              return (
                <button
                  key={preset.employeeId}
                  type="button"
                  onClick={() => handleApplyPreset(preset)}
                  className={`py-1.5 px-2 rounded-xl text-left transition-all border text-xs flex flex-col ${
                    isActive
                      ? 'bg-cyan-500/15 border-cyan-500/50 text-cyan-200 shadow-sm'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-300 hover:text-slate-100'
                  }`}
                  id={`preset-${preset.employeeId.toLowerCase()}`}
                >
                  <span className="font-semibold text-[11px] truncate">{preset.label}</span>
                  <span className="text-[10px] font-mono text-slate-400">{preset.employeeId}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-5 p-3.5 bg-rose-500/10 border border-rose-500/30 rounded-2xl text-xs text-rose-300 flex items-center gap-2.5 animate-shake">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span className="font-medium">{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
          {/* Employee ID / Username */}
          <div>
            <label htmlFor="login-employee-id" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Employee ID / Username <span className="text-cyan-400">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                <UserCheck className="w-4 h-4" />
              </div>
              <input
                id="login-employee-id"
                type="text"
                required
                value={employeeId}
                onChange={(e) => {
                  setEmployeeId(e.target.value);
                  setActivePreset(null);
                }}
                placeholder="e.g. EMP-8042"
                className="w-full pl-10 pr-4 py-3 bg-slate-950/70 border border-slate-700/80 rounded-2xl text-sm text-slate-100 font-mono placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-400 transition-all"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="login-password" className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                Password <span className="text-cyan-400">*</span>
              </label>
              <button
                type="button"
                onClick={onOpenForgotPassword}
                id="forgot-password-link"
                className="text-xs text-cyan-400 hover:text-cyan-300 hover:underline font-medium transition-colors"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                <Lock className="w-4 h-4" />
              </div>
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-11 py-3 bg-slate-950/70 border border-slate-700/80 rounded-2xl text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-400 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                id="toggle-password-visibility"
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-500 hover:text-slate-300 transition-colors"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Station & Shift Selection Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div>
              <label htmlFor="select-shift" className="block text-[11px] font-medium text-slate-400 mb-1 flex items-center gap-1">
                <Clock className="w-3 h-3 text-cyan-400" />
                Active Shift
              </label>
              <select
                id="select-shift"
                value={selectedShift}
                onChange={(e) => setSelectedShift(e.target.value as ShiftType)}
                className="w-full px-3 py-2 bg-slate-950/70 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
              >
                <option value="Morning (06:00 - 14:00)">Morning (06:00 - 14:00)</option>
                <option value="Evening (14:00 - 22:00)">Evening (14:00 - 22:00)</option>
                <option value="Night (22:00 - 06:00)">Night (22:00 - 06:00)</option>
              </select>
            </div>

            <div>
              <label htmlFor="select-station" className="block text-[11px] font-medium text-slate-400 mb-1 flex items-center gap-1">
                <Building2 className="w-3 h-3 text-teal-400" />
                Workstation
              </label>
              <select
                id="select-station"
                value={selectedStation}
                onChange={(e) => setSelectedStation(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950/70 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500 truncate"
              >
                <option value="Central Sterilization Unit 01">Sterilization Bay 01</option>
                <option value="Decontamination Wash Station B">Decon Station B</option>
                <option value="Packaging & Tray Assembly Station">Packaging & Assembly</option>
                <option value="OR Logistics & Dispatch Hub">OR Dispatch Hub</option>
              </select>
            </div>
          </div>

          {/* Remember Me */}
          <div className="flex items-center justify-between pt-1">
            <label className="inline-flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                id="remember-me-checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded bg-slate-950 border-slate-700 text-cyan-500 focus:ring-cyan-500/50 focus:ring-offset-slate-900"
              />
              <span className="text-xs text-slate-300 font-medium">Remember my Employee ID</span>
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            id="login-submit-button"
            className="w-full py-3.5 px-6 bg-gradient-to-r from-cyan-500 via-teal-500 to-blue-600 hover:from-cyan-400 hover:via-teal-400 hover:to-blue-500 active:scale-[0.99] text-white text-sm font-bold rounded-2xl shadow-xl shadow-cyan-950/60 flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Verifying Credentials...
              </span>
            ) : (
              <>
                <LogIn className="w-4 h-4 text-cyan-100 group-hover:translate-x-0.5 transition-transform" />
                <span>Sign In to CSSD Connect</span>
              </>
            )}
          </button>
        </form>

        {/* System Health Status Footer */}
        <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-slate-400 font-mono">CSSD System Online</span>
          </div>
          <div className="flex items-center gap-1 font-mono text-slate-500">
            <Layers className="w-3 h-3 text-cyan-400" />
            <span>v2.4 Sterile OS</span>
          </div>
        </div>

        {/* Creator Mark - Small & Discreet inside Card Footer */}
        <div className="mt-4 pt-2 text-center">
          <CreatorMark variant="badge" />
        </div>
      </div>

      {/* Main Footer Creator Mark */}
      <div className="mt-6">
        <CreatorMark variant="footer" />
      </div>
    </div>
  );
};
