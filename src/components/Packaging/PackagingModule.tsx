import React, { useState } from 'react';
import { 
  Package, 
  PackageCheck, 
  ShieldAlert, 
  Clock, 
  ArrowLeft, 
  Building2, 
  Tag, 
  AlertTriangle, 
  Check, 
  X, 
  Search, 
  FileSpreadsheet, 
  Printer, 
  Info, 
  ChevronRight, 
  Activity, 
  UserCheck, 
  RotateCcw,
  Eye,
  Box,
  Layers,
  Sparkles,
  QrCode,
  CheckCircle2,
  AlertCircle,
  Plus,
  Trash2,
  FileCheck,
  Flame,
  HelpCircle
} from 'lucide-react';
import { User, ReceivedItem } from '../../types';
import { CreatorMark } from '../Common/CreatorMark';

interface PackagingModuleProps {
  user: User;
  onBackToDashboard: () => void;
  receivingQueue?: ReceivedItem[];
  onUpdateQueue?: (queue: ReceivedItem[]) => void;
}

export interface PackagingLogEntry {
  id: string;
  packageId: string;
  receivingRefId: string;
  department: string;
  trayName: string;
  trayId: string;
  packagingMethod: string;
  operator: string;
  indicatorVerification: string;
  timestamp: string;
  status: 'Ready for Sterilization' | 'HOLD — Packaging Exception' | 'Returned for Repack';
}

// Default initial items ready for packaging
const INITIAL_PACKAGING_ITEMS: ReceivedItem[] = [
  {
    id: 'rcv-4',
    referenceId: 'RCV-2026-9038',
    department: 'Emergency',
    trayName: 'Trauma Requisition Set',
    quantity: 1,
    priority: 'STAT',
    receivedFrom: 'ER Courier Mark',
    receivedBy: 'Tech RCV-104',
    timestamp: '10:10 AM',
    trayId: 'TRAY-ER-502',
    barcode: 'BC-502110',
    conditions: ['Wet'],
    remarks: 'Pre-treated with enzymatic spray at ER decon station.',
    status: 'Ready for Packaging',
    deconDetails: {
      deconRefId: 'DEC-2026-8801',
      method: 'Washer Disinfector',
      washerId: 'WD-02 (Steelco Thermal)',
      operator: 'Tech DEC-3029',
      startTime: '10:15 AM',
      completionTime: '10:55 AM',
      safetyChecksPassed: true,
      deconStatus: 'Cleaning Complete'
    },
    inspectionDetails: {
      inspectionRefId: 'INS-2026-7712',
      inspectedBy: 'Tech INS-502',
      inspectionTime: '11:15 AM',
      checklistPassed: true,
      missingInstruments: [],
      damagedInstruments: [],
      assemblyVerified: true,
      verifiedCount: 9,
      expectedCount: 9,
      decision: 'PASS — READY FOR PACKAGING',
      notes: 'All trauma instruments inspected under magnification. Joint lock tension verified.'
    }
  },
  {
    id: 'rcv-1',
    referenceId: 'RCV-2026-9041',
    department: 'Operating Theatre (OT)',
    trayName: 'Major Surgical Set',
    quantity: 2,
    priority: 'STAT',
    receivedFrom: 'Nurse Sarah (OT OR-02)',
    receivedBy: 'Tech RCV-104',
    timestamp: '11:42 AM',
    trayId: 'TRAY-OT-804',
    barcode: 'BC-804921',
    conditions: ['Intact'],
    remarks: 'Returned post-op from OR 02.',
    status: 'Ready for Packaging',
    deconDetails: {
      deconRefId: 'DEC-2026-8804',
      method: 'Washer Disinfector',
      washerId: 'WD-01 (Getinge Turbo)',
      operator: 'Tech DEC-3029',
      startTime: '11:50 AM',
      completionTime: '12:25 PM',
      safetyChecksPassed: true,
      deconStatus: 'Cleaning Complete'
    },
    inspectionDetails: {
      inspectionRefId: 'INS-2026-7715',
      inspectedBy: 'Tech INS-502',
      inspectionTime: '12:40 PM',
      checklistPassed: true,
      missingInstruments: [],
      damagedInstruments: [],
      assemblyVerified: true,
      verifiedCount: 12,
      expectedCount: 12,
      decision: 'PASS — READY FOR PACKAGING',
      notes: 'Full tray verified. Ratchets and scissors function tested.'
    }
  }
];

const PACKAGING_METHODS = [
  { id: 'Sterilization Pouch', label: 'Sterilization Pouch (Peel Pouch / Tyvek)', desc: 'Paper/Plastic or Tyvek pouch for single instruments or small items.' },
  { id: 'Nonwoven Wrap / CSR Wrap', label: 'Nonwoven Wrap / CSR Wrap (Double Wrap)', desc: 'Sequential or simultaneous double wrap with sterile barrier tape.' },
  { id: 'Rigid Sterilization Container', label: 'Rigid Sterilization Container', desc: 'Reusable aluminum/stainless rigid container with filter/gasket system.' },
  { id: 'Other Packaging System', label: 'Other Hospital-Approved System', desc: 'Specialized cassette or custom sterile barrier system per SOP.' }
] as const;

const EXCEPTION_OPTIONS = [
  'Wrong packaging material',
  'Incorrect pouch/wrap size',
  'Seal defect / incomplete seal',
  'Damaged packaging / tear',
  'Missing internal chemical indicator',
  'Missing external chemical indicator',
  'Incorrect package label / batch info',
  'Instrument protrusion or puncture risk',
  'Incorrect assembly or orientation',
  'Wet / contaminated item identified',
  'Other'
];

export const PackagingModule: React.FC<PackagingModuleProps> = ({
  user,
  onBackToDashboard,
  receivingQueue: propsQueue,
  onUpdateQueue
}) => {
  // Local queue backup if props not supplied
  const [localQueue, setLocalQueue] = useState<ReceivedItem[]>(INITIAL_PACKAGING_ITEMS);
  const queue = propsQueue || localQueue;

  const updateQueueState = (newQueue: ReceivedItem[]) => {
    if (onUpdateQueue) {
      onUpdateQueue(newQueue);
    } else {
      setLocalQueue(newQueue);
    }
  };

  // Ready for packaging queue items (only items that passed inspection)
  const readyQueue = queue.filter(item => 
    item.status === 'Ready for Packaging' ||
    item.status === 'Ready for Sterilization' ||
    item.status === 'HOLD — Packaging Exception'
  );

  // Selected item state
  const [selectedItemId, setSelectedItemId] = useState<string | null>(readyQueue[0]?.id || null);
  const selectedItem = readyQueue.find(item => item.id === selectedItemId) || readyQueue[0] || null;

  // View tabs
  const [activeTab, setActiveTab] = useState<'workstation' | 'logs'>('workstation');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [priorityFilter, setPriorityFilter] = useState<string>('ALL');

  // Form State: Packaging Method
  const [packagingMethod, setPackagingMethod] = useState<'Sterilization Pouch' | 'Nonwoven Wrap / CSR Wrap' | 'Rigid Sterilization Container' | 'Other Packaging System'>('Sterilization Pouch');

  // Material & Lot Details
  const [packagingMaterial, setPackagingMaterial] = useState<string>('Medical Grade Paper/Film Pouch');
  const [materialSize, setMaterialSize] = useState<string>('200mm x 350mm');
  const [lotBatchNumber, setLotBatchNumber] = useState<string>('LOT-2026-PB884');
  const [expiryDate, setExpiryDate] = useState<string>('2028-12-31');

  // Method-Specific Fields
  // Pouch
  const [pouchSize, setPouchSize] = useState<string>('200mm x 350mm');
  const [sealWidth, setSealWidth] = useState<string>('10mm Heat Seal');
  const [sealerId, setSealerId] = useState<string>('SEAL-01 (Hawo Rotary)');

  // Wrap
  const [wrapType, setWrapType] = useState<string>('SMS Nonwoven Heavy Duty 60g');
  const [wrapSize, setWrapSize] = useState<string>('90cm x 90cm Double Wrap');
  const [wrapLotNumber, setWrapLotNumber] = useState<string>('WRP-2026-9902');

  // Rigid Container
  const [containerId, setContainerId] = useState<string>('CONT-OT-301');
  const [filterStatus, setFilterStatus] = useState<string>('Single-Use PTFE Filter Installed');
  const [gasketStatus, setGasketStatus] = useState<string>('Silicone Gasket Intact & Elastic');
  const [lockStatus, setLockStatus] = useState<string>('Dual Latch Lock Engaged with Tamper Seals');

  // Preparation Verifications (Checkboxes)
  const [prepChecks, setPrepChecks] = useState({
    contentsVerified: true,
    instrumentsArranged: true,
    hingedOpen: true,
    delicateProtected: true,
    lumensPositioned: true,
    tipProtectorsUsed: true,
    noProhibitedMaterial: true
  });

  // Chemical Indicators
  const [externalIndicator, setExternalIndicator] = useState({
    present: true,
    type: 'Class 1 Process Indicator Tape / Strip',
    lotNumber: 'EXT-IND-2026-04',
    status: 'Unprocessed (Awaiting Sterilization)'
  });

  const [internalIndicator, setInternalIndicator] = useState({
    present: true,
    type: 'Class 5 Integrating Indicator Strip',
    lotNumber: 'INT-IND-2026-12',
    status: 'Unprocessed (Awaiting Sterilization)'
  });

  // Integrity Check
  const [integrityPassed, setIntegrityPassed] = useState<boolean>(true);

  // Package Identification & Label
  const [packageId, setPackageId] = useState<string>('PKG-2026-5018');
  const [labelPrinted, setLabelPrinted] = useState<boolean>(false);

  // Exceptions & Hold Form State
  const [selectedExceptionCategory, setSelectedExceptionCategory] = useState<string>('Wrong packaging material');
  const [exceptionReasonNotes, setExceptionReasonNotes] = useState<string>('');
  const [showExceptionBanner, setShowExceptionBanner] = useState<boolean>(false);

  // Activity Log
  const [packagingLogs, setPackagingLogs] = useState<PackagingLogEntry[]>([
    {
      id: 'log-pkg-1',
      packageId: 'PKG-2026-5015',
      receivingRefId: 'RCV-2026-9037',
      department: 'Gynaecology',
      trayName: 'Laparoscopy Set A',
      trayId: 'TRAY-GYN-301',
      packagingMethod: 'Nonwoven Wrap / CSR Wrap',
      operator: user.name,
      indicatorVerification: 'Class 1 Ext / Class 5 Int Verified',
      timestamp: '11:35 AM',
      status: 'Ready for Sterilization'
    },
    {
      id: 'log-pkg-2',
      packageId: 'PKG-2026-5014',
      receivingRefId: 'RCV-2026-9036',
      department: 'OR',
      trayName: 'Vascular Clamp Set',
      trayId: 'TRAY-VAS-102',
      packagingMethod: 'Sterilization Pouch',
      operator: 'Tech PKG-201',
      indicatorVerification: 'Class 1 Ext Verified',
      timestamp: '10:50 AM',
      status: 'HOLD — Packaging Exception'
    }
  ]);

  // Handle Select Item
  const handleSelectItem = (item: ReceivedItem) => {
    setSelectedItemId(item.id);
    setActiveTab('workstation');
    setShowExceptionBanner(false);
    setLabelPrinted(false);

    // Auto-generate Package ID linked to receiving ref
    const randNum = Math.floor(5000 + Math.random() * 1000);
    setPackageId(`PKG-2026-${randNum}`);

    // Set default packaging method based on set type
    if (item.trayName.includes('Power') || item.trayName.includes('Major')) {
      setPackagingMethod('Rigid Sterilization Container');
    } else if (item.trayName.includes('Trauma') || item.trayName.includes('Set')) {
      setPackagingMethod('Nonwoven Wrap / CSR Wrap');
    } else {
      setPackagingMethod('Sterilization Pouch');
    }
  };

  // Generate Package ID button
  const handleGeneratePackageId = () => {
    const randNum = Math.floor(5000 + Math.random() * 1000);
    setPackageId(`PKG-2026-${randNum}`);
  };

  // Toggle preparation check
  const togglePrepCheck = (key: keyof typeof prepChecks) => {
    setPrepChecks(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Decision 1: PASS — READY FOR STERILIZATION
  const handlePassReadyForSterilization = () => {
    if (!selectedItem) return;

    // Check all prep checks
    const allPrepPassed = Object.values(prepChecks).every(v => v);
    if (!allPrepPassed) {
      alert('Please confirm all Instrument Set Preparation verifications prior to completing packaging.');
      return;
    }

    if (!externalIndicator.present || !internalIndicator.present) {
      alert('External and Internal chemical indicators are required for packaging verification.');
      return;
    }

    if (!integrityPassed) {
      alert('Package integrity check must be verified as PASS.');
      return;
    }

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Update item status in queue
    const updatedQueue = queue.map(i => {
      if (i.id === selectedItem.id) {
        return {
          ...i,
          status: 'Ready for Sterilization' as const,
          packagingDetails: {
            packageId,
            packagingMethod,
            operator: user.name,
            packagingTime: timestamp,
            packagingMaterial,
            lotBatchNumber,
            expiryDate,
            sealerId: packagingMethod === 'Sterilization Pouch' ? sealerId : undefined,
            sealWidth: packagingMethod === 'Sterilization Pouch' ? sealWidth : undefined,
            containerId: packagingMethod === 'Rigid Sterilization Container' ? containerId : undefined,
            filterStatus: packagingMethod === 'Rigid Sterilization Container' ? filterStatus : undefined,
            gasketStatus: packagingMethod === 'Rigid Sterilization Container' ? gasketStatus : undefined,
            lockStatus: packagingMethod === 'Rigid Sterilization Container' ? lockStatus : undefined,
            externalIndicator,
            internalIndicator,
            sealIntegrityPassed: integrityPassed,
            decision: 'PASS — READY FOR STERILIZATION' as const,
            notes: 'Successfully packaged and verified. Ready for autoclave/sterilization load assignment.'
          }
        };
      }
      return i;
    });

    updateQueueState(updatedQueue);

    // Add log
    const newLog: PackagingLogEntry = {
      id: `log-${Date.now()}`,
      packageId,
      receivingRefId: selectedItem.referenceId,
      department: selectedItem.department,
      trayName: selectedItem.trayName,
      trayId: selectedItem.trayId,
      packagingMethod,
      operator: user.name,
      indicatorVerification: `${externalIndicator.type} / ${internalIndicator.type}`,
      timestamp,
      status: 'Ready for Sterilization'
    };

    setPackagingLogs([newLog, ...packagingLogs]);
    setShowExceptionBanner(false);
  };

  // Decision 2: HOLD — PACKAGING EXCEPTION
  const handleHoldException = () => {
    if (!selectedItem) return;

    if (!exceptionReasonNotes.trim()) {
      alert('Please state the specific reason for placing this package on Hold.');
      return;
    }

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const updatedQueue = queue.map(i => {
      if (i.id === selectedItem.id) {
        return {
          ...i,
          status: 'HOLD — Packaging Exception' as const,
          packagingDetails: {
            packageId,
            packagingMethod,
            operator: user.name,
            packagingTime: timestamp,
            sealIntegrityPassed: false,
            decision: 'HOLD — PACKAGING EXCEPTION' as const,
            exceptionReason: `${selectedExceptionCategory}: ${exceptionReasonNotes.trim()}`,
            notes: 'Packaging Exception Recorded. Item placed on Hold.'
          }
        };
      }
      return i;
    });

    updateQueueState(updatedQueue);

    const newLog: PackagingLogEntry = {
      id: `log-${Date.now()}`,
      packageId,
      receivingRefId: selectedItem.referenceId,
      department: selectedItem.department,
      trayName: selectedItem.trayName,
      trayId: selectedItem.trayId,
      packagingMethod,
      operator: user.name,
      indicatorVerification: 'EXCEPTION',
      timestamp,
      status: 'HOLD — Packaging Exception'
    };

    setPackagingLogs([newLog, ...packagingLogs]);
    setShowExceptionBanner(true);
  };

  // Decision 3: REWORK / REPACK
  const handleReworkRepack = () => {
    if (!selectedItem) return;

    if (!exceptionReasonNotes.trim()) {
      alert('Please specify the reason for Rework/Repack (e.g. Seal wrinkle, wrong pouch size).');
      return;
    }

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Reset status to Ready for Packaging for immediate rework
    const updatedQueue = queue.map(i => {
      if (i.id === selectedItem.id) {
        return {
          ...i,
          status: 'Ready for Packaging' as const,
          remarks: `REWORK / REPACK REQUESTED: ${exceptionReasonNotes.trim()} (By ${user.name})`
        };
      }
      return i;
    });

    updateQueueState(updatedQueue);

    const newLog: PackagingLogEntry = {
      id: `log-${Date.now()}`,
      packageId,
      receivingRefId: selectedItem.referenceId,
      department: selectedItem.department,
      trayName: selectedItem.trayName,
      trayId: selectedItem.trayId,
      packagingMethod,
      operator: user.name,
      indicatorVerification: 'REWORK',
      timestamp,
      status: 'Returned for Repack'
    };

    setPackagingLogs([newLog, ...packagingLogs]);
    alert('Package returned for Rework / Repack in packaging workstation.');
  };

  // Filtered queue items
  const filteredQueue = readyQueue.filter(item => {
    const q = searchQuery.toLowerCase();
    const matchesSearch = 
      item.referenceId.toLowerCase().includes(q) ||
      item.trayName.toLowerCase().includes(q) ||
      item.department.toLowerCase().includes(q) ||
      item.trayId.toLowerCase().includes(q);

    const matchesPriority = priorityFilter === 'ALL' || item.priority === priorityFilter;
    return matchesSearch && matchesPriority;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fade-in relative pb-12">
      {/* 1. PACKAGING HEADER */}
      <div className="relative overflow-hidden bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-500" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={onBackToDashboard}
                id="pkg-back-dashboard-btn"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-purple-300 text-xs font-medium transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Dashboard
              </button>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold">
                <Package className="w-3.5 h-3.5" /> Packaging & Sterile Barrier Assembly
              </span>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700">
                <Clock className="w-3 h-3 text-purple-400" /> {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
              Packaging <span className="text-purple-400">Station</span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
              Sterile Barrier System Preparation & Packaging Workstation • Wrap, pouch, or containerize inspected sets with chemical indicator verification & barcode traceability.
            </p>
          </div>

          {/* Operator Badge & Station */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 shrink-0">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-purple-400">
                <Activity className="w-4 h-4 text-purple-400 animate-pulse" />
                <span>Station: Packaging Bay #01</span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono">
                Sealer Status: <strong className="text-emerald-400">Hawo Rotary Heat Sealer 180°C Ready</strong>
              </p>
            </div>

            <div className="hidden sm:block w-px h-8 bg-slate-800" />

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/30 text-purple-300 flex items-center justify-center font-bold text-sm font-mono">
                {user.employeeId.substring(0, 3)}
              </div>
              <div>
                <p className="text-xs font-bold text-slate-200">{user.name}</p>
                <p className="text-[11px] text-slate-400 font-mono">ID: {user.employeeId} • {user.shift}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TABS NAVIGATION */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('workstation')}
            className={`
              px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer
              ${activeTab === 'workstation'
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }
            `}
          >
            <Package className="w-4 h-4 text-purple-400" />
            <span>Packaging Workstation</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('logs')}
            className={`
              px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer
              ${activeTab === 'logs'
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }
            `}
          >
            <FileSpreadsheet className="w-4 h-4 text-indigo-400" />
            <span>Packaging & Traceability Log ({packagingLogs.length})</span>
          </button>
        </div>

        <div className="text-[11px] text-slate-400 font-mono hidden md:flex items-center gap-2">
          <Info className="w-3.5 h-3.5 text-purple-400" />
          <span>Workflow Step 4/4: Decontamination → Inspection → Packaging → Ready for Sterilization</span>
        </div>
      </div>

      {activeTab === 'workstation' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* 2. READY FOR PACKAGING QUEUE (4 COLS) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                    <Box className="w-5 h-5 text-purple-400" />
                    <span>Ready for Packaging Queue</span>
                  </h3>
                  <p className="text-xs text-slate-400">Sets passed Inspection & Assembly</p>
                </div>

                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-purple-500/10 text-purple-300 border border-purple-500/20">
                  {readyQueue.length} Sets
                </span>
              </div>

              {/* Search & Priority Filter */}
              <div className="space-y-2">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search Ref ID, Tray or Dept..."
                    className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500 rounded-xl py-2 px-3 pl-9 text-xs text-slate-200 placeholder-slate-500"
                  />
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                  {searchQuery && (
                    <button 
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-2 text-slate-400 hover:text-white text-[10px]"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <div className="flex gap-1 overflow-x-auto pb-1 text-[10px]">
                  {(['ALL', 'STAT', 'Urgent', 'Routine'] as const).map(p => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPriorityFilter(p)}
                      className={`
                        px-2.5 py-1 rounded-lg font-mono font-bold transition-all cursor-pointer shrink-0
                        ${priorityFilter === p
                          ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                          : 'bg-slate-950 text-slate-400 border border-slate-800'
                        }
                      `}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Queue List */}
              <div className="space-y-3 max-h-[640px] overflow-y-auto pr-1">
                {filteredQueue.length > 0 ? (
                  filteredQueue.map((item) => {
                    const isSelected = selectedItem?.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectItem(item)}
                        id={`pkg-item-${item.id}`}
                        className={`
                          w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer space-y-2.5 touch-manipulation
                          ${isSelected
                            ? 'bg-purple-950/30 border-purple-500/70 shadow-lg shadow-purple-950/40 ring-1 ring-purple-500/40'
                            : 'bg-slate-950/80 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'
                          }
                        `}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-xs font-mono font-extrabold text-purple-400 block">
                              {item.referenceId}
                            </span>
                            <h4 className="text-xs font-bold text-slate-100 leading-snug">
                              {item.trayName}
                            </h4>
                            <p className="text-[11px] text-slate-400">{item.department}</p>
                          </div>

                          <span className={`
                            px-2 py-0.5 rounded-full text-[10px] font-bold border shrink-0
                            ${item.priority === 'STAT'
                              ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse'
                              : item.priority === 'Urgent'
                              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                              : 'bg-purple-500/10 text-purple-300 border-purple-500/30'
                            }
                          `}>
                            {item.priority}
                          </span>
                        </div>

                        {/* Inspection Handoff info */}
                        <div className="bg-slate-900 p-2 rounded-xl text-[10px] font-mono text-slate-300 space-y-0.5 border border-slate-800/80">
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500">Inspection Status:</span>
                            <span className="text-emerald-400 font-bold">PASS — READY FOR PACKAGING</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500">Inspector:</span>
                            <span className="text-slate-300">{item.inspectionDetails?.inspectedBy || 'Tech INS-502'}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500">Inspected At:</span>
                            <span className="text-slate-300">{item.inspectionDetails?.inspectionTime || '11:15 AM'}</span>
                          </div>
                        </div>

                        {/* Status Badge */}
                        <div className="flex items-center justify-between gap-2 pt-1">
                          <span className={`
                            px-2 py-0.5 rounded text-[10px] font-mono font-semibold border
                            ${item.status === 'Ready for Sterilization'
                              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                              : item.status === 'HOLD — Packaging Exception'
                              ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                              : 'bg-purple-500/20 text-purple-300 border-purple-500/40'
                            }
                          `}>
                            {item.status}
                          </span>

                          <span className="text-[10px] text-purple-400 font-mono flex items-center gap-1">
                            Package Tray <ChevronRight className="w-3 h-3" />
                          </span>
                        </div>
                      </button>
                    );
                  })
                ) : (
                  <div className="p-6 text-center text-xs text-slate-400 bg-slate-950/60 rounded-2xl border border-slate-800">
                    No items ready for packaging. Complete inspection in Inspection & Assembly module to hand off sets here.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 3. PACKAGING WORKSTATION (8 COLS) */}
          <div className="lg:col-span-8 space-y-6">
            {selectedItem ? (
              <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-6">

                {/* TRACEABILITY BANNER */}
                <div className="bg-slate-950 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/40 text-xs font-mono font-bold">
                          RECEIVING REF: {selectedItem.referenceId}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 text-xs font-mono">
                          TRAY ID: {selectedItem.trayId}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-mono font-bold">
                          PKG ID: {packageId}
                        </span>
                      </div>
                      <h2 className="text-lg sm:text-xl font-extrabold text-slate-100 mt-2">
                        {selectedItem.trayName}
                      </h2>
                    </div>

                    {/* Status Badge */}
                    <div className="self-start sm:self-auto text-right">
                      <span className="text-[10px] text-slate-400 font-mono block">PACKAGING STATUS:</span>
                      <span className={`
                        inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold border mt-0.5
                        ${selectedItem.status === 'Ready for Sterilization'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                          : selectedItem.status === 'HOLD — Packaging Exception'
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/50'
                          : 'bg-purple-500/20 text-purple-300 border-purple-500/50 animate-pulse'
                        }
                      `}>
                        {selectedItem.status === 'Ready for Sterilization' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                        {selectedItem.status === 'HOLD — Packaging Exception' && <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />}
                        <span>{selectedItem.status}</span>
                      </span>
                    </div>
                  </div>

                  {/* Traceability Chain Details */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/80">
                      <span className="text-slate-500 block text-[10px]">Source Dept:</span>
                      <span className="text-slate-200 font-bold">{selectedItem.department}</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/80">
                      <span className="text-slate-500 block text-[10px]">Decon Completed:</span>
                      <span className="text-teal-300 font-bold">{selectedItem.deconDetails?.completionTime || '10:55 AM'}</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/80">
                      <span className="text-slate-500 block text-[10px]">Inspector:</span>
                      <span className="text-slate-200 truncate block">{selectedItem.inspectionDetails?.inspectedBy || 'Tech INS-502'}</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/80">
                      <span className="text-slate-500 block text-[10px]">Inspection Result:</span>
                      <span className="text-emerald-400 font-bold">PASS VERIFIED</span>
                    </div>
                  </div>
                </div>

                {/* 4. PACKAGING METHOD SELECTION */}
                <div className="space-y-3 pt-2 border-t border-slate-800">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                      <Layers className="w-4 h-4 text-purple-400" />
                      <span>1. Select Packaging System / Method <span className="text-rose-400">*</span></span>
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {PACKAGING_METHODS.map(m => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPackagingMethod(m.id)}
                        className={`
                          p-3.5 rounded-2xl border text-left transition-all cursor-pointer space-y-1 touch-manipulation
                          ${packagingMethod === m.id
                            ? 'bg-purple-950/40 border-purple-500 shadow-md ring-1 ring-purple-500/40'
                            : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                          }
                        `}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-100">{m.label}</span>
                          {packagingMethod === m.id && <Check className="w-4 h-4 text-purple-400" />}
                        </div>
                        <p className="text-[11px] text-slate-400 leading-normal">{m.desc}</p>
                      </button>
                    ))}
                  </div>

                  <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 text-[11px] text-amber-300/90 flex items-start gap-2">
                    <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>
                      Select packaging system according to the device manufacturer's IFU, sterilization method, hospital-approved SOP, and intended use.
                    </span>
                  </div>
                </div>

                {/* 5. PACKAGING MATERIAL DETAILS (DYNAMIC FIELDS) */}
                <div className="space-y-4 pt-2 border-t border-slate-800">
                  <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                    <Tag className="w-4 h-4 text-purple-400" />
                    <span>2. Packaging Material & Technical Specifications</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="text-[11px] font-semibold text-slate-300 block mb-1">
                        Packaging Material / Product
                      </label>
                      <input
                        type="text"
                        value={packagingMaterial}
                        onChange={(e) => setPackagingMaterial(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500 rounded-xl py-2 px-3 text-xs text-slate-200 font-mono"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-semibold text-slate-300 block mb-1">
                        Lot / Batch Number
                      </label>
                      <input
                        type="text"
                        value={lotBatchNumber}
                        onChange={(e) => setLotBatchNumber(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500 rounded-xl py-2 px-3 text-xs text-slate-200 font-mono"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-semibold text-slate-300 block mb-1">
                        Material Expiry Date
                      </label>
                      <input
                        type="date"
                        value={expiryDate}
                        onChange={(e) => setExpiryDate(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500 rounded-xl py-2 px-3 text-xs text-slate-200 font-mono"
                      />
                    </div>
                  </div>

                  {/* DYNAMIC FIELDS PER METHOD */}
                  {packagingMethod === 'Sterilization Pouch' && (
                    <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                      <span className="text-xs font-mono font-bold text-purple-400 block border-b border-slate-800 pb-2">
                        Pouch Heat-Sealer Specifications:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="text-[11px] font-semibold text-slate-300 block mb-1">Pouch Size</label>
                          <input
                            type="text"
                            value={pouchSize}
                            onChange={(e) => setPouchSize(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 focus:border-purple-500 rounded-xl py-2 px-3 text-xs text-slate-200 font-mono"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-semibold text-slate-300 block mb-1">Seal Width / Method</label>
                          <input
                            type="text"
                            value={sealWidth}
                            onChange={(e) => setSealWidth(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 focus:border-purple-500 rounded-xl py-2 px-3 text-xs text-slate-200 font-mono"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-semibold text-slate-300 block mb-1">Sealer Equipment ID</label>
                          <input
                            type="text"
                            value={sealerId}
                            onChange={(e) => setSealerId(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 focus:border-purple-500 rounded-xl py-2 px-3 text-xs text-slate-200 font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {packagingMethod === 'Nonwoven Wrap / CSR Wrap' && (
                    <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                      <span className="text-xs font-mono font-bold text-purple-400 block border-b border-slate-800 pb-2">
                        CSR Nonwoven Wrap Specifications:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="text-[11px] font-semibold text-slate-300 block mb-1">Wrap Type / Grade</label>
                          <input
                            type="text"
                            value={wrapType}
                            onChange={(e) => setWrapType(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 focus:border-purple-500 rounded-xl py-2 px-3 text-xs text-slate-200 font-mono"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-semibold text-slate-300 block mb-1">Wrap Size / Method</label>
                          <input
                            type="text"
                            value={wrapSize}
                            onChange={(e) => setWrapSize(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 focus:border-purple-500 rounded-xl py-2 px-3 text-xs text-slate-200 font-mono"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-semibold text-slate-300 block mb-1">Wrap Lot Number</label>
                          <input
                            type="text"
                            value={wrapLotNumber}
                            onChange={(e) => setWrapLotNumber(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 focus:border-purple-500 rounded-xl py-2 px-3 text-xs text-slate-200 font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {packagingMethod === 'Rigid Sterilization Container' && (
                    <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                      <span className="text-xs font-mono font-bold text-purple-400 block border-b border-slate-800 pb-2">
                        Rigid Container Safety Verification:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11px] font-semibold text-slate-300 block mb-1">Container Asset ID</label>
                          <input
                            type="text"
                            value={containerId}
                            onChange={(e) => setContainerId(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 focus:border-purple-500 rounded-xl py-2 px-3 text-xs text-slate-200 font-mono"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-semibold text-slate-300 block mb-1">Filter System Status</label>
                          <input
                            type="text"
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 focus:border-purple-500 rounded-xl py-2 px-3 text-xs text-slate-200 font-mono"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-semibold text-slate-300 block mb-1">Rim Gasket Integrity</label>
                          <input
                            type="text"
                            value={gasketStatus}
                            onChange={(e) => setGasketStatus(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 focus:border-purple-500 rounded-xl py-2 px-3 text-xs text-slate-200 font-mono"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-semibold text-slate-300 block mb-1">Latch & Lock Status</label>
                          <input
                            type="text"
                            value={lockStatus}
                            onChange={(e) => setLockStatus(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 focus:border-purple-500 rounded-xl py-2 px-3 text-xs text-slate-200 font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* 6. INSTRUMENT SET PREPARATION */}
                <div className="space-y-3 pt-2 border-t border-slate-800">
                  <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-purple-400" />
                    <span>3. Instrument Set Preparation & SOP Verification</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {[
                      { key: 'contentsVerified', label: 'Set contents verified against inspection checklist' },
                      { key: 'instrumentsArranged', label: 'Instruments appropriately arranged in mesh basket' },
                      { key: 'hingedOpen', label: 'Hinged instruments opened / unlatched per IFU/SOP' },
                      { key: 'delicateProtected', label: 'Delicate instruments protected with silicon mat/tips' },
                      { key: 'lumensPositioned', label: 'Lumens & accessories positioned for sterilant flow' },
                      { key: 'tipProtectorsUsed', label: 'Sharp tip protectors used where appropriate' },
                      { key: 'noProhibitedMaterial', label: 'No prohibited material inside the package' }
                    ].map(({ key, label }) => {
                      const checked = prepChecks[key as keyof typeof prepChecks];
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => togglePrepCheck(key as keyof typeof prepChecks)}
                          className={`
                            p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-3 touch-manipulation
                            ${checked
                              ? 'bg-slate-950 border-purple-500/50 text-slate-200'
                              : 'bg-slate-950/60 border-slate-800/80 text-slate-400'
                            }
                          `}
                        >
                          <div className={`
                            w-5 h-5 rounded-lg flex items-center justify-center border shrink-0 transition-all
                            ${checked ? 'bg-purple-500 text-slate-950 border-purple-400 font-bold' : 'border-slate-700 bg-slate-900'}
                          `}>
                            {checked && <Check className="w-3.5 h-3.5" />}
                          </div>
                          <span className="text-xs font-medium">{label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 7. CHEMICAL INDICATOR VERIFICATION */}
                <div className="space-y-4 pt-2 border-t border-slate-800">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                      <Flame className="w-4 h-4 text-purple-400" />
                      <span>4. Chemical Indicator Verification</span>
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* External Indicator */}
                    <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                        <span className="text-xs font-bold text-purple-300">External Chemical Indicator</span>
                        <span className="text-[10px] font-mono text-emerald-400 font-bold">REQUIRED</span>
                      </div>

                      <div className="space-y-2">
                        <div>
                          <label className="text-[10px] font-semibold text-slate-400 block mb-0.5">Indicator Class / Type</label>
                          <input
                            type="text"
                            value={externalIndicator.type}
                            onChange={(e) => setExternalIndicator({ ...externalIndicator, type: e.target.value })}
                            className="w-full bg-slate-900 border border-slate-800 focus:border-purple-500 rounded-xl py-1.5 px-3 text-xs text-slate-200 font-mono"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-semibold text-slate-400 block mb-0.5">Indicator Lot / Batch #</label>
                          <input
                            type="text"
                            value={externalIndicator.lotNumber}
                            onChange={(e) => setExternalIndicator({ ...externalIndicator, lotNumber: e.target.value })}
                            className="w-full bg-slate-900 border border-slate-800 focus:border-purple-500 rounded-xl py-1.5 px-3 text-xs text-slate-200 font-mono"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Internal Indicator */}
                    <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                        <span className="text-xs font-bold text-purple-300">Internal Chemical Indicator</span>
                        <span className="text-[10px] font-mono text-emerald-400 font-bold">REQUIRED</span>
                      </div>

                      <div className="space-y-2">
                        <div>
                          <label className="text-[10px] font-semibold text-slate-400 block mb-0.5">Indicator Class / Type</label>
                          <input
                            type="text"
                            value={internalIndicator.type}
                            onChange={(e) => setInternalIndicator({ ...internalIndicator, type: e.target.value })}
                            className="w-full bg-slate-900 border border-slate-800 focus:border-purple-500 rounded-xl py-1.5 px-3 text-xs text-slate-200 font-mono"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-semibold text-slate-400 block mb-0.5">Indicator Lot / Batch #</label>
                          <input
                            type="text"
                            value={internalIndicator.lotNumber}
                            onChange={(e) => setInternalIndicator({ ...internalIndicator, lotNumber: e.target.value })}
                            className="w-full bg-slate-900 border border-slate-800 focus:border-purple-500 rounded-xl py-1.5 px-3 text-xs text-slate-200 font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 text-[11px] text-slate-400 flex items-start gap-2">
                    <HelpCircle className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span>
                      Use the chemical indicator appropriate for the sterilization process and follow hospital-approved SOP and manufacturer's IFU.
                    </span>
                  </div>
                </div>

                {/* 8. PACKAGE IDENTIFICATION & INTEGRITY CHECK */}
                <div className="space-y-4 pt-2 border-t border-slate-800">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                      <QrCode className="w-4 h-4 text-purple-400" />
                      <span>5. Package ID & Integrity Verification</span>
                    </h3>

                    <button
                      type="button"
                      onClick={handleGeneratePackageId}
                      className="px-3 py-1 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/40 text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-purple-400" /> Generate New Package ID
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
                    <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
                      <span className="text-slate-500 block text-[10px]">Package ID / Barcode:</span>
                      <span className="text-purple-300 font-extrabold text-sm">{packageId}</span>
                    </div>

                    <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
                      <span className="text-slate-500 block text-[10px]">Sterilization Load:</span>
                      <span className="text-amber-400 font-bold">Pending Sterilization Load</span>
                    </div>

                    <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
                      <span className="text-slate-500 block text-[10px]">Package Integrity:</span>
                      <button
                        type="button"
                        onClick={() => setIntegrityPassed(!integrityPassed)}
                        className={`
                          mt-0.5 px-2.5 py-0.5 rounded font-bold text-[11px] transition-all cursor-pointer
                          ${integrityPassed ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'}
                        `}
                      >
                        {integrityPassed ? 'VERIFIED INTACT' : 'INTEGRITY FAILED'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* 10. FRONTEND LABEL PREVIEW */}
                <div className="space-y-3 pt-2 border-t border-slate-800">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                      <Printer className="w-4 h-4 text-purple-400" />
                      <span>6. Package Traceability Label Preview</span>
                    </h3>

                    <button
                      type="button"
                      onClick={() => {
                        setLabelPrinted(true);
                        alert(`Label printed for Package ${packageId} (Linked to Receiving ${selectedItem.referenceId})`);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-slate-950 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-md"
                    >
                      <Printer className="w-3.5 h-3.5" /> Print Label
                    </button>
                  </div>

                  {/* LABEL MOCKUP */}
                  <div className="bg-slate-950 p-5 rounded-2xl border-2 border-dashed border-slate-800 space-y-3 max-w-md mx-auto relative overflow-hidden">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                      <div>
                        <span className="text-[10px] font-bold text-cyan-400 tracking-wider block">CSSD CONNECT</span>
                        <span className="text-xs font-extrabold text-white">STERILE BARRIER SYSTEM</span>
                      </div>
                      <span className="px-2 py-0.5 bg-slate-900 border border-slate-800 text-[10px] font-mono text-purple-300 rounded">
                        {packageId}
                      </span>
                    </div>

                    <div className="space-y-1 font-mono text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Ref ID:</span>
                        <span className="text-slate-200 font-bold">{selectedItem.referenceId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Set Name:</span>
                        <span className="text-slate-100 font-bold">{selectedItem.trayName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Dept:</span>
                        <span className="text-slate-300">{selectedItem.department}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Method:</span>
                        <span className="text-slate-300">{packagingMethod}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Packed Date:</span>
                        <span className="text-slate-300">{new Date().toLocaleDateString('en-US')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Operator:</span>
                        <span className="text-slate-300">{user.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Sterilization Load:</span>
                        <span className="text-amber-400 font-bold">Pending Sterilization</span>
                      </div>
                    </div>

                    {/* Barcode Mock */}
                    <div className="pt-2 border-t border-slate-800/80 text-center space-y-1">
                      <div className="h-8 bg-slate-900 rounded border border-slate-800 flex items-center justify-center font-mono text-xs tracking-widest text-slate-400 font-bold">
                        ||| ||||| || |||||| |||| ||| {packageId}
                      </div>
                      {labelPrinted && (
                        <p className="text-[10px] text-emerald-400 font-mono font-bold flex items-center justify-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Label Printed Successfully
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* 11 & 12. PACKAGING QUALITY DECISIONS & EXCEPTION LOGGING */}
                <div className="space-y-4 pt-4 border-t border-slate-800">
                  <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-purple-400" />
                    <span>7. Packaging Quality Decision & Actions</span>
                  </h3>

                  {/* Exception Input Area if on Hold/Exception */}
                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                    <span className="text-xs font-semibold text-slate-300 block">
                      Packaging Exception / Repack Notes (If placing on Hold or Reworking):
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] font-semibold text-slate-400 block mb-1">Exception Category</label>
                        <select
                          value={selectedExceptionCategory}
                          onChange={(e) => setSelectedExceptionCategory(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 focus:border-purple-500 rounded-xl py-2 px-3 text-xs text-slate-200"
                        >
                          {EXCEPTION_OPTIONS.map(opt => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="text-[10px] font-semibold text-slate-400 block mb-1">Detailed Reason / Remarks</label>
                        <input
                          type="text"
                          value={exceptionReasonNotes}
                          onChange={(e) => setExceptionReasonNotes(e.target.value)}
                          placeholder="State exact exception or repack reason..."
                          className="w-full bg-slate-900 border border-slate-800 focus:border-purple-500 rounded-xl py-2 px-3 text-xs text-slate-200"
                        />
                      </div>
                    </div>
                  </div>

                  {showExceptionBanner && (
                    <div className="p-3 bg-rose-500/20 border border-rose-500/40 rounded-xl text-xs text-rose-300 flex items-center gap-2 animate-shake">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <span>Warning: Item placed on Hold due to Packaging Exception.</span>
                    </div>
                  )}

                  {/* Decision Buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={handlePassReadyForSterilization}
                      id="pkg-pass-btn"
                      className="py-3 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 text-xs font-extrabold transition-all cursor-pointer shadow-lg flex items-center justify-center gap-2 touch-manipulation"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>PASS — READY FOR STERILIZATION</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleHoldException}
                      id="pkg-hold-btn"
                      className="py-3 px-4 rounded-2xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 touch-manipulation"
                    >
                      <ShieldAlert className="w-4 h-4" />
                      <span>HOLD — PACKAGING EXCEPTION</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleReworkRepack}
                      id="pkg-rework-btn"
                      className="py-3 px-4 rounded-2xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 touch-manipulation"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>REWORK / REPACK</span>
                    </button>
                  </div>
                </div>

              </div>
            ) : (
              <div className="p-12 text-center text-slate-400 bg-slate-900/90 rounded-3xl border border-slate-800 space-y-3">
                <Box className="w-12 h-12 text-slate-600 mx-auto" />
                <h3 className="text-base font-bold text-slate-200">No Package Selected</h3>
                <p className="text-xs max-w-md mx-auto">
                  Select a set from the Ready for Packaging queue on the left to begin sterile barrier preparation.
                </p>
              </div>
            )}
          </div>

        </div>
      ) : (
        /* 13. PACKAGING ACTIVITY LOG TAB */
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-purple-400" />
                <span>Packaging & Sterile Barrier Traceability Log</span>
              </h3>
              <p className="text-xs text-slate-400">Complete audit trial of packaged sets prior to sterilization load assignment</p>
            </div>

            <button
              type="button"
              onClick={() => alert('Exporting packaging activity log...')}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono font-semibold border border-slate-700 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" /> Export Log
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-mono">
                  <th className="py-3 px-3">Package ID</th>
                  <th className="py-3 px-3">Receiving Ref</th>
                  <th className="py-3 px-3">Tray / Set</th>
                  <th className="py-3 px-3">Department</th>
                  <th className="py-3 px-3">Packaging Method</th>
                  <th className="py-3 px-3">Operator</th>
                  <th className="py-3 px-3">Indicators</th>
                  <th className="py-3 px-3">Timestamp</th>
                  <th className="py-3 px-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {packagingLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-950/50 font-mono">
                    <td className="py-3 px-3 font-bold text-purple-400">{log.packageId}</td>
                    <td className="py-3 px-3 text-cyan-300">{log.receivingRefId}</td>
                    <td className="py-3 px-3 font-sans font-semibold text-slate-200">{log.trayName}</td>
                    <td className="py-3 px-3 text-slate-300">{log.department}</td>
                    <td className="py-3 px-3 text-slate-300">{log.packagingMethod}</td>
                    <td className="py-3 px-3 text-slate-400">{log.operator}</td>
                    <td className="py-3 px-3 text-slate-400 text-[10px]">{log.indicatorVerification}</td>
                    <td className="py-3 px-3 text-slate-400">{log.timestamp}</td>
                    <td className="py-3 px-3">
                      <span className={`
                        px-2 py-0.5 rounded text-[10px] font-bold border
                        ${log.status === 'Ready for Sterilization'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : log.status === 'HOLD — Packaging Exception'
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                          : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                        }
                      `}>
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Creator Mark Footer */}
      <div className="pt-6 text-center">
        <CreatorMark variant="footer" />
      </div>
    </div>
  );
};
