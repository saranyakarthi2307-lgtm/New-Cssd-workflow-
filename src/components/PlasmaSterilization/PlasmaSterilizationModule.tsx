import React, { useState } from 'react';
import {
  Zap,
  ArrowLeft,
  ShieldCheck,
  Building2,
  Info,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Layers,
  Search,
  CheckSquare,
  Square,
  Play,
  RotateCcw,
  Check,
  X,
  ExternalLink,
  Tag,
  AlertCircle,
  FileText,
  Activity,
  Gauge,
  Thermometer,
  Printer,
  Download,
  Filter,
  Plus,
  Lock,
  ChevronRight,
  ShieldAlert
} from 'lucide-react';
import { User } from '../../types';
import { CreatorMark } from '../Common/CreatorMark';

interface PlasmaSterilizationModuleProps {
  user: User;
  onBackToDashboard: () => void;
  onNavigateToTraceability: (loadOrPkgId?: string) => void;
}

interface QueuedPackage {
  id: string;
  pkgId: string;
  receivingRef: string;
  trayId: string;
  setName: string;
  department: string;
  packagingSystem: string;
  priority: 'Routine' | 'Urgent' | 'STAT';
  operator: string;
  inspectionStatus: string;
  packageIntegrity: string;
  status: 'Ready for Plasma' | 'In Load Builder' | 'Sterilized';
}

interface PlasmaSterilizerUnit {
  id: string;
  code: string;
  name: string;
  location: string;
  status: 'AVAILABLE' | 'IN CYCLE' | 'MAINTENANCE';
  currentCycleId?: string;
  progress?: number;
  phase?: string;
  tempSimulated?: string;
  vacuumSimulated?: string;
  h2o2Simulated?: string;
}

export const PlasmaSterilizationModule: React.FC<PlasmaSterilizationModuleProps> = ({
  user,
  onBackToDashboard,
  onNavigateToTraceability,
}) => {
  // Toast State
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Queue Search & Filters
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterPriority, setFilterPriority] = useState<string>('ALL');

  // Sample Queued Packages
  const [queuePackages, setQueuePackages] = useState<QueuedPackage[]>([
    {
      id: 'pkg-pl-1',
      pkgId: 'PKG-2026-5162',
      receivingRef: 'RCV-2026-9042',
      trayId: 'TRAY-OT-PL-210',
      setName: 'Flexible Optical Instrument Set',
      department: 'Operating Theatre',
      packagingSystem: 'Approved Tyvek / Poly Pouch',
      priority: 'Urgent',
      operator: 'Sterilization Specialist (EMP-8042)',
      inspectionStatus: 'VERIFIED PASS',
      packageIntegrity: 'INTACT & SEALED',
      status: 'Ready for Plasma'
    },
    {
      id: 'pkg-pl-2',
      pkgId: 'PKG-2026-5168',
      receivingRef: 'RCV-2026-9045',
      trayId: 'TRAY-ENDO-CAM-04',
      setName: 'Laparoscopic HD Camera & Light Cable Set',
      department: 'Operating Theatre',
      packagingSystem: 'Approved Low-Temp Tyvek Barrier',
      priority: 'STAT',
      operator: 'Sterilization Specialist (EMP-8042)',
      inspectionStatus: 'VERIFIED PASS',
      packageIntegrity: 'INTACT & SEALED',
      status: 'Ready for Plasma'
    },
    {
      id: 'pkg-pl-3',
      pkgId: 'PKG-2026-5174',
      receivingRef: 'RCV-2026-9050',
      trayId: 'TRAY-NEURO-FIBER-01',
      setName: 'Neuro Endoscopic Flexible Fiber Scope',
      department: 'Neurosurgery',
      packagingSystem: 'Rigid Container (Low-Temp Filtered)',
      priority: 'Routine',
      operator: 'Tech PKG-102',
      inspectionStatus: 'VERIFIED PASS',
      packageIntegrity: 'INTACT & SEALED',
      status: 'Ready for Plasma'
    }
  ]);

  // Selected Packages for Current Load
  const [selectedPkgIds, setSelectedPkgIds] = useState<string[]>(['pkg-pl-1']);

  // 10-Point Packaging Compatibility Verification Checklist
  const [compatibilityChecks, setCompatibilityChecks] = useState<boolean[]>([
    true, true, true, true, true, true, true, true, true, true
  ]);

  const toggleCheck = (idx: number) => {
    setCompatibilityChecks(prev => {
      const updated = [...prev];
      updated[idx] = !updated[idx];
      return updated;
    });
  };

  const isAllCompatibilityVerified = compatibilityChecks.every(c => c === true);

  const handleVerifyAllCompatibility = () => {
    setCompatibilityChecks([true, true, true, true, true, true, true, true, true, true]);
    triggerToast('All 10 low-temperature compatibility checks verified.');
  };

  // Plasma Sterilizers List
  const [sterilizers, setSterilizers] = useState<PlasmaSterilizerUnit[]>([
    {
      id: 'pl-01',
      code: 'PL-01',
      name: 'Hydrogen Peroxide Low-Temperature Sterilizer',
      location: 'Plasma Sterilization Bay #01',
      status: 'AVAILABLE'
    },
    {
      id: 'pl-02',
      code: 'PL-02',
      name: 'Hydrogen Peroxide Low-Temperature Sterilizer',
      location: 'Plasma Sterilization Bay #02',
      status: 'IN CYCLE',
      currentCycleId: 'PL-2026-0810-001',
      progress: 68,
      phase: 'EXPOSURE PHASE (SIMULATED)',
      tempSimulated: '50.2 °C (SIMULATED)',
      vacuumSimulated: '0.45 mbar (SIMULATED)',
      h2o2Simulated: '59% Vapor (SIMULATED)'
    },
    {
      id: 'pl-03',
      code: 'PL-03',
      name: 'Hydrogen Peroxide Low-Temperature Sterilizer',
      location: 'Plasma Sterilization Bay #03',
      status: 'MAINTENANCE'
    }
  ]);

  const [selectedSterilizerId, setSelectedSterilizerId] = useState<string>('pl-01');

  // Pre-Cycle Checklist (10 Items)
  const [preCycleChecks, setPreCycleChecks] = useState<boolean[]>([
    true, true, true, true, true, true, true, true, true, true
  ]);

  const togglePreCycleCheck = (idx: number) => {
    setPreCycleChecks(prev => {
      const updated = [...prev];
      updated[idx] = !updated[idx];
      return updated;
    });
  };

  const isPreCycleComplete = preCycleChecks.every(c => c === true);

  // Active Cycle State
  const [activeCycle, setActiveCycle] = useState<{
    cycleId: string;
    sterilizerCode: string;
    status: 'IDLE' | 'PREPARATION' | 'EXPOSURE' | 'COMPLETE' | 'HOLD';
    progress: number;
    ciResult: 'PASS' | 'FAIL' | 'NOT RECORDED';
    biResult: 'PASS' | 'FAIL' | 'NOT REQUIRED' | 'PENDING';
    physicalRecord: 'VERIFIED' | 'EXCEPTION';
    packageIntegrity: 'VERIFIED' | 'COMPROMISED';
    deviceCompatibility: 'VERIFIED';
    releaseDecision: 'PENDING' | 'RELEASED' | 'HOLD' | 'REJECTED';
    releaseNotes?: string;
  }>({
    cycleId: 'PL-2026-0810-001',
    sterilizerCode: 'PL-01',
    status: 'COMPLETE',
    progress: 100,
    ciResult: 'PASS',
    biResult: 'PASS',
    physicalRecord: 'VERIFIED',
    packageIntegrity: 'VERIFIED',
    deviceCompatibility: 'VERIFIED',
    releaseDecision: 'RELEASED'
  });

  // Cycle Start Action
  const handleStartCycle = () => {
    if (!isAllCompatibilityVerified) {
      triggerToast('Error: All mandatory compatibility verification checks must be completed before starting a cycle.');
      return;
    }
    if (!isPreCycleComplete) {
      triggerToast('Error: Complete all 10 Pre-Cycle Verification checks prior to cycle execution.');
      return;
    }

    const nextId = 'PL-2026-0810-002';
    setActiveCycle({
      cycleId: nextId,
      sterilizerCode: selectedSterilizerId === 'pl-01' ? 'PL-01' : 'PL-02',
      status: 'EXPOSURE',
      progress: 45,
      ciResult: 'NOT RECORDED',
      biResult: 'PENDING',
      physicalRecord: 'VERIFIED',
      packageIntegrity: 'VERIFIED',
      deviceCompatibility: 'VERIFIED',
      releaseDecision: 'PENDING'
    });

    triggerToast(`Simulation Cycle ${nextId} initiated on ${selectedSterilizerId.toUpperCase()}.`);
  };

  // QA Decision Handler
  const handleQADecision = (decision: 'RELEASED' | 'HOLD' | 'REJECTED') => {
    if (decision === 'RELEASED' && activeCycle.biResult === 'PENDING') {
      triggerToast('Notice: BI is pending. Release logged under applicable hospital SOP bypass exception.');
    }

    setActiveCycle(prev => ({
      ...prev,
      releaseDecision: decision
    }));

    if (decision === 'RELEASED') {
      triggerToast(`Load ${activeCycle.cycleId} APPROVED & RELEASED TO STERILE STORAGE.`);
    } else if (decision === 'HOLD') {
      triggerToast(`Load ${activeCycle.cycleId} PLACED ON QA HOLD & QUARANTINE.`);
    } else {
      triggerToast(`Load ${activeCycle.cycleId} REJECTED / INVESTIGATION INITIATED.`);
    }
  };

  // Filtered queue packages
  const filteredPackages = queuePackages.filter(pkg => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matches =
        pkg.pkgId.toLowerCase().includes(q) ||
        pkg.receivingRef.toLowerCase().includes(q) ||
        pkg.trayId.toLowerCase().includes(q) ||
        pkg.setName.toLowerCase().includes(q) ||
        pkg.department.toLowerCase().includes(q);
      if (!matches) return false;
    }
    if (filterPriority !== 'ALL' && pkg.priority !== filterPriority) {
      return false;
    }
    return true;
  });

  const compatibilityCheckList = [
    '1. Device manufacturer IFU permits hydrogen peroxide low-temperature sterilization',
    '2. Device is compatible with the selected validated cycle',
    '3. Device material is compatible with hydrogen peroxide sterilization',
    '4. Package / sterile barrier system is approved for the selected sterilization method',
    '5. Lumens and channels meet the validated device and cycle requirements',
    '6. No prohibited cellulose-based or incompatible material is present',
    '7. Device is clean, dry and completely free of residual moisture',
    '8. Package integrity is verified',
    '9. Load configuration complies with validated loading instructions',
    '10. Device and package identification are traceable'
  ];

  const preCycleCheckList = [
    '1. Correct sterilizer selected',
    '2. Device compatibility verified',
    '3. Package compatibility verified',
    '4. Load contents verified',
    '5. Load spacing / configuration verified',
    '6. Chamber condition verified',
    '7. Required sterilizer readiness check completed',
    '8. Chemical indicator requirement verified',
    '9. Biological indicator requirement verified according to hospital SOP',
    '10. Operator authorization verified'
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fade-in relative pb-16">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-slate-900 border border-cyan-500/50 text-cyan-200 px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-slide-in font-sans text-xs">
          <Info className="w-4 h-4 text-cyan-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. HEADER BANNER */}
      <div className="relative overflow-hidden bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-teal-500 to-blue-500" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={onBackToDashboard}
                id="pl-back-dashboard-btn"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-300 text-xs font-medium transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Return to Dashboard
              </button>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
                <Zap className="w-3.5 h-3.5 text-cyan-400" /> PLASMA OPERATIONS ACTIVE
              </span>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold">
                <Info className="w-3 h-3 text-amber-400" /> DEMO / SIMULATED TELEMETRY
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
              Plasma / Low-Temperature Sterilization <span className="text-cyan-400">Workstation</span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
              Hydrogen Peroxide Low-Temperature Sterilization Load Preparation, Cycle Tracking & Release
            </p>
          </div>

          {/* User Station Info */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 shrink-0">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-cyan-400">
                <Building2 className="w-4 h-4 text-cyan-400" />
                <span>Low-Temperature Sterilization Bay #01</span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono">
                Workstation: <strong className="text-slate-200">Plasma Bay #01</strong> • Shift: <strong className="text-emerald-400">{user.shift || 'Morning (06:00 - 14:00)'}</strong>
              </p>
            </div>

            <div className="hidden sm:block w-px h-8 bg-slate-800" />

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 flex items-center justify-center font-bold text-sm font-mono">
                {user.employeeId ? user.employeeId.substring(0, 3) : 'EMP'}
              </div>
              <div>
                <p className="text-xs font-bold text-slate-200">{user.name || 'Sterilization Specialist'}</p>
                <p className="text-[11px] text-slate-400 font-mono">EMP: Sterilization Specialist (EMP-8042)</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* IMPORTANT SAFETY NOTICE */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl flex items-start gap-3 shadow-lg">
        <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs text-slate-300">
          <p className="font-semibold text-slate-200 flex items-center gap-2">
            <span>IMPORTANT SAFETY NOTICE:</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
              SIMULATION PROTOCOL
            </span>
          </p>
          <p className="text-slate-400 leading-relaxed text-[11px]">
            This is a frontend workflow simulation only. Simulated values do not represent real sterilizer telemetry or machine operation. Actual hydrogen peroxide sterilization cycles, validated parameters, device compatibility, loading configuration, monitoring, release and maintenance must follow the hospital-approved SOP, validated sterilizer cycle, manufacturer's IFU and applicable standards.
          </p>
        </div>
      </div>

      {/* 2. TOP STATUS CARDS (8 CARDS) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        
        {/* Ready for Plasma */}
        <div className="p-3 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-slate-400 font-mono uppercase block font-medium">Ready for Plasma</span>
          <span className="text-xl font-extrabold font-mono text-cyan-300 block">8 Packs</span>
          <span className="text-[9px] text-slate-500 font-mono">Verified Dry</span>
        </div>

        {/* Packages in Queue */}
        <div className="p-3 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-slate-400 font-mono uppercase block font-medium">Packages in Queue</span>
          <span className="text-xl font-extrabold font-mono text-slate-100 block">14 Sets</span>
          <span className="text-[9px] text-slate-500 font-mono">Tyvek / Rigid</span>
        </div>

        {/* Loads in Progress */}
        <div className="p-3 bg-cyan-500/10 border border-cyan-500/30 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-cyan-400 font-mono uppercase block font-bold">Loads in Progress</span>
          <span className="text-xl font-extrabold font-mono text-cyan-300 block">2 Active</span>
          <span className="text-[9px] text-cyan-400/80 font-mono">PL-02 Running</span>
        </div>

        {/* Exposure Phase */}
        <div className="p-3 bg-teal-500/10 border border-teal-500/30 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-teal-400 font-mono uppercase block font-bold">Exposure Phase</span>
          <span className="text-xl font-extrabold font-mono text-teal-300 block">1 Unit</span>
          <span className="text-[9px] text-teal-400/80 font-mono">H₂O₂ Vapor</span>
        </div>

        {/* Cycle Complete */}
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-emerald-400 font-mono uppercase block font-bold">Cycle Complete</span>
          <span className="text-xl font-extrabold font-mono text-emerald-300 block">3 Loads</span>
          <span className="text-[9px] text-emerald-400/80 font-mono">Awaiting QA</span>
        </div>

        {/* Pending QA Release */}
        <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-amber-400 font-mono uppercase block font-bold">Pending QA Release</span>
          <span className="text-xl font-extrabold font-mono text-amber-300 block">1 Load</span>
          <span className="text-[9px] text-amber-400/80 font-mono">BI Pending</span>
        </div>

        {/* Released Loads */}
        <div className="p-3 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-slate-400 font-mono uppercase block font-medium">Released Loads</span>
          <span className="text-xl font-extrabold font-mono text-slate-200 block">12 Batches</span>
          <span className="text-[9px] text-slate-500 font-mono">Today</span>
        </div>

        {/* Loads on Hold */}
        <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-rose-400 font-mono uppercase block font-bold">Loads on Hold</span>
          <span className="text-xl font-extrabold font-mono text-rose-300 block">0 Hold</span>
          <span className="text-[9px] text-rose-400/80 font-mono">Zero Exception</span>
        </div>

      </div>

      {/* 3. PLASMA WORKSTATION — LOAD BUILDER & QUEUE */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" /> Plasma Sterilization Load Builder
            </h3>
            <p className="text-xs text-slate-400">
              Queue management and packaging selection for hydrogen peroxide low-temperature processing
            </p>
          </div>

          <span className="text-[11px] font-mono text-cyan-300 bg-cyan-500/10 px-3 py-1 rounded-xl border border-cyan-500/30">
            Queue: {filteredPackages.length} Packages Ready
          </span>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              id="pl-queue-search"
              placeholder="Search RCV Ref, Package ID, Tray ID or Device..."
              className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-2xl py-2.5 px-3.5 pl-10 text-xs text-slate-100 placeholder-slate-500 font-mono"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span className="text-xs text-slate-400 font-mono shrink-0">Priority:</span>
            {['ALL', 'STAT', 'Urgent', 'Routine'].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setFilterPriority(p)}
                id={`pl-filter-priority-${p.toLowerCase()}`}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                  filterPriority === p
                    ? 'bg-cyan-500 text-slate-950 shadow-md'
                    : 'bg-slate-950 text-slate-300 border border-slate-800 hover:bg-slate-800'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Packages Queue List */}
        <div className="space-y-3">
          {filteredPackages.map((pkg) => {
            const isSelected = selectedPkgIds.includes(pkg.id);
            return (
              <div
                key={pkg.id}
                className={`p-4 rounded-2xl border transition-all ${
                  isSelected
                    ? 'bg-cyan-500/10 border-cyan-500/50 shadow-lg'
                    : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[10px] font-mono font-bold">
                        {pkg.pkgId}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 text-[10px] font-mono">
                        Ref: {pkg.receivingRef}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 text-[10px] font-mono">
                        Tray: {pkg.trayId}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                        pkg.priority === 'STAT' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' :
                        pkg.priority === 'Urgent' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                        'bg-slate-800 text-slate-300 border border-slate-700'
                      }`}>
                        {pkg.priority}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-100">{pkg.setName}</h4>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-slate-400">
                      <div>Dept: <strong className="text-slate-200">{pkg.department}</strong></div>
                      <div>Barrier: <strong className="text-cyan-300">{pkg.packagingSystem}</strong></div>
                      <div>Inspection: <strong className="text-emerald-400">{pkg.inspectionStatus}</strong></div>
                      <div>Integrity: <strong className="text-emerald-400">{pkg.packageIntegrity}</strong></div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        if (isSelected) {
                          setSelectedPkgIds(prev => prev.filter(id => id !== pkg.id));
                        } else {
                          setSelectedPkgIds(prev => [...prev, pkg.id]);
                        }
                      }}
                      id={`pl-select-pkg-${pkg.pkgId.toLowerCase()}`}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                        isSelected
                          ? 'bg-cyan-500 text-slate-950 shadow-md hover:bg-cyan-400'
                          : 'bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700'
                      }`}
                    >
                      {isSelected ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      {isSelected ? 'In Current Load' : 'Add to Load'}
                    </button>

                    <button
                      type="button"
                      onClick={() => onNavigateToTraceability(pkg.pkgId)}
                      className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-mono font-medium transition-colors cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. PACKAGING & DEVICE COMPATIBILITY VERIFICATION (MANDATORY 10 CHECKS) */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" /> Low-Temperature Sterilization Compatibility Verification
            </h3>
            <p className="text-xs text-slate-400">
              Mandatory 10-point compatibility verification for hydrogen peroxide processing
            </p>
          </div>

          <div className="flex items-center gap-2">
            {isAllCompatibilityVerified ? (
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> ALL REQUIRED COMPATIBILITY CHECKS VERIFIED
              </span>
            ) : (
              <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-amber-400" /> VERIFICATION PENDING
              </span>
            )}

            <button
              type="button"
              onClick={handleVerifyAllCompatibility}
              id="pl-verify-all-compat-btn"
              className="px-3 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-all cursor-pointer"
            >
              Verify All
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs font-sans">
          {compatibilityCheckList.map((checkText, idx) => {
            const isChecked = compatibilityChecks[idx];
            return (
              <button
                key={idx}
                type="button"
                onClick={() => toggleCheck(idx)}
                className={`p-3 rounded-2xl border text-left flex items-start gap-3 transition-colors cursor-pointer ${
                  isChecked
                    ? 'bg-slate-950/80 border-emerald-500/40 text-slate-200'
                    : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                {isChecked ? (
                  <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                )}
                <span className={isChecked ? 'text-slate-200 font-medium' : 'text-slate-400'}>
                  {checkText}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 5. PLASMA STERILIZER SELECTION & CYCLE PROGRAM */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* A. Select Low-Temperature Sterilizer */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Zap className="w-4 h-4 text-cyan-400" /> Select Low-Temperature Sterilizer
            </h3>
            <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-lg border border-amber-500/30">
              DEMO / SIMULATED TELEMETRY
            </span>
          </div>

          <div className="space-y-3">
            {sterilizers.map((st) => {
              const isSelected = selectedSterilizerId === st.id;
              return (
                <div
                  key={st.id}
                  onClick={() => {
                    if (st.status !== 'MAINTENANCE') {
                      setSelectedSterilizerId(st.id);
                    }
                  }}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-cyan-500/10 border-cyan-500/50 shadow-md'
                      : st.status === 'MAINTENANCE'
                      ? 'bg-slate-950/40 border-slate-800 opacity-60 cursor-not-allowed'
                      : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-sm text-slate-100 font-mono">{st.code}</span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                          st.status === 'AVAILABLE' ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30' :
                          st.status === 'IN CYCLE' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' :
                          'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        }`}>
                          {st.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mt-1">{st.name}</p>
                      <p className="text-[11px] text-slate-400 font-mono mt-0.5">{st.location}</p>
                    </div>

                    {st.status === 'IN CYCLE' && (
                      <div className="text-right space-y-1">
                        <span className="text-[10px] text-cyan-400 font-mono block font-bold">{st.phase}</span>
                        <span className="text-xs font-mono font-extrabold text-slate-200 block">{st.tempSimulated}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* B. Validated Cycle Program */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-400" /> Validated Cycle Program
            </h3>
            <span className="text-[10px] font-mono text-cyan-300 bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/30">
              Validated Profile
            </span>
          </div>

          <div className="space-y-3">
            <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl">
              <span className="text-[10px] text-slate-400 font-mono uppercase block">Selected Program</span>
              <span className="text-sm font-bold text-cyan-300 font-mono block">Hospital Validated Plasma Cycle</span>
              <span className="text-[11px] text-slate-400 mt-0.5 block">Configurable according to validated equipment program</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-2.5 bg-slate-950/60 border border-slate-800/80 rounded-xl">
                <span className="text-[10px] text-slate-500 block">Temperature:</span>
                <span className="text-slate-200 font-bold">According to validated cycle</span>
              </div>
              <div className="p-2.5 bg-slate-950/60 border border-slate-800/80 rounded-xl">
                <span className="text-[10px] text-slate-500 block">H₂O₂ Concentration:</span>
                <span className="text-slate-200 font-bold">According to validated cycle</span>
              </div>
              <div className="p-2.5 bg-slate-950/60 border border-slate-800/80 rounded-xl">
                <span className="text-[10px] text-slate-500 block">Exposure Phase:</span>
                <span className="text-slate-200 font-bold">According to validated cycle</span>
              </div>
              <div className="p-2.5 bg-slate-950/60 border border-slate-800/80 rounded-xl">
                <span className="text-[10px] text-slate-500 block">Vacuum / Plasma Phase:</span>
                <span className="text-slate-200 font-bold">According to validated cycle</span>
              </div>
            </div>

            <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-2xl text-xs text-amber-200 font-sans flex items-start gap-2">
              <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                <strong>Notice:</strong> Do not manually alter validated cycle parameters. Use only hospital-approved sterilizer programs and manufacturer's IFU.
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* 6. PRE-CYCLE VERIFICATION CHECKLIST (10 ITEMS) & START CYCLE */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-cyan-400" /> Pre-Cycle Readiness Verification
            </h3>
            <p className="text-xs text-slate-400">
              10-point operator verification required prior to cycle launch
            </p>
          </div>

          <div className="flex items-center gap-2">
            {isPreCycleComplete ? (
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> PRE-CYCLE VERIFICATION COMPLETE
              </span>
            ) : (
              <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-amber-400" /> CHECKLIST INCOMPLETE
              </span>
            )}

            <button
              type="button"
              onClick={() => setPreCycleChecks([true, true, true, true, true, true, true, true, true, true])}
              id="pl-precycle-verify-all-btn"
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-bold border border-slate-700 cursor-pointer"
            >
              Verify All
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs font-sans">
          {preCycleCheckList.map((itemText, idx) => {
            const isChecked = preCycleChecks[idx];
            return (
              <button
                key={idx}
                type="button"
                onClick={() => togglePreCycleCheck(idx)}
                className={`p-2.5 rounded-xl border text-left flex items-center gap-2.5 transition-colors cursor-pointer ${
                  isChecked
                    ? 'bg-slate-950/80 border-emerald-500/40 text-slate-200'
                    : 'bg-slate-950/40 border-slate-800 text-slate-400'
                }`}
              >
                {isChecked ? (
                  <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : (
                  <Square className="w-4 h-4 text-slate-500 shrink-0" />
                )}
                <span className={isChecked ? 'text-slate-200 font-medium' : 'text-slate-400'}>
                  {itemText}
                </span>
              </button>
            );
          })}
        </div>

        {/* Start Simulation Cycle Button */}
        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={handleStartCycle}
            disabled={!isAllCompatibilityVerified || !isPreCycleComplete}
            id="pl-start-cycle-btn"
            className={`px-6 py-3 rounded-2xl font-bold text-xs transition-all shadow-xl flex items-center gap-2 ${
              isAllCompatibilityVerified && isPreCycleComplete
                ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 cursor-pointer'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
            }`}
          >
            <Play className="w-4 h-4" /> Start Plasma Sterilization Simulation Cycle
          </button>
        </div>
      </div>

      {/* 7. CYCLE MONITORING (SIMULATED TELEMETRY) */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-400" /> Cycle Monitoring
            </h3>
            <p className="text-xs text-slate-400">
              Live cycle status and telemetry for current low-temperature load
            </p>
          </div>

          <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/30">
            DEMO / SIMULATED TELEMETRY
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          
          <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
            <span className="text-[10px] text-slate-400 font-mono uppercase block">Cycle Record</span>
            <span className="text-xs font-bold text-cyan-300 font-mono block">{activeCycle.cycleId}</span>
            <span className="text-[9px] text-slate-500 font-mono">{activeCycle.sterilizerCode}</span>
          </div>

          <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
            <span className="text-[10px] text-slate-400 font-mono uppercase block">Cycle Status</span>
            <span className={`text-xs font-bold font-mono block ${
              activeCycle.status === 'COMPLETE' ? 'text-emerald-400' : 'text-cyan-300'
            }`}>
              {activeCycle.status}
            </span>
            <span className="text-[9px] text-slate-500 font-mono">Stage Active</span>
          </div>

          <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
            <span className="text-[10px] text-slate-400 font-mono uppercase block">Progress</span>
            <span className="text-xs font-extrabold text-slate-100 font-mono block">{activeCycle.progress}%</span>
            <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden mt-1">
              <div className="bg-cyan-400 h-full" style={{ width: `${activeCycle.progress}%` }} />
            </div>
          </div>

          <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
            <span className="text-[10px] text-slate-400 font-mono uppercase block">Chamber Status</span>
            <span className="text-xs font-bold text-emerald-300 font-mono block">SIMULATED</span>
            <span className="text-[9px] text-slate-500 font-mono">Pressure Sealed</span>
          </div>

          <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
            <span className="text-[10px] text-slate-400 font-mono uppercase block">Temperature</span>
            <span className="text-xs font-bold text-slate-200 font-mono block">SIMULATED</span>
            <span className="text-[9px] text-slate-500 font-mono">~50 °C Target</span>
          </div>

          <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
            <span className="text-[10px] text-slate-400 font-mono uppercase block">Vacuum</span>
            <span className="text-xs font-bold text-slate-200 font-mono block">SIMULATED</span>
            <span className="text-[9px] text-slate-500 font-mono">Deep Vacuum</span>
          </div>

          <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1 col-span-2 sm:col-span-1">
            <span className="text-[10px] text-slate-400 font-mono uppercase block">H₂O₂ Phase</span>
            <span className="text-xs font-bold text-cyan-300 font-mono block">SIMULATED</span>
            <span className="text-[9px] text-slate-500 font-mono">Vapor Active</span>
          </div>

        </div>
      </div>

      {/* 8. POST-CYCLE QA & RELEASE DECISION */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" /> Sterilization Monitoring & Release
            </h3>
            <p className="text-xs text-slate-400">
              Post-cycle physical, chemical, biological quality assurance review and release sign-off
            </p>
          </div>

          <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${
            activeCycle.releaseDecision === 'RELEASED' ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30' :
            activeCycle.releaseDecision === 'HOLD' ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' :
            'bg-amber-500/10 text-amber-300 border-amber-500/30'
          }`}>
            QA Decision: {activeCycle.releaseDecision}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 font-mono text-xs">
          
          <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
            <span className="text-[10px] text-slate-400 uppercase block font-sans">Chemical Indicator</span>
            <span className={`font-bold block ${activeCycle.ciResult === 'PASS' ? 'text-emerald-400' : 'text-amber-400'}`}>
              {activeCycle.ciResult}
            </span>
            <span className="text-[9px] text-slate-500">Type 1 & Class 5</span>
          </div>

          <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
            <span className="text-[10px] text-slate-400 uppercase block font-sans">Biological Indicator</span>
            <span className={`font-bold block ${
              activeCycle.biResult === 'PASS' ? 'text-emerald-400' :
              activeCycle.biResult === 'PENDING' ? 'text-amber-400 font-bold animate-pulse' :
              'text-slate-300'
            }`}>
              {activeCycle.biResult}
            </span>
            <span className="text-[9px] text-slate-500">Rapid Reader (G. stearothermophilus)</span>
          </div>

          <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
            <span className="text-[10px] text-slate-400 uppercase block font-sans">Physical Record</span>
            <span className="font-bold text-emerald-400 block">{activeCycle.physicalRecord}</span>
            <span className="text-[9px] text-slate-500">Printout Verified</span>
          </div>

          <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
            <span className="text-[10px] text-slate-400 uppercase block font-sans">Package Integrity</span>
            <span className="font-bold text-emerald-400 block">{activeCycle.packageIntegrity}</span>
            <span className="text-[9px] text-slate-500">Dry & Sealed</span>
          </div>

          <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
            <span className="text-[10px] text-slate-400 uppercase block font-sans">Device Compatibility</span>
            <span className="font-bold text-emerald-400 block">{activeCycle.deviceCompatibility}</span>
            <span className="text-[9px] text-slate-500">Verified IFU</span>
          </div>

          <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
            <span className="text-[10px] text-slate-400 uppercase block font-sans">Cycle Record</span>
            <span className="font-bold text-cyan-300 block">COMPLETE</span>
            <span className="text-[9px] text-slate-500">{activeCycle.cycleId}</span>
          </div>

        </div>

        {/* Notice regarding pending BI */}
        {activeCycle.biResult === 'PENDING' && (
          <div className="p-3.5 bg-amber-500/10 border border-amber-500/30 rounded-2xl text-xs text-amber-200 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong>Biological Indicator Notice:</strong> BI incubation is currently pending. If BI is pending, the package must not be shown as released unless hospital SOP explicitly permits release under the applicable validated process.
            </span>
          </div>
        )}

        {/* QA Action Buttons */}
        <div className="pt-2 flex items-center gap-3 flex-wrap justify-end">
          <button
            type="button"
            onClick={() => handleQADecision('RELEASED')}
            id="pl-qa-release-btn"
            className="px-5 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-all shadow-md flex items-center gap-2 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" /> PASS — RELEASE TO STERILE STORAGE
          </button>

          <button
            type="button"
            onClick={() => handleQADecision('HOLD')}
            id="pl-qa-hold-btn"
            className="px-4 py-2.5 rounded-2xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 font-bold text-xs transition-all flex items-center gap-2 cursor-pointer"
          >
            <AlertTriangle className="w-4 h-4 text-amber-400" /> HOLD — QA REVIEW REQUIRED
          </button>

          <button
            type="button"
            onClick={() => handleQADecision('REJECTED')}
            id="pl-qa-reject-btn"
            className="px-4 py-2.5 rounded-2xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 font-bold text-xs transition-all flex items-center gap-2 cursor-pointer"
          >
            <ShieldAlert className="w-4 h-4 text-rose-400" /> REJECT / INVESTIGATE
          </button>

          <button
            type="button"
            onClick={() => onNavigateToTraceability(activeCycle.cycleId)}
            id="pl-trace-cycle-btn"
            className="px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 font-bold text-xs transition-all flex items-center gap-2 cursor-pointer"
          >
            <ExternalLink className="w-4 h-4" /> Trace Load Record
          </button>
        </div>
      </div>

      {/* FOOTER ATTRIBUTION */}
      <div className="pt-4 text-center">
        <p className="text-[11px] text-slate-500 font-mono">
          CSSD Connect Platform • <span className="text-cyan-400 font-semibold">Karthi True Love</span>
        </p>
      </div>

    </div>
  );
};
