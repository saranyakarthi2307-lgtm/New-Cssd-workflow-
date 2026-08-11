import React, { useState, useMemo } from 'react';
import {
  FlaskConical,
  Search,
  ArrowLeft,
  QrCode,
  AlertTriangle,
  CheckCircle2,
  AlertCircle,
  Clock,
  ShieldCheck,
  Building2,
  Info,
  Filter,
  Plus,
  FileSpreadsheet,
  Printer,
  Eye,
  RefreshCw,
  X,
  ShieldAlert,
  Tag,
  Check,
  ArrowUpRight,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  FileText,
  Activity,
  Layers,
  HelpCircle,
  Download
} from 'lucide-react';
import { User } from '../../types';
import { CreatorMark } from '../Common/CreatorMark';

interface ChemicalIndicatorsModuleProps {
  user: User;
  onBackToDashboard: () => void;
  onNavigateToTraceability: (loadOrPkgId?: string) => void;
}

export interface ChemicalIndicatorRecord {
  id: string;
  testId: string;
  indicatorType: 
    | 'Type 1 — Process Indicator'
    | 'Type 3 — Single Variable Indicator'
    | 'Type 4 — Multi-variable Indicator'
    | 'Type 5 — Integrating Indicator'
    | 'Type 6 — Emulating Indicator';
  productName: string;
  lotNumber: string;
  expiryDate: string;
  process: 'Steam' | 'ETO' | 'Hydrogen Peroxide / Low-Temperature' | 'Other Hospital-Approved Process';
  sterilizationLoadId: string;
  packageReference: string;
  result: 'PASS' | 'FAIL' | 'NOT YET VERIFIED';
  visualVerification: 'Expected color / response achieved' | 'No expected response' | 'Abnormal / uncertain' | 'Not applicable';
  testedBy: string;
  dateTime: string;
  status: 'Verified' | 'QUARANTINE / REVIEW' | 'PENDING' | 'HOLD';
  remarks?: string;
  failureReason?: string;
  holdActionTaken?: string;
  receivingRef?: string;
  trayId?: string;
}

export interface IndicatorLot {
  lotNumber: string;
  productName: string;
  indicatorType: string;
  expiryDate: string;
  isExpired: boolean;
  remainingDays: number;
  status: 'Active' | 'Expiring Soon' | 'Expired';
}

export interface AuditLogEntry {
  id: string;
  time: string;
  indicatorType: string;
  lotNumber: string;
  result: string;
  loadId: string;
  operator: string;
  action: string;
}

// SAMPLE LOT DATA
const INITIAL_LOTS: IndicatorLot[] = [
  {
    lotNumber: 'CI-TYPE5-9921',
    productName: 'Class 5 Integrating Indicator Strip',
    indicatorType: 'Type 5 — Integrating Indicator',
    expiryDate: '12/31/2027',
    isExpired: false,
    remainingDays: 508,
    status: 'Active'
  },
  {
    lotNumber: 'EXT-IND-2026-04',
    productName: 'Process Indicator Tape',
    indicatorType: 'Type 1 — Process Indicator',
    expiryDate: '04/30/2027',
    isExpired: false,
    remainingDays: 263,
    status: 'Active'
  },
  {
    lotNumber: 'CI-TYPE5-9918',
    productName: 'Class 5 Integrating Indicator',
    indicatorType: 'Type 5 — Integrating Indicator',
    expiryDate: '08/15/2026',
    isExpired: false,
    remainingDays: 5,
    status: 'Expiring Soon'
  },
  {
    lotNumber: 'CI-TYPE1-8002',
    productName: 'Type 1 Process Indicator Labels',
    indicatorType: 'Type 1 — Process Indicator',
    expiryDate: '07/01/2026',
    isExpired: true,
    remainingDays: -40,
    status: 'Expired'
  }
];

// SAMPLE TEST RECORDS
const INITIAL_RECORDS: ChemicalIndicatorRecord[] = [
  {
    id: 'ci-rec-1',
    testId: 'CI-2026-0810-001',
    indicatorType: 'Type 5 — Integrating Indicator',
    productName: 'Class 5 Integrating Indicator Strip',
    lotNumber: 'CI-TYPE5-9921',
    expiryDate: '12/31/2027',
    process: 'Steam',
    sterilizationLoadId: 'ST-2026-0809-004',
    packageReference: 'PKG-2026-5158',
    result: 'PASS',
    visualVerification: 'Expected color / response achieved',
    testedBy: 'Sterilization Specialist (EMP-8042)',
    dateTime: '08/10/2026 10:20 AM',
    status: 'Verified',
    remarks: 'Indicator response verified after completed steam cycle.',
    receivingRef: 'REC-2026-0809-012',
    trayId: 'TRY-MAJOR-SURG-01'
  },
  {
    id: 'ci-rec-2',
    testId: 'CI-2026-0810-002',
    indicatorType: 'Type 1 — Process Indicator',
    productName: 'Process Indicator Tape',
    lotNumber: 'EXT-IND-2026-04',
    expiryDate: '04/30/2027',
    process: 'Steam',
    sterilizationLoadId: 'ST-2026-0809-005',
    packageReference: 'PKG-2026-5160',
    result: 'PASS',
    visualVerification: 'Expected color / response achieved',
    testedBy: 'Sterilization Specialist (EMP-8042)',
    dateTime: '08/10/2026 10:35 AM',
    status: 'Verified',
    remarks: 'External process tape changed cleanly to uniform dark stripe.',
    receivingRef: 'REC-2026-0809-014',
    trayId: 'TRY-ORTHO-BASIC-02'
  },
  {
    id: 'ci-rec-3',
    testId: 'CI-2026-0810-003',
    indicatorType: 'Type 5 — Integrating Indicator',
    productName: 'Class 5 Integrating Indicator',
    lotNumber: 'CI-TYPE5-9918',
    expiryDate: '08/15/2026',
    process: 'Steam',
    sterilizationLoadId: 'ST-2026-0809-006',
    packageReference: 'PKG-2026-5165',
    result: 'FAIL',
    visualVerification: 'No expected response',
    testedBy: 'Tech DEC-3029',
    dateTime: '08/10/2026 10:50 AM',
    status: 'QUARANTINE / REVIEW',
    remarks: 'Incomplete color change detected in center of internal pouch strip.',
    failureReason: 'Steam penetration insufficient or cycle parameters truncated.',
    holdActionTaken: 'Load ST-2026-0809-006 placed on physical HOLD. QA supervisor alerted.',
    receivingRef: 'REC-2026-0809-018',
    trayId: 'TRY-NEURO-FINE-01'
  },
  {
    id: 'ci-rec-4',
    testId: 'CI-2026-0810-004',
    indicatorType: 'Type 4 — Multi-variable Indicator',
    productName: 'Multi-variable Steam Strip',
    lotNumber: 'CI-TYPE5-9921',
    expiryDate: '12/31/2027',
    process: 'Steam',
    sterilizationLoadId: 'ST-2026-0809-007',
    packageReference: 'PKG-2026-5170',
    result: 'NOT YET VERIFIED',
    visualVerification: 'Not applicable',
    testedBy: 'Sterilization Specialist (EMP-8042)',
    dateTime: '08/10/2026 11:15 AM',
    status: 'PENDING',
    remarks: 'Awaiting load cooling before reading internal chemical indicator strip.',
    receivingRef: 'REC-2026-0809-020',
    trayId: 'TRY-ENT-SET-03'
  }
];

// SAMPLE AUDIT LOG ENTRIES
const INITIAL_AUDIT_LOG: AuditLogEntry[] = [
  {
    id: 'aud-1',
    time: '10:20 AM',
    indicatorType: 'Type 5 Indicator',
    lotNumber: 'CI-TYPE5-9921',
    result: 'PASS',
    loadId: 'ST-2026-0809-004',
    operator: 'EMP-8042',
    action: 'Test verified & load approved'
  },
  {
    id: 'aud-2',
    time: '10:35 AM',
    indicatorType: 'Type 1 Indicator',
    lotNumber: 'EXT-IND-2026-04',
    result: 'PASS',
    loadId: 'ST-2026-0809-005',
    operator: 'EMP-8042',
    action: 'Process tape verified'
  },
  {
    id: 'aud-3',
    time: '10:50 AM',
    indicatorType: 'Type 5 Indicator',
    lotNumber: 'CI-TYPE5-9918',
    result: 'FAIL',
    loadId: 'ST-2026-0809-006',
    operator: 'TECH-3029',
    action: 'QUARANTINE / HOLD initiated'
  }
];

export const ChemicalIndicatorsModule: React.FC<ChemicalIndicatorsModuleProps> = ({
  user,
  onBackToDashboard,
  onNavigateToTraceability
}) => {
  // State
  const [records, setRecords] = useState<ChemicalIndicatorRecord[]>(INITIAL_RECORDS);
  const [lots] = useState<IndicatorLot[]>(INITIAL_LOTS);
  const [auditLog, setAuditLog] = useState<AuditLogEntry[]>(INITIAL_AUDIT_LOG);

  // Filter States
  const [searchInput, setSearchInput] = useState<string>('');
  const [filterType, setFilterType] = useState<string>('ALL');
  const [filterResult, setFilterResult] = useState<string>('ALL');
  const [filterProcess, setFilterProcess] = useState<string>('ALL');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');

  // Modals & Panels State
  const [isNewTestModalOpen, setIsNewTestModalOpen] = useState<boolean>(false);
  const [selectedRecordForDetail, setSelectedRecordForDetail] = useState<ChemicalIndicatorRecord | null>(null);
  const [selectedRecordForFailure, setSelectedRecordForFailure] = useState<ChemicalIndicatorRecord | null>(null);
  const [isScanModalOpen, setIsScanModalOpen] = useState<boolean>(false);
  const [scanQuery, setScanQuery] = useState<string>('');
  const [scanResult, setScanResult] = useState<ChemicalIndicatorRecord | null>(null);
  const [scanError, setScanError] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New Test Form State
  const [newForm, setNewForm] = useState({
    indicatorType: 'Type 5 — Integrating Indicator' as ChemicalIndicatorRecord['indicatorType'],
    productName: 'Class 5 Integrating Indicator Strip',
    lotNumber: 'CI-TYPE5-9921',
    expiryDate: '12/31/2027',
    process: 'Steam' as ChemicalIndicatorRecord['process'],
    sterilizationLoadId: 'ST-2026-0809-004',
    packageReference: 'PKG-2026-5158',
    result: 'PASS' as ChemicalIndicatorRecord['result'],
    visualVerification: 'Expected color / response achieved' as ChemicalIndicatorRecord['visualVerification'],
    remarks: 'Indicator response verified after completed steam cycle.'
  });

  const [lotSelectionError, setLotSelectionError] = useState<string>('');

  // Failure Review Form State
  const [failureForm, setFailureForm] = useState({
    failureReason: 'Incomplete chemical indicator color transition',
    lotConfirmation: '',
    loadIdConfirmation: '',
    packageRefConfirmation: '',
    operatorRemarks: 'Quarantine tag attached to load cart. Sterilization supervisor informed.'
  });

  // Show Toast
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Handle Lot selection change in form
  const handleLotSelect = (lotNum: string) => {
    const selected = lots.find(l => l.lotNumber === lotNum);
    if (selected) {
      if (selected.isExpired) {
        setLotSelectionError(`EXPIRED LOT (${selected.lotNumber}) — DO NOT USE! Select an active lot.`);
      } else {
        setLotSelectionError('');
      }
      setNewForm(prev => ({
        ...prev,
        lotNumber: selected.lotNumber,
        productName: selected.productName,
        expiryDate: selected.expiryDate,
        indicatorType: selected.indicatorType as ChemicalIndicatorRecord['indicatorType']
      }));
    } else {
      setLotSelectionError('');
      setNewForm(prev => ({ ...prev, lotNumber: lotNum }));
    }
  };

  // Submit New Test Record
  const handleSaveTestRecord = (e: React.FormEvent) => {
    e.preventDefault();

    if (lotSelectionError) {
      return;
    }

    const selectedLot = lots.find(l => l.lotNumber === newForm.lotNumber);
    if (selectedLot && selectedLot.isExpired) {
      setLotSelectionError(`EXPIRED LOT (${selectedLot.lotNumber}) — DO NOT USE!`);
      return;
    }

    const nextIdNum = records.length + 1;
    const generatedTestId = `CI-2026-0810-00${nextIdNum}`;
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' ' + new Date().toLocaleDateString();

    let computedStatus: ChemicalIndicatorRecord['status'] = 'Verified';
    if (newForm.result === 'FAIL') {
      computedStatus = 'QUARANTINE / REVIEW';
    } else if (newForm.result === 'NOT YET VERIFIED') {
      computedStatus = 'PENDING';
    }

    const newRecord: ChemicalIndicatorRecord = {
      id: `ci-rec-${Date.now()}`,
      testId: generatedTestId,
      indicatorType: newForm.indicatorType,
      productName: newForm.productName,
      lotNumber: newForm.lotNumber,
      expiryDate: newForm.expiryDate,
      process: newForm.process,
      sterilizationLoadId: newForm.sterilizationLoadId || 'ST-2026-0809-004',
      packageReference: newForm.packageReference || 'PKG-2026-5158',
      result: newForm.result,
      visualVerification: newForm.visualVerification,
      testedBy: user.name ? `${user.name} (${user.employeeId || 'EMP-8042'})` : 'Sterilization Specialist (EMP-8042)',
      dateTime: timestamp,
      status: computedStatus,
      remarks: newForm.remarks,
      receivingRef: `REC-2026-0809-0${10 + nextIdNum}`,
      trayId: `TRY-CS-${nextIdNum}`
    };

    setRecords(prev => [newRecord, ...prev]);

    // Add Audit Log
    const newAudit: AuditLogEntry = {
      id: `aud-${Date.now()}`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      indicatorType: newForm.indicatorType.split('—')[0].trim(),
      lotNumber: newForm.lotNumber,
      result: newForm.result,
      loadId: newRecord.sterilizationLoadId,
      operator: user.employeeId || 'EMP-8042',
      action: newForm.result === 'FAIL' ? 'FAIL recorded — QUARANTINE initiated' : newForm.result === 'PASS' ? 'Test PASS recorded' : 'Test PENDING created'
    };
    setAuditLog(prev => [newAudit, ...prev]);

    setIsNewTestModalOpen(false);

    if (newForm.result === 'FAIL') {
      setSelectedRecordForFailure(newRecord);
      setFailureForm({
        failureReason: newForm.remarks || 'Incomplete color response achieved on chemical indicator strip.',
        lotConfirmation: newRecord.lotNumber,
        loadIdConfirmation: newRecord.sterilizationLoadId,
        packageRefConfirmation: newRecord.packageReference,
        operatorRemarks: 'Load automatically marked HOLD / QUARANTINE. Retest & QA supervisor review mandatory.'
      });
      triggerToast(`⚠️ FAIL Recorded for ${generatedTestId}! Load ${newRecord.sterilizationLoadId} placed on HOLD.`);
    } else {
      triggerToast(`✓ Indicator Test Record ${generatedTestId} successfully created (${newForm.result}).`);
    }
  };

  // Handle Failure Workflow Actions
  const handleHoldAction = (actionType: 'HOLD' | 'RETEST' | 'QA_REVIEW') => {
    if (!selectedRecordForFailure) return;

    let updatedStatus: ChemicalIndicatorRecord['status'] = 'HOLD';
    let actionDesc = '';

    if (actionType === 'HOLD') {
      updatedStatus = 'HOLD';
      actionDesc = `LOAD ${selectedRecordForFailure.sterilizationLoadId} PLACED ON IMMEDIATE PHYSICAL & DIGITAL HOLD`;
    } else if (actionType === 'RETEST') {
      updatedStatus = 'QUARANTINE / REVIEW';
      actionDesc = `Retest scheduled for Lot ${selectedRecordForFailure.lotNumber} & Load ${selectedRecordForFailure.sterilizationLoadId}`;
    } else {
      updatedStatus = 'QUARANTINE / REVIEW';
      actionDesc = `QA Review logged by ${user.name || 'QA Supervisor'}: ${failureForm.operatorRemarks}`;
    }

    setRecords(prev =>
      prev.map(r =>
        r.id === selectedRecordForFailure.id
          ? {
              ...r,
              status: updatedStatus,
              failureReason: failureForm.failureReason,
              holdActionTaken: actionDesc
            }
          : r
      )
    );

    setAuditLog(prev => [
      {
        id: `aud-${Date.now()}`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        indicatorType: selectedRecordForFailure.indicatorType.split('—')[0].trim(),
        lotNumber: selectedRecordForFailure.lotNumber,
        result: selectedRecordForFailure.result,
        loadId: selectedRecordForFailure.sterilizationLoadId,
        operator: user.employeeId || 'EMP-8042',
        action: actionDesc
      },
      ...prev
    ]);

    triggerToast(`Action Recorded: ${actionDesc}`);
    setSelectedRecordForFailure(null);
  };

  // Search Barcode / QR Lookup
  const handleScanSearch = () => {
    if (!scanQuery.trim()) return;

    const query = scanQuery.toLowerCase().trim();
    const found = records.find(
      r =>
        r.testId.toLowerCase().includes(query) ||
        r.lotNumber.toLowerCase().includes(query) ||
        r.packageReference.toLowerCase().includes(query) ||
        r.sterilizationLoadId.toLowerCase().includes(query) ||
        (r.trayId && r.trayId.toLowerCase().includes(query))
    );

    if (found) {
      setScanResult(found);
      setScanError('');
    } else {
      setScanResult(null);
      setScanError(`No record matching "${scanQuery}" found in current Chemical Indicator records.`);
    }
  };

  // Calculations
  const batchesTestedToday = records.length;
  const passCount = records.filter(r => r.result === 'PASS').length;
  const failCount = records.filter(r => r.result === 'FAIL').length;
  const pendingCount = records.filter(r => r.result === 'NOT YET VERIFIED' || r.status === 'PENDING').length;
  const expiringLotsCount = lots.filter(l => l.status === 'Expiring Soon' || l.status === 'Expired').length;

  // Filtered Records
  const filteredRecords = useMemo(() => {
    return records.filter(r => {
      // Search
      if (searchInput.trim()) {
        const q = searchInput.toLowerCase();
        const matchesSearch =
          r.testId.toLowerCase().includes(q) ||
          r.productName.toLowerCase().includes(q) ||
          r.lotNumber.toLowerCase().includes(q) ||
          r.sterilizationLoadId.toLowerCase().includes(q) ||
          r.packageReference.toLowerCase().includes(q) ||
          r.testedBy.toLowerCase().includes(q);
        if (!matchesSearch) return false;
      }

      // Indicator Type Filter
      if (filterType !== 'ALL' && !r.indicatorType.toLowerCase().includes(filterType.toLowerCase())) {
        return false;
      }

      // Result Filter
      if (filterResult !== 'ALL') {
        if (filterResult === 'PASS' && r.result !== 'PASS') return false;
        if (filterResult === 'FAIL' && r.result !== 'FAIL') return false;
        if (filterResult === 'PENDING' && r.result !== 'NOT YET VERIFIED' && r.status !== 'PENDING') return false;
        if (filterResult === 'EXPIRED' && r.expiryDate.includes('2026') && !r.expiryDate.startsWith('12')) return false;
      }

      // Process Filter
      if (filterProcess !== 'ALL' && r.process !== filterProcess) {
        return false;
      }

      // Status Filter
      if (filterStatus !== 'ALL' && r.status !== filterStatus) {
        return false;
      }

      return true;
    });
  }, [records, searchInput, filterType, filterResult, filterProcess, filterStatus]);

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
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-teal-500 to-emerald-500" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={onBackToDashboard}
                id="ci-back-dashboard-btn"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-300 text-xs font-medium transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Return to Dashboard
              </button>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
                <FlaskConical className="w-3.5 h-3.5 text-cyan-400" /> CSSD Quality Control
              </span>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold">
                <Info className="w-3 h-3 text-amber-400" /> DEMO / FRONTEND SIMULATION
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
              CHEMICAL INDICATORS <span className="text-cyan-400">MANAGEMENT</span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
              Chemical Indicator Lot Tracking, Classification, Color-Change Verification, Sterilization Load Association & QA Documentation
            </p>
          </div>

          {/* User Station Info */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 shrink-0">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-cyan-400">
                <Building2 className="w-4 h-4 text-cyan-400" />
                <span>CHEMICAL INDICATOR QUALITY ASSURANCE WORKSTATION</span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono">
                Terminal: <strong className="text-slate-200">Terminal #04</strong> • Shift: <strong className="text-emerald-400">Morning (06:00 - 14:00)</strong>
              </p>
            </div>

            <div className="hidden sm:block w-px h-8 bg-slate-800" />

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 flex items-center justify-center font-bold text-sm font-mono">
                EMP
              </div>
              <div>
                <p className="text-xs font-bold text-slate-200">Sterilization Specialist (EMP-8042)</p>
                <p className="text-[11px] text-slate-400 font-mono">ID: EMP-8042 • Sterilization Technician</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SAFETY / QUALITY NOTICE */}
      <div className="bg-slate-900/90 border border-cyan-500/30 p-4 rounded-2xl flex items-start gap-3 shadow-lg">
        <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs text-slate-300">
          <p className="font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-2">
            <span>CHEMICAL INDICATOR QUALITY NOTICE</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-normal">
              SIMULATED FRONTEND DATA
            </span>
          </p>
          <p className="text-slate-300 leading-relaxed text-[11px]">
            Chemical indicator records shown in this module are simulated frontend data. Actual chemical indicator selection, storage, use, interpretation, acceptance criteria and documentation must follow the indicator manufacturer's IFU, validated sterilization process, hospital-approved SOP and applicable quality requirements.
          </p>
          <p className="text-slate-400 leading-relaxed text-[11px]">
            Chemical indicators are process-monitoring tools and must not be represented as a substitute for biological indicators, physical monitoring or validated sterilization release criteria where those are required. Do not interpret a simulated color change outside the manufacturer's specified acceptance criteria.
          </p>
        </div>
      </div>

      {/* DASHBOARD METRICS — 4-COLUMN RESPONSIVE LAYOUT */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Active CI Lots */}
        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-slate-400 font-mono uppercase block font-medium">Active CI Lots</span>
          <span className="text-2xl font-extrabold font-mono text-cyan-300 block">24</span>
          <span className="text-[10px] text-slate-500 font-mono">Currently Available</span>
        </div>

        {/* CI Tests Today */}
        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-slate-400 font-mono uppercase block font-medium">CI Tests Today</span>
          <span className="text-2xl font-extrabold font-mono text-slate-100 block">36</span>
          <span className="text-[10px] text-slate-500 font-mono">Recorded</span>
        </div>

        {/* Pending Verification */}
        <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-amber-400 font-mono uppercase block font-bold">Pending Verification</span>
          <span className="text-2xl font-extrabold font-mono text-amber-300 block">4</span>
          <span className="text-[10px] text-amber-400/80 font-mono">QA Action Required</span>
        </div>

        {/* PASS */}
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-emerald-400 font-mono uppercase block font-bold">PASS</span>
          <span className="text-2xl font-extrabold font-mono text-emerald-300 block">31</span>
          <span className="text-[10px] text-emerald-400/80 font-mono">Verified Results</span>
        </div>

        {/* FAIL / INVALID */}
        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-slate-400 font-mono uppercase block font-medium">FAIL / INVALID</span>
          <span className="text-2xl font-extrabold font-mono text-slate-100 block">0</span>
          <span className="text-[10px] text-slate-500 font-mono">No Active Failure</span>
        </div>

        {/* Quarantine / Hold */}
        <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-rose-400 font-mono uppercase block font-bold">Quarantine / Hold</span>
          <span className="text-2xl font-extrabold font-mono text-rose-300 block">1</span>
          <span className="text-[10px] text-rose-400/80 font-mono">Investigation Required</span>
        </div>

        {/* Expiring Soon */}
        <div className="p-4 bg-purple-500/10 border border-purple-500/30 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-purple-400 font-mono uppercase block font-bold">Expiring Soon</span>
          <span className="text-2xl font-extrabold font-mono text-purple-300 block">3</span>
          <span className="text-[10px] text-purple-400/80 font-mono">Within 30 Days</span>
        </div>

        {/* Low Stock */}
        <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-amber-400 font-mono uppercase block font-bold">Low Stock</span>
          <span className="text-2xl font-extrabold font-mono text-amber-300 block">2</span>
          <span className="text-[10px] text-amber-400/80 font-mono">Reorder Required</span>
        </div>
      </div>

      {/* 3. CONTROLS BAR & + NEW INDICATOR TEST BUTTON */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-lg flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-300 font-mono">
          <FlaskConical className="w-4 h-4 text-cyan-400" />
          <span>Indicator Test Actions & Scanning</span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setIsNewTestModalOpen(true)}
            id="ci-new-test-btn"
            className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all shadow-md flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> + New Indicator Test
          </button>

          <button
            type="button"
            onClick={() => {
              setIsScanModalOpen(true);
              setScanQuery('');
              setScanResult(null);
              setScanError('');
            }}
            id="ci-scan-qr-btn"
            className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <QrCode className="w-4 h-4 text-cyan-400" /> Scan Barcode / QR
          </button>

          <button
            type="button"
            onClick={() => {
              const auditText = auditLog.map(a => `[${a.time}] ${a.indicatorType} Lot:${a.lotNumber} Result:${a.result} Load:${a.loadId} Op:${a.operator} - ${a.action}`).join('\n');
              const blob = new Blob([auditText], { type: 'text/plain' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `Chemical_Indicator_Audit_Log_${new Date().toISOString().slice(0,10)}.txt`;
              a.click();
              triggerToast('Audit Log exported successfully.');
            }}
            id="ci-export-audit-btn"
            className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" /> Export Audit Log
          </button>
        </div>
      </div>

      {/* 4. EXPIRY & LOT ALERTS SECTION */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-3">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" /> LOT EXPIRING SOON & EXPIRED ALERTS
          </h3>
          <span className="text-[10px] font-mono text-slate-400 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
            Automated Inventory Expiry Monitor
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {lots.filter(l => l.status !== 'Active').map((lot) => (
            <div
              key={lot.lotNumber}
              className={`p-4 rounded-2xl border flex items-start justify-between gap-3 ${
                lot.isExpired
                  ? 'bg-rose-500/10 border-rose-500/40 text-rose-200'
                  : 'bg-amber-500/10 border-amber-500/40 text-amber-200'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-mono font-extrabold px-2 py-0.5 rounded-full ${
                    lot.isExpired ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  }`}>
                    {lot.isExpired ? 'EXPIRED — DO NOT USE' : 'LOT EXPIRING SOON'}
                  </span>
                  <span className="text-xs font-bold text-slate-100">{lot.lotNumber}</span>
                </div>
                <p className="text-xs font-medium text-slate-200">{lot.productName}</p>
                <p className="text-[11px] text-slate-400 font-mono">
                  Expiry Date: <strong className="text-slate-200">{lot.expiryDate}</strong> • Remaining: <strong className={lot.isExpired ? 'text-rose-400' : 'text-amber-300'}>{lot.isExpired ? 'EXPIRED' : `${lot.remainingDays} days`}</strong>
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  triggerToast(`Lot ${lot.lotNumber} reviewed. Status: ${lot.isExpired ? 'EXPIRED / BLOCKED' : 'EXPIRING SOON'}`);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 cursor-pointer ${
                  lot.isExpired
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 hover:bg-rose-500/30'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30'
                }`}
              >
                Review Lot
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 5. SEARCH & FILTERS BAR */}
      <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-3xl shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Filter className="w-4 h-4 text-cyan-400" /> Chemical Indicator Batch Filter & Search
            </h3>
            <p className="text-xs text-slate-400">
              Filter records by Indicator Type, Result (PASS / FAIL / PENDING), Sterilization Process, and Load ID
            </p>
          </div>

          <span className="text-[11px] font-mono text-slate-400 bg-slate-950 px-3 py-1 rounded-xl border border-slate-800">
            Showing {filteredRecords.length} of {records.length} Records
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {/* Search Input */}
          <div className="relative sm:col-span-2">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              id="ci-search-input"
              placeholder="Search Test ID, Lot Number, Load ID, Package ID..."
              className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-2xl py-2.5 px-3.5 pl-10 text-xs text-slate-100 placeholder-slate-500 font-mono"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          </div>

          {/* Result Filter */}
          <div>
            <select
              value={filterResult}
              onChange={(e) => setFilterResult(e.target.value)}
              id="ci-filter-result"
              className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-2xl p-2.5 font-mono"
            >
              <option value="ALL">Result: ALL</option>
              <option value="PASS">Result: PASS</option>
              <option value="FAIL">Result: FAIL</option>
              <option value="PENDING">Result: PENDING</option>
              <option value="EXPIRED">Result: EXPIRED</option>
            </select>
          </div>

          {/* Indicator Type Filter */}
          <div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              id="ci-filter-type"
              className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-2xl p-2.5 font-mono"
            >
              <option value="ALL">Type: ALL</option>
              <option value="Type 1">Type 1 — Process</option>
              <option value="Type 3">Type 3 — Single Var</option>
              <option value="Type 4">Type 4 — Multi-var</option>
              <option value="Type 5">Type 5 — Integrating</option>
              <option value="Type 6">Type 6 — Emulating</option>
            </select>
          </div>

          {/* Process Filter */}
          <div>
            <select
              value={filterProcess}
              onChange={(e) => setFilterProcess(e.target.value)}
              id="ci-filter-process"
              className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-2xl p-2.5 font-mono"
            >
              <option value="ALL">Process: ALL</option>
              <option value="Steam">Process: Steam</option>
              <option value="ETO">Process: ETO</option>
              <option value="Other Hospital-Approved Process">Process: Other</option>
            </select>
          </div>
        </div>
      </div>

      {/* 6. ACTIVE / RECENT BATCHES TABLE */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" /> Active / Recent Indicator Batch Testing Records ({filteredRecords.length})
          </h3>
          <span className="text-[11px] text-slate-400 font-mono">
            Full sterilization-load traceability linked
          </span>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950/60">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/90 text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                <th className="p-3.5">Test ID / Date</th>
                <th className="p-3.5">Indicator Type / Product</th>
                <th className="p-3.5">Lot / Expiry</th>
                <th className="p-3.5">Sterilization Load</th>
                <th className="p-3.5">Result</th>
                <th className="p-3.5">Tested By</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-xs font-sans text-slate-200">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-500 font-mono text-xs">
                    No chemical indicator test records found matching current search and filter criteria.
                  </td>
                </tr>
              ) : (
                filteredRecords.map((rec) => (
                  <tr key={rec.id} className="hover:bg-slate-900/80 transition-colors">
                    {/* Test ID */}
                    <td className="p-3.5 font-mono">
                      <span className="font-bold text-cyan-300 block">{rec.testId}</span>
                      <span className="text-[10px] text-slate-500 block">{rec.dateTime}</span>
                    </td>

                    {/* Indicator Type / Product */}
                    <td className="p-3.5">
                      <span className="font-semibold text-slate-100 block">{rec.productName}</span>
                      <span className="text-[10px] text-cyan-400 font-mono block">{rec.indicatorType}</span>
                    </td>

                    {/* Lot / Expiry */}
                    <td className="p-3.5 font-mono">
                      <span className="font-bold text-slate-300 block">{rec.lotNumber}</span>
                      <span className="text-[10px] text-slate-500 block">Exp: {rec.expiryDate}</span>
                    </td>

                    {/* Sterilization Load */}
                    <td className="p-3.5 font-mono">
                      <button
                        type="button"
                        onClick={() => onNavigateToTraceability(rec.sterilizationLoadId)}
                        className="font-bold text-cyan-400 hover:text-cyan-300 hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        {rec.sterilizationLoadId} <ExternalLink className="w-3 h-3 text-cyan-400" />
                      </button>
                      <span className="text-[10px] text-slate-500 block">Pkg: {rec.packageReference}</span>
                    </td>

                    {/* Result */}
                    <td className="p-3.5">
                      {rec.result === 'PASS' ? (
                        <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-[10px] font-mono font-bold inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-emerald-400" /> PASS
                        </span>
                      ) : rec.result === 'FAIL' ? (
                        <span className="px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-300 border border-rose-500/30 text-[10px] font-mono font-bold inline-flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 text-rose-400" /> FAIL
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 text-[10px] font-mono font-bold inline-flex items-center gap-1">
                          <Clock className="w-3 h-3 text-amber-400" /> NOT VERIFIED
                        </span>
                      )}
                    </td>

                    {/* Tested By */}
                    <td className="p-3.5 text-slate-300 text-[11px] font-mono">
                      {rec.testedBy}
                    </td>

                    {/* Status */}
                    <td className="p-3.5">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                        rec.status === 'Verified' ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' :
                        rec.status === 'QUARANTINE / REVIEW' || rec.status === 'HOLD' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 animate-pulse' :
                        'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                      }`}>
                        {rec.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="p-3.5 text-right space-x-1.5 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setSelectedRecordForDetail(rec)}
                        id={`ci-view-${rec.testId}`}
                        className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 text-[11px] font-medium transition-colors cursor-pointer"
                      >
                        View Details
                      </button>

                      {rec.result === 'FAIL' && (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedRecordForFailure(rec);
                            setFailureForm({
                              failureReason: rec.failureReason || 'Chemical indicator failed required color response.',
                              lotConfirmation: rec.lotNumber,
                              loadIdConfirmation: rec.sterilizationLoadId,
                              packageRefConfirmation: rec.packageReference,
                              operatorRemarks: rec.remarks || 'Load on immediate HOLD pending retest or QA supervisor clearance.'
                            });
                          }}
                          className="px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 text-[11px] font-bold transition-colors cursor-pointer"
                        >
                          Hold / Review
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => onNavigateToTraceability(rec.sterilizationLoadId)}
                        className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-[11px] font-medium transition-colors cursor-pointer"
                      >
                        Trace Load
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 7. AUDIT LOG SECTION */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
            <Clock className="w-4 h-4 text-cyan-400" /> Chemical Indicator Audit Log
          </h3>
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/30">
            Immutable Activity Trail
          </span>
        </div>

        <div className="space-y-2">
          {auditLog.map((log) => (
            <div
              key={log.id}
              className="p-3 bg-slate-950/80 border border-slate-800/80 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono"
            >
              <div className="flex items-center gap-3">
                <span className="text-cyan-400 font-bold bg-slate-900 px-2 py-0.5 rounded-lg border border-slate-800">
                  {log.time}
                </span>
                <div>
                  <p className="text-slate-200 font-semibold">
                    {log.indicatorType} • Lot: <strong className="text-slate-100">{log.lotNumber}</strong>
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Load: <strong className="text-cyan-300">{log.loadId}</strong> • Operator: <strong className="text-slate-300">{log.operator}</strong>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  log.result === 'PASS' ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30' :
                  log.result === 'FAIL' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' :
                  'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                }`}>
                  {log.result}
                </span>
                <span className="text-slate-400 text-[11px]">{log.action}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= MODAL 1: + NEW INDICATOR TEST FORM ================= */}
      {isNewTestModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-2xl w-full space-y-5 shadow-2xl relative my-8">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <FlaskConical className="w-5 h-5 text-cyan-400" />
                <h3 className="font-extrabold text-slate-100 text-lg">New Chemical Indicator Test Record</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsNewTestModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-100 rounded-lg bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveTestRecord} className="space-y-4 text-xs font-sans text-slate-200">
              
              {/* Lot Error Alert if expired lot chosen */}
              {lotSelectionError && (
                <div className="p-3 bg-rose-500/20 border border-rose-500/50 rounded-2xl text-rose-200 text-xs font-bold flex items-center gap-2 animate-pulse">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>{lotSelectionError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* A. Indicator Type */}
                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">A. Indicator Type *</label>
                  <select
                    value={newForm.indicatorType}
                    onChange={(e) => setNewForm({ ...newForm, indicatorType: e.target.value as ChemicalIndicatorRecord['indicatorType'] })}
                    className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-200 font-mono focus:border-cyan-500"
                    required
                  >
                    <option value="Type 1 — Process Indicator">Type 1 — Process Indicator</option>
                    <option value="Type 3 — Single Variable Indicator">Type 3 — Single Variable Indicator</option>
                    <option value="Type 4 — Multi-variable Indicator">Type 4 — Multi-variable Indicator</option>
                    <option value="Type 5 — Integrating Indicator">Type 5 — Integrating Indicator</option>
                    <option value="Type 6 — Emulating Indicator">Type 6 — Emulating Indicator</option>
                  </select>
                </div>

                {/* B. Product Name */}
                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">B. Indicator / Product Name *</label>
                  <input
                    type="text"
                    value={newForm.productName}
                    onChange={(e) => setNewForm({ ...newForm, productName: e.target.value })}
                    placeholder="e.g. Class 5 Integrating Indicator Strip"
                    className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-200 font-sans focus:border-cyan-500"
                    required
                  />
                </div>

                {/* C. Lot / Batch Number */}
                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">C. Lot / Batch Number *</label>
                  <div className="space-y-1">
                    <select
                      value={newForm.lotNumber}
                      onChange={(e) => handleLotSelect(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-200 font-mono focus:border-cyan-500"
                    >
                      {lots.map(l => (
                        <option key={l.lotNumber} value={l.lotNumber}>
                          {l.lotNumber} ({l.productName}) {l.isExpired ? '— EXPIRED' : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* D. Expiry Date */}
                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">D. Expiry Date *</label>
                  <input
                    type="text"
                    value={newForm.expiryDate}
                    onChange={(e) => setNewForm({ ...newForm, expiryDate: e.target.value })}
                    placeholder="12/31/2027"
                    className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-200 font-mono focus:border-cyan-500"
                    required
                  />
                </div>

                {/* E. Sterilization Process */}
                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">E. Sterilization Process *</label>
                  <select
                    value={newForm.process}
                    onChange={(e) => setNewForm({ ...newForm, process: e.target.value as ChemicalIndicatorRecord['process'] })}
                    className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-200 font-mono focus:border-cyan-500"
                    required
                  >
                    <option value="Steam">Steam</option>
                    <option value="ETO">ETO</option>
                    <option value="Other Hospital-Approved Process">Other Hospital-Approved Process</option>
                  </select>
                </div>

                {/* F. Sterilization Load ID */}
                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">F. Sterilization Load ID *</label>
                  <input
                    type="text"
                    value={newForm.sterilizationLoadId}
                    onChange={(e) => setNewForm({ ...newForm, sterilizationLoadId: e.target.value })}
                    placeholder="ST-2026-0809-004"
                    className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-200 font-mono focus:border-cyan-500"
                    required
                  />
                </div>

                {/* G. Package / Tray / Batch Reference */}
                <div className="sm:col-span-2">
                  <label className="text-slate-400 block mb-1 font-semibold">G. Package / Tray / Batch Reference</label>
                  <input
                    type="text"
                    value={newForm.packageReference}
                    onChange={(e) => setNewForm({ ...newForm, packageReference: e.target.value })}
                    placeholder="e.g. PKG-2026-5158 or TRY-MAJOR-SURG-01"
                    className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-200 font-mono focus:border-cyan-500"
                  />
                </div>
              </div>

              {/* H. Test Result buttons */}
              <div className="space-y-1.5 pt-2 border-t border-slate-800">
                <label className="text-slate-300 block font-bold">H. Test Result *</label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setNewForm({ ...newForm, result: 'PASS' })}
                    className={`py-3 rounded-2xl font-bold font-mono text-xs flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                      newForm.result === 'PASS'
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-lg scale-[1.02]'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-emerald-300'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" /> PASS
                  </button>

                  <button
                    type="button"
                    onClick={() => setNewForm({ ...newForm, result: 'FAIL' })}
                    className={`py-3 rounded-2xl font-bold font-mono text-xs flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                      newForm.result === 'FAIL'
                        ? 'bg-rose-500 text-slate-950 border-rose-400 shadow-lg scale-[1.02]'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-rose-300'
                    }`}
                  >
                    <AlertCircle className="w-4 h-4" /> FAIL
                  </button>

                  <button
                    type="button"
                    onClick={() => setNewForm({ ...newForm, result: 'NOT YET VERIFIED' })}
                    className={`py-3 rounded-2xl font-bold font-mono text-xs flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                      newForm.result === 'NOT YET VERIFIED'
                        ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg scale-[1.02]'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-amber-300'
                    }`}
                  >
                    <Clock className="w-4 h-4" /> NOT YET VERIFIED
                  </button>
                </div>
              </div>

              {/* I. Visual Result Verification */}
              <div>
                <label className="text-slate-400 block mb-1 font-semibold">I. Visual Result Verification *</label>
                <select
                  value={newForm.visualVerification}
                  onChange={(e) => setNewForm({ ...newForm, visualVerification: e.target.value as ChemicalIndicatorRecord['visualVerification'] })}
                  className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-200 font-sans focus:border-cyan-500"
                  required
                >
                  <option value="Expected color / response achieved">Expected color / response achieved</option>
                  <option value="No expected response">No expected response</option>
                  <option value="Abnormal / uncertain">Abnormal / uncertain</option>
                  <option value="Not applicable">Not applicable</option>
                </select>
                <p className="text-[10px] text-slate-500 mt-1">
                  Visual color standard review according to indicator manufacturer IFU.
                </p>
              </div>

              {/* J. Tested By & K. Date & Time */}
              <div className="grid grid-cols-2 gap-3 p-3 bg-slate-950 rounded-2xl border border-slate-800 font-mono text-[11px]">
                <div>
                  <span className="text-slate-500 block">J. Tested By:</span>
                  <span className="font-bold text-cyan-300">{user.name || 'Sterilization Specialist'} ({user.employeeId || 'EMP-8042'})</span>
                </div>

                <div>
                  <span className="text-slate-500 block">K. Date & Time:</span>
                  <span className="font-bold text-slate-300">AUTO TIMESTAMP (CURRENT)</span>
                </div>
              </div>

              {/* L. Remarks */}
              <div>
                <label className="text-slate-400 block mb-1 font-semibold">L. Remarks (Optional)</label>
                <textarea
                  rows={2}
                  value={newForm.remarks}
                  onChange={(e) => setNewForm({ ...newForm, remarks: e.target.value })}
                  placeholder="e.g. Indicator response verified after completed steam cycle."
                  className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-200 font-sans focus:border-cyan-500"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsNewTestModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs cursor-pointer"
                >
                  CANCEL
                </button>

                <button
                  type="submit"
                  disabled={!!lotSelectionError}
                  id="ci-save-record-submit-btn"
                  className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-md transition-all cursor-pointer disabled:opacity-50"
                >
                  SAVE TEST RECORD
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* ================= MODAL 2: FAILED INDICATOR WORKFLOW PANEL ================= */}
      {selectedRecordForFailure && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border-2 border-rose-500/50 rounded-3xl p-6 max-w-2xl w-full space-y-5 shadow-2xl relative my-8">
            <div className="flex items-center justify-between border-b border-rose-500/30 pb-3">
              <div className="flex items-center gap-2 text-rose-400">
                <AlertTriangle className="w-6 h-6 animate-pulse" />
                <div>
                  <h3 className="font-extrabold text-slate-100 text-lg">CHEMICAL INDICATOR FAILURE</h3>
                  <p className="text-xs text-rose-300 font-mono font-bold">Status: FAILED — DO NOT RELEASE</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRecordForFailure(null)}
                className="p-1 text-slate-400 hover:text-slate-100 rounded-lg bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-2xl text-xs space-y-2 font-mono text-rose-200">
              <p className="font-bold text-rose-300 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-rose-400" /> MANDATORY ISOLATION & QA QUARANTINE PROTOCOL:
              </p>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                This sterilization load is strictly blocked from release to Operating Rooms or clinical units. Immediate quarantine, lot review, and QA verification are required.
              </p>
            </div>

            <div className="space-y-3 text-xs font-sans text-slate-200">
              <div className="grid grid-cols-2 gap-3 p-3 bg-slate-950 rounded-2xl border border-slate-800 font-mono text-[11px]">
                <div>
                  <span className="text-slate-500 block">Test ID:</span>
                  <span className="font-bold text-rose-400">{selectedRecordForFailure.testId}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Sterilization Load ID:</span>
                  <span className="font-bold text-cyan-300">{selectedRecordForFailure.sterilizationLoadId}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Lot Number:</span>
                  <span className="font-bold text-slate-200">{selectedRecordForFailure.lotNumber}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Package Reference:</span>
                  <span className="font-bold text-slate-200">{selectedRecordForFailure.packageReference}</span>
                </div>
              </div>

              <div>
                <label className="text-slate-300 block mb-1 font-bold">Failure Reason *</label>
                <textarea
                  rows={2}
                  value={failureForm.failureReason}
                  onChange={(e) => setFailureForm({ ...failureForm, failureReason: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-200 font-sans focus:border-rose-500"
                  required
                />
              </div>

              <div>
                <label className="text-slate-300 block mb-1 font-bold">Operator QA Remarks</label>
                <textarea
                  rows={2}
                  value={failureForm.operatorRemarks}
                  onChange={(e) => setFailureForm({ ...failureForm, operatorRemarks: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-200 font-sans focus:border-rose-500"
                />
              </div>

              {/* Failure Actions */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <span className="text-slate-400 text-[11px] font-mono block font-semibold">Available Mandatory Actions:</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => handleHoldAction('HOLD')}
                    className="p-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex flex-col items-center justify-center gap-1 transition-all cursor-pointer shadow-lg"
                  >
                    <AlertTriangle className="w-4 h-4" />
                    <span>PLACE LOAD / PACKAGE ON HOLD</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleHoldAction('RETEST')}
                    className="p-3 rounded-2xl bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs flex flex-col items-center justify-center gap-1 transition-all cursor-pointer shadow-lg"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>RETEST / REVERIFY</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleHoldAction('QA_REVIEW')}
                    className="p-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 font-bold text-xs flex flex-col items-center justify-center gap-1 transition-all cursor-pointer shadow-lg"
                  >
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    <span>RECORD QA REVIEW</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setSelectedRecordForFailure(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs cursor-pointer"
              >
                Close Warning Panel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL 3: VIEW RECORD DETAILS / PRINT ================= */}
      {selectedRecordForDetail && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-2xl w-full space-y-5 shadow-2xl relative my-8">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-cyan-400" />
                <h3 className="font-extrabold text-slate-100 text-lg">Chemical Indicator Test Certificate</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRecordForDetail(null)}
                className="p-1 text-slate-400 hover:text-slate-100 rounded-lg bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-4 font-mono text-xs text-slate-200">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase block">Test Reference</span>
                  <span className="text-lg font-extrabold text-cyan-300">{selectedRecordForDetail.testId}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-500 uppercase block">Status</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    selectedRecordForDetail.result === 'PASS' ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30' :
                    selectedRecordForDetail.result === 'FAIL' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' :
                    'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                  }`}>
                    {selectedRecordForDetail.result} ({selectedRecordForDetail.status})
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-[11px]">
                <div>
                  <span className="text-slate-500 block">Product Name:</span>
                  <span className="font-bold text-slate-100">{selectedRecordForDetail.productName}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Indicator Type:</span>
                  <span className="font-bold text-cyan-300">{selectedRecordForDetail.indicatorType}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Lot / Batch Number:</span>
                  <span className="font-bold text-slate-100">{selectedRecordForDetail.lotNumber}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Lot Expiry Date:</span>
                  <span className="font-bold text-slate-100">{selectedRecordForDetail.expiryDate}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Sterilization Process:</span>
                  <span className="font-bold text-slate-100">{selectedRecordForDetail.process}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Sterilization Load ID:</span>
                  <span className="font-bold text-cyan-400">{selectedRecordForDetail.sterilizationLoadId}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Package / Tray Ref:</span>
                  <span className="font-bold text-slate-100">{selectedRecordForDetail.packageReference}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Receiving Reference:</span>
                  <span className="font-bold text-slate-100">{selectedRecordForDetail.receivingRef || 'N/A'}</span>
                </div>
              </div>

              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                <span className="text-slate-400 block text-[10px]">Visual Response Verification:</span>
                <span className="font-bold text-emerald-300">{selectedRecordForDetail.visualVerification}</span>
              </div>

              {selectedRecordForDetail.remarks && (
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1 font-sans">
                  <span className="text-slate-400 block text-[10px] font-mono">Remarks / Observations:</span>
                  <p className="text-slate-200 text-xs">{selectedRecordForDetail.remarks}</p>
                </div>
              )}

              {selectedRecordForDetail.holdActionTaken && (
                <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl space-y-1 font-sans text-rose-200">
                  <span className="text-rose-400 block text-[10px] font-mono font-bold">Hold / Quarantine Action Taken:</span>
                  <p className="text-xs">{selectedRecordForDetail.holdActionTaken}</p>
                </div>
              )}

              <div className="flex items-center justify-between text-[10px] text-slate-500 border-t border-slate-800 pt-3">
                <span>Verified By: {selectedRecordForDetail.testedBy}</span>
                <span>Timestamp: {selectedRecordForDetail.dateTime}</span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  onNavigateToTraceability(selectedRecordForDetail.sterilizationLoadId);
                  setSelectedRecordForDetail(null);
                }}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <ExternalLink className="w-4 h-4 text-cyan-400" /> VIEW FULL TRACEABILITY
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    window.print();
                  }}
                  className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-4 h-4" /> Print Test Record
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedRecordForDetail(null)}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL 4: SCAN BARCODE / QR LOOKUP ================= */}
      {isScanModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <QrCode className="w-5 h-5 text-cyan-400" />
                <h3 className="font-extrabold text-slate-100 text-base">Scan Barcode / QR — Indicator Lookup</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsScanModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-100 rounded-lg bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-400">
              Frontend simulation search interface. Enter or scan Indicator Lot Number, Package ID, or Sterilization Load ID below:
            </p>

            <div className="space-y-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={scanQuery}
                  onChange={(e) => setScanQuery(e.target.value)}
                  placeholder="e.g. CI-TYPE5-9921 or ST-2026-0809-004"
                  className="flex-1 bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-2xl py-2.5 px-3.5 text-xs text-slate-100 font-mono"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleScanSearch();
                  }}
                />
                <button
                  type="button"
                  onClick={handleScanSearch}
                  className="px-4 py-2.5 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs cursor-pointer"
                >
                  Scan / Lookup
                </button>
              </div>

              {/* Sample Lookup Chips */}
              <div className="flex items-center gap-1.5 flex-wrap text-[10px] text-slate-400 font-mono">
                <span>Quick Test Scans:</span>
                <button
                  type="button"
                  onClick={() => { setScanQuery('CI-TYPE5-9921'); }}
                  className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-cyan-300"
                >
                  Lot CI-TYPE5-9921
                </button>
                <button
                  type="button"
                  onClick={() => { setScanQuery('ST-2026-0809-004'); }}
                  className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-cyan-300"
                >
                  Load ST-2026-0809-004
                </button>
              </div>

              {/* Error */}
              {scanError && (
                <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-2xl text-xs text-rose-300 font-mono">
                  {scanError}
                </div>
              )}

              {/* Result */}
              {scanResult && (
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2 text-xs font-mono text-slate-200">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="font-bold text-cyan-300">{scanResult.testId}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      scanResult.result === 'PASS' ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                    }`}>
                      {scanResult.result}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300 font-sans">{scanResult.productName}</p>
                  <p className="text-[11px] text-slate-400">Lot: <strong className="text-slate-200">{scanResult.lotNumber}</strong> | Load: <strong className="text-cyan-300">{scanResult.sterilizationLoadId}</strong></p>
                  
                  <div className="pt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedRecordForDetail(scanResult);
                        setIsScanModalOpen(false);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-[11px] font-bold cursor-pointer hover:bg-cyan-500/30"
                    >
                      View Full Certificate →
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* DISCREET CREATOR MARK FOOTER */}
      <CreatorMark className="pt-8" />

    </div>
  );
};
