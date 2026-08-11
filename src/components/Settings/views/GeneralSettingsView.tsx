import React from 'react';
import { 
  Sliders, 
  Building2, 
  Save, 
  RotateCcw, 
  RefreshCw, 
  Clock, 
  Globe, 
  Info,
  CheckCircle2
} from 'lucide-react';

interface GeneralSettingsViewProps {
  generalSettings: any;
  cssdConfig: any;
  onUpdateGeneralSettings: (updated: any) => void;
  onUpdateCssdConfig: (updated: any) => void;
  onSave: () => void;
  onReset: () => void;
  onRestoreDefaults: () => void;
  isSaving?: boolean;
}

export const GeneralSettingsView: React.FC<GeneralSettingsViewProps> = ({
  generalSettings,
  cssdConfig,
  onUpdateGeneralSettings,
  onUpdateCssdConfig,
  onSave,
  onReset,
  onRestoreDefaults,
  isSaving = false
}) => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* 1. GENERAL APPLICATION SETTINGS */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl text-cyan-400">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100 uppercase tracking-wide">
                GENERAL APPLICATION SETTINGS
              </h2>
              <p className="text-xs text-slate-400">
                Core system identifiers, localization, timing formats and global behavior switches
              </p>
            </div>
          </div>
          <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
            CONFIG-GEN-01
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Application Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Application Name</label>
            <input
              type="text"
              value={generalSettings.appName}
              onChange={(e) => onUpdateGeneralSettings({ ...generalSettings, appName: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-100 font-semibold focus:border-cyan-500 focus:outline-none"
            />
          </div>

          {/* Organization */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Organization</label>
            <input
              type="text"
              value={generalSettings.organization}
              onChange={(e) => onUpdateGeneralSettings({ ...generalSettings, organization: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-100 focus:border-cyan-500 focus:outline-none"
            />
          </div>

          {/* Department */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Department</label>
            <input
              type="text"
              value={generalSettings.department}
              onChange={(e) => onUpdateGeneralSettings({ ...generalSettings, department: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-100 focus:border-cyan-500 focus:outline-none"
            />
          </div>

          {/* Time Zone */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Time Zone</label>
            <select
              value={generalSettings.timeZone}
              onChange={(e) => onUpdateGeneralSettings({ ...generalSettings, timeZone: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-100 focus:border-cyan-500 focus:outline-none"
            >
              <option value="Asia / Kolkata">Asia / Kolkata (IST +05:30)</option>
              <option value="UTC">Coordinated Universal Time (UTC)</option>
              <option value="Asia / Dubai">Asia / Dubai (GST +04:00)</option>
              <option value="America / New_York">America / New York (EST -05:00)</option>
            </select>
          </div>

          {/* Date Format */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Date Format</label>
            <select
              value={generalSettings.dateFormat}
              onChange={(e) => onUpdateGeneralSettings({ ...generalSettings, dateFormat: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-100 focus:border-cyan-500 focus:outline-none"
            >
              <option value="DD/MM/YYYY">DD/MM/YYYY (Standard ISO Hospital)</option>
              <option value="YYYY-MM-DD">YYYY-MM-DD (ISO 8601)</option>
              <option value="MM/DD/YYYY">MM/DD/YYYY (US Format)</option>
            </select>
          </div>

          {/* Time Format */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Time Format</label>
            <select
              value={generalSettings.timeFormat}
              onChange={(e) => onUpdateGeneralSettings({ ...generalSettings, timeFormat: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-100 focus:border-cyan-500 focus:outline-none"
            >
              <option value="24 Hour">24 Hour (00:00 - 23:59)</option>
              <option value="12 Hour">12 Hour (AM / PM)</option>
            </select>
          </div>

          {/* Language */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Primary Language</label>
            <input
              type="text"
              value={generalSettings.language}
              onChange={(e) => onUpdateGeneralSettings({ ...generalSettings, language: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-100 focus:border-cyan-500 focus:outline-none"
            />
          </div>

          {/* Secondary Language */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Secondary Language</label>
            <input
              type="text"
              value={generalSettings.secondaryLanguage}
              onChange={(e) => onUpdateGeneralSettings({ ...generalSettings, secondaryLanguage: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-100 focus:border-cyan-500 focus:outline-none"
            />
          </div>

          {/* Session Timeout */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Session Timeout</label>
            <select
              value={generalSettings.sessionTimeout}
              onChange={(e) => onUpdateGeneralSettings({ ...generalSettings, sessionTimeout: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-100 focus:border-cyan-500 focus:outline-none"
            >
              <option value="15 Minutes">15 Minutes</option>
              <option value="30 Minutes">30 Minutes (Recommended)</option>
              <option value="60 Minutes">60 Minutes</option>
              <option value="120 Minutes">120 Minutes</option>
            </select>
          </div>
        </div>

        {/* System Toggles */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-800">
          <label className="flex items-center justify-between p-3.5 bg-slate-950 border border-slate-800 rounded-2xl cursor-pointer hover:border-slate-700">
            <div>
              <p className="text-xs font-bold text-slate-200">Auto Save</p>
              <p className="text-[11px] text-slate-400">Save form drafts automatically</p>
            </div>
            <input
              type="checkbox"
              checked={generalSettings.autoSave}
              onChange={(e) => onUpdateGeneralSettings({ ...generalSettings, autoSave: e.target.checked })}
              className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between p-3.5 bg-slate-950 border border-slate-800 rounded-2xl cursor-pointer hover:border-slate-700">
            <div>
              <p className="text-xs font-bold text-slate-200">Demo Mode</p>
              <p className="text-[11px] text-slate-400">Simulate hospital backend data</p>
            </div>
            <input
              type="checkbox"
              checked={generalSettings.demoMode}
              onChange={(e) => onUpdateGeneralSettings({ ...generalSettings, demoMode: e.target.checked })}
              className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between p-3.5 bg-slate-950 border border-slate-800 rounded-2xl cursor-pointer hover:border-slate-700">
            <div>
              <p className="text-xs font-bold text-slate-200">Simulation Notices</p>
              <p className="text-[11px] text-slate-400">Display demo mode badges</p>
            </div>
            <input
              type="checkbox"
              checked={generalSettings.showSimulationNotices}
              onChange={(e) => onUpdateGeneralSettings({ ...generalSettings, showSimulationNotices: e.target.checked })}
              className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
            />
          </label>
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
          <button
            type="button"
            onClick={onReset}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={onRestoreDefaults}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5 text-slate-400" />
            <span>Restore Defaults</span>
          </button>
          <button
            type="button"
            onClick={onSave}
            disabled={isSaving}
            className="px-5 py-2 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-slate-950 rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg cursor-pointer transition-all"
          >
            <Save className="w-3.5 h-3.5 text-slate-950" />
            <span>{isSaving ? 'Saving...' : 'Save Changes'}</span>
          </button>
        </div>
      </div>

      {/* 2. CSSD DEPARTMENT CONFIGURATION */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-teal-500/10 border border-teal-500/20 rounded-2xl text-teal-400">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100 uppercase tracking-wide">
                CSSD DEPARTMENT CONFIGURATION
              </h2>
              <p className="text-xs text-slate-400">
                Operating shift timings, facility identification codes, and default sterilizer process matrices
              </p>
            </div>
          </div>
          <span className="text-xs font-mono font-bold text-teal-400 bg-teal-500/10 px-3 py-1 rounded-full border border-teal-500/20">
            CONFIG-DEPT-02
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div className="space-y-1.5 sm:col-span-2">
            <label className="text-xs font-semibold text-slate-300">CSSD Department Name</label>
            <input
              type="text"
              value={cssdConfig.departmentName}
              onChange={(e) => onUpdateCssdConfig({ ...cssdConfig, departmentName: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-100 font-semibold focus:border-teal-500 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Facility Code</label>
            <input
              type="text"
              value={cssdConfig.facilityCode}
              onChange={(e) => onUpdateCssdConfig({ ...cssdConfig, facilityCode: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-100 font-mono focus:border-teal-500 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-teal-400" /> Morning Shift
            </label>
            <input
              type="text"
              value={cssdConfig.morningShift}
              onChange={(e) => onUpdateCssdConfig({ ...cssdConfig, morningShift: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-100 font-mono focus:border-teal-500 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-teal-400" /> Evening Shift
            </label>
            <input
              type="text"
              value={cssdConfig.eveningShift}
              onChange={(e) => onUpdateCssdConfig({ ...cssdConfig, eveningShift: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-100 font-mono focus:border-teal-500 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-teal-400" /> Night Shift
            </label>
            <input
              type="text"
              value={cssdConfig.nightShift}
              onChange={(e) => onUpdateCssdConfig({ ...cssdConfig, nightShift: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-100 font-mono focus:border-teal-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Default Sterilization Processes Selection */}
        <div className="space-y-3 pt-2">
          <label className="text-xs font-bold text-slate-200 uppercase tracking-wider block">
            Default Sterilization Processes Supported
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <label className="p-3 bg-slate-950 border border-slate-800 rounded-2xl flex items-center gap-3 cursor-pointer hover:border-slate-700">
              <input
                type="checkbox"
                checked={cssdConfig.processes.steam}
                onChange={(e) => onUpdateCssdConfig({ ...cssdConfig, processes: { ...cssdConfig.processes, steam: e.target.checked } })}
                className="w-4 h-4 accent-teal-500 rounded"
              />
              <span className="text-xs font-semibold text-slate-200">Steam (121°C / 134°C)</span>
            </label>

            <label className="p-3 bg-slate-950 border border-slate-800 rounded-2xl flex items-center gap-3 cursor-pointer hover:border-slate-700">
              <input
                type="checkbox"
                checked={cssdConfig.processes.eto}
                onChange={(e) => onUpdateCssdConfig({ ...cssdConfig, processes: { ...cssdConfig.processes, eto: e.target.checked } })}
                className="w-4 h-4 accent-teal-500 rounded"
              />
              <span className="text-xs font-semibold text-slate-200">ETO Sterilization</span>
            </label>

            <label className="p-3 bg-slate-950 border border-slate-800 rounded-2xl flex items-center gap-3 cursor-pointer hover:border-slate-700">
              <input
                type="checkbox"
                checked={cssdConfig.processes.plasma}
                onChange={(e) => onUpdateCssdConfig({ ...cssdConfig, processes: { ...cssdConfig.processes, plasma: e.target.checked } })}
                className="w-4 h-4 accent-teal-500 rounded"
              />
              <span className="text-xs font-semibold text-slate-200">H2O2 / Low-Temp</span>
            </label>

            <label className="p-3 bg-slate-950 border border-slate-800 rounded-2xl flex items-center gap-3 cursor-pointer hover:border-slate-700">
              <input
                type="checkbox"
                checked={cssdConfig.processes.other}
                onChange={(e) => onUpdateCssdConfig({ ...cssdConfig, processes: { ...cssdConfig.processes, other: e.target.checked } })}
                className="w-4 h-4 accent-teal-500 rounded"
              />
              <span className="text-xs font-semibold text-slate-200">Other Validated</span>
            </label>
          </div>
        </div>

        {/* SOP Override Policy */}
        <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-200">Allow Hospital-Specific SOP Overrides</p>
            <p className="text-xs text-teal-400 font-semibold">ENABLED</p>
          </div>
          <input
            type="checkbox"
            checked={cssdConfig.allowSopOverrides}
            onChange={(e) => onUpdateCssdConfig({ ...cssdConfig, allowSopOverrides: e.target.checked })}
            className="w-5 h-5 accent-teal-500 rounded cursor-pointer"
          />
        </div>

        <div className="p-3 bg-cyan-950/30 border border-cyan-500/20 rounded-xl text-xs text-cyan-300 flex items-center gap-2">
          <Info className="w-4 h-4 shrink-0 text-cyan-400" />
          <span>“Workflow configuration must follow hospital-approved SOPs.”</span>
        </div>
      </div>
    </div>
  );
};
