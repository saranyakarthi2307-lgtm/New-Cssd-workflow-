import React from 'react';
import { 
  ShieldCheck, 
  Dna, 
  FlaskConical, 
  Clock, 
  FileCheck2, 
  FileSignature,
  ArrowUpRight
} from 'lucide-react';
import { QualityTestStatus, NavModule } from '../../types';

interface QualityCompliancePanelProps {
  onSelectModule?: (module: NavModule) => void;
}

export const QualityCompliancePanel: React.FC<QualityCompliancePanelProps> = ({ onSelectModule }) => {
  const qualityTests: (QualityTestStatus & { targetModule: NavModule })[] = [
    {
      id: 'qt-1',
      type: 'Bowie-Dick',
      testName: 'Daily Bowie-Dick Steam Penetration & Air Removal Test',
      equipmentCode: 'AUT-01',
      result: 'PASS',
      timestamp: 'Today, 06:15 AM',
      operator: 'Tech EMP-8042 (K. Karthi)',
      lotNumber: 'BD-2026-0809-A',
      targetModule: 'Chemical Indicators',
    },
    {
      id: 'qt-2',
      type: 'Biological Indicator',
      testName: 'Geobacillus stearothermophilus Rapid BI Pack',
      equipmentCode: 'AUT-02',
      result: 'IN_INCUBATION',
      timestamp: 'Today, 09:30 AM',
      operator: 'Tech DEC-3029 (A. Sharma)',
      lotNumber: 'BI-LOT-8820',
      incubationTimeLeft: '01h 12m remaining',
      targetModule: 'Biological Indicators',
    },
    {
      id: 'qt-3',
      type: 'Biological Indicator',
      testName: 'Bacillus atrophaeus ETO Gas Biological Vial',
      equipmentCode: 'ETO-01',
      result: 'PASS',
      timestamp: 'Yesterday, 22:00 PM',
      operator: 'Supervisor SUP-1001',
      lotNumber: 'BI-ETO-4410',
      targetModule: 'Biological Indicators',
    },
    {
      id: 'qt-4',
      type: 'Chemical Indicator',
      testName: 'Type 5 Integrating Indicator Pack Verification',
      equipmentCode: 'AUT-01 (Batch #904)',
      result: 'PASS',
      timestamp: 'Today, 11:45 AM',
      operator: 'Tech EMP-8042',
      lotNumber: 'CI-TYPE5-9921',
      targetModule: 'Chemical Indicators',
    },
  ];

  const getResultBadge = (result: QualityTestStatus['result']) => {
    switch (result) {
      case 'PASS':
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
      case 'IN_INCUBATION':
        return 'bg-amber-500/15 text-amber-300 border-amber-500/30 animate-pulse';
      case 'FAIL':
        return 'bg-rose-500/15 text-rose-300 border-rose-500/30';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Quality & Biological Indicators Log (2 cols) */}
      <div className="lg:col-span-2 bg-slate-900/80 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
          <div>
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span>Quality Assurance & Biological Test Center</span>
            </h3>
            <p className="text-xs text-slate-400">
              Bowie-Dick air removal, Biological Indicator (BI) incubations, and Type 5/6 Chemical Indicators
            </p>
          </div>
          <span className="hidden sm:inline-flex px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            AAMI / ISO 11138 Compliant
          </span>
        </div>

        <div className="space-y-3">
          {qualityTests.map((test) => (
            <button
              key={test.id}
              type="button"
              onClick={() => onSelectModule && onSelectModule(test.targetModule)}
              id={`quality-card-${test.id}`}
              className="w-full text-left p-3.5 bg-slate-950/70 border border-slate-800/80 hover:border-cyan-500/50 hover:bg-slate-900/90 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all duration-200 cursor-pointer active:scale-[0.99] group focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
            >
              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl shrink-0 mt-0.5 group-hover:border-slate-700 transition-colors">
                  {test.type === 'Bowie-Dick' ? (
                    <FileCheck2 className="w-4 h-4 text-cyan-400" />
                  ) : test.type === 'Biological Indicator' ? (
                    <Dna className="w-4 h-4 text-purple-400" />
                  ) : (
                    <FlaskConical className="w-4 h-4 text-teal-400" />
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-slate-100 group-hover:text-cyan-300 transition-colors flex items-center gap-1">
                      <span>{test.testName}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400 shrink-0" />
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-cyan-300 border border-slate-800">
                      {test.equipmentCode}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Lot: <span className="font-mono text-slate-300">{test.lotNumber}</span> • {test.operator}
                  </p>

                  {test.incubationTimeLeft && (
                    <p className="text-[11px] text-amber-300 font-mono mt-1 flex items-center gap-1 font-medium">
                      <Clock className="w-3 h-3 animate-spin" /> {test.incubationTimeLeft}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getResultBadge(test.result)}`}>
                  {test.result === 'IN_INCUBATION' ? 'INCUBATING' : test.result}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Pending Sign-Offs & Compliance Box (1 col) */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <FileSignature className="w-4 h-4 text-amber-400" />
              <span>Pending Sign-Offs</span>
            </h3>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-amber-500/10 text-amber-300 border border-amber-500/20">
              2 Action Items
            </span>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => onSelectModule && onSelectModule('Traceability')}
              id="pending-signoff-or-clearance"
              className="w-full text-left p-3 bg-slate-950/80 border border-amber-500/30 hover:border-amber-400/70 hover:bg-slate-900/90 rounded-2xl text-xs space-y-1 transition-all cursor-pointer active:scale-[0.98] group"
            >
              <div className="flex items-center justify-between font-semibold text-amber-300 group-hover:text-amber-200">
                <span className="flex items-center gap-1">
                  <span>OR Orthopedic Set Clearance</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </span>
                <span className="text-[10px] font-mono text-slate-400">12:30 PM</span>
              </div>
              <p className="text-[11px] text-slate-300">
                Requires Supervisor sign-off for emergency OR 03 implants pack (Batch #AUT-904).
              </p>
            </button>

            <button
              type="button"
              onClick={() => onSelectModule && onSelectModule('ETO Sterilization')}
              id="pending-signoff-eto-aeration"
              className="w-full text-left p-3 bg-slate-950/80 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-900/90 rounded-2xl text-xs space-y-1 transition-all cursor-pointer active:scale-[0.98] group"
            >
              <div className="flex items-center justify-between font-semibold text-slate-200 group-hover:text-cyan-300">
                <span className="flex items-center gap-1">
                  <span>ETO Aeration Clearance Log</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400" />
                </span>
                <span className="text-[10px] font-mono text-slate-400">14:00 PM</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Gas aeration cycle validation sign-off required prior to storage transfer.
              </p>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSelectModule && onSelectModule('Reports')}
          id="audit-readiness-card"
          className="w-full text-left p-3.5 bg-slate-950/90 border border-slate-800 hover:border-emerald-500/50 rounded-2xl text-xs text-slate-400 space-y-2 transition-all cursor-pointer active:scale-[0.98] group"
        >
          <div className="flex items-center justify-between font-semibold text-slate-200 group-hover:text-emerald-300">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-cyan-400" /> Audit Readiness
            </span>
            <span className="text-emerald-400 font-mono">100% PASS</span>
          </div>
          <p className="text-[11px] leading-snug">
            All autoclave biological indicator & chemical records are digitally hashed and timestamped.
          </p>
        </button>
      </div>
    </div>
  );
};
