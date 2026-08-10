import React, { useState } from 'react';
import { 
  CheckCircle2, 
  ShieldAlert, 
  Clock, 
  ArrowLeft, 
  Building2, 
  Tag, 
  AlertTriangle, 
  Check, 
  X, 
  CheckSquare, 
  Search, 
  FileSpreadsheet, 
  Printer, 
  Info, 
  ChevronRight, 
  Activity, 
  UserCheck, 
  RotateCcw,
  PackageCheck,
  Eye,
  Scissors,
  Wrench,
  AlertCircle,
  Plus,
  Trash2,
  Container,
  Sparkles,
  Layers,
  HelpCircle,
  FileCheck
} from 'lucide-react';
import { User, ReceivedItem } from '../../types';
import { CreatorMark } from '../Common/CreatorMark';

interface InspectionAssemblyModuleProps {
  user: User;
  onBackToDashboard: () => void;
  receivingQueue?: ReceivedItem[];
  onUpdateQueue?: (queue: ReceivedItem[]) => void;
}

export interface InspectionLogEntry {
  id: string;
  inspectionRefId: string;
  receivingRefId: string;
  department: string;
  trayName: string;
  trayId: string;
  technician: string;
  inspectionResult: 'PASS' | 'HOLD / EXCEPTION' | 'REJECTED';
  assemblyResult: 'COMPLETE' | 'INCOMPLETE' | 'FAILED';
  missingSummary: string;
  damagedSummary: string;
  timestamp: string;
  finalStatus: 'Ready for Packaging' | 'HOLD — Inspection Exception' | 'Returned to Decon';
}

interface SetInstrumentItem {
  id: string;
  name: string;
  expectedQty: number;
  status: 'Present' | 'Missing' | 'Damaged' | 'Replaced';
  notes?: string;
}

// Preset instrument lists for various sets
const PRESET_INSTRUMENTS: Record<string, string[]> = {
  'Major Surgical Set': [
    'Artery Forceps (Halsted Mosquito 12.5cm)',
    'Kelly Forceps (Curved 14cm)',
    'Crile Forceps (Straight 14cm)',
    'Mayo Scissors (Straight 17cm)',
    'Metzenbaum Scissors (Curved 18cm)',
    'Needle Holder (Mayo-Hegar 18cm)',
    'Tissue Forceps (Adson 1x2 Teeth 12cm)',
    'Dressing Forceps (Standard 16cm)',
    'Senn Miller Retractor (Double-ended)',
    'Army-Navy Retractor Pair',
    'Towel Clamps (Backhaus 11cm)',
    'Scalpel Handle (#3 & #4)'
  ],
  'Orthopedic Power Tool Set': [
    'Bone Saw Handpiece (Dual Trigger)',
    'Sagittal Saw Blade Attachment',
    'Reamer Driver Module',
    'Bone Holding Forceps (Self-Centering)',
    'Hohmann Retractor (Narrow 18mm)',
    'Liston Bone Cutting Forceps',
    'Stille-Luer Bone Curette',
    'Orthopedic Mallet (Stainless 400g)',
    'Depth Gauge Measure'
  ],
  'Central Line Set': [
    'Vessel Dilator Set (6Fr - 12Fr)',
    'Introductory Needle (18G)',
    'J-Tip Guidewire (0.032 in)',
    'Gauze Hemostat Forceps',
    'Iris Scissors (Straight 11.5cm)',
    'Adson Smooth Forceps',
    'Needle Driver (Crile-Wood)'
  ],
  'Trauma Requisition Set': [
    'Laparotomy Sponge Forceps',
    'Babcock Tissue Forceps (16cm)',
    'Allis Tissue Forceps (15cm)',
    'DeBakey Cardiovascular Forceps',
    'Balfour Abdominal Retractor',
    'Suction Tube (Yankauer)',
    'Mayo Scissors (Heavy Curved)'
  ]
};

const DEFAULT_SET_INSTRUMENTS = [
  'Artery Forceps (Standard)',
  'Mosquito Forceps (Curved)',
  'Kelly Forceps (Straight)',
  'Mayo Scissors (Straight)',
  'Metzenbaum Scissors (Curved)',
  'Needle Holder (Mayo-Hegar)',
  'Tissue Forceps (Adson)',
  'Dressing Forceps',
  'Retractor (Senn / Army-Navy)',
  'Towel Clamps (Backhaus)'
];

const INSPECTION_CHECKLIST_ITEMS = [
  { id: 'clean', label: 'Instruments visually clean (no organic soil, stain, or blood residue)', required: true },
  { id: 'soil', label: 'No visible soil, bioburden or bio-film in serrations / box locks', required: true },
  { id: 'rust', label: 'No rust, pitting, oxidation or corrosion detected', required: true },
  { id: 'cracks', label: 'No cracks, fractures, or stress fatigue on joints / shanks', required: true },
  { id: 'burrs', label: 'No burrs, nicks, or unwanted sharp edges on non-cutting jaws', required: true },
  { id: 'hinges', label: 'Hinges, joints & pins move freely without stiffness or grit', required: true },
  { id: 'ratchets', label: 'Ratchets interlock cleanly & hold tension correctly across all teeth', required: true },
  { id: 'boxlocks', label: 'Box locks fit snugly without excessive lateral play', required: true },
  { id: 'cutting', label: 'Cutting edges sharp, aligned & free of microscopic gaps / chips', required: true },
  { id: 'lumen', label: 'Lumen / cannulated passageways flush-tested & unobstructed', required: false },
  { id: 'insulation', label: 'Electrosurgical insulation coat intact (no pinholes or tears)', required: false },
  { id: 'count_check', label: 'Instrument count & specification match set requisition list', required: true }
];

const FUNCTIONAL_TESTS = [
  { id: 'f_ratchet', label: 'Ratchet Tension & Engagement Tested (Locks on 1st, 2nd, 3rd tooth without slipping)' },
  { id: 'f_joint', label: 'Joint Smoothness Tested (Full range of motion without grinding or friction)' },
  { id: 'f_cutting', label: 'Cutting Edge Alignment Tested (Clean scissor cut through latex / tissue substitute)' },
  { id: 'f_boxlock', label: 'Box Lock Lateral Play Checked (No loose wobble or binding under pressure)' },
  { id: 'f_lumen', label: 'Lumen Patency & Flush Verified (Unobstructed fluid / air flow)' },
  { id: 'f_insulation', label: 'Insulation Continuity Checked (High-voltage spark leak tested if laparoscopic)' }
];

const ASSEMBLY_VERIFICATION_STEPS = [
  { id: 'av_count', label: 'Verified total instrument count matches expected tray sheet', required: true },
  { id: 'av_contents', label: 'Verified exact model, size, and jaw pattern for each instrument', required: true },
  { id: 'av_orientation', label: 'Instruments oriented in same direction on tray rack / mesh basket', required: true },
  { id: 'av_hinged', label: 'Hinged instruments unlatched / open on 1st ratchet tooth for sterilant penetration', required: true },
  { id: 'av_arrangement', label: 'Heavy instruments placed on tray bottom; delicate instruments on top', required: true },
  { id: 'av_delicate', label: 'Delicate / micro tips protected with silicon tip protectors / matting', required: true },
  { id: 'av_weight', label: 'Set total weight complies with hospital max weight limit (≤ 11.3 kg / 25 lbs)', required: true }
];

const EXCEPTION_CATEGORIES = [
  'Missing Instrument',
  'Damaged / Fractured Instrument',
  'Instrument Requires Repair',
  'Instrument Requires Lubrication',
  'Instrument Requires Special Handling',
  'Wrong Instrument in Set',
  'Residual Soil / Staining (Failed Clean)',
  'Other'
];

// Initial mock queue of cleaned items
const INITIAL_CLEANED_QUEUE: ReceivedItem[] = [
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
    status: 'Cleaning Complete',
    deconDetails: {
      deconRefId: 'DEC-2026-8804',
      method: 'Washer Disinfector',
      washerId: 'WD-01 (Getinge Turbo)',
      operator: 'Tech DEC-3029',
      startTime: '11:50 AM',
      completionTime: '12:25 PM',
      safetyChecksPassed: true,
      deconStatus: 'Cleaning Complete'
    }
  },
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
    status: 'Cleaning Complete',
    deconDetails: {
      deconRefId: 'DEC-2026-8801',
      method: 'Washer Disinfector',
      washerId: 'WD-02 (Steelco Thermal)',
      operator: 'Tech DEC-3029',
      startTime: '10:15 AM',
      completionTime: '10:55 AM',
      safetyChecksPassed: true,
      deconStatus: 'Cleaning Complete'
    }
  },
  {
    id: 'rcv-2',
    referenceId: 'RCV-2026-9040',
    department: 'Orthopaedics',
    trayName: 'Orthopedic Power Tool Set',
    quantity: 1,
    priority: 'Urgent',
    receivedFrom: 'Tech James (Ortho)',
    receivedBy: 'Tech RCV-104',
    timestamp: '11:15 AM',
    trayId: 'TRAY-ORTH-201',
    barcode: 'BC-201884',
    conditions: ['Intact'],
    remarks: 'Power saws detached and verified.',
    status: 'Cleaning Complete',
    deconDetails: {
      deconRefId: 'DEC-2026-8803',
      method: 'Manual + Ultrasonic',
      washerId: 'US-01 (Bandelin)',
      operator: 'Tech DEC-3029',
      startTime: '11:20 AM',
      completionTime: '11:55 AM',
      safetyChecksPassed: true,
      deconStatus: 'Cleaning Complete'
    }
  }
];

export const InspectionAssemblyModule: React.FC<InspectionAssemblyModuleProps> = ({
  user,
  onBackToDashboard,
  receivingQueue: propsQueue,
  onUpdateQueue
}) => {
  // Shared queue or default queue
  const [localQueue, setLocalQueue] = useState<ReceivedItem[]>(INITIAL_CLEANED_QUEUE);
  
  // Cleaned items available for inspection
  const queue = propsQueue || localQueue;

  const updateQueueState = (newQueue: ReceivedItem[]) => {
    if (onUpdateQueue) {
      onUpdateQueue(newQueue);
    } else {
      setLocalQueue(newQueue);
    }
  };

  // Filter queue for items ready for inspection or currently in inspection / hold
  const readyQueue = queue.filter(item => 
    item.status === 'Cleaning Complete' || 
    item.status === 'Inspection In Progress' ||
    item.status === 'HOLD — Inspection Exception' ||
    item.status === 'Ready for Packaging'
  );

  // Selected item state
  const [selectedItemId, setSelectedItemId] = useState<string | null>(readyQueue[0]?.id || null);
  const selectedItem = readyQueue.find(item => item.id === selectedItemId) || readyQueue[0] || null;

  // View state
  const [activeTab, setActiveTab] = useState<'workstation' | 'logs'>('workstation');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [priorityFilter, setPriorityFilter] = useState<string>('ALL');

  // Inspection Checklist State: map checkId -> 'PASS' | 'FAIL' | 'NA'
  const [checklistResults, setChecklistResults] = useState<Record<string, 'PASS' | 'FAIL' | 'NA'>>(() => {
    const initial: Record<string, 'PASS' | 'FAIL' | 'NA'> = {};
    INSPECTION_CHECKLIST_ITEMS.forEach(item => {
      initial[item.id] = 'PASS';
    });
    return initial;
  });

  // Functional Checks State
  const [functionalChecks, setFunctionalChecks] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    FUNCTIONAL_TESTS.forEach(t => { initial[t.id] = true; });
    return initial;
  });

  // Assembly Verification Steps State
  const [assemblySteps, setAssemblySteps] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    ASSEMBLY_VERIFICATION_STEPS.forEach(s => { initial[s.id] = true; });
    return initial;
  });

  // Instrument Assembly Checklist for selected set
  const [instrumentsInSet, setInstrumentsInSet] = useState<SetInstrumentItem[]>(() => {
    const setList = PRESET_INSTRUMENTS['Major Surgical Set'] || DEFAULT_SET_INSTRUMENTS;
    return setList.map((inst, idx) => ({
      id: `inst-${idx}`,
      name: inst,
      expectedQty: 2,
      status: 'Present'
    }));
  });

  // Exception Form State
  const [exceptionsList, setExceptionsList] = useState<Array<{
    id: string;
    category: string;
    instrumentName: string;
    quantity: number;
    remarks: string;
  }>>([]);

  const [newExCategory, setNewExCategory] = useState<string>('Missing Instrument');
  const [newExInstName, setNewExInstName] = useState<string>('');
  const [newExQty, setNewExQty] = useState<number>(1);
  const [newExRemarks, setNewExRemarks] = useState<string>('');
  const [holdNotes, setHoldNotes] = useState<string>('');
  const [returnDeconReason, setReturnDeconReason] = useState<string>('');

  // Local Activity Log
  const [inspectionLogs, setInspectionLogs] = useState<InspectionLogEntry[]>([
    {
      id: 'log-ins-1',
      inspectionRefId: 'INS-2026-7701',
      receivingRefId: 'RCV-2026-9037',
      department: 'Gynaecology',
      trayName: 'Laparoscopy Set A',
      trayId: 'TRAY-GYN-301',
      technician: 'Tech INS-502',
      inspectionResult: 'PASS',
      assemblyResult: 'COMPLETE',
      missingSummary: 'None',
      damagedSummary: 'None',
      timestamp: '11:10 AM',
      finalStatus: 'Ready for Packaging'
    },
    {
      id: 'log-ins-2',
      inspectionRefId: 'INS-2026-7700',
      receivingRefId: 'RCV-2026-9036',
      department: 'OR',
      trayName: 'Vascular Clamp Set',
      trayId: 'TRAY-VAS-102',
      technician: 'Tech INS-502',
      inspectionResult: 'HOLD / EXCEPTION',
      assemblyResult: 'INCOMPLETE',
      missingSummary: '1x DeBakey Clamp (16cm)',
      damagedSummary: '1x Bulldog Clamp (Spring weak)',
      timestamp: '10:25 AM',
      finalStatus: 'HOLD — Inspection Exception'
    }
  ]);

  // Handle switching selected item
  const handleSelectItem = (item: ReceivedItem) => {
    setSelectedItemId(item.id);
    setActiveTab('workstation');
    
    // Reset instrument list based on tray name
    const presetNames = PRESET_INSTRUMENTS[item.trayName] || DEFAULT_SET_INSTRUMENTS;
    setInstrumentsInSet(presetNames.map((inst, idx) => ({
      id: `inst-${idx}`,
      name: inst,
      expectedQty: 2,
      status: 'Present'
    })));

    setExceptionsList([]);
    setHoldNotes('');
    setReturnDeconReason('');

    // Reset checklist
    const initialChecklist: Record<string, 'PASS' | 'FAIL' | 'NA'> = {};
    INSPECTION_CHECKLIST_ITEMS.forEach(check => {
      initialChecklist[check.id] = 'PASS';
    });
    setChecklistResults(initialChecklist);
  };

  // Toggle checklist item result
  const setChecklistValue = (id: string, val: 'PASS' | 'FAIL' | 'NA') => {
    setChecklistResults(prev => ({ ...prev, [id]: val }));
  };

  // Toggle instrument status in set
  const updateInstrumentStatus = (instId: string, status: 'Present' | 'Missing' | 'Damaged' | 'Replaced') => {
    setInstrumentsInSet(prev => prev.map(inst => {
      if (inst.id === instId) {
        return { ...inst, status };
      }
      return inst;
    }));
  };

  // Add Exception
  const handleAddException = () => {
    if (!newExInstName.trim()) return;

    const newEntry = {
      id: `ex-${Date.now()}`,
      category: newExCategory,
      instrumentName: newExInstName.trim(),
      quantity: newExQty,
      remarks: newExRemarks.trim()
    };

    setExceptionsList([...exceptionsList, newEntry]);
    setNewExInstName('');
    setNewExQty(1);
    setNewExRemarks('');
  };

  // Remove Exception
  const handleRemoveException = (id: string) => {
    setExceptionsList(prev => prev.filter(e => e.id !== id));
  };

  // Calculate counts
  const totalExpectedInstruments = instrumentsInSet.reduce((acc, i) => acc + i.expectedQty, 0);
  const presentCount = instrumentsInSet.filter(i => i.status === 'Present' || i.status === 'Replaced').length;
  const missingCount = instrumentsInSet.filter(i => i.status === 'Missing').length + exceptionsList.filter(e => e.category === 'Missing Instrument').reduce((acc, e) => acc + e.quantity, 0);
  const damagedCount = instrumentsInSet.filter(i => i.status === 'Damaged').length + exceptionsList.filter(e => e.category.includes('Damaged')).reduce((acc, e) => acc + e.quantity, 0);

  // Check if any mandatory inspection failed
  const hasInspectionFailures = Object.entries(checklistResults).some(([id, val]) => {
    const item = INSPECTION_CHECKLIST_ITEMS.find(c => c.id === id);
    return item?.required && val === 'FAIL';
  }) || damagedCount > 0 || missingCount > 0 || exceptionsList.length > 0;

  // Decision 1: PASS - READY FOR PACKAGING
  const handlePassReadyForPackaging = () => {
    if (!selectedItem) return;

    if (hasInspectionFailures) {
      alert('Cannot pass item to Packaging with critical inspection failures or missing/damaged instruments. Please resolve exceptions or set status to HOLD.');
      return;
    }

    const inspectionRefId = `INS-2026-${Math.floor(7700 + Math.random() * 1000)}`;
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Update item status in queue
    const updatedQueue = queue.map(i => {
      if (i.id === selectedItem.id) {
        return {
          ...i,
          status: 'Ready for Packaging' as const,
          inspectionDetails: {
            inspectionRefId,
            inspectedBy: user.name,
            inspectionTime: timestamp,
            checklistPassed: true,
            missingInstruments: [],
            damagedInstruments: [],
            assemblyVerified: true,
            verifiedCount: presentCount,
            expectedCount: totalExpectedInstruments,
            decision: 'PASS — READY FOR PACKAGING' as const,
            notes: 'Inspected and verified ready for wrapper packaging.'
          }
        };
      }
      return i;
    });

    updateQueueState(updatedQueue);

    // Add log entry
    const newLog: InspectionLogEntry = {
      id: `log-${Date.now()}`,
      inspectionRefId,
      receivingRefId: selectedItem.referenceId,
      department: selectedItem.department,
      trayName: selectedItem.trayName,
      trayId: selectedItem.trayId,
      technician: user.name,
      inspectionResult: 'PASS',
      assemblyResult: 'COMPLETE',
      missingSummary: 'None',
      damagedSummary: 'None',
      timestamp,
      finalStatus: 'Ready for Packaging'
    };

    setInspectionLogs([newLog, ...inspectionLogs]);
  };

  // Decision 2: HOLD - INSPECTION EXCEPTION
  const handleHoldException = () => {
    if (!selectedItem) return;

    const inspectionRefId = `INS-2026-${Math.floor(7700 + Math.random() * 1000)}`;
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const missingSummaryText = exceptionsList
      .filter(e => e.category === 'Missing Instrument')
      .map(e => `${e.quantity}x ${e.instrumentName}`)
      .join(', ') || (missingCount > 0 ? `${missingCount} missing` : 'None');

    const damagedSummaryText = exceptionsList
      .filter(e => e.category.includes('Damaged'))
      .map(e => `${e.quantity}x ${e.instrumentName}`)
      .join(', ') || (damagedCount > 0 ? `${damagedCount} damaged` : 'None');

    const updatedQueue = queue.map(i => {
      if (i.id === selectedItem.id) {
        return {
          ...i,
          status: 'HOLD — Inspection Exception' as const,
          inspectionDetails: {
            inspectionRefId,
            inspectedBy: user.name,
            inspectionTime: timestamp,
            checklistPassed: false,
            missingInstruments: exceptionsList.filter(e => e.category === 'Missing Instrument').map(e => ({ name: e.instrumentName, quantity: e.quantity, notes: e.remarks })),
            damagedInstruments: exceptionsList.filter(e => e.category.includes('Damaged')).map(e => ({ name: e.instrumentName, quantity: e.quantity, notes: e.remarks })),
            assemblyVerified: false,
            verifiedCount: presentCount,
            expectedCount: totalExpectedInstruments,
            decision: 'HOLD — INSPECTION EXCEPTION' as const,
            notes: holdNotes.trim() || 'Placed on Hold due to inspection exceptions.'
          }
        };
      }
      return i;
    });

    updateQueueState(updatedQueue);

    const newLog: InspectionLogEntry = {
      id: `log-${Date.now()}`,
      inspectionRefId,
      receivingRefId: selectedItem.referenceId,
      department: selectedItem.department,
      trayName: selectedItem.trayName,
      trayId: selectedItem.trayId,
      technician: user.name,
      inspectionResult: 'HOLD / EXCEPTION',
      assemblyResult: 'INCOMPLETE',
      missingSummary: missingSummaryText,
      damagedSummary: damagedSummaryText,
      timestamp,
      finalStatus: 'HOLD — Inspection Exception'
    };

    setInspectionLogs([newLog, ...inspectionLogs]);
  };

  // Decision 3: RETURN TO DECONTAMINATION
  const handleReturnToDecon = () => {
    if (!selectedItem) return;

    if (!returnDeconReason.trim()) {
      alert('Please state the reason for returning this set to Decontamination (e.g. Residual soil on joints).');
      return;
    }

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const updatedQueue = queue.map(i => {
      if (i.id === selectedItem.id) {
        return {
          ...i,
          status: 'Received - Queued for Decon' as const,
          remarks: `RETURNED FROM INSPECTION: ${returnDeconReason.trim()} (By ${user.name})`
        };
      }
      return i;
    });

    updateQueueState(updatedQueue);

    const newLog: InspectionLogEntry = {
      id: `log-${Date.now()}`,
      inspectionRefId: `INS-2026-${Math.floor(7700 + Math.random() * 1000)}`,
      receivingRefId: selectedItem.referenceId,
      department: selectedItem.department,
      trayName: selectedItem.trayName,
      trayId: selectedItem.trayId,
      technician: user.name,
      inspectionResult: 'REJECTED',
      assemblyResult: 'FAILED',
      missingSummary: 'N/A',
      damagedSummary: 'Returned to Decon',
      timestamp,
      finalStatus: 'Returned to Decon'
    };

    setInspectionLogs([newLog, ...inspectionLogs]);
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
      {/* 1. MODULE HEADER */}
      <div className="relative overflow-hidden bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={onBackToDashboard}
                id="ins-back-dashboard-btn"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-300 text-xs font-medium transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Dashboard
              </button>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
                <CheckSquare className="w-3.5 h-3.5" /> Clean Instrument Inspection & Assembly
              </span>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700">
                <Clock className="w-3 h-3 text-cyan-400" /> {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
              Inspection & <span className="text-cyan-400">Assembly</span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
              Clean Instrument Inspection, Functional Verification & Set Assembly • Validate cleanliness, sharpness, joint movement, missing/damaged instruments, and organize trays prior to packaging.
            </p>
          </div>

          {/* Operator Badge & Station */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 shrink-0">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-cyan-400">
                <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
                <span>Station: Inspection Bay #02</span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono">
                Magnification Light: <strong className="text-emerald-400">3.5x LED Active</strong>
              </p>
            </div>

            <div className="hidden sm:block w-px h-8 bg-slate-800" />

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 flex items-center justify-center font-bold text-sm font-mono">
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
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }
            `}
          >
            <CheckSquare className="w-4 h-4 text-cyan-400" />
            <span>Inspection Workstation</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('logs')}
            className={`
              px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer
              ${activeTab === 'logs'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }
            `}
          >
            <FileSpreadsheet className="w-4 h-4 text-blue-400" />
            <span>Assembly & Quality Log ({inspectionLogs.length})</span>
          </button>
        </div>

        <div className="text-[11px] text-slate-400 font-mono hidden md:flex items-center gap-2">
          <Info className="w-3.5 h-3.5 text-cyan-400" />
          <span>Workflow Step 3/4: Decontamination → Inspection & Assembly → Packaging</span>
        </div>
      </div>

      {activeTab === 'workstation' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* 2. READY FOR INSPECTION QUEUE (4 COLS) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                    <Container className="w-5 h-5 text-cyan-400" />
                    <span>Ready for Inspection Queue</span>
                  </h3>
                  <p className="text-xs text-slate-400">Cleaned sets handed off from Decon</p>
                </div>

                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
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
                    className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl py-2 px-3 pl-9 text-xs text-slate-200 placeholder-slate-500"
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
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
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
                        id={`ins-item-${item.id}`}
                        className={`
                          w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer space-y-2.5 touch-manipulation
                          ${isSelected
                            ? 'bg-cyan-950/30 border-cyan-500/70 shadow-lg shadow-cyan-950/40 ring-1 ring-cyan-500/40'
                            : 'bg-slate-950/80 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'
                          }
                        `}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-xs font-mono font-extrabold text-cyan-400 block">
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
                              : 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30'
                            }
                          `}>
                            {item.priority}
                          </span>
                        </div>

                        {/* Decon Method & Completion time */}
                        <div className="bg-slate-900 p-2 rounded-xl text-[10px] font-mono text-slate-300 space-y-0.5 border border-slate-800/80">
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500">Cleaning Method:</span>
                            <span className="text-teal-300 font-bold">{item.deconDetails?.method || 'Washer Disinfector'}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500">Decon Operator:</span>
                            <span className="text-slate-300">{item.deconDetails?.operator || 'Tech DEC-3029'}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500">Cleaned At:</span>
                            <span className="text-slate-300">{item.deconDetails?.completionTime || '10:55 AM'}</span>
                          </div>
                        </div>

                        {/* Status Badge */}
                        <div className="flex items-center justify-between gap-2 pt-1">
                          <span className={`
                            px-2 py-0.5 rounded text-[10px] font-mono font-semibold border
                            ${item.status === 'Ready for Packaging'
                              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                              : item.status === 'HOLD — Inspection Exception'
                              ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                              : 'bg-teal-500/20 text-teal-300 border-teal-500/40'
                            }
                          `}>
                            {item.status}
                          </span>

                          <span className="text-[10px] text-cyan-400 font-mono flex items-center gap-1">
                            Inspect Tray <ChevronRight className="w-3 h-3" />
                          </span>
                        </div>
                      </button>
                    );
                  })
                ) : (
                  <div className="p-6 text-center text-xs text-slate-400 bg-slate-950/60 rounded-2xl border border-slate-800">
                    No items ready for inspection. Complete decontamination cycles in Decon module to hand off sets here.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 3. INSPECTION & ASSEMBLY WORKSTATION (8 COLS) */}
          <div className="lg:col-span-8 space-y-6">
            {selectedItem ? (
              <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-6">

                {/* TRACEABILITY BANNER */}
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
                          selectedItem.priority === 'STAT' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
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
                      <span className="text-[10px] text-slate-400 font-mono block">SET STATUS:</span>
                      <span className={`
                        inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold border mt-0.5
                        ${selectedItem.status === 'Ready for Packaging'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                          : selectedItem.status === 'HOLD — Inspection Exception'
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/50'
                          : 'bg-teal-500/20 text-teal-300 border-teal-500/50 animate-pulse'
                        }
                      `}>
                        {selectedItem.status === 'Ready for Packaging' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                        {selectedItem.status === 'HOLD — Inspection Exception' && <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />}
                        <span>{selectedItem.status}</span>
                      </span>
                    </div>
                  </div>

                  {/* Traceability Details Grid */}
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
                      <span className="text-slate-500 block text-[10px]">Received By:</span>
                      <span className="text-slate-200 truncate block">{selectedItem.receivedBy} ({selectedItem.timestamp})</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/80">
                      <span className="text-slate-500 block text-[10px]">Decon Operator:</span>
                      <span className="text-teal-300 truncate block">{selectedItem.deconDetails?.operator || 'Tech DEC-3029'}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs pt-1 border-t border-slate-800/80 font-mono">
                    <span className="text-slate-400">
                      Cleaning Method: <strong className="text-slate-200">{selectedItem.deconDetails?.method || 'Washer Disinfector'}</strong>
                    </span>
                    <span className="text-slate-400">
                      Cleaned At: <strong className="text-slate-200">{selectedItem.deconDetails?.completionTime || '10:55 AM'}</strong>
                    </span>
                  </div>
                </div>

                {/* 4. INSTRUMENT INSPECTION CHECKLIST */}
                <div className="space-y-3 pt-2 border-t border-slate-800">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                      <Eye className="w-4 h-4 text-cyan-400" />
                      <span>1. Cleanliness & Integrity Visual Inspection <span className="text-rose-400">*</span></span>
                    </h3>
                    <span className="text-[10px] font-mono text-slate-400">
                      Pass / Fail / N/A Controls
                    </span>
                  </div>

                  <div className="space-y-2">
                    {INSPECTION_CHECKLIST_ITEMS.map((item) => {
                      const val = checklistResults[item.id] || 'PASS';
                      return (
                        <div
                          key={item.id}
                          className={`
                            p-3 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all
                            ${val === 'FAIL' 
                              ? 'bg-rose-950/20 border-rose-500/50' 
                              : val === 'PASS' 
                              ? 'bg-slate-950 border-slate-800/80' 
                              : 'bg-slate-950/50 border-slate-800/60'
                            }
                          `}
                        >
                          <div className="space-y-0.5">
                            <p className="text-xs font-semibold text-slate-200 leading-snug">
                              {item.label}
                            </p>
                            {item.required && (
                              <span className="text-[9px] font-mono text-cyan-400 uppercase">
                                Mandatory Verification Standard
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-1 shrink-0 self-end sm:self-auto">
                            <button
                              type="button"
                              onClick={() => setChecklistValue(item.id, 'PASS')}
                              className={`
                                px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer touch-manipulation flex items-center gap-1
                                ${val === 'PASS'
                                  ? 'bg-emerald-500 text-slate-950 font-extrabold shadow'
                                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                                }
                              `}
                            >
                              <Check className="w-3.5 h-3.5" /> Pass
                            </button>

                            <button
                              type="button"
                              onClick={() => setChecklistValue(item.id, 'FAIL')}
                              className={`
                                px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer touch-manipulation flex items-center gap-1
                                ${val === 'FAIL'
                                  ? 'bg-rose-500 text-slate-950 font-extrabold shadow'
                                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                                }
                              `}
                            >
                              <X className="w-3.5 h-3.5" /> Fail
                            </button>

                            <button
                              type="button"
                              onClick={() => setChecklistValue(item.id, 'NA')}
                              className={`
                                px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer touch-manipulation
                                ${val === 'NA'
                                  ? 'bg-slate-700 text-slate-200 font-bold'
                                  : 'bg-slate-900 text-slate-500 hover:text-slate-300 border border-slate-800'
                                }
                              `}
                            >
                              N/A
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 5. MISSING / DAMAGED INSTRUMENT RECORDING */}
                <div className="space-y-4 pt-2 border-t border-slate-800">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-400" />
                      <span>2. Record Missing or Damaged Instruments</span>
                    </h3>
                  </div>

                  {/* Add Exception Form */}
                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="text-[11px] font-semibold text-slate-300 block mb-1">
                          Exception Category
                        </label>
                        <select
                          value={newExCategory}
                          onChange={(e) => setNewExCategory(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 focus:border-cyan-500 rounded-xl py-2 px-3 text-xs text-slate-200"
                        >
                          {EXCEPTION_CATEGORIES.map(c => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="text-[11px] font-semibold text-slate-300 block mb-1">
                          Instrument Name / Pattern
                        </label>
                        <input
                          type="text"
                          value={newExInstName}
                          onChange={(e) => setNewExInstName(e.target.value)}
                          placeholder="e.g. Mayo Scissor 17cm, DeBakey Forceps..."
                          className="w-full bg-slate-900 border border-slate-800 focus:border-cyan-500 rounded-xl py-2 px-3 text-xs text-slate-200 placeholder-slate-500"
                        />
                      </div>

                      <div className="flex gap-2">
                        <div className="w-24">
                          <label className="text-[11px] font-semibold text-slate-300 block mb-1">
                            Quantity
                          </label>
                          <input
                            type="number"
                            min={1}
                            value={newExQty}
                            onChange={(e) => setNewExQty(parseInt(e.target.value) || 1)}
                            className="w-full bg-slate-900 border border-slate-800 focus:border-cyan-500 rounded-xl py-2 px-3 text-xs text-slate-200 font-mono"
                          />
                        </div>

                        <div className="flex-1 flex items-end">
                          <button
                            type="button"
                            onClick={handleAddException}
                            id="add-exception-btn"
                            className="w-full py-2 px-3 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1"
                          >
                            <Plus className="w-3.5 h-3.5" /> Log Exception
                          </button>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="text-[11px] font-semibold text-slate-300 block mb-1">
                        Remarks / Description
                      </label>
                      <input
                        type="text"
                        value={newExRemarks}
                        onChange={(e) => setNewExRemarks(e.target.value)}
                        placeholder="e.g. Tip chipped on left jaw; sent to instrument repair shop..."
                        className="w-full bg-slate-900 border border-slate-800 focus:border-cyan-500 rounded-xl py-2 px-3 text-xs text-slate-200 placeholder-slate-500"
                      />
                    </div>
                  </div>

                  {/* List of Logged Exceptions */}
                  {exceptionsList.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-[11px] font-mono font-bold text-rose-400">
                        Logged Set Exceptions ({exceptionsList.length}):
                      </span>
                      <div className="space-y-2">
                        {exceptionsList.map((ex) => (
                          <div
                            key={ex.id}
                            className="p-3 rounded-xl bg-rose-950/20 border border-rose-500/40 flex items-center justify-between gap-3 text-xs"
                          >
                            <div className="space-y-0.5">
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-rose-300">{ex.category}</span>
                                <span className="font-mono text-slate-200">({ex.quantity}x {ex.instrumentName})</span>
                              </div>
                              {ex.remarks && (
                                <p className="text-[11px] text-slate-400 italic">"{ex.remarks}"</p>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => handleRemoveException(ex.id)}
                              className="text-slate-400 hover:text-rose-400 p-1.5 rounded-lg hover:bg-slate-900 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* 6. SET ASSEMBLY & FRONTEND INSTRUMENT CHECKLIST */}
                <div className="space-y-4 pt-2 border-t border-slate-800">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                      <Layers className="w-4 h-4 text-cyan-400" />
                      <span>3. Set Instrument Assembly Checklist</span>
                    </h3>

                    {/* Summary Counts Header */}
                    <div className="flex items-center gap-2 text-xs font-mono">
                      <span className="px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800">
                        Expected: <strong>{totalExpectedInstruments}</strong>
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                        Present: <strong>{presentCount}</strong>
                      </span>
                      {missingCount > 0 && (
                        <span className="px-2 py-0.5 rounded bg-rose-500/10 text-rose-300 border border-rose-500/30">
                          Missing: <strong>{missingCount}</strong>
                        </span>
                      )}
                      {damagedCount > 0 && (
                        <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30">
                          Damaged: <strong>{damagedCount}</strong>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden max-h-72 overflow-y-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-900/80 border-b border-slate-800 text-slate-400 font-mono text-[11px]">
                          <th className="py-2.5 px-3">Instrument Item Name</th>
                          <th className="py-2.5 px-3 text-center">Qty</th>
                          <th className="py-2.5 px-3 text-center">Status Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60 font-mono">
                        {instrumentsInSet.map((inst) => (
                          <tr key={inst.id} className="hover:bg-slate-900/40">
                            <td className="py-2.5 px-3 font-semibold text-slate-200">
                              {inst.name}
                            </td>
                            <td className="py-2.5 px-3 text-center text-slate-400">
                              {inst.expectedQty}
                            </td>
                            <td className="py-2.5 px-3">
                              <div className="flex items-center justify-center gap-1">
                                {(['Present', 'Missing', 'Damaged', 'Replaced'] as const).map((st) => (
                                  <button
                                    key={st}
                                    type="button"
                                    onClick={() => updateInstrumentStatus(inst.id, st)}
                                    className={`
                                      px-2 py-1 rounded text-[10px] font-bold transition-all cursor-pointer
                                      ${inst.status === st
                                        ? st === 'Present'
                                          ? 'bg-emerald-500 text-slate-950 font-extrabold'
                                          : st === 'Missing'
                                          ? 'bg-rose-500 text-slate-950 font-extrabold'
                                          : st === 'Damaged'
                                          ? 'bg-amber-500 text-slate-950 font-extrabold'
                                          : 'bg-cyan-500 text-slate-950 font-extrabold'
                                        : 'bg-slate-900 text-slate-500 hover:text-slate-300 border border-slate-800'
                                      }
                                    `}
                                  >
                                    {st}
                                  </button>
                                ))}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 7. FUNCTIONAL CHECKS */}
                <div className="space-y-3 pt-2 border-t border-slate-800">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                      <Wrench className="w-4 h-4 text-blue-400" />
                      <span>4. Functional Mechanics Check</span>
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {FUNCTIONAL_TESTS.map((fTest) => {
                      const checked = !!functionalChecks[fTest.id];
                      return (
                        <button
                          key={fTest.id}
                          type="button"
                          onClick={() => setFunctionalChecks(prev => ({ ...prev, [fTest.id]: !prev[fTest.id] }))}
                          className={`
                            p-2.5 rounded-xl border text-left flex items-center gap-2.5 transition-all cursor-pointer
                            ${checked
                              ? 'bg-slate-950 border-cyan-500/40 text-slate-200'
                              : 'bg-slate-950/50 border-slate-800 text-slate-500'
                            }
                          `}
                        >
                          <div className={`
                            w-4 h-4 rounded border flex items-center justify-center shrink-0
                            ${checked ? 'bg-cyan-500 border-cyan-400 text-slate-950 font-bold' : 'bg-slate-900 border-slate-700'}
                          `}>
                            {checked && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                          <span className="text-xs font-semibold leading-tight">{fTest.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* SOP Notice Banner */}
                  <p className="text-[11px] text-slate-400 bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex items-center gap-2 font-mono">
                    <Info className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>Follow device manufacturer's IFU and hospital-approved CSSD SOP for specific functional checks.</span>
                  </p>
                </div>

                {/* 8. ASSEMBLY VERIFICATION CHECKLIST */}
                <div className="space-y-3 pt-2 border-t border-slate-800">
                  <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                    <PackageCheck className="w-4 h-4 text-cyan-400" />
                    <span>5. Assembly Verification Standard</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {ASSEMBLY_VERIFICATION_STEPS.map((step) => {
                      const checked = !!assemblySteps[step.id];
                      return (
                        <button
                          key={step.id}
                          type="button"
                          onClick={() => setAssemblySteps(prev => ({ ...prev, [step.id]: !prev[step.id] }))}
                          className={`
                            p-2.5 rounded-xl border text-left flex items-start gap-2.5 transition-all cursor-pointer
                            ${checked
                              ? 'bg-slate-950 border-emerald-500/40 text-slate-200'
                              : 'bg-slate-950/50 border-slate-800 text-slate-500'
                            }
                          `}
                        >
                          <div className={`
                            w-4 h-4 rounded border flex items-center justify-center shrink-0 mt-0.5
                            ${checked ? 'bg-emerald-500 border-emerald-400 text-slate-950 font-bold' : 'bg-slate-900 border-slate-700'}
                          `}>
                            {checked && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                          <span className="text-xs font-semibold leading-tight">{step.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 9. QUALITY DECISION ACTIONS */}
                <div className="pt-4 border-t border-slate-800 space-y-4">
                  <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-cyan-400" />
                    <span>6. Final Quality Decision & Set Sign-Off</span>
                  </h3>

                  {hasInspectionFailures && (
                    <div className="p-3 bg-amber-950/30 border border-amber-500/40 rounded-2xl flex items-center gap-2 text-amber-300 text-xs">
                      <ShieldAlert className="w-4 h-4 shrink-0" />
                      <span>Warning: Set has missing/damaged instruments or failed checks. Proceeding to Packaging is restricted.</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {/* PASS — READY FOR PACKAGING */}
                    <button
                      type="button"
                      onClick={handlePassReadyForPackaging}
                      disabled={hasInspectionFailures}
                      id="pass-ready-packaging-btn"
                      className={`
                        p-3.5 rounded-2xl font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg touch-manipulation
                        ${!hasInspectionFailures
                          ? 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold'
                          : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed opacity-60'
                        }
                      `}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>PASS — READY FOR PACKAGING</span>
                    </button>

                    {/* HOLD — INSPECTION EXCEPTION */}
                    <button
                      type="button"
                      onClick={handleHoldException}
                      id="hold-inspection-exception-btn"
                      className="p-3.5 rounded-2xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer touch-manipulation"
                    >
                      <ShieldAlert className="w-4 h-4" />
                      <span>HOLD — INSPECTION EXCEPTION</span>
                    </button>

                    {/* RETURN TO DECONTAMINATION */}
                    <button
                      type="button"
                      onClick={handleReturnToDecon}
                      id="return-to-decon-btn"
                      className="p-3.5 rounded-2xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer touch-manipulation"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>RETURN TO DECON</span>
                    </button>
                  </div>

                  {/* Optional Notes for Hold or Return */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div>
                      <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                        Exception / Hold Remarks (Required if HOLD)
                      </label>
                      <input
                        type="text"
                        value={holdNotes}
                        onChange={(e) => setHoldNotes(e.target.value)}
                        placeholder="e.g. Awaiting missing scissors from OR liaison..."
                        className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl py-2 px-3 text-xs text-slate-200 placeholder-slate-500"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                        Reason for Return to Decon (Required if RETURN)
                      </label>
                      <input
                        type="text"
                        value={returnDeconReason}
                        onChange={(e) => setReturnDeconReason(e.target.value)}
                        placeholder="e.g. Residual blood on ratchet jaw; re-wash required..."
                        className="w-full bg-slate-950 border border-slate-800 focus:border-rose-500 rounded-xl py-2 px-3 text-xs text-slate-200 placeholder-slate-500"
                      />
                    </div>
                  </div>
                </div>

                {/* 12. HANDOFF BANNER */}
                {selectedItem.status === 'Ready for Packaging' && (
                  <div className="p-4 bg-emerald-950/40 border-2 border-emerald-500/60 rounded-2xl space-y-2 animate-fade-in text-center">
                    <div className="flex items-center justify-center gap-2 text-emerald-300 font-extrabold text-sm">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      <span>READY FOR PACKAGING — HANDOFF CLEARED</span>
                    </div>
                    <p className="text-xs text-slate-300 max-w-xl mx-auto">
                      Tray set <strong>{selectedItem.trayName}</strong> (Ref: <span className="font-mono text-cyan-300">{selectedItem.referenceId}</span>) has successfully passed inspection and assembly. It is queued for the Packaging module.
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-8 text-center text-slate-400 space-y-3">
                <CheckSquare className="w-10 h-10 text-cyan-400 mx-auto opacity-50" />
                <p className="text-sm">Select an item from the Ready for Inspection queue to begin workstation inspection.</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* 10. ACTIVITY & LOGS VIEW */
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-cyan-400" />
                <span>Inspection & Assembly Activity Log</span>
              </h3>
              <p className="text-xs text-slate-400">Audit trail of completed inspection decisions & set assemblies</p>
            </div>

            <button
              type="button"
              onClick={() => alert('Printing Inspection Log...')}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-mono font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-cyan-400" /> Print Log
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-950 border-b border-slate-800 text-slate-400 font-mono text-[11px]">
                  <th className="py-3 px-4">Inspection Ref</th>
                  <th className="py-3 px-4">Receiving Ref ID</th>
                  <th className="py-3 px-4">Set Name & Tray</th>
                  <th className="py-3 px-4">Department</th>
                  <th className="py-3 px-4">Missing Summary</th>
                  <th className="py-3 px-4">Damaged Summary</th>
                  <th className="py-3 px-4">Technician</th>
                  <th className="py-3 px-4">Timestamp</th>
                  <th className="py-3 px-4">Final Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 font-mono">
                {inspectionLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-950/50">
                    <td className="py-3 px-4 text-cyan-400 font-bold">{log.inspectionRefId}</td>
                    <td className="py-3 px-4 text-cyan-300 font-extrabold">{log.receivingRefId}</td>
                    <td className="py-3 px-4 text-slate-200 font-semibold">
                      <div>{log.trayName}</div>
                      <span className="text-[10px] text-slate-500">{log.trayId}</span>
                    </td>
                    <td className="py-3 px-4 text-slate-300">{log.department}</td>
                    <td className="py-3 px-4 text-rose-300">{log.missingSummary}</td>
                    <td className="py-3 px-4 text-amber-300">{log.damagedSummary}</td>
                    <td className="py-3 px-4 text-slate-300">{log.technician}</td>
                    <td className="py-3 px-4 text-slate-400">{log.timestamp}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                        log.finalStatus === 'Ready for Packaging'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : log.finalStatus === 'HOLD — Inspection Exception'
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                          : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                      }`}>
                        {log.finalStatus}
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
