import React, { useState } from 'react';
import {
  QrCode,
  Search,
  ArrowLeft,
  Clock,
  Activity,
  CheckCircle2,
  AlertCircle,
  FileText,
  Printer,
  Download,
  Tag,
  Eye,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Building2,
  Package,
  Inbox,
  Sparkles,
  SearchCheck,
  PackageCheck,
  Flame,
  Warehouse,
  Send,
  AlertTriangle,
  RefreshCw,
  UserCheck,
  MapPin,
  Calendar,
  Layers,
  FileCheck,
  X,
  Info,
  Sliders,
  Check
} from 'lucide-react';
import { User, ReceivedItem } from '../../types';
import { CreatorMark } from '../Common/CreatorMark';

interface TraceabilityModuleProps {
  user: User;
  onBackToDashboard: () => void;
  receivingQueue?: ReceivedItem[];
}

export interface TraceabilityRecord {
  packageId: string;
  referenceId: string;
  trayId: string;
  setName: string;
  department: string;
  sterilizationLoadId: string;
  etoLoadId?: string;
  dispatchRequestId: string;
  dispatchId: string;
  barcode: string;
  
  // Summary Statuses
  currentStatus: string;
  sterilityStatus: string;
  packageIntegrity: string;
  sterilizationMethod: string;
  currentLocation: string;
  finalDestination: string;
  chainCompletedCount: number;

  // Audit timestamps & operators
  createdAt: string;
  lastUpdated: string;
  receivingOperator: string;
  deconOperator: string;
  inspector: string;
  packagingOperator: string;
  sterilizationOperator: string;
  storageLocation: string;
  dispatchOperator: string;
  receivingStaff: string;

  // Stages
  receiving: {
    reference: string;
    tray: string;
    set: string;
    source: string;
    receivedBy: string;
    receivedTime: string;
    status: string;
    conditions: string[];
    remarks: string;
  };
  decontamination: {
    cleaningMethod: string;
    equipment: string;
    operator: string;
    completedTime: string;
    parametersPassed: boolean;
    status: string;
  };
  inspectionAssembly: {
    inspector: string;
    result: string;
    instrumentCount: string;
    inspectionTime: string;
    magnificationCheckPassed: boolean;
    status: string;
  };
  packaging: {
    packageId: string;
    packagingSystem: string;
    externalCI: string;
    internalCI: string;
    packageIntegrity: string;
    operator: string;
    packagingTime: string;
    status: string;
  };
  sterilization: {
    loadId: string;
    sterilizer: string;
    cycle: string;
    exposure: string;
    ci: string;
    bi: string;
    cycleStatus: string;
    releaseDecision: string;
    sterilizationTime: string;
    operator: string;
    status: string;
  };
  releaseQA: {
    releaseId: string;
    verifiedBy: string;
    verificationTime: string;
    physicalChemicalVerification: string;
    biologicalIndicatorVerification: string;
    decision: string;
    status: string;
  };
  sterileStorage: {
    storageRack: string;
    location: string;
    storageTime: string;
    storageVerification: string;
    status: string;
  };
  issueDispatch: {
    requestId: string;
    dispatchId: string;
    department: string;
    receivedBy: string;
    location: string;
    dispatchTime: string;
    status: string;
  };

  exceptions: {
    id: string;
    timestamp: string;
    stage: string;
    type: string;
    description: string;
    resolution: string;
    resolvedBy: string;
  }[];
}

// PRIMARY DEMO TRACEABILITY RECORD MATCHING USER SPECIFICATIONS
const DEMO_TRACEABILITY_RECORD: TraceabilityRecord = {
  packageId: 'PKG-2026-5158',
  referenceId: 'RCV-2026-9038',
  trayId: 'TRAY-ER-502',
  setName: 'Trauma Requisition Set',
  department: 'Emergency / Operating Theatre',
  sterilizationLoadId: 'ST-2026-0809-004',
  dispatchRequestId: 'REQ-2026-OT-0185',
  dispatchId: 'DSP-2026-0810-001',
  barcode: 'BC-TRM-502-9038',

  currentStatus: 'DISPATCHED',
  sterilityStatus: 'RELEASED',
  packageIntegrity: 'VERIFIED',
  sterilizationMethod: 'Pre-vacuum Steam (134°C)',
  currentLocation: 'Operating Theatre — OR-02',
  finalDestination: 'Operating Theatre (OT)',
  chainCompletedCount: 8,

  createdAt: '2026-08-09 07:15 AM',
  lastUpdated: '2026-08-10 10:15 AM',
  receivingOperator: 'Sterilization Specialist (EMP-8042)',
  deconOperator: 'Tech DEC-3029',
  inspector: 'Tech INS-502',
  packagingOperator: 'Sterilization Specialist (EMP-8042)',
  sterilizationOperator: 'Tech STR-102',
  storageLocation: 'SS-01 (General Sterile Rack A)',
  dispatchOperator: 'Tech DSP-104',
  receivingStaff: 'Nurse Sarah (OT Lead)',

  receiving: {
    reference: 'RCV-2026-9038',
    tray: 'TRAY-ER-502',
    set: 'Trauma Requisition Set',
    source: 'Emergency',
    receivedBy: 'Sterilization Specialist (EMP-8042)',
    receivedTime: '07:15 AM (Aug 09)',
    status: 'Received → Decontamination Queue',
    conditions: ['Intact', 'Used Tray', 'Gross Soil Present'],
    remarks: 'High-priority trauma set received directly from ER Trauma Bay 2.'
  },
  decontamination: {
    cleaningMethod: 'Washer Disinfector',
    equipment: 'WD-01',
    operator: 'Tech DEC-3029',
    completedTime: '10:55 AM (Aug 09)',
    parametersPassed: true,
    status: 'Cleaning Complete'
  },
  inspectionAssembly: {
    inspector: 'Tech INS-502',
    result: 'PASS — READY FOR PACKAGING',
    instrumentCount: '24 Expected / 24 Verified',
    inspectionTime: '11:30 AM (Aug 09)',
    magnificationCheckPassed: true,
    status: 'Assembly Verified'
  },
  packaging: {
    packageId: 'PKG-2026-5158',
    packagingSystem: 'Medical Grade Paper / Approved Sterile Barrier',
    externalCI: 'PASS',
    internalCI: 'Class 5 Integrating Indicator — PASS',
    packageIntegrity: 'VERIFIED INTACT',
    operator: 'Sterilization Specialist (EMP-8042)',
    packagingTime: '12:15 PM (Aug 09)',
    status: 'Packaging Complete'
  },
  sterilization: {
    loadId: 'ST-2026-0809-004',
    sterilizer: 'AUT-01 Getinge',
    cycle: 'Pre-vacuum Steam 134°C',
    exposure: '4 minutes',
    ci: 'PASS',
    bi: 'PASS',
    cycleStatus: 'COMPLETE',
    releaseDecision: 'RELEASED TO STERILE STORAGE',
    sterilizationTime: '02:00 PM (Aug 09)',
    operator: 'Tech STR-102',
    status: 'Sterilized — Released'
  },
  releaseQA: {
    releaseId: 'REL-2026-0809-004',
    verifiedBy: 'Quality Officer (EMP-9011)',
    verificationTime: '03:15 PM (Aug 09)',
    physicalChemicalVerification: 'PASS — Cycle chart & Class 5 CI Verified',
    biologicalIndicatorVerification: 'PASS (Negative Growth @ 24h readout)',
    decision: 'RELEASED',
    status: 'QA Approved'
  },
  sterileStorage: {
    storageRack: 'SS-01',
    location: 'General Sterile Rack A',
    storageTime: '03:30 PM (Aug 09)',
    storageVerification: 'PASS',
    status: 'Stored / Available'
  },
  issueDispatch: {
    requestId: 'REQ-2026-OT-0185',
    dispatchId: 'DSP-2026-0810-001',
    department: 'Operating Theatre (OT)',
    receivedBy: 'Nurse Sarah (OT Lead)',
    location: 'OR-02 Anteroom',
    dispatchTime: '10:15 AM (Aug 10)',
    status: 'HANDOVER COMPLETED'
  },
  exceptions: []
};

// SECONDARY EXAMPLE WITH AN EXCEPTION RECORDED FOR TESTING
const DEMO_EXCEPTION_RECORD: TraceabilityRecord = {
  packageId: 'PKG-2026-5145',
  referenceId: 'RCV-2026-9058',
  trayId: 'TRAY-VAS-109',
  setName: 'Vascular Bypass Micro Instrument Set',
  department: 'Cardiovascular / ER',
  sterilizationLoadId: 'ST-2026-0809-003',
  dispatchRequestId: 'REQ-2026-EMG-0211',
  dispatchId: 'DSP-2026-HOLD-002',
  barcode: 'BC-VAS-109-9058',

  currentStatus: 'ON HOLD / QUARANTINE',
  sterilityStatus: 'HOLD EXCEPTION',
  packageIntegrity: 'COMPROMISED (WRAP TEAR)',
  sterilizationMethod: 'Pre-vacuum Steam (134°C)',
  currentLocation: 'Sterile Storage — Quarantine Rack SS-06',
  finalDestination: 'Emergency Trauma Bay 1',
  chainCompletedCount: 6,

  createdAt: '2026-08-09 06:00 AM',
  lastUpdated: '2026-08-10 11:15 AM',
  receivingOperator: 'Tech RCV-103',
  deconOperator: 'Tech DEC-201',
  inspector: 'Tech INS-108',
  packagingOperator: 'Tech PKG-202',
  sterilizationOperator: 'Tech STR-102',
  storageLocation: 'SS-06 (Quarantine / Hold)',
  dispatchOperator: 'N/A — Blocked',
  receivingStaff: 'Nurse David (Pending)',

  receiving: {
    reference: 'RCV-2026-9058',
    tray: 'TRAY-VAS-109',
    set: 'Vascular Bypass Micro Instrument Set',
    source: 'Cardiovascular Operating Room',
    receivedBy: 'Tech RCV-103',
    receivedTime: '06:00 AM (Aug 09)',
    status: 'Received',
    conditions: ['Used', 'Delicate Micro Instruments'],
    remarks: 'Micro instruments required immediate inspection.'
  },
  decontamination: {
    cleaningMethod: 'Manual Pre-Soak + Ultrasonic Washer',
    equipment: 'US-02 / WD-02',
    operator: 'Tech DEC-201',
    completedTime: '07:15 AM (Aug 09)',
    parametersPassed: true,
    status: 'Cleaning Complete'
  },
  inspectionAssembly: {
    inspector: 'Tech INS-108',
    result: 'PASS',
    instrumentCount: '18 Expected / 18 Verified',
    inspectionTime: '08:00 AM (Aug 09)',
    magnificationCheckPassed: true,
    status: 'Assembly Verified'
  },
  packaging: {
    packageId: 'PKG-2026-5145',
    packagingSystem: 'CSR Nonwoven Single Wrap',
    externalCI: 'PASS',
    internalCI: 'Class 5 Integrating Indicator — PASS',
    packageIntegrity: 'PASS AT PACKAGING',
    operator: 'Tech PKG-202',
    packagingTime: '08:30 AM (Aug 09)',
    status: 'Packaging Complete'
  },
  sterilization: {
    loadId: 'ST-2026-0809-003',
    sterilizer: 'Steam Autoclave #02',
    cycle: 'Pre-vacuum Steam 134°C',
    exposure: '4 minutes',
    ci: 'PASS',
    bi: 'PASS',
    cycleStatus: 'COMPLETE',
    releaseDecision: 'RELEASED TO STERILE STORAGE',
    sterilizationTime: '09:30 AM (Aug 09)',
    operator: 'Tech STR-102',
    status: 'Sterilized'
  },
  releaseQA: {
    releaseId: 'REL-2026-0809-003',
    verifiedBy: 'Quality Officer (EMP-9011)',
    verificationTime: '10:15 AM (Aug 09)',
    physicalChemicalVerification: 'PASS',
    biologicalIndicatorVerification: 'PASS',
    decision: 'RELEASED',
    status: 'QA Approved'
  },
  sterileStorage: {
    storageRack: 'SS-06',
    location: 'Quarantine Rack SS-06',
    storageTime: '11:15 AM (Aug 10)',
    storageVerification: 'FAIL — WRAP TEAR DETECTED',
    status: 'In Storage Quarantine / Hold'
  },
  issueDispatch: {
    requestId: 'REQ-2026-EMG-0211',
    dispatchId: 'DSP-2026-HOLD-002',
    department: 'Emergency',
    receivedBy: 'N/A',
    location: 'N/A',
    dispatchTime: 'N/A',
    status: 'BLOCKED / ON HOLD'
  },
  exceptions: [
    {
      id: 'EXC-2026-0810-09',
      timestamp: '2026-08-10 11:15 AM',
      stage: 'Sterile Storage',
      type: 'Package Integrity Failure',
      description: 'Corner tear noted on outer CSR wrap during routine storage audit. Sterile barrier compromised.',
      resolution: 'Package flagged in system as Quarantine / Hold. Transferred to Decontamination for full re-cleaning, re-inspection and re-wrapping.',
      resolvedBy: 'Tech STR-104 & QA Lead'
    }
  ]
};

// TERTIARY EXAMPLE FOR PLASMA / LOW-TEMPERATURE STERILIZATION
const DEMO_PLASMA_RECORD: TraceabilityRecord = {
  packageId: 'PKG-2026-5162',
  referenceId: 'RCV-2026-9042',
  trayId: 'TRAY-OT-PL-210',
  setName: 'Flexible Optical Instrument Set',
  department: 'Operating Theatre',
  sterilizationLoadId: 'PL-2026-0810-001',
  dispatchRequestId: 'REQ-2026-OT-0199',
  dispatchId: 'DSP-2026-0810-004',
  barcode: 'BC-OPT-210-9042',

  currentStatus: 'STORED IN STERILE BAY',
  sterilityStatus: 'RELEASED',
  packageIntegrity: 'VERIFIED INTACT',
  sterilizationMethod: 'Hydrogen Peroxide Low-Temperature Sterilization',
  currentLocation: 'Sterile Storage — Low-Temp Rack Bay 01',
  finalDestination: 'Operating Theatre — OT 04',
  chainCompletedCount: 7,

  createdAt: '2026-08-10 08:30 AM',
  lastUpdated: '2026-08-10 11:45 AM',
  receivingOperator: 'Sterilization Specialist (EMP-8042)',
  deconOperator: 'Tech DEC-3029',
  inspector: 'Tech INS-502',
  packagingOperator: 'Sterilization Specialist (EMP-8042)',
  sterilizationOperator: 'Sterilization Specialist (EMP-8042)',
  storageLocation: 'Low-Temp Rack Bay 01 (Bin 04)',
  dispatchOperator: 'Tech DSP-104',
  receivingStaff: 'Nurse OT-04',

  receiving: {
    reference: 'RCV-2026-9042',
    tray: 'TRAY-OT-PL-210',
    set: 'Flexible Optical Instrument Set',
    source: 'Operating Theatre',
    receivedBy: 'Sterilization Specialist (EMP-8042)',
    receivedTime: '08:30 AM (Aug 10)',
    status: 'Received → Decontamination Queue',
    conditions: ['Intact', 'Moisture-Sensitive Optical Device'],
    remarks: 'Delicate flexible endoscope camera set for low-temp processing.'
  },
  decontamination: {
    cleaningMethod: 'Manual Pre-Clean + Ultrasonic (Enzymatic)',
    equipment: 'US-01 / Decon Bay #01',
    operator: 'Tech DEC-3029',
    completedTime: '09:15 AM (Aug 10)',
    parametersPassed: true,
    status: 'Cleaning Complete'
  },
  inspectionAssembly: {
    inspector: 'Tech INS-502',
    result: 'PASS — READY FOR PACKAGING',
    instrumentCount: '12 Expected / 12 Verified',
    inspectionTime: '09:45 AM (Aug 10)',
    magnificationCheckPassed: true,
    status: 'Assembly Verified'
  },
  packaging: {
    packageId: 'PKG-2026-5162',
    packagingSystem: 'Approved Tyvek / Poly Pouch',
    externalCI: 'PASS',
    internalCI: 'Low-Temp Chemical Indicator — PASS',
    packageIntegrity: 'VERIFIED INTACT',
    operator: 'Sterilization Specialist (EMP-8042)',
    packagingTime: '10:15 AM (Aug 10)',
    status: 'Packaging Complete'
  },
  sterilization: {
    loadId: 'PL-2026-0810-001',
    sterilizer: 'PL-01 Hydrogen Peroxide System',
    cycle: 'Hospital Validated Plasma Cycle',
    exposure: '28 minutes',
    ci: 'PASS',
    bi: 'PASS',
    cycleStatus: 'COMPLETE',
    releaseDecision: 'RELEASED TO STERILE STORAGE',
    sterilizationTime: '11:00 AM (Aug 10)',
    operator: 'Sterilization Specialist (EMP-8042)',
    status: 'Sterilized — Released'
  },
  releaseQA: {
    releaseId: 'REL-PL-2026-0810-001',
    verifiedBy: 'Quality Assurance Auditor',
    verificationTime: '11:30 AM (Aug 10)',
    physicalChemicalVerification: 'PASS — Cycle telemetry & H₂O₂ CI Verified',
    biologicalIndicatorVerification: 'PASS (Low-Temp BI Negative @ Readout)',
    decision: 'RELEASED',
    status: 'QA Approved'
  },
  sterileStorage: {
    storageRack: 'SS-PL-01',
    location: 'Low-Temp Sterile Storage Bay 01',
    storageTime: '11:45 AM (Aug 10)',
    storageVerification: 'PASS',
    status: 'In Sterile Storage — Ready for Issue'
  },
  issueDispatch: {
    requestId: 'REQ-2026-OT-0199',
    dispatchId: 'DSP-2026-0810-004',
    department: 'Operating Theatre',
    receivedBy: 'Nurse OT-04',
    location: 'OT-04 Holding Bay',
    dispatchTime: 'Pending Dispatch',
    status: 'Ready for Issue'
  },
  exceptions: []
};

export const TraceabilityModule: React.FC<TraceabilityModuleProps> = ({
  user,
  onBackToDashboard
}) => {
  // Universal Search State
  const [searchInput, setSearchInput] = useState<string>('PKG-2026-5158');
  const [activeRecord, setActiveRecord] = useState<TraceabilityRecord>(DEMO_TRACEABILITY_RECORD);
  const [searchMessage, setSearchMessage] = useState<string | null>(null);

  // Accordion Expand/Collapse State for 8 Stages
  const [expandedStages, setExpandedStages] = useState<Record<string, boolean>>({
    receiving: true,
    decontamination: true,
    inspectionAssembly: true,
    packaging: true,
    sterilization: true,
    releaseQA: true,
    sterileStorage: true,
    issueDispatch: true
  });

  // Action Modals / Dialogs
  const [activeModal, setActiveModal] = useState<'barcodeModal' | 'printRecord' | 'exportAudit' | 'printBarcode' | 'packageLabel' | null>(null);
  const [modalContent, setModalContent] = useState<{ title: string; body: React.ReactNode } | null>(null);

  // Search Handler
  const handleSearch = (term?: string) => {
    const query = (term !== undefined ? term : searchInput).trim().toUpperCase();
    
    if (!query) {
      setSearchMessage('Please enter a valid Tray ID, Package ID, Reference ID, Load ID, or Dispatch ID.');
      return;
    }

    setSearchMessage(null);

    // Matching logic
    if (
      query === 'PKG-2026-5158' ||
      query === 'RCV-2026-9038' ||
      query === 'TRAY-ER-502' ||
      query === 'ST-2026-0809-004' ||
      query === 'REQ-2026-OT-0185' ||
      query === 'DSP-2026-0810-001' ||
      query.includes('5158') ||
      query.includes('TRAUMA')
    ) {
      setActiveRecord(DEMO_TRACEABILITY_RECORD);
    } else if (
      query === 'PKG-2026-5145' ||
      query === 'RCV-2026-9058' ||
      query === 'TRAY-VAS-109' ||
      query === 'ST-2026-0809-003' ||
      query.includes('5145') ||
      query.includes('VASCULAR') ||
      query.includes('HOLD')
    ) {
      setActiveRecord(DEMO_EXCEPTION_RECORD);
    } else if (
      query === 'PKG-2026-5162' ||
      query === 'RCV-2026-9042' ||
      query === 'TRAY-OT-PL-210' ||
      query === 'PL-2026-0810-001' ||
      query.startsWith('PL-') ||
      query.includes('5162') ||
      query.includes('PLASMA') ||
      query.includes('OPTICAL')
    ) {
      setActiveRecord(DEMO_PLASMA_RECORD);
    } else {
      // Dynamic fallback record generated from search term
      const dynamicRecord: TraceabilityRecord = {
        ...DEMO_TRACEABILITY_RECORD,
        packageId: query.startsWith('PKG') ? query : `PKG-${query.substring(0, 10)}`,
        referenceId: `RCV-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        trayId: `TRAY-SEARCH-${query.substring(0, 5)}`,
        setName: `Search Result: Set ${query}`,
        barcode: `BC-${query}`,
        createdAt: '2026-08-10 08:00 AM',
        lastUpdated: '2026-08-10 10:30 AM'
      };
      setActiveRecord(dynamicRecord);
    }
  };

  const toggleStage = (stageKey: string) => {
    setExpandedStages(prev => ({ ...prev, [stageKey]: !prev[stageKey] }));
  };

  const expandAll = () => {
    setExpandedStages({
      receiving: true,
      decontamination: true,
      inspectionAssembly: true,
      packaging: true,
      sterilization: true,
      releaseQA: true,
      sterileStorage: true,
      issueDispatch: true
    });
  };

  const collapseAll = () => {
    setExpandedStages({
      receiving: false,
      decontamination: false,
      inspectionAssembly: false,
      packaging: false,
      sterilization: false,
      releaseQA: false,
      sterileStorage: false,
      issueDispatch: false
    });
  };

  // Quick preset searches
  const runPreset = (id: string) => {
    setSearchInput(id);
    handleSearch(id);
  };

  // Modal Handlers
  const openScannerNotice = () => {
    setModalContent({
      title: 'Barcode / QR Scanner Integration',
      body: (
        <div className="space-y-4 text-xs text-slate-300">
          <div className="p-3.5 bg-cyan-500/10 border border-cyan-500/30 rounded-2xl flex items-start gap-3">
            <QrCode className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-cyan-300">Scanner integration coming in a future phase.</p>
              <p className="text-[11px] text-slate-400 mt-1">
                Hardware 2D Barcode & GS1 DataMatrix USB/Bluetooth scanner connection ready interface. Currently in frontend simulation mode.
              </p>
            </div>
          </div>
          <p className="text-slate-400">
            For testing, you can click any of the example IDs on screen or type any Package ID like <strong className="text-cyan-300 font-mono">PKG-2026-5158</strong> or <strong className="text-rose-300 font-mono">PKG-2026-5145</strong> into the search field.
          </p>
        </div>
      )
    });
    setActiveModal('barcodeModal');
  };

  const handlePrintRecord = () => {
    setModalContent({
      title: 'Print Traceability Record (SIMULATION)',
      body: (
        <div className="space-y-4 text-xs text-slate-300 font-mono">
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2 text-[11px]">
            <div className="flex justify-between border-b border-slate-800 pb-2">
              <span className="font-bold text-cyan-300">CSSD CONNECT TRACEABILITY AUDIT REPORT</span>
              <span className="text-slate-500">ISO 13485 / ST79</span>
            </div>
            <p><strong>Package ID:</strong> {activeRecord.packageId}</p>
            <p><strong>Set Name:</strong> {activeRecord.setName}</p>
            <p><strong>Sterilization Load:</strong> {activeRecord.sterilizationLoadId}</p>
            <p><strong>Dispatch Request:</strong> {activeRecord.dispatchRequestId}</p>
            <p><strong>Current Status:</strong> {activeRecord.currentStatus}</p>
            <p><strong>Destination:</strong> {activeRecord.finalDestination}</p>
            <div className="pt-2 text-[10px] text-emerald-400 border-t border-slate-800/60">
              ✓ Full 8-Stage Chain Verified • Audit Hash: 8f92a019e0b
            </div>
          </div>
          <p className="text-slate-400 font-sans text-xs">
            Simulation notification: Physical print dialog suppressed in demo environment. A printable PDF report has been generated in memory.
          </p>
        </div>
      )
    });
    setActiveModal('printRecord');
  };

  const handleExportAudit = () => {
    setModalContent({
      title: 'Export Audit Log (SIMULATION)',
      body: (
        <div className="space-y-3 text-xs text-slate-300">
          <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-center gap-3">
            <Download className="w-5 h-5 text-emerald-400 shrink-0" />
            <div>
              <p className="font-bold text-emerald-300">Audit Log Export Generated</p>
              <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                Filename: CSSD_Traceability_Audit_{activeRecord.packageId}.csv
              </p>
            </div>
          </div>
          <p className="text-slate-400">
            Export includes all 8 lifecycle stage timestamps, operator employee IDs, equipment IDs, chemical/biological indicator lot numbers, and handover records.
          </p>
        </div>
      )
    });
    setActiveModal('exportAudit');
  };

  const handlePrintBarcode = () => {
    setModalContent({
      title: 'Print Package Barcode Label (SIMULATION)',
      body: (
        <div className="space-y-4 text-xs text-slate-300">
          <div className="p-4 bg-slate-950 border border-cyan-500/40 rounded-2xl text-center space-y-2">
            <div className="inline-block p-2 bg-white rounded-lg">
              {/* Simulated barcode representation */}
              <div className="w-48 h-12 bg-slate-900 border border-slate-800 flex items-center justify-center font-mono text-[10px] text-slate-100 font-bold tracking-widest">
                |||||| | |||| ||| ||||||| |||
              </div>
            </div>
            <p className="font-mono text-xs font-bold text-cyan-300">{activeRecord.barcode}</p>
            <p className="font-mono text-[10px] text-slate-400">{activeRecord.setName} • {activeRecord.packageId}</p>
          </div>
          <p className="text-slate-400 text-center">
            BarTender / Zebra Thermal Printer command sent to Local CSSD Label Printer 01.
          </p>
        </div>
      )
    });
    setActiveModal('printBarcode');
  };

  const handleViewPackageLabel = () => {
    setModalContent({
      title: 'Sterile Barrier Package Label Specification',
      body: (
        <div className="space-y-3 text-xs text-slate-300 font-mono">
          <div className="p-4 bg-slate-950 border border-slate-700 rounded-2xl space-y-2 text-[11px]">
            <div className="flex justify-between items-center border-b border-slate-800 pb-2">
              <span className="text-cyan-300 font-bold">HOSPITAL CSSD STERILE PACKAGE LABEL</span>
              <span className="text-emerald-400 font-bold">STERILE</span>
            </div>
            <p><strong>Package ID:</strong> {activeRecord.packageId}</p>
            <p><strong>Set Name:</strong> {activeRecord.setName}</p>
            <p><strong>Tray ID:</strong> {activeRecord.trayId}</p>
            <p><strong>Sterilization Load:</strong> {activeRecord.sterilizationLoadId}</p>
            <p><strong>Sterilizer:</strong> {activeRecord.sterilization.sterilizer}</p>
            <p><strong>Sterilization Date:</strong> {activeRecord.sterilization.sterilizationTime}</p>
            <p><strong>Expiry Date:</strong> 2026-08-17 (6 Months Event-Related)</p>
            <p><strong>Operator:</strong> {activeRecord.packagingOperator}</p>
            <div className="pt-2 text-[10px] text-slate-500 border-t border-slate-800 flex justify-between">
              <span>Class 5 CI Verified</span>
              <span>Keep Dry • Do Not Use If Damaged</span>
            </div>
          </div>
        </div>
      )
    });
    setActiveModal('packageLabel');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fade-in relative pb-16">
      
      {/* 1. HEADER BANNER */}
      <div className="relative overflow-hidden bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={onBackToDashboard}
                id="traceability-back-dashboard-btn"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-300 text-xs font-medium transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Return to Operations Dashboard
              </button>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
                <QrCode className="w-3.5 h-3.5 text-cyan-400" /> Full Lifecycle Traceability Workstation
              </span>

              {/* DEMO / FRONTEND SIMULATION BADGE */}
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold">
                <Info className="w-3 h-3 text-amber-400" /> DEMO / FRONTEND SIMULATION
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
              CSSD Instrument & <span className="text-cyan-400">Set Traceability</span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
              Complete end-to-end provenance tracking • Search any Tray ID, Package ID, Receiving Reference, Sterilization Load, or Dispatch ID to inspect full 8-stage lifecycle history.
            </p>
          </div>

          {/* User / Workstation Badge */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 shrink-0">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-cyan-400">
                <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
                <span>Audit Workstation Active</span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono">
                Shift: <strong className="text-emerald-400">{user.shift} Shift</strong> • Terminal #04
              </p>
            </div>

            <div className="hidden sm:block w-px h-8 bg-slate-800" />

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 flex items-center justify-center font-bold text-sm font-mono">
                {user.employeeId.substring(0, 3)}
              </div>
              <div>
                <p className="text-xs font-bold text-slate-200">{user.name}</p>
                <p className="text-[11px] text-slate-400 font-mono">ID: {user.employeeId} • {user.role}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* COMPLIANCE & SAFETY NOTICE BANNER */}
      <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-2xl flex items-start gap-3 shadow-lg">
        <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs text-slate-300">
          <p className="font-semibold text-slate-200 flex items-center gap-2">
            <span>Healthcare Quality & Traceability Notice:</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
              ISO 13485 & ANSI/AAMI ST79 Audit Compliant
            </span>
          </p>
          <p className="text-slate-400 leading-relaxed text-[11px]">
            Displayed data is simulated frontend data for platform evaluation. Actual hospital traceability must strictly adhere to hospital-approved Standard Operating Procedures (SOPs), device manufacturer Instructions for Use (IFU), and applicable regulatory standards.
          </p>
        </div>
      </div>

      {/* 2. UNIVERSAL SEARCH SECTION */}
      <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-3xl shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h2 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Search className="w-4 h-4 text-cyan-400" /> Universal Traceability Search
            </h2>
            <p className="text-xs text-slate-400">
              Enter any CSSD tracking identifier below to retrieve the full 8-stage audit trail.
            </p>
          </div>

          {/* Quick preset buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[11px] text-slate-400 font-mono">Demo Presets:</span>
            <button
              type="button"
              onClick={() => runPreset('PKG-2026-5158')}
              className="px-2.5 py-1 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-mono font-bold transition-all cursor-pointer"
            >
              PKG-2026-5158 (Standard Dispatched)
            </button>
            <button
              type="button"
              onClick={() => runPreset('PKG-2026-5145')}
              className="px-2.5 py-1 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 text-xs font-mono font-bold transition-all cursor-pointer"
            >
              PKG-2026-5145 (Hold / Exception)
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-stretch gap-3">
          {/* Input field */}
          <div className="relative flex-1">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              id="traceability-search-input"
              placeholder="Search by Package ID (e.g. PKG-2026-5158), Tray ID, Load ID, Reference, or Dispatch ID..."
              className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-2xl py-3 px-4 pl-11 text-xs sm:text-sm text-slate-100 placeholder-slate-500 font-mono"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
            
            {searchInput && (
              <button
                type="button"
                onClick={() => setSearchInput('')}
                className="absolute right-3 top-3 text-slate-500 hover:text-slate-200 text-xs font-mono p-1"
              >
                Clear
              </button>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleSearch()}
              id="traceability-search-btn"
              className="px-5 py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all shadow-lg flex items-center gap-2 cursor-pointer shrink-0"
            >
              <Search className="w-4 h-4" /> Search
            </button>

            <button
              type="button"
              onClick={openScannerNotice}
              id="traceability-scan-barcode-btn"
              className="px-4 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 font-bold text-xs transition-all flex items-center gap-2 cursor-pointer shrink-0"
            >
              <QrCode className="w-4 h-4 text-cyan-400" /> Scan Barcode / QR
            </button>

            <button
              type="button"
              onClick={() => {
                setSearchInput('');
                setSearchMessage(null);
              }}
              className="px-3.5 py-3 rounded-2xl bg-slate-950 hover:bg-slate-800 text-slate-400 border border-slate-800 text-xs font-mono transition-all cursor-pointer"
            >
              Clear
            </button>
          </div>
        </div>

        {/* Supported Identifier Tags */}
        <div className="flex items-center gap-2 text-[11px] text-slate-400 flex-wrap pt-1">
          <span className="font-mono text-slate-500">Searchable Identifiers:</span>
          <span className="px-2 py-0.5 rounded-lg bg-slate-950 border border-slate-800 font-mono">Receiving Ref (RCV-*)</span>
          <span className="px-2 py-0.5 rounded-lg bg-slate-950 border border-slate-800 font-mono">Tray ID (TRAY-*)</span>
          <span className="px-2 py-0.5 rounded-lg bg-slate-950 border border-slate-800 font-mono">Package ID (PKG-*)</span>
          <span className="px-2 py-0.5 rounded-lg bg-slate-950 border border-slate-800 font-mono">Steam Load (ST-*)</span>
          <span className="px-2 py-0.5 rounded-lg bg-slate-950 border border-slate-800 font-mono">ETO Load (ETO-*)</span>
          <span className="px-2 py-0.5 rounded-lg bg-slate-950 border border-slate-800 font-mono">Dispatch Request (REQ-*)</span>
          <span className="px-2 py-0.5 rounded-lg bg-slate-950 border border-slate-800 font-mono">Dispatch ID (DSP-*)</span>
        </div>

        {searchMessage && (
          <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-300 text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{searchMessage}</span>
          </div>
        )}
      </div>

      {/* 3. TRACEABILITY SUMMARY CARD (TOP KEY METRICS & STATUS) */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />

        {/* Top Header Row of Summary Card */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-mono font-bold">
                Package ID: {activeRecord.packageId}
              </span>

              <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 text-xs font-mono">
                Tray ID: {activeRecord.trayId}
              </span>

              <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 text-xs font-mono">
                Ref: {activeRecord.referenceId}
              </span>
            </div>

            <h3 className="text-xl font-extrabold text-slate-100 tracking-tight pt-1">
              {activeRecord.setName}
            </h3>
            
            <p className="text-xs text-slate-400">
              Department: <strong className="text-slate-200">{activeRecord.department}</strong> • Barcode: <span className="font-mono text-cyan-300">{activeRecord.barcode}</span>
            </p>
          </div>

          {/* Action Document Buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={handlePrintRecord}
              id="traceability-print-record-btn"
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-cyan-400" /> Print Record
            </button>

            <button
              type="button"
              onClick={handleExportAudit}
              id="traceability-export-audit-btn"
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-emerald-400" /> Export Audit
            </button>

            <button
              type="button"
              onClick={handlePrintBarcode}
              id="traceability-print-barcode-btn"
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-blue-300 border border-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Tag className="w-3.5 h-3.5 text-blue-400" /> Print Barcode
            </button>

            <button
              type="button"
              onClick={handleViewPackageLabel}
              id="traceability-view-label-btn"
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-indigo-300 border border-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-indigo-400" /> View Package Label
            </button>
          </div>
        </div>

        {/* 8 SUMMARY GRID TILES */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          
          <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
            <span className="text-[10px] text-slate-400 font-mono uppercase block">Current Status</span>
            <span className={`text-xs font-extrabold font-mono block ${activeRecord.currentStatus.includes('HOLD') ? 'text-rose-400' : 'text-emerald-400'}`}>
              {activeRecord.currentStatus}
            </span>
            <span className="text-[9px] text-slate-500 font-mono">Stage 8 of 8</span>
          </div>

          <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
            <span className="text-[10px] text-slate-400 font-mono uppercase block">Sterility Status</span>
            <span className={`text-xs font-extrabold font-mono block ${activeRecord.sterilityStatus.includes('RELEASED') ? 'text-emerald-400' : 'text-rose-400'}`}>
              {activeRecord.sterilityStatus}
            </span>
            <span className="text-[9px] text-slate-500 font-mono">QA Approved</span>
          </div>

          <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
            <span className="text-[10px] text-slate-400 font-mono uppercase block">Package Barrier</span>
            <span className={`text-xs font-extrabold font-mono block ${activeRecord.packageIntegrity.includes('VERIFIED') || activeRecord.packageIntegrity.includes('INTACT') ? 'text-cyan-400' : 'text-rose-400'}`}>
              {activeRecord.packageIntegrity}
            </span>
            <span className="text-[9px] text-slate-500 font-mono">Seal & Wrap</span>
          </div>

          <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
            <span className="text-[10px] text-slate-400 font-mono uppercase block">Method</span>
            <span className="text-xs font-bold text-slate-200 truncate block font-mono">
              {activeRecord.sterilizationMethod}
            </span>
            <span className="text-[9px] text-slate-500 font-mono">Verified Load</span>
          </div>

          <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
            <span className="text-[10px] text-slate-400 font-mono uppercase block">Sterilization Load</span>
            <span className="text-xs font-bold font-mono text-cyan-300 truncate block">
              {activeRecord.sterilizationLoadId}
            </span>
            <span className="text-[9px] text-slate-500 font-mono">AUT-01 Getinge</span>
          </div>

          <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
            <span className="text-[10px] text-slate-400 font-mono uppercase block">Current Location</span>
            <span className="text-xs font-bold text-slate-200 truncate block">
              {activeRecord.currentLocation}
            </span>
            <span className="text-[9px] text-slate-500 font-mono">Trace Verified</span>
          </div>

          <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
            <span className="text-[10px] text-slate-400 font-mono uppercase block">Final Destination</span>
            <span className="text-xs font-bold text-emerald-300 truncate block">
              {activeRecord.finalDestination}
            </span>
            <span className="text-[9px] text-slate-500 font-mono">Handover Target</span>
          </div>

          <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl space-y-1">
            <span className="text-[10px] text-emerald-400 font-mono uppercase block font-bold">Chain Status</span>
            <span className="text-xs font-extrabold text-emerald-300 font-mono block">
              {activeRecord.chainCompletedCount} / 8 COMPLETED
            </span>
            <span className="text-[9px] text-emerald-400/80 font-mono">100% Provenance</span>
          </div>

        </div>
      </div>

      {/* 4. VISUAL TIMELINE SUMMARY OVERVIEW & EXPAND/COLLAPSE CONTROLS */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900/90 border border-slate-800 p-4 rounded-2xl">
        <div className="flex items-center gap-2">
          <QrCode className="w-5 h-5 text-cyan-400" />
          <div>
            <h3 className="text-sm font-bold text-slate-100">CSSD 8-Stage Lifecycle Chain</h3>
            <p className="text-[11px] text-slate-400">Click any stage card below to expand or collapse its detailed parameter record.</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={expandAll}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 text-xs font-mono font-medium transition-colors cursor-pointer"
          >
            Expand All
          </button>
          <button
            type="button"
            onClick={collapseAll}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-mono font-medium transition-colors cursor-pointer"
          >
            Collapse All
          </button>
        </div>
      </div>

      {/* 5. THE 8 STAGES DETAILED ACCORDION CARDS */}
      <div className="space-y-4">
        
        {/* STAGE 1: RECEIVING */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl overflow-hidden shadow-lg transition-all">
          <div 
            onClick={() => toggleStage('receiving')}
            className="p-4 bg-slate-900/95 hover:bg-slate-800/80 cursor-pointer flex items-center justify-between gap-4 border-b border-slate-800"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 flex items-center justify-center font-bold text-xs font-mono shrink-0">
                1
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-100 text-sm">STAGE 1: RECEIVING</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-mono font-bold">
                    COMPLETED
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-mono">
                  Ref: <span className="text-cyan-300">{activeRecord.receiving.reference}</span> • Tray: {activeRecord.receiving.tray} • Source: {activeRecord.receiving.source}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-slate-400 hidden sm:inline">{activeRecord.receiving.receivedTime}</span>
              {expandedStages.receiving ? <ChevronUp className="w-5 h-5 text-cyan-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
            </div>
          </div>

          {expandedStages.receiving && (
            <div className="p-5 bg-slate-950/60 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Receiving Reference</span>
                <span className="font-mono font-bold text-cyan-300 text-sm block">{activeRecord.receiving.reference}</span>
                <span className="text-[11px] text-slate-400">Tray ID: {activeRecord.receiving.tray}</span>
              </div>

              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Instrument Set Name</span>
                <span className="font-bold text-slate-100 block">{activeRecord.receiving.set}</span>
                <span className="text-[11px] text-slate-400">Source: {activeRecord.receiving.source}</span>
              </div>

              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Received By & Timestamp</span>
                <span className="font-semibold text-slate-200 block">{activeRecord.receiving.receivedBy}</span>
                <span className="text-[11px] text-slate-400 font-mono">{activeRecord.receiving.receivedTime}</span>
              </div>

              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Status & Intake Conditions</span>
                <span className="font-mono text-emerald-400 font-bold block">{activeRecord.receiving.status}</span>
                <div className="flex gap-1 flex-wrap mt-1">
                  {activeRecord.receiving.conditions.map((c, i) => (
                    <span key={i} className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-mono">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* STAGE 2: CLEANING / DECONTAMINATION */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl overflow-hidden shadow-lg transition-all">
          <div 
            onClick={() => toggleStage('decontamination')}
            className="p-4 bg-slate-900/95 hover:bg-slate-800/80 cursor-pointer flex items-center justify-between gap-4 border-b border-slate-800"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-teal-500/20 text-teal-300 border border-teal-500/40 flex items-center justify-center font-bold text-xs font-mono shrink-0">
                2
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-100 text-sm">STAGE 2: CLEANING & DECONTAMINATION</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-mono font-bold">
                    COMPLETED
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-mono">
                  Method: {activeRecord.decontamination.cleaningMethod} • Equipment: <span className="text-teal-300">{activeRecord.decontamination.equipment}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-slate-400 hidden sm:inline">{activeRecord.decontamination.completedTime}</span>
              {expandedStages.decontamination ? <ChevronUp className="w-5 h-5 text-cyan-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
            </div>
          </div>

          {expandedStages.decontamination && (
            <div className="p-5 bg-slate-950/60 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Cleaning Method</span>
                <span className="font-bold text-slate-100 block">{activeRecord.decontamination.cleaningMethod}</span>
                <span className="text-[11px] text-teal-400 font-mono">Thermal Disinfection Verified</span>
              </div>

              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Equipment / Washer Disinfector</span>
                <span className="font-mono font-bold text-teal-300 block">{activeRecord.decontamination.equipment}</span>
                <span className="text-[11px] text-slate-400">Cycle Parameters: PASS</span>
              </div>

              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Decon Operator</span>
                <span className="font-semibold text-slate-200 block">{activeRecord.decontamination.operator}</span>
                <span className="text-[11px] text-slate-400 font-mono">Time: {activeRecord.decontamination.completedTime}</span>
              </div>

              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Decontamination Outcome</span>
                <span className="font-mono text-emerald-400 font-bold block">{activeRecord.decontamination.status}</span>
                <span className="text-[11px] text-slate-400">Protein Residual Check: PASS</span>
              </div>
            </div>
          )}
        </div>

        {/* STAGE 3: INSPECTION & ASSEMBLY */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl overflow-hidden shadow-lg transition-all">
          <div 
            onClick={() => toggleStage('inspectionAssembly')}
            className="p-4 bg-slate-900/95 hover:bg-slate-800/80 cursor-pointer flex items-center justify-between gap-4 border-b border-slate-800"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-blue-500/20 text-blue-300 border border-blue-500/40 flex items-center justify-center font-bold text-xs font-mono shrink-0">
                3
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-100 text-sm">STAGE 3: INSPECTION & ASSEMBLY</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-mono font-bold">
                    VERIFIED
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-mono">
                  Inspector: {activeRecord.inspectionAssembly.inspector} • Count: <span className="text-blue-300">{activeRecord.inspectionAssembly.instrumentCount}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-slate-400 hidden sm:inline">{activeRecord.inspectionAssembly.inspectionTime}</span>
              {expandedStages.inspectionAssembly ? <ChevronUp className="w-5 h-5 text-cyan-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
            </div>
          </div>

          {expandedStages.inspectionAssembly && (
            <div className="p-5 bg-slate-950/60 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Inspector</span>
                <span className="font-semibold text-slate-200 block">{activeRecord.inspectionAssembly.inspector}</span>
                <span className="text-[11px] text-slate-400 font-mono">Time: {activeRecord.inspectionAssembly.inspectionTime}</span>
              </div>

              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Inspection Result</span>
                <span className="font-mono font-bold text-emerald-400 block">{activeRecord.inspectionAssembly.result}</span>
                <span className="text-[11px] text-slate-400">Magnification Integrity: PASS</span>
              </div>

              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Instrument Count Verification</span>
                <span className="font-mono font-bold text-blue-300 block">{activeRecord.inspectionAssembly.instrumentCount}</span>
                <span className="text-[11px] text-emerald-400">Zero missing items</span>
              </div>

              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Assembly Status</span>
                <span className="font-mono text-emerald-400 font-bold block">{activeRecord.inspectionAssembly.status}</span>
                <span className="text-[11px] text-slate-400">Tray matrix matched</span>
              </div>
            </div>
          )}
        </div>

        {/* STAGE 4: PACKAGING */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl overflow-hidden shadow-lg transition-all">
          <div 
            onClick={() => toggleStage('packaging')}
            className="p-4 bg-slate-900/95 hover:bg-slate-800/80 cursor-pointer flex items-center justify-between gap-4 border-b border-slate-800"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 flex items-center justify-center font-bold text-xs font-mono shrink-0">
                4
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-100 text-sm">STAGE 4: PACKAGING & STERILE BARRIER</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-mono font-bold">
                    VERIFIED INTACT
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-mono">
                  Package ID: <span className="text-cyan-300 font-bold">{activeRecord.packaging.packageId}</span> • System: {activeRecord.packaging.packagingSystem}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-slate-400 hidden sm:inline">{activeRecord.packaging.packagingTime}</span>
              {expandedStages.packaging ? <ChevronUp className="w-5 h-5 text-cyan-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
            </div>
          </div>

          {expandedStages.packaging && (
            <div className="p-5 bg-slate-950/60 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Package ID & System</span>
                <span className="font-mono font-bold text-cyan-300 text-sm block">{activeRecord.packaging.packageId}</span>
                <span className="text-[11px] text-slate-300">{activeRecord.packaging.packagingSystem}</span>
              </div>

              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Chemical Indicators (CI)</span>
                <span className="font-mono font-bold text-emerald-400 block">External: {activeRecord.packaging.externalCI}</span>
                <span className="text-[11px] text-emerald-300 font-mono">Internal: {activeRecord.packaging.internalCI}</span>
              </div>

              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Packaging Operator</span>
                <span className="font-semibold text-slate-200 block">{activeRecord.packaging.operator}</span>
                <span className="text-[11px] text-slate-400 font-mono">Time: {activeRecord.packaging.packagingTime}</span>
              </div>

              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Package Integrity</span>
                <span className={`font-mono font-bold block ${activeRecord.packaging.packageIntegrity.includes('INTACT') || activeRecord.packaging.packageIntegrity.includes('PASS') ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {activeRecord.packaging.packageIntegrity}
                </span>
                <span className="text-[11px] text-slate-400">Seal width & strength verified</span>
              </div>
            </div>
          )}
        </div>

        {/* STAGE 5: STERILIZATION */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl overflow-hidden shadow-lg transition-all">
          <div 
            onClick={() => toggleStage('sterilization')}
            className="p-4 bg-slate-900/95 hover:bg-slate-800/80 cursor-pointer flex items-center justify-between gap-4 border-b border-slate-800"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center justify-center font-bold text-xs font-mono shrink-0">
                5
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-100 text-sm">
                    STAGE 5: {activeRecord.sterilizationLoadId.startsWith('PL-') ? 'PLASMA / LOW-TEMPERATURE STERILIZATION CYCLE' : activeRecord.sterilizationLoadId.startsWith('ETO-') ? 'ETO STERILIZATION CYCLE' : 'STEAM STERILIZATION CYCLE'}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-mono font-bold">
                    CYCLE COMPLETE
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-mono">
                  Load ID: <span className="text-amber-300 font-bold">{activeRecord.sterilization.loadId}</span> • Equipment: {activeRecord.sterilization.sterilizer} • Cycle: {activeRecord.sterilization.cycle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-slate-400 hidden sm:inline">{activeRecord.sterilization.sterilizationTime}</span>
              {expandedStages.sterilization ? <ChevronUp className="w-5 h-5 text-cyan-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
            </div>
          </div>

          {expandedStages.sterilization && (
            <div className="p-5 bg-slate-950/60 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Sterilization Load ID</span>
                <span className="font-mono font-bold text-amber-300 text-sm block">{activeRecord.sterilization.loadId}</span>
                <span className="text-[11px] text-slate-300">{activeRecord.sterilization.sterilizer}</span>
              </div>

              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Cycle Parameters</span>
                <span className="font-semibold text-slate-200 block">{activeRecord.sterilization.cycle}</span>
                <span className="text-[11px] text-slate-400 font-mono">Exposure: {activeRecord.sterilization.exposure}</span>
              </div>

              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">CI & BI Results</span>
                <span className="font-mono font-bold text-emerald-400 block">Chemical Indicator: {activeRecord.sterilization.ci}</span>
                <span className="text-[11px] text-emerald-300 font-mono">Biological Indicator: {activeRecord.sterilization.bi}</span>
              </div>

              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Sterilizer Operator & Release</span>
                <span className="font-semibold text-slate-200 block">{activeRecord.sterilization.operator}</span>
                <span className="text-[11px] text-emerald-400 font-mono font-bold">{activeRecord.sterilization.releaseDecision}</span>
              </div>
            </div>
          )}
        </div>

        {/* STAGE 6: RELEASE / QA */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl overflow-hidden shadow-lg transition-all">
          <div 
            onClick={() => toggleStage('releaseQA')}
            className="p-4 bg-slate-900/95 hover:bg-slate-800/80 cursor-pointer flex items-center justify-between gap-4 border-b border-slate-800"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-purple-500/20 text-purple-300 border border-purple-500/40 flex items-center justify-center font-bold text-xs font-mono shrink-0">
                6
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-100 text-sm">STAGE 6: RELEASE / QA VERIFICATION</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${activeRecord.releaseQA.decision === 'RELEASED' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'}`}>
                    {activeRecord.releaseQA.decision}
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-mono">
                  Release ID: <span className="text-purple-300">{activeRecord.releaseQA.releaseId}</span> • Verified By: {activeRecord.releaseQA.verifiedBy}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-slate-400 hidden sm:inline">{activeRecord.releaseQA.verificationTime}</span>
              {expandedStages.releaseQA ? <ChevronUp className="w-5 h-5 text-cyan-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
            </div>
          </div>

          {expandedStages.releaseQA && (
            <div className="p-5 bg-slate-950/60 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Release Reference</span>
                <span className="font-mono font-bold text-purple-300 text-sm block">{activeRecord.releaseQA.releaseId}</span>
                <span className="text-[11px] text-slate-400">Verified By: {activeRecord.releaseQA.verifiedBy}</span>
              </div>

              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Physical & Chemical Checks</span>
                <span className="font-mono font-bold text-emerald-400 block">{activeRecord.releaseQA.physicalChemicalVerification}</span>
                <span className="text-[11px] text-slate-400">Autoclave physical graph & tape verified</span>
              </div>

              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Biological Indicator Audit</span>
                <span className="font-mono font-bold text-emerald-400 block">{activeRecord.releaseQA.biologicalIndicatorVerification}</span>
                <span className="text-[11px] text-slate-400">Rapid readout 24h negative</span>
              </div>

              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">QA Release Decision</span>
                <span className={`font-mono font-bold text-sm block ${activeRecord.releaseQA.decision === 'RELEASED' ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {activeRecord.releaseQA.decision}
                </span>
                <span className="text-[11px] text-slate-400 font-mono">{activeRecord.releaseQA.verificationTime}</span>
              </div>
            </div>
          )}
        </div>

        {/* STAGE 7: STERILE STORAGE */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl overflow-hidden shadow-lg transition-all">
          <div 
            onClick={() => toggleStage('sterileStorage')}
            className="p-4 bg-slate-900/95 hover:bg-slate-800/80 cursor-pointer flex items-center justify-between gap-4 border-b border-slate-800"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-slate-700/60 text-slate-300 border border-slate-600 flex items-center justify-center font-bold text-xs font-mono shrink-0">
                7
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-100 text-sm">STAGE 7: STERILE STORAGE</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${activeRecord.sterileStorage.status.includes('Quarantine') ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'}`}>
                    {activeRecord.sterileStorage.status}
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-mono">
                  Rack: <span className="text-cyan-300">{activeRecord.sterileStorage.storageRack}</span> • Location: {activeRecord.sterileStorage.location}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-slate-400 hidden sm:inline">{activeRecord.sterileStorage.storageTime}</span>
              {expandedStages.sterileStorage ? <ChevronUp className="w-5 h-5 text-cyan-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
            </div>
          </div>

          {expandedStages.sterileStorage && (
            <div className="p-5 bg-slate-950/60 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Storage Rack Code</span>
                <span className="font-mono font-bold text-cyan-300 text-sm block">{activeRecord.sterileStorage.storageRack}</span>
                <span className="text-[11px] text-slate-300">{activeRecord.sterileStorage.location}</span>
              </div>

              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Storage Verification</span>
                <span className={`font-mono font-bold block ${activeRecord.sterileStorage.storageVerification.includes('PASS') ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {activeRecord.sterileStorage.storageVerification}
                </span>
                <span className="text-[11px] text-slate-400">Environmental Temp & Humidity: PASS</span>
              </div>

              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Stored Timestamp</span>
                <span className="font-mono text-slate-200 block">{activeRecord.sterileStorage.storageTime}</span>
                <span className="text-[11px] text-slate-400">Operator: {activeRecord.storageLocation}</span>
              </div>

              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Storage Status</span>
                <span className={`font-mono font-bold block ${activeRecord.sterileStorage.status.includes('Stored') ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {activeRecord.sterileStorage.status}
                </span>
                <span className="text-[11px] text-slate-400">First-In First-Out (FIFO) Rotation</span>
              </div>
            </div>
          )}
        </div>

        {/* STAGE 8: ISSUE / DISPATCH */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl overflow-hidden shadow-lg transition-all">
          <div 
            onClick={() => toggleStage('issueDispatch')}
            className="p-4 bg-slate-900/95 hover:bg-slate-800/80 cursor-pointer flex items-center justify-between gap-4 border-b border-slate-800"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center justify-center font-bold text-xs font-mono shrink-0">
                8
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-100 text-sm">STAGE 8: ISSUE & DISPATCH HANDOVER</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${activeRecord.issueDispatch.status.includes('HANDOVER COMPLETED') ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'}`}>
                    {activeRecord.issueDispatch.status}
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-mono">
                  Dispatch ID: <span className="text-emerald-400 font-bold">{activeRecord.issueDispatch.dispatchId}</span> • Department: {activeRecord.issueDispatch.department} • Received By: {activeRecord.issueDispatch.receivedBy}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-slate-400 hidden sm:inline">{activeRecord.issueDispatch.dispatchTime}</span>
              {expandedStages.issueDispatch ? <ChevronUp className="w-5 h-5 text-cyan-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
            </div>
          </div>

          {expandedStages.issueDispatch && (
            <div className="p-5 bg-slate-950/60 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Dispatch Request ID</span>
                <span className="font-mono font-bold text-cyan-300 text-sm block">{activeRecord.issueDispatch.requestId}</span>
                <span className="text-[11px] text-emerald-400 font-mono font-bold">Dispatch ID: {activeRecord.issueDispatch.dispatchId}</span>
              </div>

              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Receiving Department & Location</span>
                <span className="font-bold text-slate-100 block">{activeRecord.issueDispatch.department}</span>
                <span className="text-[11px] text-slate-300">{activeRecord.issueDispatch.location}</span>
              </div>

              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Handover Received By</span>
                <span className="font-semibold text-slate-200 block">{activeRecord.issueDispatch.receivedBy}</span>
                <span className="text-[11px] text-slate-400 font-mono">Dispatch Operator: {activeRecord.dispatchOperator}</span>
              </div>

              <div className="space-y-1 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Dispatch Status & Time</span>
                <span className={`font-mono font-bold text-sm block ${activeRecord.issueDispatch.status.includes('COMPLETED') ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {activeRecord.issueDispatch.status}
                </span>
                <span className="text-[11px] text-slate-400 font-mono">{activeRecord.issueDispatch.dispatchTime}</span>
              </div>
            </div>
          )}
        </div>

      </div>

      {/* 6. AUDIT INFORMATION & OPERATOR RECORD */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* LEFT COL: AUDIT INFORMATION */}
        <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-3xl shadow-xl space-y-4">
          <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-cyan-400" /> Full Chain Operator Audit Log
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
              User ID: {user.employeeId}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs font-mono">
            <div className="p-3 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-0.5">
              <span className="text-[10px] text-slate-500 block">Created Timestamp</span>
              <span className="text-slate-200 font-semibold">{activeRecord.createdAt}</span>
            </div>

            <div className="p-3 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-0.5">
              <span className="text-[10px] text-slate-500 block">Last Updated</span>
              <span className="text-slate-200 font-semibold">{activeRecord.lastUpdated}</span>
            </div>

            <div className="p-3 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-0.5">
              <span className="text-[10px] text-slate-500 block">1. Receiving Operator</span>
              <span className="text-cyan-300 font-semibold">{activeRecord.receivingOperator}</span>
            </div>

            <div className="p-3 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-0.5">
              <span className="text-[10px] text-slate-500 block">2. Decon Operator</span>
              <span className="text-teal-300 font-semibold">{activeRecord.deconOperator}</span>
            </div>

            <div className="p-3 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-0.5">
              <span className="text-[10px] text-slate-500 block">3. Inspector</span>
              <span className="text-blue-300 font-semibold">{activeRecord.inspector}</span>
            </div>

            <div className="p-3 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-0.5">
              <span className="text-[10px] text-slate-500 block">4. Packaging Operator</span>
              <span className="text-indigo-300 font-semibold">{activeRecord.packagingOperator}</span>
            </div>

            <div className="p-3 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-0.5">
              <span className="text-[10px] text-slate-500 block">5. Sterilization Tech</span>
              <span className="text-amber-300 font-semibold">{activeRecord.sterilizationOperator}</span>
            </div>

            <div className="p-3 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-0.5">
              <span className="text-[10px] text-slate-500 block">7. Storage Location Tech</span>
              <span className="text-slate-300 font-semibold">{activeRecord.storageLocation}</span>
            </div>

            <div className="p-3 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-0.5">
              <span className="text-[10px] text-slate-500 block">8. Dispatch Operator</span>
              <span className="text-emerald-300 font-semibold">{activeRecord.dispatchOperator}</span>
            </div>

            <div className="p-3 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-0.5">
              <span className="text-[10px] text-slate-500 block">Receiving Dept Staff</span>
              <span className="text-emerald-400 font-semibold">{activeRecord.receivingStaff}</span>
            </div>
          </div>
        </div>

        {/* RIGHT COL: EXCEPTION HISTORY */}
        <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-3xl shadow-xl space-y-4">
          <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" /> Exception & Non-Conformity History
            </h3>
            <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${activeRecord.exceptions.length > 0 ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'}`}>
              {activeRecord.exceptions.length} Exception(s) Recorded
            </span>
          </div>

          {activeRecord.exceptions.length > 0 ? (
            <div className="space-y-3">
              {activeRecord.exceptions.map((exc) => (
                <div key={exc.id} className="p-4 bg-slate-950/90 border border-rose-500/40 rounded-2xl space-y-2 text-xs">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="font-mono font-bold text-rose-400 flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4" /> {exc.id}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">{exc.timestamp}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                    <p className="text-slate-400">Stage: <strong className="text-slate-200">{exc.stage}</strong></p>
                    <p className="text-slate-400">Type: <strong className="text-rose-300">{exc.type}</strong></p>
                  </div>

                  <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 text-[11px] text-slate-300">
                    <p className="font-bold text-amber-300 mb-0.5">Description:</p>
                    <p>{exc.description}</p>
                  </div>

                  <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 text-[11px] text-slate-300">
                    <p className="font-bold text-emerald-400 mb-0.5">Corrective Action & Resolution:</p>
                    <p>{exc.resolution}</p>
                    <p className="text-[10px] text-slate-400 font-mono mt-1">Resolved By: {exc.resolvedBy}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 bg-slate-950/60 border border-slate-800/80 rounded-2xl text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
              <p className="text-xs font-bold text-emerald-300">No exceptions recorded.</p>
              <p className="text-[11px] text-slate-400 max-w-sm mx-auto">
                All 8 lifecycle stages passed standard quality parameters with zero non-conformity flags or packaging breaches.
              </p>
            </div>
          )}

          {/* Exception History Logger Helper Box */}
          <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl text-[11px] text-slate-400 space-y-1">
            <p className="font-bold text-slate-300 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> Continuous Audit Quality Assurance
            </p>
            <p>
              Exceptions log all package breaches, biological indicator positive holds, wet pack incidents, and transport packaging compromises into the CSSD Quality Register for CAPA review.
            </p>
          </div>
        </div>

      </div>

      {/* FOOTER & CREATOR MARK */}
      <div className="pt-6 border-t border-slate-800 flex flex-col items-center justify-center gap-2">
        <CreatorMark variant="badge" />
        <p className="text-[11px] text-slate-400 font-mono">
          CSSD Connect Platform • Provenance & Traceability System • Simulated Frontend Application
        </p>
      </div>

      {/* 7. GENERIC ACTION MODAL */}
      {activeModal && modalContent && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-2xl relative animate-scale-up">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <QrCode className="w-4 h-4 text-cyan-400" /> {modalContent.title}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setActiveModal(null);
                  setModalContent(null);
                }}
                className="p-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {modalContent.body}

            <div className="pt-3 border-t border-slate-800 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setActiveModal(null);
                  setModalContent(null);
                }}
                className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-all cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
