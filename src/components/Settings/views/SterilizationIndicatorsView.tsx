import React, { useState } from 'react';
import { 
  Flame, 
  FlaskConical, 
  Dna, 
  CheckCircle2, 
  Info, 
  Wrench, 
  FileText,
  AlertTriangle
} from 'lucide-react';

export const SterilizationIndicatorsView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'sterilization' | 'bici'>('sterilization');

  const sterilizationProcesses = [
    {
      id: 'steam',
      name: 'Steam Sterilization (Autoclave)',
      status: 'ACTIVE / VALIDATED',
      equipment: 'AUT-01 (Getinge Steam Autoclave #1), AUT-02 (Steris Steam Unit #2)',
      programRef: 'PROG-STEAM-134C-4MIN-ISO17665',
      monitoring: 'Physical (Temp/Pressure/Time) + Bowie-Dick + CI Class 5/6 + BI Attest 1292',
      biReq: 'Daily Bowie-Dick + Daily BI + Every Implant Load',
      ciReq: 'Class 1 External Tape + Class 5/6 Internal Indicator per pouch/tray',
      qaRelease: 'Mandatory QA Specialist Sign-Off post-BI incubation',
      sopRef: 'SOP-CSSD-STER-001 Rev 4.2',
      ifuReq: 'Validated per Manufacturer IFU Guidelines (134°C for 4 mins)'
    },
    {
      id: 'eto',
      name: 'Ethylene Oxide (ETO Sterilization)',
      status: 'ACTIVE / VALIDATED',
      equipment: 'ETO-01 (3M Steri-Vac 8XL Chamber #1)',
      programRef: 'PROG-ETO-55C-WARM-ISO11135',
      monitoring: 'Gas Concentration + Relative Humidity (37%-50%) + Aeration Timer',
      biReq: 'Every Single ETO Load (Bacillus atrophaeus BI 1294)',
      ciReq: 'Class 4 ETO Chemical Indicator Strip + Humidity Patch',
      qaRelease: 'Mandatory Aeration Time Clearance (12 Hours) + Negative BI',
      sopRef: 'SOP-CSSD-ETO-003 Rev 3.1',
      ifuReq: 'Strict compliance with 3M IFU & Hospital Environmental Safety SOP'
    },
    {
      id: 'plasma',
      name: 'Hydrogen Peroxide / Low-Temp Plasma',
      status: 'ACTIVE / VALIDATED',
      equipment: 'PL-01 (Vapro Low-Temp Plasma Unit #1)',
      programRef: 'PROG-H2O2-PLASMA-FLEX-ISO14937',
      monitoring: 'Vacuum Deep-Drying + H2O2 Vapor Injection + Plasma Phase Voltage',
      biReq: 'Daily BI (Geobacillus stearothermophilus) + Implant Loads',
      ciReq: 'Class 1 H2O2 Tape + Class 4 Internal Chemical Indicator',
      qaRelease: 'Automated Diagnostic Pass + Visual Sealer Check',
      sopRef: 'SOP-CSSD-PLASMA-002 Rev 2.0',
      ifuReq: 'Non-lumen and flexible endoscope lumen length compliance per IFU'
    },
    {
      id: 'other',
      name: 'Other Validated Custom Process',
      status: 'CONFIGURABLE',
      equipment: 'Specialized Custom Sterilizer Chamber #04',
      programRef: 'PROG-CUSTOM-VALIDATED-2026',
      monitoring: 'Full Parametric Monitoring + Continuous Sensor Telemetry',
      biReq: 'Per Validation Protocol',
      ciReq: 'Multi-parameter Chemical Indicator',
      qaRelease: 'Quality Officer Approval',
      sopRef: 'SOP-CSSD-VAL-009',
      ifuReq: 'Hospital Infection Control Committee Approved'
    }
  ];

  const ciTypes = [
    { type: 'Type 1', name: 'Process Indicator', usage: 'External Pouch/Tape — Distinguishes processed vs unprocessed items' },
    { type: 'Type 2', name: 'Specific Test Indicator', usage: 'Bowie-Dick Test Pack — Air removal and steam penetration check' },
    { type: 'Type 3', name: 'Single-Parameter Indicator', usage: 'Monitors single parameter (e.g., Temperature target only)' },
    { type: 'Type 4', name: 'Multi-Parameter Indicator', usage: 'Monitors two or more parameters (e.g., Temp & Time)' },
    { type: 'Type 5', name: 'Integrating Indicator', usage: 'Monitors all critical parameters across sterilizing range' },
    { type: 'Type 6', name: 'Emulating Indicator', usage: 'Cycle-specific indicator designed to match specific cycle parameters' },
  ];

  const biProcesses = [
    { name: 'Steam BI (3M Attest 1292)', organism: 'Geobacillus stearothermophilus', incubation: '24 Hours / 1 Hour Rapid', temp: '56°C - 60°C' },
    { name: 'ETO BI (3M Attest 1294)', organism: 'Bacillus atrophaeus', incubation: '48 Hours / 4 Hours Rapid', temp: '37°C - 39°C' },
    { name: 'H2O2 Low-Temp Plasma BI', organism: 'Geobacillus stearothermophilus', incubation: '24 Hours / 24 Mins Ultra-Rapid', temp: '56°C - 60°C' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Sub-Tab Navigation */}
      <div className="flex items-center gap-3 bg-slate-900/90 border border-slate-800 p-2 rounded-2xl">
        <button
          type="button"
          onClick={() => setActiveSubTab('sterilization')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
            activeSubTab === 'sterilization'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <Flame className="w-4 h-4 text-amber-400" />
          <span>STERILIZATION PROCESS CONFIGURATION</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('bici')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
            activeSubTab === 'bici'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <FlaskConical className="w-4 h-4 text-teal-400" />
          <span>BI / CI INDICATOR CONFIGURATION</span>
        </button>
      </div>

      {activeSubTab === 'sterilization' ? (
        <div className="space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-amber-400">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-100 uppercase tracking-wide">
                    STERILIZATION PROCESS CONFIGURATION
                  </h2>
                  <p className="text-xs text-slate-400">
                    Equipment associations, monitoring requirements, BI/CI policies, and IFU/SOP references
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {sterilizationProcesses.map(proc => (
                <div key={proc.id} className="p-5 bg-slate-950 border border-slate-800 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                      <Flame className="w-4 h-4 text-amber-400" />
                      <span>{proc.name}</span>
                    </h3>
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                      {proc.status}
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-300">
                    <p><strong>Equipment:</strong> <span className="text-slate-400">{proc.equipment}</span></p>
                    <p><strong>Program Ref:</strong> <span className="text-cyan-400 font-mono text-[11px]">{proc.programRef}</span></p>
                    <p><strong>Monitoring:</strong> <span className="text-slate-400">{proc.monitoring}</span></p>
                    <p><strong>BI Requirement:</strong> <span className="text-amber-300 font-semibold">{proc.biReq}</span></p>
                    <p><strong>CI Requirement:</strong> <span className="text-teal-300 font-semibold">{proc.ciReq}</span></p>
                    <p><strong>QA Release:</strong> <span className="text-slate-300">{proc.qaRelease}</span></p>
                    <p><strong>SOP Reference:</strong> <span className="text-slate-400 font-mono text-[11px]">{proc.sopRef}</span></p>
                    <p><strong>IFU Mandate:</strong> <span className="text-slate-400 italic">{proc.ifuReq}</span></p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 bg-amber-950/20 border border-amber-500/30 rounded-xl text-xs text-amber-300 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 text-amber-400" />
              <span>“Cycle parameters must be configured according to validated equipment programs, manufacturer IFU and hospital-approved SOP.”</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Chemical Indicators Section */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-5">
            <div className="border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-teal-400" /> CHEMICAL INDICATORS (CLASS 1 - CLASS 6)
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {ciTypes.map(ci => (
                <div key={ci.type} className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-1">
                  <span className="text-xs font-bold text-teal-400">{ci.type} — {ci.name}</span>
                  <p className="text-[11px] text-slate-400">{ci.usage}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Biological Indicators Section */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-5">
            <div className="border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider flex items-center gap-2">
                <Dna className="w-4 h-4 text-cyan-400" /> BIOLOGICAL INDICATORS (STEAM, ETO, H2O2)
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {biProcesses.map(bi => (
                <div key={bi.name} className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-1.5 text-xs">
                  <span className="font-bold text-cyan-300 block">{bi.name}</span>
                  <p className="text-slate-400"><strong>Organism:</strong> {bi.organism}</p>
                  <p className="text-slate-400"><strong>Incubation:</strong> {bi.incubation}</p>
                  <p className="text-slate-400"><strong>Target Temp:</strong> {bi.temp}</p>
                </div>
              ))}
            </div>

            {/* Controls Switches */}
            <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <label className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs flex items-center justify-between cursor-pointer">
                <span>Lot Verification</span>
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-teal-500 rounded" />
              </label>
              <label className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs flex items-center justify-between cursor-pointer">
                <span>Expiry Monitoring</span>
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-teal-500 rounded" />
              </label>
              <label className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs flex items-center justify-between cursor-pointer">
                <span>Control Validation</span>
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-teal-500 rounded" />
              </label>
              <label className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs flex items-center justify-between cursor-pointer">
                <span>Quarantine on Pos. BI</span>
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-teal-500 rounded" />
              </label>
            </div>

            <div className="p-3 bg-cyan-950/30 border border-cyan-500/20 rounded-xl text-xs text-cyan-300 flex items-center gap-2">
              <Info className="w-4 h-4 shrink-0 text-cyan-400" />
              <span>“Indicator product, classification, incubation/readout method and acceptance criteria must follow applicable standards, manufacturer IFU and hospital SOP.”</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
