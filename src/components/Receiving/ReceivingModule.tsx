import React, { useState, useMemo } from 'react';
import { useCSSD } from '../../context/CSSDContext';
import { 
  Inbox, 
  Building2, 
  Search, 
  Barcode, 
  AlertTriangle, 
  CheckCircle2, 
  QrCode, 
  Printer, 
  Clock, 
  User as UserIcon, 
  ArrowLeft, 
  PlusCircle, 
  ShieldAlert, 
  PackageCheck, 
  Sparkles,
  FileSpreadsheet,
  Check,
  Tag,
  X
} from 'lucide-react';
import { User, ReceivedItem } from '../../types';
import { CreatorMark } from '../Common/CreatorMark';

interface ReceivingModuleProps {
  user: User;
  onBackToDashboard: () => void;
  receivingQueue?: ReceivedItem[];
  onUpdateQueue?: (queue: ReceivedItem[]) => void;
  onNavigateToDecon?: () => void;
}

// Comprehensive Department Dictionary with Frequently Used Instrument Sets
const DEPARTMENT_SETS: Record<string, string[]> = {
  'Operating Theatre (OT)': [
    'OT Dressing Set',
    'Major Surgical Set',
    'Minor Surgical Set',
    'Laparotomy Set',
    'General Instrument Set',
    'Vascular Bypass Tray',
    'Laparoscopic Cholecystectomy Set'
  ],
  'ICU': [
    'ICU Procedure Set',
    'Central Line Set',
    'Bedside Procedure Set',
    'Tracheostomy Set',
    'Arterial Line Insertion Pack'
  ],
  'Ward': [
    'Basic Wound Care Set',
    'Suture Removal Kit',
    'Catheterization Tray',
    'Dressing Trolley Kit'
  ],
  'Emergency': [
    'Trauma Requisition Set',
    'Suture Kit',
    'Thoracotomy Tray',
    'Burn Dressing Kit',
    'Emergency Resuscitation Tray'
  ],
  'Cardiology': [
    'Cardiac Procedure Set',
    'Angiography Instrument Set',
    'Pacemaker Insertion Set',
    'Pericardiocentesis Kit'
  ],
  'Cath Lab': [
    'Cath Vascular Access Tray',
    'Stent Introducer Kit',
    'Femoral Artery Closure Set',
    'Electrophysiology Set'
  ],
  'General Surgery': [
    'Appendectomy Set',
    'Hernia Repair Kit',
    'Fine Dissection Tray',
    'Bowel Resection Set',
    'Gallbladder Removal Kit'
  ],
  'Orthopaedics': [
    'Orthopedic Power Tool Set',
    'Bone Fixation Tray',
    'Knee Arthroplasty Set',
    'Hip Replacement Instrument Set',
    'Small Fragment Locking Plate Set'
  ],
  'Obstetrics & Gynaecology': [
    'Cesarean Section Set',
    'D&C Instrument Set',
    'Speculum Pack',
    'Episiotomy Tray',
    'Hysterectomy Instrument Set'
  ],
  'ENT': [
    'Tonsillectomy Set',
    'Nasal Endoscopy Tray',
    'Myringotomy Set',
    'Mastoidectomy Set'
  ],
  'Ophthalmology': [
    'Cataract Micro-Instrument Set',
    'Vitrectomy Tray',
    'Corneal Transplant Kit',
    'Strabismus Surgery Set'
  ],
  'Other': [
    'Custom Instrument Pack',
    'Miscellaneous Container',
    'External Vendor Demo Tray',
    'Dental Extraction Set'
  ]
};

const CONDITION_OPTIONS = [
  'Intact',
  'Wet',
  'Damaged',
  'Missing Instruments',
  'Grossly Soiled',
  'Sharps Present',
  'Other'
];

export const ReceivingModule: React.FC<ReceivingModuleProps> = ({ 
  user, 
  onBackToDashboard,
  receivingQueue: propsReceivingQueue,
  onUpdateQueue,
  onNavigateToDecon
}) => {
  const { addAuditEvent } = useCSSD();
  // Department State
  const [selectedDept, setSelectedDept] = useState<string>('Operating Theatre (OT)');
  
  // Tray Search / Selection
  const [traySearchQuery, setTraySearchQuery] = useState<string>('');
  const [selectedTrayName, setSelectedTrayName] = useState<string>('Major Surgical Set');
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);

  // Form Fields
  const [quantity, setQuantity] = useState<number>(1);
  const [priority, setPriority] = useState<'Routine' | 'Urgent' | 'STAT'>('Routine');
  const [receivedFrom, setReceivedFrom] = useState<string>('Nurse Sarah (OT OR-02)');
  const [trayId, setTrayId] = useState<string>('TRAY-OT-804');
  const [barcode, setBarcode] = useState<string>('BC-804921');
  const [selectedConditions, setSelectedConditions] = useState<string[]>(['Intact']);
  const [remarks, setRemarks] = useState<string>('');

  // Queue State with initial realistic sample records
  const [localQueue, setLocalQueue] = useState<ReceivedItem[]>([
    {
      id: 'rcv-1',
      referenceId: 'RCV-2026-9041',
      department: 'Operating Theatre (OT)',
      trayName: 'Major Surgical Set',
      quantity: 2,
      priority: 'STAT',
      receivedFrom: 'Nurse Sarah (OT OR-02)',
      receivedBy: user.name,
      timestamp: '11:42 AM',
      trayId: 'TRAY-OT-804',
      barcode: 'BC-804921',
      conditions: ['Intact', 'Grossly Soiled'],
      remarks: 'Returned immediately post-op from OR 02.',
      status: 'Received - Queued for Decon'
    },
    {
      id: 'rcv-2',
      referenceId: 'RCV-2026-9040',
      department: 'Orthopaedics',
      trayName: 'Orthopedic Power Tool Set',
      quantity: 1,
      priority: 'Urgent',
      receivedFrom: 'Tech James (Ortho)',
      receivedBy: 'Tech DEC-3029',
      timestamp: '11:15 AM',
      trayId: 'TRAY-ORTH-201',
      barcode: 'BC-201884',
      conditions: ['Intact'],
      remarks: 'Power saws detached and verified.',
      status: 'Routed to Washer'
    },
    {
      id: 'rcv-3',
      referenceId: 'RCV-2026-9039',
      department: 'ICU',
      trayName: 'Central Line Set',
      quantity: 3,
      priority: 'Routine',
      receivedFrom: 'Nurse Paul (ICU Bed 04)',
      receivedBy: 'Tech DEC-3029',
      timestamp: '10:50 AM',
      trayId: 'TRAY-ICU-105',
      barcode: 'BC-105772',
      conditions: ['Sharps Present', 'Grossly Soiled'],
      remarks: 'Sharps safely disposed into biohazard sharps bin prior to wash.',
      status: 'Received - Queued for Decon'
    },
    {
      id: 'rcv-4',
      referenceId: 'RCV-2026-9038',
      department: 'Emergency',
      trayName: 'Trauma Requisition Set',
      quantity: 1,
      priority: 'STAT',
      receivedFrom: 'ER Courier Mark',
      receivedBy: user.name,
      timestamp: '10:10 AM',
      trayId: 'TRAY-ER-502',
      barcode: 'BC-502110',
      conditions: ['Wet'],
      remarks: 'Pre-treated with enzymatic spray at ER decon station.',
      status: 'Inspection In Progress'
    }
  ]);

  const receivingQueue = propsReceivingQueue || localQueue;

  const updateQueue = (newQueue: ReceivedItem[]) => {
    if (onUpdateQueue) {
      onUpdateQueue(newQueue);
    } else {
      setLocalQueue(newQueue);
    }
  };

  // Notifications & Modal States
  const [confirmationBanner, setConfirmationBanner] = useState<{
    show: boolean;
    refId: string;
    trayName: string;
  } | null>(null);

  const [printedLabelItem, setPrintedLabelItem] = useState<ReceivedItem | null>(null);
  const [isScanModalOpen, setIsScanModalOpen] = useState<boolean>(false);

  // Compute prioritized tray list based on selected department and search input
  const prioritizedTraySuggestions = useMemo(() => {
    const deptTrays = DEPARTMENT_SETS[selectedDept] || [];
    const allOtherTrays = Object.entries(DEPARTMENT_SETS)
      .filter(([dept]) => dept !== selectedDept)
      .flatMap(([, trays]) => trays);

    // Combine department trays first, then distinct remaining trays
    const combined = Array.from(new Set([...deptTrays, ...allOtherTrays]));

    if (!traySearchQuery.trim()) {
      return combined;
    }

    const query = traySearchQuery.toLowerCase();
    return combined.filter(t => t.toLowerCase().includes(query));
  }, [selectedDept, traySearchQuery]);

  // Handle department change -> reset selected tray to department default
  const handleDepartmentChange = (dept: string) => {
    setSelectedDept(dept);
    const deptTrays = DEPARTMENT_SETS[dept] || [];
    if (deptTrays.length > 0) {
      setSelectedTrayName(deptTrays[0]);
      setTraySearchQuery('');
    }
  };

  // Toggle condition option
  const toggleCondition = (cond: string) => {
    if (cond === 'Intact') {
      // If clicking Intact, clear negative flags
      setSelectedConditions(['Intact']);
      return;
    }

    let updated = selectedConditions.filter(c => c !== 'Intact');
    if (updated.includes(cond)) {
      updated = updated.filter(c => c !== cond);
    } else {
      updated.push(cond);
    }

    if (updated.length === 0) {
      updated = ['Intact'];
    }

    setSelectedConditions(updated);
  };

  // Auto generate Tray ID
  const handleAutoGenerateId = () => {
    const deptPrefix = selectedDept.substring(0, 3).toUpperCase().replace(/[^A-Z]/g, 'CSS');
    const randomNum = Math.floor(100 + Math.random() * 900);
    const newId = `TRAY-${deptPrefix}-${randomNum}`;
    const newBarcode = `BC-${Math.floor(100000 + Math.random() * 900000)}`;
    setTrayId(newId);
    setBarcode(newBarcode);
  };

  // Barcode Scan Simulation
  const handleSimulatedScan = () => {
    handleAutoGenerateId();
    setIsScanModalOpen(false);
  };

  // Submit Receiving Entry
  const handleSubmitReceiving = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedTrayName.trim()) {
      alert('Please select or enter a valid Tray / Set Name.');
      return;
    }

    const newRefId = `RCV-2026-${Math.floor(9000 + Math.random() * 1000)}`;
    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newEntry: ReceivedItem = {
      id: `rcv-${Date.now()}`,
      referenceId: newRefId,
      department: selectedDept,
      trayName: selectedTrayName,
      quantity: quantity,
      priority: priority,
      receivedFrom: receivedFrom.trim() || 'Department Courier',
      receivedBy: user.name,
      timestamp: currentTime,
      trayId: trayId || `TRAY-${Math.floor(100 + Math.random() * 900)}`,
      barcode: barcode || `BC-${Math.floor(100000 + Math.random() * 900000)}`,
      conditions: selectedConditions,
      remarks: remarks.trim() || undefined,
      status: 'Received - Queued for Decon'
    };

    updateQueue([newEntry, ...receivingQueue]);

    addAuditEvent(
      'RECEIVE_LOG',
      'Receiving',
      newRefId,
      user.name,
      `Received ${quantity}x ${selectedTrayName} (${selectedDept}). Priority: ${priority}, Conditions: ${selectedConditions.join(', ')}`
    );

    // Show Confirmation Banner
    setConfirmationBanner({
      show: true,
      refId: newRefId,
      trayName: selectedTrayName
    });

    // Reset Form for next entry while preserving user's active workstation feel
    handleAutoGenerateId();
    setRemarks('');
    setSelectedConditions(['Intact']);
    setQuantity(1);
    setPriority('Routine');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fade-in relative pb-12">
      {/* 1. RECEIVING HEADER */}
      <div className="relative overflow-hidden bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-teal-400 to-blue-600" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={onBackToDashboard}
                id="receiving-back-dashboard-btn"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-300 text-xs font-medium transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Dashboard
              </button>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
                <Inbox className="w-3.5 h-3.5" /> Contaminated Receiving Zone
              </span>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700">
                <Clock className="w-3 h-3 text-cyan-400" /> {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
              Contaminated Instrument & Tray <span className="text-cyan-400">Receiving</span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
              Log incoming contaminated surgical sets, inspect load integrity, verify department origin, and queue items for Decontamination & Ultrasonic Washing.
            </p>
          </div>

          {/* User metadata pill */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 flex items-center justify-center font-bold text-sm font-mono">
                {user.employeeId.substring(0, 3)}
              </div>
              <div>
                <p className="text-xs font-bold text-slate-200">{user.name}</p>
                <p className="text-[11px] text-slate-400 font-mono">ID: {user.employeeId} • {user.stationId}</p>
              </div>
            </div>
            <div className="hidden sm:block w-px h-8 bg-slate-800" />
            <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-xl">
              {user.shift}
            </span>
          </div>
        </div>
      </div>

      {/* QUICK ACTIONS TOOLBAR */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/80 border border-slate-800 rounded-2xl p-3 shadow-md">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 w-full sm:w-auto">
          <a
            href="#receiving-form-section"
            className="px-3.5 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-semibold flex items-center gap-2 transition-all shrink-0 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4 text-cyan-400" />
            <span>New Receiving Entry</span>
          </a>

          <button
            type="button"
            onClick={() => setIsScanModalOpen(true)}
            id="quick-action-scan-btn"
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold flex items-center gap-2 transition-all shrink-0 cursor-pointer"
          >
            <QrCode className="w-4 h-4 text-teal-400" />
            <span>Scan Barcode / QR</span>
          </button>

          <a
            href="#receiving-queue-section"
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold flex items-center gap-2 transition-all shrink-0 cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4 text-amber-400" />
            <span>View Receiving Queue ({receivingQueue.length})</span>
          </a>
        </div>

        <div className="text-[11px] font-mono text-cyan-400 flex items-center gap-2 px-2">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span>Queue Total: {receivingQueue.reduce((acc, curr) => acc + curr.quantity, 0)} Trays Logged</span>
        </div>
      </div>

      {/* 9. SAFETY / CSSD ALERT REMINDER */}
      <div className="bg-rose-950/30 border border-rose-500/40 rounded-2xl p-4 shadow-lg flex items-start gap-3.5 relative overflow-hidden">
        <div className="p-2 bg-rose-500/20 rounded-xl border border-rose-500/30 text-rose-300 shrink-0 mt-0.5">
          <ShieldAlert className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <h4 className="text-xs font-bold text-rose-200 uppercase tracking-wider flex items-center gap-2">
            <span>Critical Infection Control & Safety Mandate</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-rose-500/20 text-rose-300 border border-rose-500/30">
              AAMI ST79
            </span>
          </h4>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            <strong>Verify sharps, gross contamination, wet packs and missing/damaged instruments</strong> before accepting the load into the CSSD decontamination room. All sharps must be safely contained or segregated.
          </p>
        </div>
      </div>

      {/* SUCCESS CONFIRMATION BANNER */}
      {confirmationBanner && confirmationBanner.show && (
        <div className="bg-emerald-950/40 border border-emerald-500/50 rounded-2xl p-4 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-500/20 rounded-xl border border-emerald-500/40 text-emerald-300 shrink-0">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-bold text-emerald-200">
                Successfully Received: <span className="text-white">{confirmationBanner.trayName}</span>
              </p>
              <p className="text-xs text-emerald-300/80 font-mono">
                Assigned Ref ID: <strong className="text-white">{confirmationBanner.refId}</strong> • Logged to Decontamination Washing Queue.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => {
                const item = receivingQueue.find(i => i.referenceId === confirmationBanner.refId);
                if (item) setPrintedLabelItem(item);
              }}
              className="px-3 py-1.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" /> Print Barcode Tag
            </button>
            <button
              type="button"
              onClick={() => setConfirmationBanner(null)}
              className="p-1.5 text-slate-400 hover:text-slate-200 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* FORM & QUEUE GRID */}
      <div id="receiving-form-section" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* RECEIVING FORM (7 COLS) */}
        <form 
          onSubmit={handleSubmitReceiving}
          className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-6"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-cyan-500/10 border border-cyan-500/30 rounded-xl text-cyan-400">
                <Inbox className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-100">Log Incoming Tray Entry</h2>
                <p className="text-xs text-slate-400">Fill details to register incoming contaminated sets</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAutoGenerateId}
              className="px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-mono transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Tag className="w-3.5 h-3.5 text-cyan-400" /> Reset Barcode
            </button>
          </div>

          {/* 2. SOURCE DEPARTMENT SELECTION */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Building2 className="w-4 h-4 text-cyan-400" />
              <span>1. Select Source Department <span className="text-rose-400">*</span></span>
            </label>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {Object.keys(DEPARTMENT_SETS).map((dept) => {
                const isSelected = selectedDept === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => handleDepartmentChange(dept)}
                    id={`dept-select-btn-${dept.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                    className={`
                      px-3 py-2.5 rounded-2xl text-xs font-semibold text-left transition-all border flex items-center justify-between cursor-pointer touch-manipulation
                      ${isSelected 
                        ? 'bg-gradient-to-r from-cyan-600/30 to-blue-600/30 text-cyan-300 border-cyan-400/80 shadow-md shadow-cyan-950/50 ring-1 ring-cyan-400/50' 
                        : 'bg-slate-950/80 text-slate-300 border-slate-800 hover:border-slate-700 hover:bg-slate-800/60'
                      }
                    `}
                  >
                    <span className="truncate">{dept}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0 ml-1" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. INTELLIGENT TRAY / SET SELECTION */}
          <div className="space-y-2 relative">
            <label className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Search className="w-4 h-4 text-teal-400" />
                <span>2. Select / Search Tray or Instrument Set <span className="text-rose-400">*</span></span>
              </span>
              <span className="text-[10px] text-cyan-400 font-mono">
                Influenced by {selectedDept}
              </span>
            </label>

            {/* Selected Tray Box + Search Trigger */}
            <div className="space-y-2">
              <div className="relative">
                <input
                  type="text"
                  value={traySearchQuery || selectedTrayName}
                  onChange={(e) => {
                    setTraySearchQuery(e.target.value);
                    setSelectedTrayName(e.target.value);
                    setIsDropdownOpen(true);
                  }}
                  onFocus={() => setIsDropdownOpen(true)}
                  placeholder={`Search or select from ${selectedDept} sets...`}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-2xl py-3 px-4 pl-10 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 font-medium"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                {traySearchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setTraySearchQuery('');
                      setIsDropdownOpen(true);
                    }}
                    className="absolute right-3 top-3 text-slate-400 hover:text-white text-xs cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Department Frequently Used Quick Chips */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="text-[11px] text-slate-400 flex items-center gap-1 font-mono self-center mr-1">
                  Frequent in {selectedDept.split(' ')[0]}:
                </span>
                {(DEPARTMENT_SETS[selectedDept] || []).slice(0, 4).map((tray) => (
                  <button
                    key={tray}
                    type="button"
                    onClick={() => {
                      setSelectedTrayName(tray);
                      setTraySearchQuery('');
                      setIsDropdownOpen(false);
                    }}
                    className={`
                      px-2.5 py-1 rounded-xl text-[11px] font-medium transition-all border cursor-pointer touch-manipulation
                      ${selectedTrayName === tray 
                        ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 font-semibold' 
                        : 'bg-slate-950/60 text-slate-300 border-slate-800/80 hover:border-slate-700'
                      }
                    `}
                  >
                    {tray}
                  </button>
                ))}
              </div>

              {/* Dropdown Suggestions List */}
              {isDropdownOpen && (
                <div className="absolute z-30 left-0 right-0 top-full mt-1 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl max-h-60 overflow-y-auto divide-y divide-slate-800/60">
                  <div className="p-2 bg-slate-950/80 text-[11px] font-mono text-cyan-400 px-3 flex justify-between items-center sticky top-0 z-10">
                    <span>DEPARTMENT SPECIFIC MATCHES ({prioritizedTraySuggestions.length})</span>
                    <button 
                      type="button"
                      onClick={() => setIsDropdownOpen(false)}
                      className="text-slate-400 hover:text-white"
                    >
                      Close
                    </button>
                  </div>
                  {prioritizedTraySuggestions.length > 0 ? (
                    prioritizedTraySuggestions.map((tray) => {
                      const isDeptSpecific = (DEPARTMENT_SETS[selectedDept] || []).includes(tray);
                      return (
                        <button
                          key={tray}
                          type="button"
                          onClick={() => {
                            setSelectedTrayName(tray);
                            setTraySearchQuery('');
                            setIsDropdownOpen(false);
                          }}
                          className="w-full text-left px-4 py-2.5 text-xs text-slate-200 hover:bg-cyan-500/10 hover:text-cyan-300 flex items-center justify-between transition-colors cursor-pointer"
                        >
                          <span>{tray}</span>
                          {isDeptSpecific && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                              {selectedDept.split(' ')[0]} Recommended
                            </span>
                          )}
                        </button>
                      );
                    })
                  ) : (
                    <div className="p-4 text-center text-xs text-slate-400">
                      No matching predefined sets found. You can keep typing custom tray name.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* 4. RECEIVING DETAILS FORM FIELDS */}
          <div className="space-y-4 pt-2 border-t border-slate-800">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              3. Tray Receiving Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Quantity */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">
                  Quantity (Trays / Containers) <span className="text-rose-400">*</span>
                </label>
                <input
                  type="number"
                  min="1"
                  max="50"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl py-2.5 px-3.5 text-xs sm:text-sm text-slate-100 font-mono font-bold"
                  required
                />
              </div>

              {/* Priority */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">
                  Processing Priority <span className="text-rose-400">*</span>
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['Routine', 'Urgent', 'STAT'] as const).map((p) => {
                    const isP = priority === p;
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPriority(p)}
                        className={`
                          py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer touch-manipulation
                          ${isP
                            ? p === 'STAT'
                              ? 'bg-rose-500/20 text-rose-300 border-rose-500/50 shadow-sm'
                              : p === 'Urgent'
                              ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-sm'
                              : 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow-sm'
                            : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
                          }
                        `}
                      >
                        {p}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Received From */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">
                  Received From (Staff / Courier)
                </label>
                <input
                  type="text"
                  value={receivedFrom}
                  onChange={(e) => setReceivedFrom(e.target.value)}
                  placeholder="e.g. Nurse Sarah (OT OR-02)"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl py-2.5 px-3.5 text-xs sm:text-sm text-slate-100"
                />
              </div>

              {/* Received By (Auto User) */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">
                  Received By (CSSD Specialist)
                </label>
                <input
                  type="text"
                  value={`${user.name} (${user.employeeId})`}
                  disabled
                  className="w-full bg-slate-950/60 border border-slate-800 rounded-xl py-2.5 px-3.5 text-xs text-slate-400 font-mono cursor-not-allowed"
                />
              </div>

              {/* Container / Tray ID */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex justify-between">
                  <span>Container / Tray ID</span>
                  <button 
                    type="button" 
                    onClick={handleAutoGenerateId}
                    className="text-cyan-400 hover:underline text-[10px] font-mono cursor-pointer"
                  >
                    Auto-Generate
                  </button>
                </label>
                <input
                  type="text"
                  value={trayId}
                  onChange={(e) => setTrayId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl py-2.5 px-3.5 text-xs sm:text-sm text-slate-100 font-mono font-bold"
                />
              </div>

              {/* Barcode / QR Code */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">
                  Scan Barcode / QR Tag
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={barcode}
                    onChange={(e) => setBarcode(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl py-2.5 px-3.5 text-xs sm:text-sm text-cyan-300 font-mono font-bold"
                  />
                  <button
                    type="button"
                    onClick={() => setIsScanModalOpen(true)}
                    className="p-2.5 bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 rounded-xl shrink-0 cursor-pointer"
                    title="Simulate Barcode Scanner"
                  >
                    <Barcode className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 5. CONDITION CHECK (Multiple Selection) */}
          <div className="space-y-2 pt-2 border-t border-slate-800">
            <label className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>4. Load Condition Check <span className="text-rose-400">*</span></span>
            </label>
            <p className="text-[11px] text-slate-400">
              Select all flags that apply upon receiving inspection:
            </p>

            <div className="flex flex-wrap gap-2">
              {CONDITION_OPTIONS.map((cond) => {
                const isSelected = selectedConditions.includes(cond);
                const isWarning = cond !== 'Intact';
                return (
                  <button
                    key={cond}
                    type="button"
                    onClick={() => toggleCondition(cond)}
                    id={`cond-check-btn-${cond.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                    className={`
                      px-3 py-2 rounded-xl text-xs font-semibold transition-all border flex items-center gap-1.5 cursor-pointer touch-manipulation
                      ${isSelected
                        ? isWarning
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/50 font-bold'
                          : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 font-bold'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
                      }
                    `}
                  >
                    <span>{cond}</span>
                    {isSelected && <Check className="w-3.5 h-3.5" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Remarks */}
          <div className="space-y-1.5 pt-2 border-t border-slate-800">
            <label className="text-xs font-semibold text-slate-300">
              Receiving Remarks / Notes (Optional)
            </label>
            <textarea
              rows={2}
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="e.g. Urgent OR 03 request, enzymatic pre-spray applied, missing scissors noted on tag..."
              className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl p-3 text-xs text-slate-200 placeholder-slate-500"
            />
          </div>

          {/* 6. RECEIVING ACTION BUTTON */}
          <div className="pt-2">
            <button
              type="submit"
              id="submit-receive-btn"
              className="w-full py-4 px-6 bg-gradient-to-r from-cyan-500 via-teal-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-sm tracking-wide rounded-2xl shadow-xl shadow-cyan-950/50 transition-all transform active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer touch-manipulation"
            >
              <PackageCheck className="w-5 h-5 text-slate-950" />
              <span>RECEIVE INTO CSSD DECONTAMINATION</span>
            </button>
          </div>
        </form>

        {/* 7. RECEIVING QUEUE (5 COLS) */}
        <div id="receiving-queue-section" className="lg:col-span-5 space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                  <FileSpreadsheet className="w-5 h-5 text-cyan-400" />
                  <span>Receiving Activity Log</span>
                </h3>
                <p className="text-xs text-slate-400">Recently logged incoming instrument sets</p>
              </div>

              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                {receivingQueue.length} Items Logged
              </span>
            </div>

            {/* Log cards container */}
            <div className="space-y-3 max-h-[680px] overflow-y-auto pr-1">
              {receivingQueue.map((item) => (
                <div
                  key={item.id}
                  className="p-4 bg-slate-950/80 border border-slate-800 hover:border-cyan-500/40 rounded-2xl space-y-3 transition-all"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-cyan-400">{item.referenceId}</span>
                        <span className="text-[10px] font-mono text-slate-400">• {item.timestamp}</span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-100 mt-0.5">{item.trayName}</h4>
                      <p className="text-[11px] text-slate-400">{item.department}</p>
                    </div>

                    <span className={`
                      px-2.5 py-0.5 rounded-full text-[10px] font-bold border shrink-0
                      ${item.priority === 'STAT' 
                        ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse' 
                        : item.priority === 'Urgent'
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                        : 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30'
                      }
                    `}>
                      {item.priority}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px] font-mono bg-slate-900 p-2 rounded-xl border border-slate-800/80">
                    <div>
                      <span className="text-slate-500 block text-[10px]">Tray ID:</span>
                      <span className="text-slate-200 font-semibold">{item.trayId}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[10px]">Qty:</span>
                      <span className="text-slate-200 font-semibold">{item.quantity} Tray(s)</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <div className="flex flex-wrap gap-1">
                      {item.conditions.map((c, i) => (
                        <span
                          key={i}
                          className={`px-2 py-0.5 rounded text-[9px] font-mono border ${
                            c === 'Intact' 
                              ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20' 
                              : 'bg-rose-500/10 text-rose-300 border-rose-500/20'
                          }`}
                        >
                          {c}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setPrintedLabelItem(item)}
                      className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 rounded-lg text-[10px] font-mono flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Printer className="w-3 h-3" /> Tag
                    </button>
                  </div>

                  {item.remarks && (
                    <p className="text-[11px] text-slate-400 italic bg-slate-900/60 p-2 rounded-lg border border-slate-800">
                      "{item.remarks}"
                    </p>
                  )}

                  <div className="text-[10px] font-mono text-slate-500 flex justify-between items-center pt-1 border-t border-slate-800/60">
                    <span>Recv By: {item.receivedBy}</span>
                    <span className="text-teal-400">{item.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* PRINT BARCODE TAG MODAL */}
      {printedLabelItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-5 animate-scale-up">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <Printer className="w-4 h-4 text-cyan-400" />
                <span>CSSD Barcode Receiving Label Preview</span>
              </h3>
              <button
                type="button"
                onClick={() => setPrintedLabelItem(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Printable Label Card Simulation */}
            <div className="bg-white text-slate-950 p-5 rounded-2xl space-y-3 font-mono shadow-inner border border-slate-300">
              <div className="flex justify-between items-center border-b border-slate-300 pb-2">
                <div>
                  <span className="font-bold text-xs uppercase block tracking-wider">CSSD STERILE CONNECT</span>
                  <span className="text-[10px] text-slate-600">CENTRAL STERILE SUPPLY DEPT</span>
                </div>
                <span className="text-xs font-black bg-slate-950 text-white px-2 py-0.5 rounded">
                  {printedLabelItem.priority}
                </span>
              </div>

              <div>
                <span className="text-[10px] text-slate-500 uppercase block">INCOMING TRAY NAME:</span>
                <p className="text-sm font-black text-slate-900 uppercase leading-tight">
                  {printedLabelItem.trayName}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div>
                  <span className="text-[9px] text-slate-500 block">DEPT:</span>
                  <span className="font-bold">{printedLabelItem.department}</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-500 block">QTY:</span>
                  <span className="font-bold">{printedLabelItem.quantity} Tray(s)</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-500 block">REF ID:</span>
                  <span className="font-bold">{printedLabelItem.referenceId}</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-500 block">TIME:</span>
                  <span className="font-bold">{printedLabelItem.timestamp}</span>
                </div>
              </div>

              {/* Simulated Barcode lines */}
              <div className="pt-2 border-t border-slate-300 text-center space-y-1">
                <div className="h-10 bg-slate-900 w-full flex items-center justify-around px-2 rounded-sm overflow-hidden">
                  <div className="w-1 h-full bg-white opacity-90" />
                  <div className="w-2 h-full bg-white opacity-80" />
                  <div className="w-0.5 h-full bg-white opacity-90" />
                  <div className="w-1.5 h-full bg-white opacity-80" />
                  <div className="w-3 h-full bg-white opacity-90" />
                  <div className="w-1 h-full bg-white opacity-80" />
                  <div className="w-0.5 h-full bg-white opacity-90" />
                  <div className="w-2 h-full bg-white opacity-80" />
                  <div className="w-1.5 h-full bg-white opacity-90" />
                  <div className="w-3 h-full bg-white opacity-90" />
                </div>
                <span className="text-xs font-bold text-slate-800 tracking-widest block">
                  *{printedLabelItem.barcode}*
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  alert(`Sending print command for ${printedLabelItem.referenceId} to CSSD Thermal Printer 01.`);
                  setPrintedLabelItem(null);
                }}
                className="flex-1 py-2.5 px-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4" /> Print Label Now
              </button>
              <button
                type="button"
                onClick={() => setPrintedLabelItem(null)}
                className="py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SCAN BARCODE MODAL SIMULATION */}
      {isScanModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl p-6 max-w-sm w-full shadow-2xl space-y-4 text-center">
            <div className="flex justify-between items-center border-b border-slate-800 pb-2">
              <span className="text-xs font-bold text-slate-200 flex items-center gap-2">
                <Barcode className="w-4 h-4 text-cyan-400" /> Optical Barcode Scanner
              </span>
              <button onClick={() => setIsScanModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative h-40 bg-slate-950 border-2 border-dashed border-cyan-500/50 rounded-2xl flex items-center justify-center overflow-hidden">
              <div className="absolute inset-x-0 h-0.5 bg-rose-500 shadow-[0_0_12px_#f43f5e] animate-bounce" />
              <div className="text-center space-y-1">
                <QrCode className="w-10 h-10 text-cyan-400 mx-auto animate-pulse" />
                <p className="text-xs text-slate-400 font-mono">Align Barcode in viewfinder...</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSimulatedScan}
              className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-xs cursor-pointer"
            >
              Simulate Scan Tag (BC-804921)
            </button>
          </div>
        </div>
      )}

      {/* Creator Mark Footer */}
      <div className="pt-8 text-center">
        <CreatorMark variant="footer" />
      </div>
    </div>
  );
};
