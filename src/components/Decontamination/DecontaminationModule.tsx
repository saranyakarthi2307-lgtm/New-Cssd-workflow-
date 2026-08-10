import React, { useState } from 'react';
import { 
  Sparkles, 
  ShieldAlert, 
  CheckCircle2, 
  Clock, 
  ArrowLeft, 
  Building2, 
  Tag, 
  AlertTriangle, 
  Check, 
  X, 
  Play, 
  Pause, 
  CheckSquare, 
  Thermometer, 
  Droplets, 
  Timer, 
  Search, 
  FileSpreadsheet, 
  Printer, 
  Info, 
  ChevronRight, 
  Zap, 
  Ban, 
  Activity, 
  UserCheck, 
  RefreshCw,
  Droplet,
  Layers,
  Container,
  AlertCircle
} from 'lucide-react';
import { User, ReceivedItem } from '../../types';
import { CreatorMark } from '../Common/CreatorMark';

interface DecontaminationModuleProps {
  user: User;
  onBackToDashboard: () => void;
  receivingQueue?: ReceivedItem[];
  onUpdateQueue?: (queue: ReceivedItem[]) => void;
  onNavigateToModule?: (moduleName: string) => void;
}

export interface DeconLogEntry {
  id: string;
  deconRefId: string;
  receivingRefId: string;
  department: string;
  trayName: string;
  trayId: string;
  method: string;
  equipmentId?: string;
  operator: string;
  startTime: string;
  completionTime?: string;
  status: 'Awaiting Decontamination' | 'In Progress' | 'Cleaning Complete' | 'Hold / Exception';
  exceptions: string[];
  notes?: string;
}

// Default initial queue items if receivingQueue is empty
const INITIAL_SAMPLE_QUEUE: ReceivedItem[] = [
  {
    id: 'rcv-1',
    referenceId: 'RCV-2026-9041',
    department: 'Operating Theatre (OT)',
    trayName: 'Major Surgical Set',
    quantity: 2,
    priority: 'STAT',
    receivedFrom: 'Nurse Sarah (OT OR-02)',
    receivedBy: 'Tech DEC-3029',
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
    status: 'In Decontamination'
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
    receivedBy: 'Tech DEC-3029',
    timestamp: '10:10 AM',
    trayId: 'TRAY-ER-502',
    barcode: 'BC-502110',
    conditions: ['Wet'],
    remarks: 'Pre-treated with enzymatic spray at ER decon station.',
    status: 'Cleaning Complete'
  }
];

const CLEANING_METHODS = [
  {
    id: 'manual',
    name: 'Manual Cleaning',
    description: 'Triple-sink immersion (Soak, Scrub, Critical Water Rinse). Ideal for delicate or lumen instruments.'
  },
  {
    id: 'ultrasonic',
    name: 'Ultrasonic Cleaning',
    description: 'High-frequency cavitation bath (40 kHz) with enzymatic solution for fine joint & serration cleaning.'
  },
  {
    id: 'washer_disinfector',
    name: 'Washer Disinfector',
    description: 'Automated multi-phase wash, thermal disinfection (93°C A0 3000), and hot-air drying.'
  },
  {
    id: 'manual_ultrasonic',
    name: 'Manual + Ultrasonic',
    description: 'Combination manual scrub pre-wash followed by ultrasonic cavitation degassing cycle.'
  },
  {
    id: 'washer_manual_inspect',
    name: 'Washer Disinfector + Manual Inspection',
    description: 'Automated thermal wash with manual channel rinsing and post-wash optical inspection.'
  }
];

const SAFETY_CHECKS = [
  { id: 'ppe', label: 'PPE Verified (Apron, Face Shield, Nitrile Gloves, Fluid-resistant Footwear)', required: true },
  { id: 'sharps', label: 'Sharps Safely Contained / Segregated into Biohazard Sharps Bin', required: true },
  { id: 'soil', label: 'Gross Soil Assessed & Pre-Rinsed / Enzymatic Pre-spray Applied', required: true },
  { id: 'count', label: 'Instrument Count & Tray Contents Cross-Checked against Requisition', required: true },
  { id: 'damaged', label: 'Inspected for Damaged / Fractured / Burred Instruments', required: false },
  { id: 'missing', label: 'Missing Instruments Cross-Referenced with Department Record', required: false },
  { id: 'container', label: 'Appropriate Biohazard Leak-Proof Transport Container Verified', required: true }
];

const EXCEPTION_OPTIONS = [
  'Damaged Instrument',
  'Missing Instrument',
  'Sharps Incident',
  'Excessive Soil',
  'Wrong Tray / Wrong Department',
  'Device Requires IFU Review',
  'Other'
];

export const DecontaminationModule: React.FC<DecontaminationModuleProps> = ({
  user,
  onBackToDashboard,
  receivingQueue: propsReceivingQueue,
  onUpdateQueue
}) => {
  // Shared queue or default queue
  const [localQueue, setLocalQueue] = useState<ReceivedItem[]>(INITIAL_SAMPLE_QUEUE);
  const queue = propsReceivingQueue || localQueue;

  const updateQueueState = (newQueue: ReceivedItem[]) => {
    if (onUpdateQueue) {
      onUpdateQueue(newQueue);
    } else {
      setLocalQueue(newQueue);
    }
  };

  // Selected item state
  const [selectedItemId, setSelectedItemId] = useState<string | null>(queue[0]?.id || null);
  const selectedItem = queue.find(item => item.id === selectedItemId) || queue[0] || null;

  // View state
  const [activeTab, setActiveTab] = useState<'workstation' | 'logs'>('workstation');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [priorityFilter, setPriorityFilter] = useState<string>('ALL');

  // Pre-cleaning Safety Check State for active selected item
  const [completedChecks, setCompletedChecks] = useState<Record<string, boolean>>({
    ppe: true,
    sharps: true,
    soil: true,
    count: true,
    container: true
  });

  // Cleaning Method & Parameters State
  const [selectedMethod, setSelectedMethod] = useState<string>('Washer Disinfector');
  const [detergent, setDetergent] = useState<string>('Multi-Enzymatic Quad-Detergent (pH 7.5)');
  const [concentration, setConcentration] = useState<string>('1:128 (8 mL/L / 0.8% v/v)');
  const [waterTemp, setWaterTemp] = useState<string>('45°C (113°F)');
  const [cleaningTime, setCleaningTime] = useState<string>('15 Minutes Cycle');
  const [ultrasonicCycle, setUltrasonicCycle] = useState<string>('40 kHz Degas (5 min) + Cavitation (10 min)');
  const [washerId, setWasherId] = useState<string>('WD-01 (Getinge Turbo)');
  const [operatorName, setOperatorName] = useState<string>(`${user.name} (${user.employeeId})`);

  // Active Timer / Cycle Status
  const [deconStatus, setDeconStatus] = useState<'Awaiting' | 'In Progress' | 'Cleaning Complete' | 'Hold / Exception'>('Awaiting');
  const [isTimerPaused, setIsTimerPaused] = useState<boolean>(false);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);

  // Exceptions / Incident State
  const [selectedExceptions, setSelectedExceptions] = useState<string[]>([]);
  const [exceptionNotes, setExceptionNotes] = useState<string>('');

  // Local Activity Logs
  const [deconLogs, setDeconLogs] = useState<DeconLogEntry[]>([
    {
      id: 'log-1',
      deconRefId: 'DEC-2026-8801',
      receivingRefId: 'RCV-2026-9038',
      department: 'Emergency',
      trayName: 'Trauma Requisition Set',
      trayId: 'TRAY-ER-502',
      method: 'Washer Disinfector',
      equipmentId: 'WD-02 (Steelco)',
      operator: 'Tech DEC-3029',
      startTime: '10:15 AM',
      completionTime: '10:55 AM',
      status: 'Cleaning Complete',
      exceptions: [],
      notes: 'Passed thermal disinfection cycle A0 3000.'
    },
    {
      id: 'log-2',
      deconRefId: 'DEC-2026-8800',
      receivingRefId: 'RCV-2026-9035',
      department: 'Cardiology',
      trayName: 'Cardiac Procedure Set',
      trayId: 'TRAY-CARD-102',
      method: 'Manual + Ultrasonic',
      equipmentId: 'US-01 (Bandelin)',
      operator: 'Tech DEC-3029',
      startTime: '09:30 AM',
      completionTime: '10:05 AM',
      status: 'Cleaning Complete',
      exceptions: ['Missing Instrument'],
      notes: 'Micro-scissors missing on tray receipt. Supervisor notified.'
    }
  ]);

  // Handle select item from queue
  const handleSelectItem = (item: ReceivedItem) => {
    setSelectedItemId(item.id);
    setActiveTab('workstation');
    setElapsedSeconds(0);
    setIsTimerPaused(false);
    setSelectedExceptions([]);
    setExceptionNotes('');

    // Set initial decon status based on item status
    if (item.status === 'In Decontamination') {
      setDeconStatus('In Progress');
    } else if (item.status === 'Cleaning Complete') {
      setDeconStatus('Cleaning Complete');
    } else if (item.status === 'Hold / Exception') {
      setDeconStatus('Hold / Exception');
    } else {
      setDeconStatus('Awaiting');
    }
  };

  // Toggle safety check
  const toggleSafetyCheck = (checkId: string) => {
    setCompletedChecks(prev => ({
      ...prev,
      [checkId]: !prev[checkId]
    }));
  };

  // Mandatory safety checks pass validation
  const mandatoryChecksPassed = SAFETY_CHECKS.filter(c => c.required).every(c => completedChecks[c.id]);

  // Toggle Exception Option
  const toggleException = (exp: string) => {
    setSelectedExceptions(prev => 
      prev.includes(exp) ? prev.filter(e => e !== exp) : [...prev, exp]
    );
  };

  // Start Decontamination Cycle
  const handleStartDecon = () => {
    if (!mandatoryChecksPassed) {
      alert('Mandatory safety checks must be completed before starting decontamination.');
      return;
    }

    if (!selectedItem) return;

    setDeconStatus('In Progress');
    setIsTimerPaused(false);

    // Update item status in queue
    const updated = queue.map(i => {
      if (i.id === selectedItem.id) {
        return {
          ...i,
          status: 'In Decontamination' as const,
          deconDetails: {
            deconRefId: `DEC-2026-${Math.floor(8800 + Math.random() * 1000)}`,
            method: selectedMethod,
            detergent,
            concentration,
            waterTemp,
            cleaningTime,
            washerId,
            ultrasonicCycle,
            operator: user.name,
            startTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            safetyChecksPassed: true,
            deconStatus: 'In Progress' as const
          }
        };
      }
      return i;
    });

    updateQueueState(updated);
  };

  // Complete Decontamination Cycle
  const handleCompleteDecon = () => {
    if (!selectedItem) return;

    const hasSeriousException = selectedExceptions.length > 0;
    const finalStatus = hasSeriousException ? 'Hold / Exception' : 'Cleaning Complete';
    const completionTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const deconRefId = selectedItem.deconDetails?.deconRefId || `DEC-2026-${Math.floor(8800 + Math.random() * 1000)}`;

    setDeconStatus(finalStatus);

    // Update item in Queue
    const updated = queue.map(i => {
      if (i.id === selectedItem.id) {
        return {
          ...i,
          status: finalStatus as any,
          deconDetails: {
            deconRefId,
            method: selectedMethod,
            detergent,
            concentration,
            waterTemp,
            cleaningTime,
            washerId,
            ultrasonicCycle,
            operator: user.name,
            startTime: i.deconDetails?.startTime || '11:30 AM',
            completionTime,
            safetyChecksPassed: mandatoryChecksPassed,
            exceptions: selectedExceptions,
            exceptionNotes: exceptionNotes.trim() || undefined,
            deconStatus: finalStatus as any
          }
        };
      }
      return i;
    });

    updateQueueState(updated);

    // Add to activity log
    const newLogEntry: DeconLogEntry = {
      id: `log-${Date.now()}`,
      deconRefId,
      receivingRefId: selectedItem.referenceId,
      department: selectedItem.department,
      trayName: selectedItem.trayName,
      trayId: selectedItem.trayId,
      method: selectedMethod,
      equipmentId: washerId,
      operator: user.name,
      startTime: selectedItem.deconDetails?.startTime || '11:30 AM',
      completionTime,
      status: finalStatus as any,
      exceptions: selectedExceptions,
      notes: exceptionNotes.trim() || undefined
    };

    setDeconLogs([newLogEntry, ...deconLogs]);
  };

  // Place on Hold / Exception
  const handlePlaceOnHold = () => {
    if (!selectedItem) return;

    const deconRefId = selectedItem.deconDetails?.deconRefId || `DEC-2026-${Math.floor(8800 + Math.random() * 1000)}`;
    setDeconStatus('Hold / Exception');

    const updated = queue.map(i => {
      if (i.id === selectedItem.id) {
        return {
          ...i,
          status: 'Hold / Exception' as const,
          deconDetails: {
            deconRefId,
            method: selectedMethod,
            operator: user.name,
            safetyChecksPassed: mandatoryChecksPassed,
            exceptions: selectedExceptions.length > 0 ? selectedExceptions : ['Placed on Hold'],
            exceptionNotes: exceptionNotes.trim() || 'Flagged by technician for supervisor review.',
            deconStatus: 'Hold / Exception' as const
          }
        };
      }
      return i;
    });

    updateQueueState(updated);
  };

  // Filter queue items
  const filteredQueue = queue.filter(item => {
    const query = searchQuery.toLowerCase();
    const matchesSearch = 
      item.referenceId.toLowerCase().includes(query) ||
      item.trayName.toLowerCase().includes(query) ||
      item.department.toLowerCase().includes(query) ||
      item.trayId.toLowerCase().includes(query);

    const matchesPriority = priorityFilter === 'ALL' || item.priority === priorityFilter;

    return matchesSearch && matchesPriority;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fade-in relative pb-12">
      {/* 1. DECONTAMINATION HEADER */}
      <div className="relative overflow-hidden bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-500 via-cyan-400 to-blue-600" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={onBackToDashboard}
                id="decon-back-dashboard-btn"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-300 text-xs font-medium transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Dashboard
              </button>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-semibold">
                <Droplets className="w-3.5 h-3.5" /> Cleaning & Decontamination Bay
              </span>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700">
                <Clock className="w-3 h-3 text-cyan-400" /> {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
              Cleaning / <span className="text-teal-400">Decontamination</span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
              Contaminated Instrument Decontamination & Cleaning Workstation • Process incoming sets from Receiving into washer-disinfectors, ultrasonic baths, or manual triple-sink lines.
            </p>
          </div>

          {/* Room Environment & Technician Badge */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 shrink-0">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-emerald-400">
                <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
                <span>Room Status: Negative Pressure Active (-2.5 Pa)</span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono">
                Air Changes: <strong>12/hr</strong> • Pass-Through Door: <strong className="text-cyan-300">Locked</strong>
              </p>
            </div>

            <div className="hidden sm:block w-px h-8 bg-slate-800" />

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-500/30 text-teal-300 flex items-center justify-center font-bold text-sm font-mono">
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
                ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40 shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }
            `}
          >
            <Droplets className="w-4 h-4 text-teal-400" />
            <span>Decontamination Workstation</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('logs')}
            className={`
              px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer
              ${activeTab === 'logs'
                ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40 shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }
            `}
          >
            <FileSpreadsheet className="w-4 h-4 text-cyan-400" />
            <span>Cleaning Activity Log ({deconLogs.length})</span>
          </button>
        </div>

        <div className="text-[11px] text-slate-400 font-mono hidden md:flex items-center gap-2">
          <Info className="w-3.5 h-3.5 text-teal-400" />
          <span>Handoff: Complete Cleaning → Inspection & Assembly</span>
        </div>
      </div>

      {activeTab === 'workstation' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* 2. INCOMING DECONTAMINATION QUEUE (4 COLS) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                    <Container className="w-5 h-5 text-teal-400" />
                    <span>Incoming Decon Queue</span>
                  </h3>
                  <p className="text-xs text-slate-400">Received items awaiting decontamination</p>
                </div>

                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-teal-500/10 text-teal-300 border border-teal-500/20">
                  {queue.length} Loads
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
                    className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-xl py-2 px-3 pl-9 text-xs text-slate-200 placeholder-slate-500"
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
                          ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40'
                          : 'bg-slate-950 text-slate-400 border border-slate-800'
                        }
                      `}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Queue List Cards */}
              <div className="space-y-3 max-h-[640px] overflow-y-auto pr-1">
                {filteredQueue.length > 0 ? (
                  filteredQueue.map((item) => {
                    const isSelected = selectedItem?.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectItem(item)}
                        id={`decon-item-${item.id}`}
                        className={`
                          w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer space-y-2.5 touch-manipulation
                          ${isSelected
                            ? 'bg-teal-950/30 border-teal-500/70 shadow-lg shadow-teal-950/40 ring-1 ring-teal-500/40'
                            : 'bg-slate-950/80 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'
                          }
                        `}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-xs font-mono font-extrabold text-cyan-400 block">
                              {item.referenceId}
                            </span>
                            <h4 className="text-xs font-bold text-slate-100 group-hover:text-teal-300 leading-snug">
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
                              : 'bg-teal-500/10 text-teal-300 border-teal-500/30'
                            }
                          `}>
                            {item.priority}
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-1 border-t border-slate-800/80">
                          <span>Tray: {item.trayId}</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-slate-500" /> {item.timestamp}
                          </span>
                        </div>

                        {/* Status badge */}
                        <div className="flex items-center justify-between gap-2 pt-1">
                          <span className={`
                            px-2 py-0.5 rounded text-[10px] font-mono font-semibold border
                            ${item.status === 'In Decontamination'
                              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                              : item.status === 'Cleaning Complete'
                              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                              : item.status === 'Hold / Exception'
                              ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                              : 'bg-slate-800 text-slate-300 border-slate-700'
                            }
                          `}>
                            {item.status}
                          </span>

                          <span className="text-[10px] text-cyan-400 font-mono flex items-center gap-1">
                            View Tray <ChevronRight className="w-3 h-3" />
                          </span>
                        </div>
                      </button>
                    );
                  })
                ) : (
                  <div className="p-6 text-center text-xs text-slate-400 bg-slate-950/60 rounded-2xl border border-slate-800">
                    No received items match filter. Add new tray in Receiving module to populate queue.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 3. WORKSTATION VIEW FOR SELECTED LOAD (8 COLS) */}
          <div className="lg:col-span-8 space-y-6">
            {selectedItem ? (
              <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-6">
                
                {/* LOAD TRACEABILITY BANNER */}
                <div className="bg-slate-950 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-mono font-bold">
                          RECEIVING REF: {selectedItem.referenceId}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 text-xs font-mono">
                          TRAY ID: {selectedItem.trayId}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-xs font-bold border ${
                          selectedItem.priority === 'STAT' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-teal-500/20 text-teal-300 border-teal-500/40'
                        }`}>
                          {selectedItem.priority}
                        </span>
                      </div>
                      <h2 className="text-lg sm:text-xl font-extrabold text-slate-100 mt-2">
                        {selectedItem.trayName}
                      </h2>
                    </div>

                    {/* Status Badge */}
                    <div className="self-start sm:self-auto text-right">
                      <span className="text-[10px] text-slate-400 font-mono block">WORKSTATION STATUS:</span>
                      <span className={`
                        inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold border mt-0.5
                        ${deconStatus === 'In Progress'
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 animate-pulse'
                          : deconStatus === 'Cleaning Complete'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                          : deconStatus === 'Hold / Exception'
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/50'
                          : 'bg-slate-800 text-slate-300 border-slate-700'
                        }
                      `}>
                        {deconStatus === 'In Progress' && <Activity className="w-3.5 h-3.5 text-amber-400 animate-spin" />}
                        {deconStatus === 'Cleaning Complete' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                        {deconStatus === 'Hold / Exception' && <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />}
                        <span>{deconStatus}</span>
                      </span>
                    </div>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/80">
                      <span className="text-slate-500 block text-[10px]">Source Dept:</span>
                      <span className="text-slate-200 font-bold">{selectedItem.department}</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/80">
                      <span className="text-slate-500 block text-[10px]">Quantity:</span>
                      <span className="text-slate-200 font-bold">{selectedItem.quantity} Tray(s)</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/80">
                      <span className="text-slate-500 block text-[10px]">Received From:</span>
                      <span className="text-slate-200 truncate block">{selectedItem.receivedFrom}</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/80">
                      <span className="text-slate-500 block text-[10px]">Received By:</span>
                      <span className="text-slate-200 truncate block">{selectedItem.receivedBy} ({selectedItem.timestamp})</span>
                    </div>
                  </div>

                  {/* Receiving Condition & Remarks */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs pt-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-slate-400 font-mono text-[11px]">Receiving Flags:</span>
                      {selectedItem.conditions.map((c, idx) => (
                        <span key={idx} className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                          c === 'Intact' ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20' : 'bg-rose-500/10 text-rose-300 border-rose-500/20'
                        }`}>
                          {c}
                        </span>
                      ))}
                    </div>

                    {selectedItem.remarks && (
                      <p className="text-[11px] text-slate-400 italic">
                        "{selectedItem.remarks}"
                      </p>
                    )}
                  </div>
                </div>

                {/* 4. PRE-CLEANING SAFETY CHECK */}
                <div className="space-y-3 pt-2 border-t border-slate-800">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                      <CheckSquare className="w-4 h-4 text-teal-400" />
                      <span>1. Pre-Cleaning Safety Verification Check <span className="text-rose-400">*</span></span>
                    </h3>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                      mandatoryChecksPassed ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                    }`}>
                      {mandatoryChecksPassed ? 'Safety Cleared' : 'Mandatory Checks Pending'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {SAFETY_CHECKS.map((check) => {
                      const isChecked = !!completedChecks[check.id];
                      return (
                        <button
                          key={check.id}
                          type="button"
                          onClick={() => toggleSafetyCheck(check.id)}
                          className={`
                            p-3 rounded-2xl border text-left flex items-start gap-3 transition-all cursor-pointer touch-manipulation
                            ${isChecked
                              ? 'bg-emerald-950/20 border-emerald-500/40 text-slate-200'
                              : check.required
                              ? 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-400'
                              : 'bg-slate-950/60 border-slate-800/80 text-slate-400'
                            }
                          `}
                        >
                          <div className={`
                            w-5 h-5 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition-colors
                            ${isChecked
                              ? 'bg-emerald-500 border-emerald-400 text-slate-950 font-bold'
                              : 'bg-slate-900 border-slate-700'
                            }
                          `}>
                            {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <div className="space-y-0.5">
                            <p className="text-xs font-semibold leading-snug">
                              {check.label}
                            </p>
                            {check.required && (
                              <span className="text-[9px] font-mono text-amber-400 uppercase block">
                                Mandatory Safety Step
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 5. CLEANING METHOD SELECTION */}
                <div className="space-y-3 pt-2 border-t border-slate-800">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                      <Droplet className="w-4 h-4 text-cyan-400" />
                      <span>2. Select Cleaning Method <span className="text-rose-400">*</span></span>
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {CLEANING_METHODS.map((method) => {
                      const isSelected = selectedMethod === method.name;
                      return (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setSelectedMethod(method.name)}
                          className={`
                            p-3 rounded-2xl border text-left transition-all cursor-pointer touch-manipulation space-y-1
                            ${isSelected
                              ? 'bg-teal-500/20 border-teal-500/60 text-teal-200 shadow-md ring-1 ring-teal-500/30'
                              : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                            }
                          `}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold">{method.name}</span>
                            {isSelected && <Check className="w-4 h-4 text-teal-400" />}
                          </div>
                          <p className="text-[10px] text-slate-400 leading-relaxed">
                            {method.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {/* IFU Reminder */}
                  <p className="text-[11px] text-slate-400 bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex items-center gap-2 font-mono">
                    <Info className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>Follow device manufacturer's IFU and hospital-approved CSSD SOP for cleaning method selection.</span>
                  </p>
                </div>

                {/* 6. CLEANING PARAMETERS */}
                <div className="space-y-4 pt-2 border-t border-slate-800">
                  <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                    3. Process Parameters & Equipment
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Detergent */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300">
                        Cleaning Solution / Detergent
                      </label>
                      <select
                        value={detergent}
                        onChange={(e) => setDetergent(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-xl py-2.5 px-3 text-xs text-slate-200"
                      >
                        <option value="Multi-Enzymatic Quad-Detergent (pH 7.5)">Multi-Enzymatic Quad-Detergent (pH 7.5)</option>
                        <option value="Neutral pH Surfactant Cleaner">Neutral pH Surfactant Cleaner</option>
                        <option value="Alkaline Cleaner (pH 10.5)">Alkaline Cleaner (pH 10.5)</option>
                        <option value="Instrument Lubricant / Milk Solution">Instrument Lubricant / Milk Solution</option>
                      </select>
                    </div>

                    {/* Concentration */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300">
                        Detergent Concentration
                      </label>
                      <input
                        type="text"
                        value={concentration}
                        onChange={(e) => setConcentration(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-xl py-2.5 px-3 text-xs text-slate-200 font-mono"
                      />
                    </div>

                    {/* Water Temp */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
                        <Thermometer className="w-3.5 h-3.5 text-rose-400" />
                        <span>Water Temperature</span>
                      </label>
                      <input
                        type="text"
                        value={waterTemp}
                        onChange={(e) => setWaterTemp(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-xl py-2.5 px-3 text-xs text-slate-200 font-mono"
                      />
                    </div>

                    {/* Cleaning Time */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
                        <Timer className="w-3.5 h-3.5 text-teal-400" />
                        <span>Exposure / Cleaning Time</span>
                      </label>
                      <input
                        type="text"
                        value={cleaningTime}
                        onChange={(e) => setCleaningTime(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-xl py-2.5 px-3 text-xs text-slate-200 font-mono"
                      />
                    </div>

                    {/* Ultrasonic Cycle */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300">
                        Ultrasonic Cycle (if applicable)
                      </label>
                      <input
                        type="text"
                        value={ultrasonicCycle}
                        onChange={(e) => setUltrasonicCycle(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-xl py-2.5 px-3 text-xs text-slate-200 font-mono"
                      />
                    </div>

                    {/* Washer ID */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300">
                        Washer / Disinfector Unit ID
                      </label>
                      <select
                        value={washerId}
                        onChange={(e) => setWasherId(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-xl py-2.5 px-3 text-xs text-slate-200 font-mono"
                      >
                        <option value="WD-01 (Getinge Turbo)">WD-01 (Getinge Turbo)</option>
                        <option value="WD-02 (Steelco Thermal)">WD-02 (Steelco Thermal)</option>
                        <option value="WD-03 (Miele Professional)">WD-03 (Miele Professional)</option>
                        <option value="Manual Sink Line #01">Manual Sink Line #01</option>
                        <option value="Manual Sink Line #02">Manual Sink Line #02</option>
                        <option value="US-01 (Bandelin Ultrasonic)">US-01 (Bandelin Ultrasonic)</option>
                      </select>
                    </div>
                  </div>

                  <p className="text-[10px] text-slate-500 font-mono">
                    * Parameters depend on local policy. Follow hospital-approved SOP and device manufacturer's IFU.
                  </p>
                </div>

                {/* 8. EXCEPTIONS / SAFETY INCIDENTS */}
                <div className="space-y-3 pt-2 border-t border-slate-800">
                  <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-400" />
                    <span>4. Record Cleaning Exceptions / Incidents</span>
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {EXCEPTION_OPTIONS.map((exp) => {
                      const isSelected = selectedExceptions.includes(exp);
                      return (
                        <button
                          key={exp}
                          type="button"
                          onClick={() => toggleException(exp)}
                          className={`
                            px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border flex items-center gap-1.5 cursor-pointer touch-manipulation
                            ${isSelected
                              ? 'bg-rose-500/20 text-rose-300 border-rose-500/50 font-bold'
                              : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
                            }
                          `}
                        >
                          <span>{exp}</span>
                          {isSelected && <Check className="w-3.5 h-3.5" />}
                        </button>
                      );
                    })}
                  </div>

                  {selectedExceptions.length > 0 && (
                    <div className="p-3 bg-rose-950/30 border border-rose-500/40 rounded-2xl space-y-2 animate-fade-in">
                      <div className="flex items-center gap-2 text-xs font-bold text-rose-300">
                        <ShieldAlert className="w-4 h-4" />
                        <span>Warning: Serious Exception Flagged</span>
                      </div>
                      <p className="text-xs text-slate-300">
                        Submitting with exceptions will automatically flag this load as <strong>Hold / Exception</strong> for supervisor audit.
                      </p>
                    </div>
                  )}

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300">
                      Exception / Cleaning Notes
                    </label>
                    <textarea
                      rows={2}
                      value={exceptionNotes}
                      onChange={(e) => setExceptionNotes(e.target.value)}
                      placeholder="e.g. Scissor hinge rusted, lumen required extra syringe flush, pin hole in box gasket..."
                      className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-xl p-3 text-xs text-slate-200 placeholder-slate-500"
                    />
                  </div>
                </div>

                {/* 7. CLEANING PROCESS ACTIONS & STATUS WORKFLOW */}
                <div className="pt-4 border-t border-slate-800 space-y-4">
                  {/* Status Progress Stepper */}
                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 font-mono uppercase block mb-2">Process Lifecycle Stepper:</span>
                    <div className="grid grid-cols-4 gap-2 text-center text-xs font-mono font-bold">
                      <div className={`p-2 rounded-xl border ${
                        deconStatus === 'Awaiting' ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50' : 'bg-slate-900 text-slate-500 border-slate-800'
                      }`}>
                        1. Awaiting
                      </div>
                      <div className={`p-2 rounded-xl border ${
                        deconStatus === 'In Progress' ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 animate-pulse' : 'bg-slate-900 text-slate-500 border-slate-800'
                      }`}>
                        2. In Progress
                      </div>
                      <div className={`p-2 rounded-xl border ${
                        deconStatus === 'Hold / Exception' ? 'bg-rose-500/20 text-rose-300 border-rose-500/50' : 'bg-slate-900 text-slate-500 border-slate-800'
                      }`}>
                        3. Hold / Exception
                      </div>
                      <div className={`p-2 rounded-xl border ${
                        deconStatus === 'Cleaning Complete' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50' : 'bg-slate-900 text-slate-500 border-slate-800'
                      }`}>
                        4. Ready for Inspection
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {deconStatus === 'Awaiting' ? (
                      <button
                        type="button"
                        onClick={handleStartDecon}
                        id="start-decon-btn"
                        disabled={!mandatoryChecksPassed}
                        className={`
                          sm:col-span-2 py-3.5 px-5 rounded-2xl font-black text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2 shadow-xl transition-all cursor-pointer touch-manipulation
                          ${mandatoryChecksPassed
                            ? 'bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-600 hover:from-teal-400 hover:to-blue-500 text-slate-950 shadow-teal-950/50'
                            : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
                          }
                        `}
                      >
                        <Play className="w-4 h-4 fill-current" />
                        <span>START DECONTAMINATION CYCLE</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleCompleteDecon}
                        id="complete-decon-btn"
                        className="sm:col-span-2 py-3.5 px-5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs sm:text-sm tracking-wide rounded-2xl shadow-xl shadow-emerald-950/50 flex items-center justify-center gap-2 cursor-pointer touch-manipulation"
                      >
                        <CheckCircle2 className="w-5 h-5 text-slate-950" />
                        <span>COMPLETE CLEANING & HANDOFF</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handlePlaceOnHold}
                      id="hold-decon-btn"
                      className="py-3.5 px-4 bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/40 font-bold text-xs rounded-2xl flex items-center justify-center gap-2 cursor-pointer touch-manipulation"
                    >
                      <ShieldAlert className="w-4 h-4 text-rose-400" />
                      <span>PLACE ON HOLD / EXCEPTION</span>
                    </button>
                  </div>

                  {/* 11. HANDOFF NOTICE TO NEXT STAGE */}
                  {deconStatus === 'Cleaning Complete' && (
                    <div className="bg-emerald-950/40 border border-emerald-500/50 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 animate-fade-in">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-emerald-500/20 text-emerald-300 rounded-xl border border-emerald-500/40">
                          <Sparkles className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-emerald-200 uppercase tracking-wide">
                            HANDOFF READY: Inspection & Assembly
                          </p>
                          <p className="text-xs text-emerald-300/80">
                            Ref <strong>{selectedItem.referenceId}</strong> has passed decontamination and is queued for cleanroom inspection.
                          </p>
                        </div>
                      </div>

                      <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500 text-slate-950 shrink-0">
                        Ready for Inspection
                      </span>
                    </div>
                  )}
                </div>

              </div>
            ) : (
              <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-8 text-center space-y-4">
                <Droplets className="w-12 h-12 text-teal-400 mx-auto animate-bounce" />
                <h3 className="text-lg font-bold text-slate-200">Select a Load from Queue</h3>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  Tap any receiving tray record in the left queue to open its decontamination workstation view.
                </p>
              </div>
            )}
          </div>

        </div>
      ) : (
        /* 9. CLEANING ACTIVITY LOG TAB */
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-teal-400" />
                <span>Decontamination Activity & Audit Log</span>
              </h3>
              <p className="text-xs text-slate-400">Complete historical record of processed decontamination batches</p>
            </div>

            <button
              type="button"
              onClick={() => alert('Exporting Decontamination Audit Log to CSV/PDF...')}
              className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" /> Export Log
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Decon Ref ID</th>
                  <th className="py-3 px-4">Receiving Ref</th>
                  <th className="py-3 px-4">Tray / Set</th>
                  <th className="py-3 px-4">Department</th>
                  <th className="py-3 px-4">Method & Equipment</th>
                  <th className="py-3 px-4">Operator</th>
                  <th className="py-3 px-4">Start / End</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {deconLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-teal-400">{log.deconRefId}</td>
                    <td className="py-3 px-4 font-mono font-bold text-cyan-300">{log.receivingRefId}</td>
                    <td className="py-3 px-4 font-bold text-slate-200">{log.trayName}</td>
                    <td className="py-3 px-4 text-slate-300">{log.department}</td>
                    <td className="py-3 px-4 font-mono text-slate-300">
                      <div>{log.method}</div>
                      <span className="text-[10px] text-slate-500">{log.equipmentId}</span>
                    </td>
                    <td className="py-3 px-4 text-slate-300">{log.operator}</td>
                    <td className="py-3 px-4 font-mono text-slate-400">
                      {log.startTime} {log.completionTime ? `→ ${log.completionTime}` : ''}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${
                        log.status === 'Cleaning Complete'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : log.status === 'Hold / Exception'
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                          : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                      }`}>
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
      <div className="pt-8 text-center">
        <CreatorMark variant="footer" />
      </div>
    </div>
  );
};
