import React from 'react';
import { 
  Flame, 
  Wind, 
  Sparkles, 
  Thermometer, 
  Gauge, 
  Timer, 
  CheckCircle2, 
  Activity,
  ArrowUpRight,
  Zap
} from 'lucide-react';
import { EquipmentItem, NavModule } from '../../types';

interface EquipmentStatusGridProps {
  onSelectModule?: (module: NavModule) => void;
}

export const EquipmentStatusGrid: React.FC<EquipmentStatusGridProps> = ({ onSelectModule }) => {
  const equipmentList: (EquipmentItem & { targetModule: NavModule })[] = [
    {
      id: 'eq-1',
      name: 'High Vacuum Steam Autoclave 01',
      code: 'AUT-01',
      type: 'Autoclave',
      status: 'In Sterilization',
      temperature: '134.1 °C',
      pressure: '3.15 BAR',
      remainingTime: '12m 40s',
      cycleNumber: 'CYCLE-2026-904',
      lastBowieDick: 'PASS',
      progress: 72,
      targetModule: 'Sterilization',
    },
    {
      id: 'eq-2',
      name: 'High Vacuum Steam Autoclave 02',
      code: 'AUT-02',
      type: 'Autoclave',
      status: 'Cooling',
      temperature: '84.0 °C',
      pressure: '1.02 BAR',
      remainingTime: '08m 10s',
      cycleNumber: 'CYCLE-2026-903',
      lastBowieDick: 'PASS',
      progress: 90,
      targetModule: 'Sterilization',
    },
    {
      id: 'eq-3',
      name: 'Ethylene Oxide (ETO) Gas Chamber',
      code: 'ETO-01',
      type: 'ETO',
      status: 'In Sterilization',
      temperature: '55.0 °C',
      pressure: '0.85 BAR',
      remainingTime: '03h 45m',
      cycleNumber: 'ETO-BATCH-108',
      lastBowieDick: 'PASS',
      progress: 45,
      targetModule: 'ETO Sterilization',
    },
    {
      id: 'eq-4',
      name: 'Automated Washer Disinfector 01',
      code: 'WD-01',
      type: 'Washer',
      status: 'Washing',
      temperature: '93.0 °C (Thermal Disinfection)',
      pressure: '2.1 BAR',
      remainingTime: '18m 00s',
      cycleNumber: 'WASH-7041',
      progress: 60,
      targetModule: 'Cleaning / Decontamination',
    },
    {
      id: 'eq-5',
      name: 'Automated Washer Disinfector 02',
      code: 'WD-02',
      type: 'Washer',
      status: 'Ready',
      temperature: '24.5 °C',
      pressure: '1.00 BAR',
      cycleNumber: 'WASH-7040',
      progress: 100,
      targetModule: 'Cleaning / Decontamination',
    },
    {
      id: 'eq-6',
      name: 'Rotary Heat Sealer Unit A',
      code: 'HS-01',
      type: 'Sealer',
      status: 'Ready',
      temperature: '180.0 °C',
      cycleNumber: 'SEAL-STANDBY',
      progress: 100,
      targetModule: 'Packaging',
    },
  ];

  const getStatusBadge = (status: EquipmentItem['status']) => {
    switch (status) {
      case 'In Sterilization':
        return 'bg-amber-500/15 text-amber-300 border-amber-500/40 animate-pulse';
      case 'Cooling':
        return 'bg-blue-500/15 text-blue-300 border-blue-500/40';
      case 'Washing':
        return 'bg-teal-500/15 text-teal-300 border-teal-500/40';
      case 'Ready':
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40';
      case 'Maintenance':
        return 'bg-rose-500/15 text-rose-300 border-rose-500/40';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  const getEquipmentIcon = (type: EquipmentItem['type']) => {
    switch (type) {
      case 'Autoclave':
        return <Flame className="w-5 h-5 text-amber-400" />;
      case 'ETO':
        return <Wind className="w-5 h-5 text-purple-400" />;
      case 'Washer':
        return <Sparkles className="w-5 h-5 text-teal-400" />;
      default:
        return <Zap className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-4">
        <div>
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Activity className="w-5 h-5 text-cyan-400" />
            <span>Sterilization & Equipment Operations Center</span>
          </h3>
          <p className="text-xs text-slate-400">
            Real-time telemetry for Steam Autoclaves, ETO Chambers, and Washer Disinfectors
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            6 / 6 Units Operational
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {equipmentList.map((eq) => (
          <button
            key={eq.id}
            type="button"
            onClick={() => onSelectModule && onSelectModule(eq.targetModule)}
            id={`equipment-card-${eq.code.toLowerCase()}`}
            className="text-left bg-slate-950/70 border border-slate-800/90 hover:border-cyan-500/50 hover:bg-slate-900/90 rounded-2xl p-4 transition-all duration-200 active:scale-[0.98] space-y-3.5 flex flex-col justify-between cursor-pointer group focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
          >
            <div>
              {/* Header */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-slate-900 border border-slate-800 rounded-xl group-hover:border-slate-700 transition-colors">
                    {getEquipmentIcon(eq.type)}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-200 group-hover:text-cyan-300 leading-tight transition-colors flex items-center gap-1">
                      <span>{eq.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400 shrink-0" />
                    </h4>
                    <span className="text-[10px] font-mono text-cyan-400">{eq.code}</span>
                  </div>
                </div>

                <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold border ${getStatusBadge(eq.status)}`}>
                  {eq.status}
                </span>
              </div>

              {/* Telemetry Gauge Grid */}
              <div className="grid grid-cols-2 gap-2 my-3">
                <div className="bg-slate-900/90 p-2 rounded-xl border border-slate-800/60">
                  <span className="text-[10px] text-slate-400 flex items-center gap-1 mb-0.5">
                    <Thermometer className="w-3 h-3 text-cyan-400" /> Temp
                  </span>
                  <span className="text-xs font-bold font-mono text-slate-100">{eq.temperature || 'N/A'}</span>
                </div>

                <div className="bg-slate-900/90 p-2 rounded-xl border border-slate-800/60">
                  <span className="text-[10px] text-slate-400 flex items-center gap-1 mb-0.5">
                    <Gauge className="w-3 h-3 text-teal-400" /> Pressure
                  </span>
                  <span className="text-xs font-bold font-mono text-slate-100">{eq.pressure || 'N/A'}</span>
                </div>
              </div>

              {/* Progress Bar if active */}
              {eq.progress !== undefined && eq.status !== 'Ready' && (
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                    <span>Cycle Progress ({eq.progress}%)</span>
                    {eq.remainingTime && (
                      <span className="text-amber-300 font-semibold flex items-center gap-1">
                        <Timer className="w-3 h-3" /> {eq.remainingTime}
                      </span>
                    )}
                  </div>
                  <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                    <div 
                      className="h-full bg-gradient-to-r from-cyan-500 via-teal-400 to-amber-400 transition-all duration-500"
                      style={{ width: `${eq.progress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Footer metadata */}
            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400 font-mono">
              <span>{eq.cycleNumber}</span>
              {eq.lastBowieDick && (
                <span className="flex items-center gap-1 text-emerald-400 font-sans font-semibold">
                  <CheckCircle2 className="w-3 h-3" /> BD Test: PASS
                </span>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
