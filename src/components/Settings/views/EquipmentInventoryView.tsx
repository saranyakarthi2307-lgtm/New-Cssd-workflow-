import React from 'react';
import { 
  Wrench, 
  Boxes, 
  Activity, 
  Info, 
  CheckCircle2, 
  Wifi, 
  WifiOff, 
  AlertTriangle 
} from 'lucide-react';
import { EquipmentIntegrationConfig } from '../types';

interface EquipmentInventoryViewProps {
  equipmentList: EquipmentIntegrationConfig[];
  onToggleEquipmentStatus: (eqId: string) => void;
}

export const EquipmentInventoryView: React.FC<EquipmentInventoryViewProps> = ({
  equipmentList,
  onToggleEquipmentStatus
}) => {
  const inventoryControls = [
    { label: 'FEFO (First Expired, First Out)', enabled: true, desc: 'Prioritize older sterilization pouches and indicators' },
    { label: 'Low Stock Alerts', enabled: true, desc: 'Automated threshold notifications' },
    { label: 'Expiry Alerts', enabled: true, desc: 'Notify 30 days prior to packaging pouch expiry' },
    { label: 'Quarantine Stock', enabled: true, desc: 'Quarantine unverified chemical/biological indicators' },
    { label: 'Stock Adjustment Approval', enabled: true, desc: 'Require supervisor sign-off for stock changes' },
    { label: 'Inventory Audit Logging', enabled: true, desc: 'Log every item check-in/out' },
    { label: 'Lot Number Tracking', enabled: true, desc: 'Mandatory lot association on packaging' },
    { label: 'Barcode Scan Tracking', enabled: true, desc: 'Enforce scanning during inventory updates' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* 1. EQUIPMENT INTEGRATION */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl text-cyan-400">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100 uppercase tracking-wide">
                EQUIPMENT & SYSTEM INTEGRATION
              </h2>
              <p className="text-xs text-slate-400">
                Hardware interface endpoints, Modbus/HL7 gateway IP bindings, and telemetry status
              </p>
            </div>
          </div>

          <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
            5 CONNECTED ENDPOINTS
          </span>
        </div>

        {/* Equipment Items Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {equipmentList.map((eq) => (
            <div key={eq.id} className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <div>
                  <span className="text-xs font-mono font-bold text-cyan-300">{eq.code}</span>
                  <h3 className="text-xs font-bold text-slate-100">{eq.name}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleEquipmentStatus(eq.id)}
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border cursor-pointer ${
                    eq.status === 'CONNECTED — SIMULATION'
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                      : eq.status === 'MAINTENANCE'
                      ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                      : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                  }`}
                >
                  {eq.status}
                </button>
              </div>

              <div className="space-y-1 text-[11px] text-slate-400 font-mono">
                <p>IP Address: <span className="text-slate-200">{eq.ipAddress}</span></p>
                <p>Telemetry: <span className="text-cyan-400">{eq.lastTelemetry}</span></p>
                <p>Protocol: <span className="text-slate-300">{eq.protocol}</span></p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-3 bg-amber-950/20 border border-amber-500/30 rounded-xl text-xs text-amber-300 flex items-center gap-2">
          <Info className="w-4 h-4 shrink-0 text-amber-400" />
          <span>Note: Telemetry signals and equipment connection statuses are simulated frontend demonstration models. Real physical autoclave/washer serial integration requires hospital IT gateway setup.</span>
        </div>
      </div>

      {/* 2. INVENTORY CONFIGURATION */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-teal-500/10 border border-teal-500/20 rounded-2xl text-teal-400">
              <Boxes className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100 uppercase tracking-wide">
                INVENTORY CONFIGURATION
              </h2>
              <p className="text-xs text-slate-400">
                FEFO rules, minimum threshold triggers, lot tracking, and quarantine policies
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {inventoryControls.map((c) => (
            <div key={c.label} className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-200">{c.label}</span>
                <input
                  type="checkbox"
                  defaultChecked={c.enabled}
                  className="w-4 h-4 accent-teal-500 rounded cursor-pointer"
                />
              </div>
              <p className="text-[11px] text-slate-400">{c.desc}</p>
            </div>
          ))}
        </div>

        {/* Configurable Thresholds */}
        <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Minimum Stock Alert Threshold</label>
            <input
              type="number"
              defaultValue={20}
              className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100 font-mono"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Expiry Warning Threshold (Days)</label>
            <input
              type="number"
              defaultValue={30}
              className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100 font-mono"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Quarantine Auto-Hold Policy</label>
            <select className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100">
              <option>Mandatory Quarantine on Fail/Pending</option>
              <option>Supervisor Warning Only</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
