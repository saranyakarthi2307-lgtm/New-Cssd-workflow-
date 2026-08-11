import React, { useState, useEffect } from 'react';
import {
  Dna,
  ArrowLeft,
  ShieldCheck,
  Building2,
  Info,
  CheckCircle2,
  AlertTriangle,
  Clock,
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
  Thermometer,
  Printer,
  Download,
  Filter,
  Plus,
  Lock,
  ChevronRight,
  ShieldAlert,
  Flame,
  Wind,
  Zap,
  QrCode,
  Boxes,
  Database,
  Calendar,
  Layers,
  UserCheck,
  Radio,
  FileSpreadsheet,
  RefreshCw,
  SlidersHorizontal,
  Eye,
  Microscope,
  Award
} from 'lucide-react';
import { User } from '../../types';
import { CreatorMark } from '../Common/CreatorMark';

interface BiologicalIndicatorsModuleProps {
  user: User;
  onBackToDashboard: () => void;
  onNavigateToTraceability: (loadOrPkgId?: string) => void;
}

// Data Models
export interface BILotRecord {
  id: string;
  lotNumber: string;
  productName: string;
  organism: string;
  process: 'Steam' | 'ETO' | 'Hydrogen Peroxide Low-Temperature' | 'Other Validated Process';
  manufacturer: string;
  batchNumber: string;
  mfgDate: string;
  expiryDate: string;
  totalQty: number;
  availableQty: number;
  reservedQty: number;
  consumedQty: number;
  quarantinedQty: number;
  storageLocation: string;
  status: 'ACTIVE' | 'EXPIRING SOON' | 'EXPIRED' | 'QUARANTINE' | 'DISPOSED';
  isVerified: boolean;
}

export interface BITestRecord {
  id: string;
  testId: string;
  dateTime: string;
  operatorId: string;
  process: 'Steam' | 'ETO' | 'Hydrogen Peroxide Low-Temperature' | 'Other Validated Process';
  sterilizerId: string;
  loadId: string;
  packageOrPcdId: string;
  trayId: string;
  productName: string;
  manufacturer: string;
  lotNumber: string;
  batchNumber: string;
  incubatorId: string;
  controlType: 'Test BI' | 'Positive Control';
  incubationStartTime: string;
  expectedReadTime: string;
  elapsedMinutes: number;
  totalDurationMinutes: number;
  status: 'PENDING' | 'INCUBATING' | 'READ DUE' | 'PASS' | 'POSITIVE' | 'INDETERMINATE' | 'QUARANTINE';
  result?: 'PASS' | 'POSITIVE' | 'INDETERMINATE';
  controlResult?: 'VALID' | 'INVALID';
  readerId?: string;
  readoutTime?: string;
  qaStatus: 'PENDING' | 'QA REVIEW' | 'RELEASED' | 'HOLD' | 'REJECTED';
  qaOfficerId?: string;
  qaTimestamp?: string;
  qaRemarks?: string;
  notes?: string;
}

export interface BIAuditEvent {
  id: string;
  timestamp: string;
  userId: string;
  operator: string;
  action: string;
  biLot: string;
  biTestId: string;
  loadId: string;
  result?: string;
  prevStatus?: string;
  newStatus?: string;
  reference: string;
  reason?: string;
}

export const BiologicalIndicatorsModule: React.FC<BiologicalIndicatorsModuleProps> = ({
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

  // Active View Tab
  const [activeTab, setActiveTab] = useState<
    'OVERVIEW' | 'LOT_INVENTORY' | 'RECORD_TEST' | 'INCUBATION_CENTER' | 'CONTROL_MONITORING' | 'QUARANTINE_HOLD' | 'QA_RELEASE' | 'AUDIT_LOG'
  >('OVERVIEW');

  // Search & Filters State
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterProcess, setFilterProcess] = useState<string>('ALL');
  const [filterResult, setFilterResult] = useState<string>('ALL');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [filterDateRange, setFilterDateRange] = useState<string>('Today');

  // Scan Modal State
  const [isScanModalOpen, setIsScanModalOpen] = useState<boolean>(false);
  const [scannedCode, setScannedCode] = useState<string>('');

  // Register New Lot Modal State
  const [isRegisterLotModalOpen, setIsRegisterLotModalOpen] = useState<boolean>(false);
  const [newLotForm, setNewLotForm] = useState({
    lotNumber: 'BI-LOT-2026-99',
    productName: 'Rapid Biological Indicator (G. stearothermophilus)',
    organism: 'Geobacillus stearothermophilus',
    process: 'Steam' as 'Steam' | 'ETO' | 'Hydrogen Peroxide Low-Temperature' | 'Other Validated Process',
    manufacturer: '3M Attest',
    batchNumber: 'BATCH-2026-9900',
    mfgDate: '2026-02-01',
    expiryDate: '2026-11-30',
    totalQty: 100,
    storageLocation: 'BI Store Cabinet A (Shelf 02)'
  });

  // Modal for New Test Form
  const [isRecordTestModalOpen, setIsRecordTestModalOpen] = useState<boolean>(false);
  const [newTestForm, setNewTestForm] = useState({
    testId: 'BI-TEST-2026-0810-0015',
    process: 'Steam' as 'Steam' | 'ETO' | 'Hydrogen Peroxide Low-Temperature' | 'Other Validated Process',
    sterilizerId: 'AUT-01',
    loadId: 'ST-2026-0809-004',
    packageOrPcdId: 'PCD-2026-118',
    trayId: 'TRAY-ER-502',
    biLotNumber: 'BI-LOT-8820',
    productName: '3M Attest 1292 Rapid BI',
    manufacturer: '3M',
    batchNumber: 'BATCH-2026-8820',
    incubatorId: 'BI-02 Rapid Reader',
    controlType: 'Test BI' as 'Test BI' | 'Positive Control'
  });

  // Mandatory 8-Point Lot Verification Checklist
  const [lotVerificationChecks, setLotVerificationChecks] = useState<boolean[]>([
    true, true, true, true, true, true, true, true
  ]);

  const toggleLotCheck = (idx: number) => {
    setLotVerificationChecks(prev => {
      const updated = [...prev];
      updated[idx] = !updated[idx];
      return updated;
    });
  };

  const isAllLotVerificationVerified = lotVerificationChecks.every(c => c === true);

  // Sample BI Lot Records
  const [biLots, setBiLots] = useState<BILotRecord[]>([
    {
      id: 'bi-lot-1',
      lotNumber: 'BI-LOT-8820',
      productName: 'Rapid Biological Indicator',
      organism: 'Geobacillus stearothermophilus',
      process: 'Steam',
      manufacturer: '3M Attest',
      batchNumber: 'BATCH-2026-8820',
      mfgDate: '2026-01-01',
      expiryDate: '2026-08-31',
      totalQty: 100,
      availableQty: 82,
      reservedQty: 8,
      consumedQty: 10,
      quarantinedQty: 0,
      storageLocation: 'BI Store Cabinet A (Bin 01)',
      status: 'ACTIVE',
      isVerified: true
    },
    {
      id: 'bi-lot-2',
      lotNumber: 'BI-ETO-4410',
      productName: 'ETO Biological Indicator',
      organism: 'Bacillus atrophaeus',
      process: 'ETO',
      manufacturer: 'Demo SterilQA',
      batchNumber: 'BATCH-ETO-4410',
      mfgDate: '2025-11-15',
      expiryDate: '2026-10-31',
      totalQty: 60,
      availableQty: 45,
      reservedQty: 5,
      consumedQty: 10,
      quarantinedQty: 0,
      storageLocation: 'ETO QA Cabinet Bay #02',
      status: 'ACTIVE',
      isVerified: true
    },
    {
      id: 'bi-lot-3',
      lotNumber: 'BI-PL-7734',
      productName: 'Low-Temperature Biological Indicator',
      organism: 'Geobacillus stearothermophilus (Low-Temp)',
      process: 'Hydrogen Peroxide Low-Temperature',
      manufacturer: 'ASP Sterrad System',
      batchNumber: 'BATCH-PL-7734',
      mfgDate: '2026-02-01',
      expiryDate: '2026-09-30',
      totalQty: 50,
      availableQty: 36,
      reservedQty: 4,
      consumedQty: 10,
      quarantinedQty: 0,
      storageLocation: 'Plasma QA Cabinet Bay #01',
      status: 'ACTIVE',
      isVerified: true
    },
    {
      id: 'bi-lot-4',
      lotNumber: 'BI-LOT-8812',
      productName: 'Rapid Steam BI Pack (Batch B)',
      organism: 'Geobacillus stearothermophilus',
      process: 'Steam',
      manufacturer: '3M Attest',
      batchNumber: 'BATCH-2026-8812',
      mfgDate: '2025-08-10',
      expiryDate: '2026-08-18',
      totalQty: 40,
      availableQty: 14,
      reservedQty: 0,
      consumedQty: 26,
      quarantinedQty: 0,
      storageLocation: 'BI Store Cabinet B',
      status: 'EXPIRING SOON',
      isVerified: true
    },
    {
      id: 'bi-lot-5',
      lotNumber: 'BI-LOT-8790',
      productName: 'Steam BI Pack (Quarantined Batch)',
      organism: 'Geobacillus stearothermophilus',
      process: 'Steam',
      manufacturer: 'Demo SterilQA',
      batchNumber: 'BATCH-2026-8790',
      mfgDate: '2025-06-01',
      expiryDate: '2026-08-01',
      totalQty: 30,
      availableQty: 0,
      reservedQty: 0,
      consumedQty: 10,
      quarantinedQty: 20,
      storageLocation: 'Quarantine Lockbox QA-01',
      status: 'QUARANTINE',
      isVerified: false
    }
  ]);

  // Selected BI Lot for Detail View
  const [selectedLotId, setSelectedLotId] = useState<string>('bi-lot-1');
  const activeLotRecord = biLots.find(l => l.id === selectedLotId) || biLots[0];

  // Sample BI Test Records
  const [biTests, setBiTests] = useState<BITestRecord[]>([
    {
      id: 'test-1',
      testId: 'BI-TEST-2026-0810-0012',
      dateTime: '2026-08-10 10:18 AM',
      operatorId: 'EMP-8042 (Sterilization Specialist)',
      process: 'Steam',
      sterilizerId: 'AUT-01 (Getinge)',
      loadId: 'ST-2026-0809-004',
      packageOrPcdId: 'PCD-2026-118',
      trayId: 'TRAY-ER-502',
      productName: 'Rapid Biological Indicator',
      manufacturer: '3M Attest',
      lotNumber: 'BI-LOT-8820',
      batchNumber: 'BATCH-2026-8820',
      incubatorId: 'BI-02 Rapid Reader',
      controlType: 'Test BI',
      incubationStartTime: '10:18 AM',
      expectedReadTime: '11:30 AM',
      elapsedMinutes: 72,
      totalDurationMinutes: 72,
      status: 'PASS',
      result: 'PASS',
      controlResult: 'VALID',
      readerId: 'BI-02 Rapid Reader',
      readoutTime: '11:30 AM',
      qaStatus: 'RELEASED',
      qaOfficerId: 'QA-9011 (Quality Auditor)',
      qaTimestamp: '2026-08-10 11:40 AM',
      qaRemarks: 'All physical, chemical and 1-hr BI parameters passed. Load released.'
    },
    {
      id: 'test-2',
      testId: 'BI-TEST-2026-0810-0013',
      dateTime: '2026-08-10 11:00 AM',
      operatorId: 'EMP-8042 (Sterilization Specialist)',
      process: 'ETO',
      sterilizerId: 'ETO-01 100% EO Unit',
      loadId: 'ETO-2026-0809-01',
      packageOrPcdId: 'PCD-ETO-042',
      trayId: 'TRAY-ENDO-09',
      productName: 'ETO Biological Indicator',
      manufacturer: 'Demo SterilQA',
      lotNumber: 'BI-ETO-4410',
      batchNumber: 'BATCH-ETO-4410',
      incubatorId: 'BI-ETO-INC-01',
      controlType: 'Test BI',
      incubationStartTime: '11:00 AM',
      expectedReadTime: '03:00 PM',
      elapsedMinutes: 120,
      totalDurationMinutes: 240,
      status: 'INCUBATING',
      controlResult: 'VALID',
      qaStatus: 'PENDING'
    },
    {
      id: 'test-3',
      testId: 'BI-TEST-2026-0810-0014',
      dateTime: '2026-08-10 11:15 AM',
      operatorId: 'EMP-8042 (Sterilization Specialist)',
      process: 'Hydrogen Peroxide Low-Temperature',
      sterilizerId: 'PL-01 Low-Temp System',
      loadId: 'PL-2026-0810-001',
      packageOrPcdId: 'PCD-PL-210',
      trayId: 'TRAY-OT-PL-210',
      productName: 'Low-Temperature Biological Indicator',
      manufacturer: 'ASP Sterrad System',
      lotNumber: 'BI-PL-7734',
      batchNumber: 'BATCH-PL-7734',
      incubatorId: 'BI-PL-READER-01',
      controlType: 'Test BI',
      incubationStartTime: '11:15 AM',
      expectedReadTime: '11:45 AM',
      elapsedMinutes: 30,
      totalDurationMinutes: 30,
      status: 'PASS',
      result: 'PASS',
      controlResult: 'VALID',
      readerId: 'BI-PL-READER-01',
      readoutTime: '11:45 AM',
      qaStatus: 'RELEASED',
      qaOfficerId: 'QA-9011 (Quality Auditor)',
      qaTimestamp: '2026-08-10 11:50 AM',
      qaRemarks: 'Low-temp H2O2 plasma cycle verified. BI negative.'
    },
    {
      id: 'test-4',
      testId: 'BI-TEST-2026-0810-0009',
      dateTime: '2026-08-10 09:00 AM',
      operatorId: 'Tech DEC-3029',
      process: 'Steam',
      sterilizerId: 'AUT-02 (Getinge)',
      loadId: 'ST-2026-0810-009',
      packageOrPcdId: 'PCD-2026-109',
      trayId: 'TRAY-ORTHO-02',
      productName: 'Rapid Biological Indicator',
      manufacturer: '3M Attest',
      lotNumber: 'BI-LOT-8820',
      batchNumber: 'BATCH-2026-8820',
      incubatorId: 'BI-02 Rapid Reader',
      controlType: 'Test BI',
      incubationStartTime: '09:00 AM',
      expectedReadTime: '10:00 AM',
      elapsedMinutes: 60,
      totalDurationMinutes: 60,
      status: 'QUARANTINE',
      result: 'POSITIVE',
      controlResult: 'VALID',
      readerId: 'BI-02 Rapid Reader',
      readoutTime: '10:00 AM',
      qaStatus: 'HOLD',
      qaOfficerId: 'QA-9011 (Quality Auditor)',
      qaTimestamp: '2026-08-10 10:05 AM',
      qaRemarks: 'CRITICAL ALERT: POSITIVE BI DETECTED. Load ST-2026-0810-009 placed on immediate QA quarantine hold. Investigation opened.'
    }
  ]);

  // Positive Controls List
  const [positiveControls, setPositiveControls] = useState([
    {
      id: 'ctrl-1',
      controlId: 'CTRL-2026-0810-004',
      biLot: 'BI-LOT-8820',
      process: 'Steam',
      controlType: 'Unprocessed Positive Control',
      startTime: '10:18 AM (Aug 10)',
      expectedResult: 'POSITIVE / GROWTH DETECTED',
      actualResult: 'VALID CONTROL (GROWTH DETECTED)',
      reader: 'BI-02 Rapid Reader',
      operator: 'EMP-8042 (Sterilization Specialist)',
      qaStatus: 'CONTROL VALIDATED',
      isValid: true
    },
    {
      id: 'ctrl-2',
      controlId: 'CTRL-2026-0810-005',
      biLot: 'BI-ETO-4410',
      process: 'ETO',
      controlType: 'Unprocessed Positive Control',
      startTime: '11:00 AM (Aug 10)',
      expectedResult: 'POSITIVE / GROWTH DETECTED',
      actualResult: 'PENDING READOUT',
      reader: 'BI-ETO-INC-01',
      operator: 'EMP-8042 (Sterilization Specialist)',
      qaStatus: 'READOUT PENDING',
      isValid: false
    }
  ]);

  // Sample Audit Logs
  const [auditLogs, setAuditLogs] = useState<BIAuditEvent[]>([
    {
      id: 'aud-1',
      timestamp: '2026-08-10 11:50 AM',
      userId: 'QA-9011',
      operator: 'Quality Assurance Auditor',
      action: 'QA REVIEW & RELEASE',
      biLot: 'BI-PL-7734',
      biTestId: 'BI-TEST-2026-0810-0014',
      loadId: 'PL-2026-0810-001',
      result: 'PASS',
      prevStatus: 'QA REVIEW',
      newStatus: 'RELEASED',
      reference: 'REL-PL-2026-0810-001',
      reason: 'Verified plasma cycle physical telemetry & BI negative result.'
    },
    {
      id: 'aud-2',
      timestamp: '2026-08-10 11:30 AM',
      userId: 'EMP-8042',
      operator: 'Sterilization Specialist (EMP-8042)',
      action: 'BI RESULT RECORDED',
      biLot: 'BI-LOT-8820',
      biTestId: 'BI-TEST-2026-0810-0012',
      loadId: 'ST-2026-0809-004',
      result: 'PASS',
      prevStatus: 'INCUBATING',
      newStatus: 'PASS',
      reference: 'BI-02 Rapid Reader'
    },
    {
      id: 'aud-3',
      timestamp: '2026-08-10 10:18 AM',
      userId: 'EMP-8042',
      operator: 'Sterilization Specialist (EMP-8042)',
      action: 'BI INCUBATION STARTED',
      biLot: 'BI-LOT-8820',
      biTestId: 'BI-TEST-2026-0810-0012',
      loadId: 'ST-2026-0809-004',
      prevStatus: 'PENDING',
      newStatus: 'INCUBATING',
      reference: 'BI-02 Rapid Reader'
    },
    {
      id: 'aud-4',
      timestamp: '2026-08-10 10:05 AM',
      userId: 'QA-9011',
      operator: 'Quality Assurance Auditor',
      action: 'CRITICAL QUALITY HOLD',
      biLot: 'BI-LOT-8820',
      biTestId: 'BI-TEST-2026-0810-0009',
      loadId: 'ST-2026-0810-009',
      result: 'POSITIVE',
      prevStatus: 'INCUBATING',
      newStatus: 'QUARANTINE',
      reference: 'INCIDENT-2026-QA-042',
      reason: 'Positive BI detected on load ST-2026-0810-009. Affected load placed on hold.'
    }
  ]);

  // Handlers
  const handleRegisterNewLot = () => {
    if (!newLotForm.lotNumber.trim() || !newLotForm.productName.trim()) {
      triggerToast('Error: Please complete mandatory BI Lot fields.');
      return;
    }

    const createdLot: BILotRecord = {
      id: `bi-lot-${Date.now()}`,
      lotNumber: newLotForm.lotNumber,
      productName: newLotForm.productName,
      organism: newLotForm.organism,
      process: newLotForm.process,
      manufacturer: newLotForm.manufacturer,
      batchNumber: newLotForm.batchNumber,
      mfgDate: newLotForm.mfgDate,
      expiryDate: newLotForm.expiryDate,
      totalQty: newLotForm.totalQty,
      availableQty: newLotForm.totalQty,
      reservedQty: 0,
      consumedQty: 0,
      quarantinedQty: 0,
      storageLocation: newLotForm.storageLocation,
      status: 'ACTIVE',
      isVerified: true
    };

    setBiLots(prev => [createdLot, ...prev]);
    setIsRegisterLotModalOpen(false);

    // Audit log
    const auditEvt: BIAuditEvent = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      userId: user.employeeId || 'EMP-8042',
      operator: user.name || 'Sterilization Specialist',
      action: 'REGISTER BI LOT',
      biLot: createdLot.lotNumber,
      biTestId: 'N/A',
      loadId: 'N/A',
      newStatus: 'ACTIVE',
      reference: createdLot.batchNumber,
      reason: 'New BI lot registered and verified into stock.'
    };
    setAuditLogs(prev => [auditEvt, ...prev]);

    triggerToast(`Biological Indicator Lot ${createdLot.lotNumber} registered successfully.`);
  };

  const handleRecordNewTest = () => {
    if (!newTestForm.loadId.trim() || !newTestForm.biLotNumber.trim()) {
      triggerToast('Error: Sterilization Load ID and BI Lot Number are required.');
      return;
    }

    const createdTest: BITestRecord = {
      id: `test-${Date.now()}`,
      testId: newTestForm.testId,
      dateTime: new Date().toLocaleString(),
      operatorId: `${user.employeeId || 'EMP-8042'} (${user.name || 'Sterilization Specialist'})`,
      process: newTestForm.process,
      sterilizerId: newTestForm.sterilizerId,
      loadId: newTestForm.loadId,
      packageOrPcdId: newTestForm.packageOrPcdId,
      trayId: newTestForm.trayId,
      productName: newTestForm.productName,
      manufacturer: newTestForm.manufacturer,
      lotNumber: newTestForm.biLotNumber,
      batchNumber: newTestForm.batchNumber,
      incubatorId: newTestForm.incubatorId,
      controlType: newTestForm.controlType,
      incubationStartTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      expectedReadTime: new Date(Date.now() + 3600000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      elapsedMinutes: 0,
      totalDurationMinutes: 60,
      status: 'INCUBATING',
      controlResult: 'VALID',
      qaStatus: 'PENDING'
    };

    setBiTests(prev => [createdTest, ...prev]);
    setIsRecordTestModalOpen(false);

    // Audit log
    const auditEvt: BIAuditEvent = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      userId: user.employeeId || 'EMP-8042',
      operator: user.name || 'Sterilization Specialist',
      action: 'RECORD BI TEST & START INCUBATION',
      biLot: createdTest.lotNumber,
      biTestId: createdTest.testId,
      loadId: createdTest.loadId,
      prevStatus: 'PENDING',
      newStatus: 'INCUBATING',
      reference: createdTest.incubatorId
    };
    setAuditLogs(prev => [auditEvt, ...prev]);

    triggerToast(`BI Test ${createdTest.testId} recorded & associated with Load ${createdTest.loadId}.`);
  };

  const handleRecordResult = (testId: string, result: 'PASS' | 'POSITIVE' | 'INDETERMINATE') => {
    setBiTests(prev => prev.map(t => {
      if (t.id === testId) {
        const isPos = result === 'POSITIVE';
        const isInd = result === 'INDETERMINATE';
        return {
          ...t,
          status: isPos || isInd ? 'QUARANTINE' : 'PASS',
          result: result,
          readoutTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          qaStatus: isPos || isInd ? 'HOLD' : 'QA REVIEW',
          qaRemarks: isPos
            ? 'CRITICAL ALERT: POSITIVE BI DETECTED. Load placed on hold immediately.'
            : isInd
            ? 'INDETERMINATE RESULT: Load placed on hold for QA investigation.'
            : 'BI Negative verified. Eligible for QA release review.'
        };
      }
      return t;
    }));

    const targetTest = biTests.find(t => t.id === testId);
    if (result === 'POSITIVE') {
      triggerToast(`CRITICAL ALERT: POSITIVE BI DETECTED for Load ${targetTest?.loadId || ''}. PLACED ON QA QUARANTINE HOLD.`);
    } else if (result === 'INDETERMINATE') {
      triggerToast(`Notice: Indeterminate result recorded for Load ${targetTest?.loadId || ''}. Placed on QA review hold.`);
    } else {
      triggerToast(`PASS / NO GROWTH verified for BI Test ${targetTest?.testId || ''}.`);
    }

    // Audit log
    const auditEvt: BIAuditEvent = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      userId: user.employeeId || 'EMP-8042',
      operator: user.name || 'Sterilization Specialist',
      action: `RECORD BI RESULT (${result})`,
      biLot: targetTest?.lotNumber || 'N/A',
      biTestId: targetTest?.testId || 'N/A',
      loadId: targetTest?.loadId || 'N/A',
      result: result,
      prevStatus: 'INCUBATING',
      newStatus: result === 'PASS' ? 'PASS' : 'QUARANTINE',
      reference: targetTest?.incubatorId || 'Reader'
    };
    setAuditLogs(prev => [auditEvt, ...prev]);
  };

  const handleQAReleaseDecision = (testId: string, decision: 'RELEASED' | 'HOLD' | 'REJECTED') => {
    const targetTest = biTests.find(t => t.id === testId);
    if (targetTest?.result === 'POSITIVE' && decision === 'RELEASED') {
      triggerToast('Error: SOP Constraint Violation! A positive BI load CANNOT be released without completed formal investigation.');
      return;
    }

    setBiTests(prev => prev.map(t => {
      if (t.id === testId) {
        return {
          ...t,
          qaStatus: decision,
          qaOfficerId: `${user.employeeId || 'QA-9011'} (${user.name || 'Quality Auditor'})`,
          qaTimestamp: new Date().toLocaleString(),
          qaRemarks: `QA Decision: ${decision}. Verified physical, chemical & biological parameters.`
        };
      }
      return t;
    }));

    if (decision === 'RELEASED') {
      triggerToast(`Load ${targetTest?.loadId} QA APPROVED & RELEASED TO STERILE STORAGE.`);
    } else if (decision === 'HOLD') {
      triggerToast(`Load ${targetTest?.loadId} PLACED ON QA QUARANTINE HOLD.`);
    } else {
      triggerToast(`Load ${targetTest?.loadId} REJECTED / NON-CONFORMITY INITIATED.`);
    }

    // Audit Log
    const auditEvt: BIAuditEvent = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      userId: user.employeeId || 'QA-9011',
      operator: user.name || 'Quality Assurance Auditor',
      action: `QA RELEASE DECISION (${decision})`,
      biLot: targetTest?.lotNumber || 'N/A',
      biTestId: targetTest?.testId || 'N/A',
      loadId: targetTest?.loadId || 'N/A',
      result: targetTest?.result,
      newStatus: decision,
      reference: `QA-DECISION-${Date.now()}`
    };
    setAuditLogs(prev => [auditEvt, ...prev]);
  };

  // Filtered BI Tests
  const filteredTests = biTests.filter(t => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matches =
        t.testId.toLowerCase().includes(q) ||
        t.lotNumber.toLowerCase().includes(q) ||
        t.loadId.toLowerCase().includes(q) ||
        t.packageOrPcdId.toLowerCase().includes(q) ||
        t.trayId.toLowerCase().includes(q) ||
        t.productName.toLowerCase().includes(q) ||
        t.incubatorId.toLowerCase().includes(q);
      if (!matches) return false;
    }
    if (filterProcess !== 'ALL' && t.process !== filterProcess) return false;
    if (filterResult !== 'ALL' && t.result !== filterResult) return false;
    if (filterStatus !== 'ALL' && t.status !== filterStatus) return false;
    return true;
  });

  // Active Quarantine Loads
  const quarantineTests = biTests.filter(t => t.status === 'QUARANTINE' || t.qaStatus === 'HOLD');

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fade-in relative pb-16 font-sans">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-slate-900 border border-cyan-500/50 text-cyan-200 px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-slide-in text-xs font-mono">
          <Info className="w-4 h-4 text-cyan-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. HEADER BANNER */}
      <div className="relative overflow-hidden bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-indigo-500" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={onBackToDashboard}
                id="bi-back-dashboard-btn"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-300 text-xs font-medium transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Return to Dashboard
              </button>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
                <Dna className="w-3.5 h-3.5 text-cyan-400" /> BIOLOGICAL INDICATORS QA
              </span>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold">
                <Info className="w-3 h-3 text-amber-400" /> DEMO / FRONTEND SIMULATION
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
              Biological Indicators <span className="text-cyan-400">Management</span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
              Biological Indicator Lot Tracking, Incubation Monitoring, Result Verification, Sterilization Load Association & QA Release
            </p>
          </div>

          {/* Workstation Info */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 shrink-0">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-cyan-400">
                <Building2 className="w-4 h-4 text-cyan-400" />
                <span>BIOLOGICAL INDICATOR QUALITY ASSURANCE WORKSTATION</span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono">
                Terminal: <strong className="text-slate-200">Terminal #04</strong> • Shift: <strong className="text-emerald-400">{user.shift || 'Morning (06:00 - 14:00)'}</strong>
              </p>
            </div>

            <div className="hidden sm:block w-px h-8 bg-slate-800" />

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 flex items-center justify-center font-bold text-sm font-mono">
                {user.employeeId ? user.employeeId.substring(0, 3) : 'EMP'}
              </div>
              <div>
                <p className="text-xs font-bold text-slate-200">{user.name || 'Sterilization Specialist'}</p>
                <p className="text-[11px] text-slate-400 font-mono">ID: EMP-8042 • Sterilization Technician</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* HEADER NOTIFICATION BANNER */}
      <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-2xl flex items-center justify-between gap-3 text-xs font-mono shadow-md">
        <div className="flex items-center gap-2 text-slate-300">
          <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[10px] font-bold">
            Shift Protocol ISO 13485
          </span>
          <span>Biological Indicator Lot #2026-B82 active. Bowie-Dick test verified at 06:15 AM.</span>
        </div>
        <span className="text-[10px] text-slate-500 hidden sm:inline-block">Note: Process compliance simulation only</span>
      </div>

      {/* 2. SAFETY / QUALITY NOTICE */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl flex items-start gap-3 shadow-lg">
        <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs text-slate-300">
          <p className="font-semibold text-slate-200 flex items-center gap-2">
            <span>BIOLOGICAL INDICATOR QUALITY NOTICE:</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
              SIMULATION PROTOCOL
            </span>
          </p>
          <p className="text-slate-400 leading-relaxed text-[11px]">
            Biological indicator records shown in this module are simulated frontend data. Actual biological indicator handling, incubation, interpretation, reader operation, positive/negative determination, quarantine, sterilization load release and documentation must follow the hospital-approved SOP, manufacturer's IFU and validated sterilization monitoring program. A BI result must not be interpreted outside the manufacturer's specified incubation / readout instructions. A positive BI result requires immediate action according to hospital SOP and must not be silently overridden.
          </p>
        </div>
      </div>

      {/* 3. DASHBOARD METRICS (8 CARDS) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        
        <div className="p-3 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-slate-400 font-mono uppercase block font-medium">Active BI Lots</span>
          <span className="text-xl font-extrabold font-mono text-cyan-300 block">18</span>
          <span className="text-[9px] text-slate-500 font-mono">Currently Available</span>
        </div>

        <div className="p-3 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-slate-400 font-mono uppercase block font-medium">BI Tests Today</span>
          <span className="text-xl font-extrabold font-mono text-slate-100 block">12</span>
          <span className="text-[9px] text-slate-500 font-mono">Recorded</span>
        </div>

        <div className="p-3 bg-cyan-500/10 border border-cyan-500/30 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-cyan-400 font-mono uppercase block font-bold">Incubating</span>
          <span className="text-xl font-extrabold font-mono text-cyan-300 block">3</span>
          <span className="text-[9px] text-cyan-400/80 font-mono">Active Incubations</span>
        </div>

        <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-amber-400 font-mono uppercase block font-bold">Awaiting Read</span>
          <span className="text-xl font-extrabold font-mono text-amber-300 block">2</span>
          <span className="text-[9px] text-amber-400/80 font-mono">QA Action Required</span>
        </div>

        <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-emerald-400 font-mono uppercase block font-bold">PASS</span>
          <span className="text-xl font-extrabold font-mono text-emerald-300 block">9</span>
          <span className="text-[9px] text-emerald-400/80 font-mono">Verified Results</span>
        </div>

        <div className="p-3 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-slate-400 font-mono uppercase block font-medium">POSITIVE / FAILED</span>
          <span className="text-xl font-extrabold font-mono text-slate-200 block">0</span>
          <span className="text-[9px] text-slate-500 font-mono">No Active Positive BI</span>
        </div>

        <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-rose-400 font-mono uppercase block font-bold">Quarantine / Hold</span>
          <span className="text-xl font-extrabold font-mono text-rose-300 block">1</span>
          <span className="text-[9px] text-rose-400/80 font-mono">Investigation Required</span>
        </div>

        <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-amber-400 font-mono uppercase block font-bold">Expiring Soon</span>
          <span className="text-xl font-extrabold font-mono text-amber-300 block">2</span>
          <span className="text-[9px] text-amber-400/80 font-mono">Within 30 Days</span>
        </div>

      </div>

      {/* 4. BI PROCESS TYPES (STEAM, ETO, HYDROGEN PEROXIDE / LOW-TEMPERATURE) */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
            <Microscope className="w-4 h-4 text-cyan-400" /> Biological Indicator Process Types & Validated Organisms
          </h3>
          <span className="text-[11px] font-mono text-slate-400">Process Compatibility Guidelines</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Steam */}
          <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-2">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-400" />
              <span className="font-bold text-sm text-slate-100 font-mono">STEAM STERILIZATION</span>
            </div>
            <div className="text-xs space-y-1">
              <p className="text-slate-300 font-semibold">Organism: <em className="text-cyan-300 italic">Geobacillus stearothermophilus</em></p>
              <p className="text-slate-400 text-[11px]">Use according to manufacturer IFU and validated hospital SOP for moist heat autoclaves.</p>
            </div>
          </div>

          {/* ETO */}
          <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-2">
            <div className="flex items-center gap-2">
              <Wind className="w-4 h-4 text-purple-400" />
              <span className="font-bold text-sm text-slate-100 font-mono">ETO STERILIZATION</span>
            </div>
            <div className="text-xs space-y-1">
              <p className="text-slate-300 font-semibold">Organism: <em className="text-purple-300 italic">Bacillus atrophaeus</em></p>
              <p className="text-slate-400 text-[11px]">Use according to manufacturer IFU and validated hospital SOP for 100% ethylene oxide cycles.</p>
            </div>
          </div>

          {/* Hydrogen Peroxide / Low-Temp */}
          <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-2">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span className="font-bold text-sm text-slate-100 font-mono">HYDROGEN PEROXIDE / LOW-TEMP</span>
            </div>
            <div className="text-xs space-y-1">
              <p className="text-slate-300 font-semibold">Validated Process Product</p>
              <p className="text-slate-400 text-[11px]">Use only the BI product validated and approved for the specific sterilization process and equipment.</p>
            </div>
          </div>

        </div>

        <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-300 font-mono flex items-center gap-2">
          <Info className="w-4 h-4 text-cyan-400 shrink-0" />
          <span><strong>Important:</strong> Organism, product type, incubation conditions and readout method must follow the specific manufacturer's IFU.</span>
        </div>
      </div>

      {/* 5. QUICK ACTIONS BAR */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 shadow-xl flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => setIsRegisterLotModalOpen(true)}
          id="bi-quick-register-lot-btn"
          className="px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
        >
          <Plus className="w-4 h-4" /> Register New BI Lot
        </button>

        <button
          type="button"
          onClick={() => setIsRecordTestModalOpen(true)}
          id="bi-quick-record-test-btn"
          className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <FileText className="w-4 h-4" /> Record BI Test
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('INCUBATION_CENTER')}
          id="bi-quick-start-incubation-btn"
          className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <Clock className="w-4 h-4 text-cyan-400" /> Start Incubation
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('INCUBATION_CENTER')}
          id="bi-quick-record-result-btn"
          className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Record Reader Result
        </button>

        <button
          type="button"
          onClick={() => setIsScanModalOpen(true)}
          id="bi-quick-scan-btn"
          className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <QrCode className="w-4 h-4 text-amber-400" /> Scan Barcode / QR
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('QUARANTINE_HOLD')}
          id="bi-quick-quarantine-btn"
          className="px-3.5 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <ShieldAlert className="w-4 h-4 text-rose-400" /> Quarantine Load
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('QA_RELEASE')}
          id="bi-quick-qa-review-btn"
          className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <Award className="w-4 h-4 text-cyan-400" /> QA Review
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('AUDIT_LOG')}
          id="bi-quick-audit-btn"
          className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <Database className="w-3.5 h-3.5 text-slate-400" /> Export Audit Log
        </button>

        <button
          type="button"
          onClick={() => triggerToast('Printing Biological Indicator Record summary...')}
          id="bi-quick-print-btn"
          className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer ml-auto"
        >
          <Printer className="w-3.5 h-3.5 text-slate-400" /> Print Record
        </button>
      </div>

      {/* 6. MODULE NAVIGATION TABS */}
      <div className="flex items-center gap-2 border-b border-slate-800 overflow-x-auto pb-2 scrollbar-none">
        {[
          { id: 'OVERVIEW', label: 'BI Workstation Overview', icon: Layers },
          { id: 'LOT_INVENTORY', label: 'BI Lot Inventory', icon: Boxes },
          { id: 'INCUBATION_CENTER', label: 'Incubation Center', icon: Clock, badge: '3' },
          { id: 'CONTROL_MONITORING', label: 'Positive Control', icon: Activity },
          { id: 'QUARANTINE_HOLD', label: 'Quarantine & Hold', icon: ShieldAlert, badge: '1' },
          { id: 'QA_RELEASE', label: 'QA Release Review', icon: Award },
          { id: 'AUDIT_LOG', label: 'Audit Trail & Logs', icon: Database }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              id={`bi-tab-${tab.id.toLowerCase()}`}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-cyan-500 text-slate-950 shadow-md font-mono'
                  : 'bg-slate-900/80 text-slate-300 border border-slate-800 hover:bg-slate-800 font-mono'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {tab.badge && (
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                  isActive ? 'bg-slate-950 text-cyan-300' : 'bg-slate-800 text-slate-300'
                }`}>
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* 7. UNIVERSAL SEARCH & FILTERS */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              id="bi-universal-search-input"
              placeholder="Search BI Lot, Batch, Load ID, Package ID..."
              className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-2xl py-2.5 px-3.5 pl-10 text-xs text-slate-100 placeholder-slate-500 font-mono"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
            <button
              type="button"
              onClick={() => triggerToast(`Search executed for: "${searchQuery}"`)}
              id="bi-search-execute-btn"
              className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all cursor-pointer"
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              id="bi-search-clear-btn"
              className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-mono transition-all cursor-pointer"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => setIsScanModalOpen(true)}
              id="bi-scan-modal-trigger-btn"
              className="px-3.5 py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <QrCode className="w-4 h-4 text-amber-400" /> Scan
            </button>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
          <div>
            <span className="text-[10px] text-slate-400 block mb-1">Process:</span>
            <select
              value={filterProcess}
              onChange={(e) => setFilterProcess(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl py-1.5 px-2.5 text-xs text-slate-200"
            >
              <option value="ALL">All Processes</option>
              <option value="Steam">Steam</option>
              <option value="ETO">ETO</option>
              <option value="Hydrogen Peroxide Low-Temperature">Plasma / Low-Temp</option>
              <option value="Other Validated Process">Other Process</option>
            </select>
          </div>

          <div>
            <span className="text-[10px] text-slate-400 block mb-1">Result:</span>
            <select
              value={filterResult}
              onChange={(e) => setFilterResult(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl py-1.5 px-2.5 text-xs text-slate-200"
            >
              <option value="ALL">All Results</option>
              <option value="PASS">PASS</option>
              <option value="POSITIVE">POSITIVE</option>
              <option value="INDETERMINATE">INDETERMINATE</option>
            </select>
          </div>

          <div>
            <span className="text-[10px] text-slate-400 block mb-1">Status:</span>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl py-1.5 px-2.5 text-xs text-slate-200"
            >
              <option value="ALL">All Statuses</option>
              <option value="INCUBATING">INCUBATING</option>
              <option value="PASS">PASS</option>
              <option value="QUARANTINE">QUARANTINE</option>
            </select>
          </div>

          <div>
            <span className="text-[10px] text-slate-400 block mb-1">Date Range:</span>
            <select
              value={filterDateRange}
              onChange={(e) => setFilterDateRange(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl py-1.5 px-2.5 text-xs text-slate-200"
            >
              <option value="Today">Today</option>
              <option value="7 Days">7 Days</option>
              <option value="30 Days">30 Days</option>
              <option value="Custom">Custom</option>
            </select>
          </div>
        </div>
      </div>

      {/* 8. TAB 1: WORKSTATION OVERVIEW & ACTIVE TESTS */}
      {activeTab === 'OVERVIEW' && (
        <div className="space-y-6">
          
          {/* Active BI Tests List */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-cyan-400" /> Active Biological Indicator Tests & Incubations
                </h3>
                <p className="text-xs text-slate-400">
                  Real-time status of current BI tests associated with sterilization loads
                </p>
              </div>

              <span className="text-[11px] font-mono text-cyan-300 bg-cyan-500/10 px-3 py-1 rounded-xl border border-cyan-500/30">
                {filteredTests.length} Tests Filtered
              </span>
            </div>

            <div className="space-y-3">
              {filteredTests.map((test) => (
                <div
                  key={test.id}
                  className={`p-4 rounded-2xl border transition-all ${
                    test.status === 'QUARANTINE'
                      ? 'bg-rose-500/10 border-rose-500/50 shadow-lg'
                      : test.status === 'INCUBATING'
                      ? 'bg-cyan-500/10 border-cyan-500/40 shadow-md'
                      : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[10px] font-mono font-bold">
                          {test.testId}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 text-[10px] font-mono">
                          Load: {test.loadId}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 text-[10px] font-mono">
                          Lot: {test.lotNumber}
                        </span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                          test.status === 'PASS' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                          test.status === 'QUARANTINE' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' :
                          'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                        }`}>
                          {test.status}
                        </span>
                      </div>

                      <h4 className="text-sm font-bold text-slate-100">{test.productName} ({test.process})</h4>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-slate-400">
                        <div>Sterilizer: <strong className="text-slate-200">{test.sterilizerId}</strong></div>
                        <div>PCD / Pack: <strong className="text-cyan-300">{test.packageOrPcdId}</strong></div>
                        <div>Reader: <strong className="text-slate-200">{test.incubatorId}</strong></div>
                        <div>Control: <strong className="text-emerald-400">{test.controlResult || 'VALID'}</strong></div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {test.status === 'INCUBATING' && (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleRecordResult(test.id, 'PASS')}
                            id={`bi-record-pass-${test.id}`}
                            className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-all cursor-pointer"
                          >
                            Pass Result
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRecordResult(test.id, 'POSITIVE')}
                            id={`bi-record-pos-${test.id}`}
                            className="px-3 py-1.5 rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-bold text-xs transition-all cursor-pointer"
                          >
                            Positive BI
                          </button>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => onNavigateToTraceability(test.loadId)}
                        className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-mono transition-colors cursor-pointer"
                      >
                        <ExternalLink className="w-3.5 h-3.5" /> Trace
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Environmental Storage Monitoring */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <Thermometer className="w-4 h-4 text-cyan-400" /> Biological Indicator Storage Environmental Monitoring
              </h3>
              <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-lg border border-amber-500/30">
                DEMO / SIMULATED ENVIRONMENTAL DATA
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 font-mono text-xs">
              <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl">
                <span className="text-[10px] text-slate-400 block">Location</span>
                <span className="font-bold text-slate-100 block">BI Store Cabinet A</span>
              </div>
              <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl">
                <span className="text-[10px] text-slate-400 block">Temperature</span>
                <span className="font-bold text-emerald-400 block">21.0 °C</span>
              </div>
              <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl">
                <span className="text-[10px] text-slate-400 block">Relative Humidity</span>
                <span className="font-bold text-emerald-400 block">45% RH</span>
              </div>
              <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl">
                <span className="text-[10px] text-slate-400 block">Light Exposure</span>
                <span className="font-bold text-slate-200 block">Protected / Pass</span>
              </div>
              <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl">
                <span className="text-[10px] text-slate-400 block">Package Integrity</span>
                <span className="font-bold text-emerald-400 block">PASS</span>
              </div>
              <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl">
                <span className="text-[10px] text-slate-400 block">Access Control</span>
                <span className="font-bold text-slate-200 block">AUTHORIZED</span>
              </div>
              <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl">
                <span className="text-[10px] text-slate-400 block">Stock Rotation</span>
                <span className="font-bold text-cyan-300 block">FEFO ACTIVE</span>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* 9. TAB 2: BI LOT INVENTORY & MANUFACTURER / IFU VERIFICATION */}
      {activeTab === 'LOT_INVENTORY' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Lots List */}
          <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <Boxes className="w-4 h-4 text-cyan-400" /> Biological Indicator Lot Inventory
              </h3>
              <button
                type="button"
                onClick={() => setIsRegisterLotModalOpen(true)}
                className="px-3 py-1.5 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs cursor-pointer"
              >
                + Register Lot
              </button>
            </div>

            <div className="space-y-3">
              {biLots.map((lot) => {
                const isSelected = lot.id === selectedLotId;
                return (
                  <div
                    key={lot.id}
                    onClick={() => setSelectedLotId(lot.id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-cyan-500/10 border-cyan-500/50 shadow-md'
                        : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-sm text-slate-100 font-mono">{lot.lotNumber}</span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                            lot.status === 'ACTIVE' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                            lot.status === 'EXPIRING SOON' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                            'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                          }`}>
                            {lot.status}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 mt-1 font-semibold">{lot.productName}</p>
                        <p className="text-[11px] text-slate-400 italic mt-0.5">{lot.organism}</p>
                      </div>

                      <div className="text-right space-y-1 font-mono text-xs">
                        <span className="text-slate-200 block font-bold">Qty: {lot.availableQty} / {lot.totalQty}</span>
                        <span className="text-slate-400 block text-[10px]">Exp: {lot.expiryDate}</span>
                        <span className="text-cyan-400 text-[10px] block">{lot.process}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Selected Lot Detail & Mandatory Verification */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <FileText className="w-4 h-4 text-cyan-400" /> Lot Detail & IFU Verification
              </h3>
              <span className="text-[10px] font-mono text-cyan-300 bg-cyan-500/10 px-2.5 py-0.5 rounded border border-cyan-500/30">
                Mandatory Verification
              </span>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
                <span className="text-[10px] text-slate-400 block">Lot Identifier</span>
                <span className="font-bold text-cyan-300 text-sm block">{activeLotRecord.lotNumber}</span>
                <span className="text-slate-300 text-[11px] block">{activeLotRecord.productName}</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="p-2 bg-slate-950/60 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block">Manufacturer:</span>
                  <span className="text-slate-200 font-bold">{activeLotRecord.manufacturer}</span>
                </div>
                <div className="p-2 bg-slate-950/60 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block">Batch Number:</span>
                  <span className="text-slate-200 font-bold">{activeLotRecord.batchNumber}</span>
                </div>
                <div className="p-2 bg-slate-950/60 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block">Expiry Date:</span>
                  <span className="text-slate-200 font-bold">{activeLotRecord.expiryDate}</span>
                </div>
                <div className="p-2 bg-slate-950/60 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block">Available Qty:</span>
                  <span className="text-slate-200 font-bold">{activeLotRecord.availableQty} units</span>
                </div>
              </div>

              {/* Mandatory 8-Point Checklist */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <span className="text-xs font-bold text-slate-200 font-sans block">Manufacturer / IFU Verification Checklist:</span>
                {[
                  'Product identity verified',
                  'BI lot number verified',
                  'Expiry date verified',
                  'Packaging integrity verified',
                  'Storage condition verified',
                  'Indicator appearance acceptable',
                  'Correct BI product for sterilization process verified',
                  'Manufacturer instructions reviewed'
                ].map((checkText, idx) => {
                  const isChecked = lotVerificationChecks[idx];
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => toggleLotCheck(idx)}
                      className={`w-full p-2 rounded-xl border text-left flex items-center gap-2 text-[11px] font-sans transition-colors cursor-pointer ${
                        isChecked ? 'bg-slate-950/80 border-emerald-500/40 text-slate-200' : 'bg-slate-950/40 border-slate-800 text-slate-400'
                      }`}
                    >
                      {isChecked ? <CheckSquare className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> : <Square className="w-3.5 h-3.5 text-slate-500 shrink-0" />}
                      <span className={isChecked ? 'text-slate-200 font-medium' : 'text-slate-400'}>{checkText}</span>
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => {
                    if (isAllLotVerificationVerified) {
                      triggerToast(`BI Lot ${activeLotRecord.lotNumber} verified for operational use.`);
                    } else {
                      triggerToast('Error: Complete all mandatory verification checks.');
                    }
                  }}
                  disabled={!isAllLotVerificationVerified}
                  id="bi-verify-lot-btn"
                  className={`w-full py-2.5 rounded-xl text-xs font-bold font-sans transition-all mt-2 ${
                    isAllLotVerificationVerified
                      ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 cursor-pointer shadow-md'
                      : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                  }`}
                >
                  VERIFY BI LOT
                </button>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* 10. TAB 3: INCUBATION CENTER */}
      {activeTab === 'INCUBATION_CENTER' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <Clock className="w-4 h-4 text-cyan-400" /> BI Incubation Center & Rapid Reader Telemetry
              </h3>
              <p className="text-xs text-slate-400">
                Live incubation timers and reader status for active biological indicator tests
              </p>
            </div>

            <span className="text-[10px] font-mono text-cyan-300 bg-cyan-500/10 px-3 py-1 rounded-xl border border-cyan-500/30">
              DEMO / SIMULATED TIMER
            </span>
          </div>

          <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-300 font-mono flex items-center gap-2">
            <Info className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>Read time according to manufacturer IFU / validated hospital SOP.</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {biTests.map((t) => (
              <div key={t.id} className="p-4 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-extrabold text-sm text-cyan-300 font-mono">{t.testId}</span>
                    <span className="text-xs text-slate-400 block mt-0.5">Load: {t.loadId} • Lot: {t.lotNumber}</span>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                    t.status === 'PASS' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                    t.status === 'QUARANTINE' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' :
                    'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                  }`}>
                    {t.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  <div>Reader: <strong className="text-slate-200">{t.incubatorId}</strong></div>
                  <div>Start: <strong className="text-slate-200">{t.incubationStartTime}</strong></div>
                  <div>Expected Read: <strong className="text-cyan-300">{t.expectedReadTime}</strong></div>
                  <div>Elapsed: <strong className="text-slate-200">{t.elapsedMinutes}m / {t.totalDurationMinutes}m</strong></div>
                </div>

                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${t.status === 'PASS' ? 'bg-emerald-400' : t.status === 'QUARANTINE' ? 'bg-rose-500' : 'bg-cyan-400'}`}
                    style={{ width: `${Math.min(100, Math.round((t.elapsedMinutes / t.totalDurationMinutes) * 100))}%` }}
                  />
                </div>

                {t.status === 'INCUBATING' && (
                  <div className="pt-2 flex items-center gap-2 justify-end">
                    <button
                      type="button"
                      onClick={() => handleRecordResult(t.id, 'PASS')}
                      className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs cursor-pointer"
                    >
                      Record Pass
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRecordResult(t.id, 'POSITIVE')}
                      className="px-3 py-1.5 rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-bold text-xs cursor-pointer"
                    >
                      Record Positive
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 11. TAB 4: POSITIVE CONTROL MONITORING */}
      {activeTab === 'CONTROL_MONITORING' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-400" /> Positive Control Monitoring & Validation
            </h3>
            <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold">
              CONTROL VALIDATION REQUIRED
            </span>
          </div>

          <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-300 font-mono flex items-start gap-2.5">
            <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong>Validation Rule:</strong> A test result must not be considered valid if the required control result does not meet the manufacturer's acceptance criteria. Always process and record positive controls according to hospital SOP.
            </span>
          </div>

          <div className="space-y-3">
            {positiveControls.map((ctrl) => (
              <div key={ctrl.id} className="p-4 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-2 font-mono text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-cyan-300 text-sm">{ctrl.controlId}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    ctrl.isValid ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  }`}>
                    {ctrl.qaStatus}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] text-slate-400">
                  <div>BI Lot: <strong className="text-slate-200">{ctrl.biLot}</strong></div>
                  <div>Process: <strong className="text-slate-200">{ctrl.process}</strong></div>
                  <div>Start Time: <strong className="text-slate-200">{ctrl.startTime}</strong></div>
                  <div>Actual Result: <strong className="text-emerald-400">{ctrl.actualResult}</strong></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 12. TAB 5: QUARANTINE & HOLD CENTER */}
      {activeTab === 'QUARANTINE_HOLD' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-400" /> BI / Sterilization Load Quarantine Center
            </h3>
            <span className="px-3 py-1 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-mono font-bold">
              DO NOT RELEASE
            </span>
          </div>

          <div className="p-3.5 bg-rose-500/10 border border-rose-500/30 rounded-2xl text-xs text-rose-200 font-sans flex items-start gap-2.5">
            <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-rose-300">CRITICAL SAFETY CONSTRAINTS ACTIVE:</p>
              <p className="text-[11px] mt-0.5 leading-relaxed">
                Affected loads on QA Hold cannot be released, dispatched or transferred to sterile storage until full investigation, non-conformity reporting and QA sign-off are completed according to hospital SOP.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {quarantineTests.map((q) => (
              <div key={q.id} className="p-4 bg-slate-950 border border-rose-500/40 rounded-2xl space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-bold text-rose-300 text-sm">Load: {q.loadId}</span>
                    <span className="text-xs text-slate-400 block">Test ID: {q.testId} • BI Lot: {q.lotNumber}</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-[10px] font-bold">
                    QUARANTINE HOLD
                  </span>
                </div>

                <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 text-[11px] text-slate-300 font-sans">
                  <strong>Remarks:</strong> {q.qaRemarks || 'Load quarantined due to biological indicator result.'}
                </div>

                <div className="flex items-center gap-2 flex-wrap justify-end pt-1">
                  <button
                    type="button"
                    onClick={() => triggerToast(`Investigation opened for Load ${q.loadId}. Incident reference logged.`)}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 text-xs font-bold cursor-pointer"
                  >
                    Open Investigation
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerToast(`QA Officer notified for Quarantine Load ${q.loadId}.`)}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 text-xs font-bold cursor-pointer"
                  >
                    Notify QA
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateToTraceability(q.loadId)}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-bold cursor-pointer"
                  >
                    View Traceability
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 13. TAB 6: QA RELEASE REVIEW WORKFLOW */}
      {activeTab === 'QA_RELEASE' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Award className="w-4 h-4 text-cyan-400" /> Biological Indicator QA Review & Release Sign-Off
            </h3>
            <span className="text-[11px] font-mono text-cyan-300 bg-cyan-500/10 px-3 py-1 rounded-xl border border-cyan-500/30">
              QA Authorization Panel
            </span>
          </div>

          <div className="space-y-4">
            {biTests.map((t) => (
              <div key={t.id} className="p-4 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-extrabold text-sm text-slate-100">{t.loadId}</span>
                    <span className="text-xs text-slate-400 block">BI Test: {t.testId} • Sterilizer: {t.sterilizerId}</span>
                  </div>

                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    t.qaStatus === 'RELEASED' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                    t.qaStatus === 'HOLD' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' :
                    'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  }`}>
                    QA Decision: {t.qaStatus}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] text-slate-400">
                  <div>BI Result: <strong className={t.result === 'PASS' ? 'text-emerald-400' : 'text-rose-400'}>{t.result || 'PENDING'}</strong></div>
                  <div>Control Result: <strong className="text-emerald-400">{t.controlResult || 'VALID'}</strong></div>
                  <div>Readout Time: <strong className="text-slate-200">{t.readoutTime || 'N/A'}</strong></div>
                  <div>QA Officer: <strong className="text-slate-200">{t.qaOfficerId || 'Pending QA'}</strong></div>
                </div>

                <div className="flex items-center gap-2 justify-end pt-2 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => handleQAReleaseDecision(t.id, 'RELEASED')}
                    id={`bi-qa-approve-${t.id}`}
                    className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs cursor-pointer"
                  >
                    PASS — RELEASE LOAD
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQAReleaseDecision(t.id, 'HOLD')}
                    id={`bi-qa-hold-${t.id}`}
                    className="px-3 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 font-bold text-xs cursor-pointer"
                  >
                    HOLD LOAD
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 14. TAB 7: AUDIT LOG */}
      {activeTab === 'AUDIT_LOG' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Database className="w-4 h-4 text-cyan-400" /> Biological Indicator Quality Audit Trail
            </h3>
            <button
              type="button"
              onClick={() => triggerToast('Exporting BI Quality Audit Log CSV...')}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 text-xs font-mono font-bold cursor-pointer"
            >
              Export CSV
            </button>
          </div>

          <div className="space-y-2 font-mono text-xs">
            {auditLogs.map((log) => (
              <div key={log.id} className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 text-[10px]">{log.timestamp}</span>
                    <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[10px] font-bold">{log.action}</span>
                    <span className="text-slate-200 text-xs font-bold">{log.operator}</span>
                  </div>
                  <p className="text-slate-400 text-[11px]">
                    BI Lot: <strong className="text-slate-200">{log.biLot}</strong> • Test: <strong className="text-slate-200">{log.biTestId}</strong> • Load: <strong className="text-cyan-300">{log.loadId}</strong>
                  </p>
                  {log.reason && <p className="text-amber-300 text-[10px] italic">{log.reason}</p>}
                </div>

                {log.result && (
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold shrink-0 ${
                    log.result === 'PASS' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                  }`}>
                    {log.result}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODAL: REGISTER NEW BI LOT */}
      {isRegisterLotModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-2xl font-mono text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <Plus className="w-4 h-4 text-cyan-400" /> Register New Biological Indicator Lot
              </h3>
              <button
                type="button"
                onClick={() => setIsRegisterLotModalOpen(false)}
                className="text-slate-400 hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-slate-400 block mb-1">BI Lot Number:</label>
                <input
                  type="text"
                  value={newLotForm.lotNumber}
                  onChange={(e) => setNewLotForm({ ...newLotForm, lotNumber: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-slate-100 font-bold"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Product Name:</label>
                <input
                  type="text"
                  value={newLotForm.productName}
                  onChange={(e) => setNewLotForm({ ...newLotForm, productName: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-400 block mb-1">Process:</label>
                  <select
                    value={newLotForm.process}
                    onChange={(e) => setNewLotForm({ ...newLotForm, process: e.target.value as any })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-slate-100"
                  >
                    <option value="Steam">Steam</option>
                    <option value="ETO">ETO</option>
                    <option value="Hydrogen Peroxide Low-Temperature">Plasma / Low-Temp</option>
                    <option value="Other Validated Process">Other Process</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">Quantity:</label>
                  <input
                    type="number"
                    value={newLotForm.totalQty}
                    onChange={(e) => setNewLotForm({ ...newLotForm, totalQty: parseInt(e.target.value) || 0 })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-slate-100 font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-400 block mb-1">Manufacturer:</label>
                  <input
                    type="text"
                    value={newLotForm.manufacturer}
                    onChange={(e) => setNewLotForm({ ...newLotForm, manufacturer: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-slate-100"
                  />
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">Expiry Date:</label>
                  <input
                    type="date"
                    value={newLotForm.expiryDate}
                    onChange={(e) => setNewLotForm({ ...newLotForm, expiryDate: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-slate-100 font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="pt-3 flex justify-end gap-2 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setIsRegisterLotModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleRegisterNewLot}
                className="px-5 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold"
              >
                Register Lot
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: RECORD NEW BI TEST */}
      {isRecordTestModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-2xl font-mono text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <FileText className="w-4 h-4 text-cyan-400" /> Record Biological Indicator Test
              </h3>
              <button
                type="button"
                onClick={() => setIsRecordTestModalOpen(false)}
                className="text-slate-400 hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-400 block mb-1">BI Test ID:</label>
                  <input
                    type="text"
                    value={newTestForm.testId}
                    onChange={(e) => setNewTestForm({ ...newTestForm, testId: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-cyan-300 font-bold"
                  />
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">Sterilization Load ID:</label>
                  <input
                    type="text"
                    value={newTestForm.loadId}
                    onChange={(e) => setNewTestForm({ ...newTestForm, loadId: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-slate-100 font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-400 block mb-1">Sterilizer ID:</label>
                  <input
                    type="text"
                    value={newTestForm.sterilizerId}
                    onChange={(e) => setNewTestForm({ ...newTestForm, sterilizerId: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-slate-100"
                  />
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">PCD / Package ID:</label>
                  <input
                    type="text"
                    value={newTestForm.packageOrPcdId}
                    onChange={(e) => setNewTestForm({ ...newTestForm, packageOrPcdId: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-400 block mb-1">BI Lot Number:</label>
                  <select
                    value={newTestForm.biLotNumber}
                    onChange={(e) => setNewTestForm({ ...newTestForm, biLotNumber: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-slate-100 font-bold"
                  >
                    {biLots.map(l => (
                      <option key={l.id} value={l.lotNumber}>{l.lotNumber} ({l.process})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">Incubator / Reader:</label>
                  <input
                    type="text"
                    value={newTestForm.incubatorId}
                    onChange={(e) => setNewTestForm({ ...newTestForm, incubatorId: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-slate-100"
                  />
                </div>
              </div>
            </div>

            <div className="pt-3 flex justify-end gap-2 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setIsRecordTestModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleRecordNewTest}
                className="px-5 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold"
              >
                Record Test & Start Incubation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: BARCODE / QR SCAN SIMULATION */}
      {isScanModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl font-mono text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <QrCode className="w-4 h-4 text-amber-400" /> Barcode & QR Code Scanner Simulation
              </h3>
              <button
                type="button"
                onClick={() => setIsScanModalOpen(false)}
                className="text-slate-400 hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl text-center space-y-3">
              <QrCode className="w-12 h-12 text-cyan-400 mx-auto animate-pulse" />
              <p className="text-slate-300">Point optical scanner at BI Lot barcode, Sterilization Load tag, or PCD label...</p>
              <input
                type="text"
                value={scannedCode}
                onChange={(e) => setScannedCode(e.target.value)}
                placeholder="Enter or scan barcode (e.g. BI-LOT-8820)..."
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-center text-cyan-300 font-bold"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsScanModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery(scannedCode || 'BI-LOT-8820');
                  setIsScanModalOpen(false);
                  triggerToast(`Barcode "${scannedCode || 'BI-LOT-8820'}" scanned successfully.`);
                }}
                className="px-5 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold"
              >
                Simulate Scan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER ATTRIBUTION */}
      <div className="pt-8 text-center text-slate-500 text-xs font-mono border-t border-slate-800/80">
        <CreatorMark />
      </div>

    </div>
  );
};
