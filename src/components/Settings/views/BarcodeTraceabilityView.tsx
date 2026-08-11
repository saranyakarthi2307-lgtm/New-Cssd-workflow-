import React, { useState } from 'react';
import { 
  QrCode, 
  Scan, 
  Printer, 
  CheckCircle2, 
  Network, 
  ArrowDown, 
  Info,
  Sparkles,
  Search
} from 'lucide-react';

interface BarcodeTraceabilityViewProps {
  onSimulateScan: () => void;
  onPrintLabel: (identifier: string) => void;
}

export const BarcodeTraceabilityView: React.FC<BarcodeTraceabilityViewProps> = ({
  onSimulateScan,
  onPrintLabel
}) => {
  const [selectedIdentifier, setSelectedIdentifier] = useState('Tray ID');
  const [barcodeInput, setBarcodeInput] = useState('TRAY-OT-8042-2026');
  const [generatedCode, setGeneratedCode] = useState<string | null>('BC-804921-GS1');

  const identifiers = [
    'Receiving Ref',
    'Tray ID',
    'Package ID',
    'Sterilization Load',
    'ETO Load',
    'Plasma Load',
    'BI Test',
    'BI Lot',
    'CI Test',
    'CI Lot',
    'Dispatch ID',
    'Employee ID',
    'Equipment ID'
  ];

  const traceabilityToggles = [
    { label: 'Universal Search', enabled: true, desc: 'Cross-module search index' },
    { label: 'Lifecycle Linking', enabled: true, desc: 'Connect receiving to dispatch' },
    { label: 'Barcode Traceability', enabled: true, desc: '2D / GS1-128 barcode tracking' },
    { label: 'Audit Trail', enabled: true, desc: 'Record all barcode scans and views' },
    { label: 'Package History', enabled: true, desc: 'Track wrap count and pouch seals' },
    { label: 'Load Association', enabled: true, desc: 'Link packages to autoclave loads' },
    { label: 'BI / CI Association', enabled: true, desc: 'Attach indicator physical results' },
    { label: 'Dispatch Association', enabled: true, desc: 'Link to OT/Ward requisitions' },
  ];

  const lifecycleChain = [
    'Receiving',
    'Tray',
    'Package',
    'Sterilization Load',
    'BI / CI',
    'QA Release',
    'Storage',
    'Dispatch'
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* 1. BARCODE & QR CONFIGURATION */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl text-cyan-400">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100 uppercase tracking-wide">
                BARCODE & QR CONFIGURATION
              </h2>
              <p className="text-xs text-slate-400">
                Configure GS1-128 and 2D DataMatrix encoding for all 13 CSSD entity identifiers
              </p>
            </div>
          </div>
          <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
            BARCODE-ENGINE-01
          </span>
        </div>

        {/* Identifier Selector & Generator Sandbox */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-4">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
              Select Identifier Standard
            </label>
            <div className="grid grid-cols-2 gap-2 max-h-60 overflow-y-auto pr-1">
              {identifiers.map(id => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSelectedIdentifier(id)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold text-left transition-all cursor-pointer border ${
                    selectedIdentifier === id
                      ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow-md'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {id}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-2 bg-slate-950 p-5 border border-slate-800 rounded-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-slate-200">
                Identifier Generator: <strong className="text-cyan-400">{selectedIdentifier}</strong>
              </span>
              <span className="text-[10px] font-mono text-slate-500">GS1-128 / DataMatrix</span>
            </div>

            <div className="space-y-2">
              <label className="text-xs text-slate-400">Test Input Value</label>
              <input
                type="text"
                value={barcodeInput}
                onChange={(e) => setBarcodeInput(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setGeneratedCode(`BC-${Math.floor(Math.random() * 900000 + 100000)}-GS1`)}
                className="py-2 px-3.5 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-md"
              >
                <QrCode className="w-3.5 h-3.5" /> Generate Barcode
              </button>
              <button
                type="button"
                onClick={() => setGeneratedCode(`QR-${Math.floor(Math.random() * 900000 + 100000)}-2D`)}
                className="py-2 px-3.5 bg-teal-600 hover:bg-teal-500 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-md"
              >
                <QrCode className="w-3.5 h-3.5" /> Generate QR
              </button>
              <button
                type="button"
                onClick={onSimulateScan}
                className="py-2 px-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Scan className="w-3.5 h-3.5 text-cyan-400" /> Scan Simulation
              </button>
              <button
                type="button"
                onClick={() => onPrintLabel(selectedIdentifier)}
                className="py-2 px-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-teal-400" /> Print Label
              </button>
            </div>

            {/* Rendered Simulated Barcode Visual */}
            {generatedCode && (
              <div className="p-4 bg-slate-900 border border-cyan-500/30 rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-500 font-mono block">ENCODED VALUE</span>
                  <span className="text-sm font-mono font-bold text-cyan-300">{generatedCode}</span>
                </div>
                <div className="px-3 py-1 bg-slate-950 border border-slate-800 font-mono text-[11px] text-slate-300 rounded">
                  ||||| | |||| ||| |||||| |
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="p-3 bg-amber-950/20 border border-amber-500/30 rounded-xl text-xs text-amber-300 flex items-center gap-2">
          <Info className="w-4 h-4 shrink-0 text-amber-400" />
          <span>“Physical scanner integration is not connected in this demo.”</span>
        </div>
      </div>

      {/* 2. TRACEABILITY CONFIGURATION */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-teal-500/10 border border-teal-500/20 rounded-2xl text-teal-400">
              <Network className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100 uppercase tracking-wide">
                TRACEABILITY CONFIGURATION
              </h2>
              <p className="text-xs text-slate-400">
                Configure end-to-end instrument tray lifecycle associations and audit tracking controls
              </p>
            </div>
          </div>
        </div>

        {/* Toggles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {traceabilityToggles.map((t) => (
            <div key={t.label} className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-200">{t.label}</span>
                <input
                  type="checkbox"
                  defaultChecked={t.enabled}
                  className="w-4 h-4 accent-teal-500 rounded cursor-pointer"
                />
              </div>
              <p className="text-[11px] text-slate-400">{t.desc}</p>
            </div>
          ))}
        </div>

        {/* Lifecycle Chain Visual Flow Diagram */}
        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            MANDATORY LIFECYCLE LINKAGE CHAIN
          </h3>
          <div className="flex flex-wrap items-center justify-between gap-2 p-4 bg-slate-950 border border-slate-800 rounded-2xl">
            {lifecycleChain.map((step, idx) => (
              <React.Fragment key={step}>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl">
                  <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-300 text-[10px] font-bold flex items-center justify-center font-mono">
                    {idx + 1}
                  </span>
                  <span className="text-xs font-semibold text-slate-200">{step}</span>
                </div>
                {idx < lifecycleChain.length - 1 && (
                  <span className="text-slate-600 font-bold text-xs">&darr;</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-400 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Rule: Critical traceability links cannot be silently removed without system administrator override.</span>
        </div>
      </div>
    </div>
  );
};
