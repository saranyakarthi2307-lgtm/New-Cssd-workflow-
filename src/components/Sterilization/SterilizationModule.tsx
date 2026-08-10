import React, { useState, useEffect } from 'react';
import { 
  Flame, 
  Package, 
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
  Play,
  Pause,
  StopCircle,
  Gauge,
  Thermometer,
  Timer,
  CheckSquare,
  Square,
  HelpCircle,
  ShieldCheck,
  Cpu,
  Database
} from 'lucide-react';
import { User, ReceivedItem } from '../../types';
import { CreatorMark } from '../Common/CreatorMark';

interface SterilizationModuleProps {
  user: User;
  onBackToDashboard: () => void;
  receivingQueue?: ReceivedItem[];
  onUpdateQueue?: (queue: ReceivedItem[]) => void;
}

export interface SterilizationLogEntry {
  id: string;
  loadId: string;
  sterilizerId: string;
  cycleProgram: string;
  packageCount: number;
  packageIds: string[];
  receivingRefIds: string[];
  operator: string;
  startTime: string;
  completionTime: string;
  cycleStatus: 'Cycle Complete' | 'HOLD — CYCLE EXCEPTION' | 'Aborted';
  releaseStatus: 'Released to Sterile Storage' | 'HOLD — Pending Review' | 'Rejected / Repack';
  temperature: string;
  pressure: string;
  ciResult: 'PASS' | 'FAIL';
  biResult: 'PASS' | 'FAIL' | 'PENDING' | 'N/A';
}

interface EquipmentAutoclave {
  id: string;
  name: string;
  code: string;
  status: 'Available' | 'Running' | 'Maintenance' | 'Out of Service';
  temperature: string;
  pressure: string;
  capacity: string;
  lastBowieDick: 'PASS' | 'FAIL' | 'PENDING';
  lastService: string;
}

// Sample Equipment Data
const AUTOCLAVE_EQUIPMENT: EquipmentAutoclave[] = [
  {
    id: 'aut-01',
    name: 'Steam Autoclave 01 (Getinge GEC)',
    code: 'AUT-01',
    status: 'Available',
    temperature: '32.5 °C',
    pressure: '0.00 bar',
    capacity: '800 Liters (8 STU)',
    lastBowieDick: 'PASS',
    lastService: '2026-08-01'
  },
  {
    id: 'aut-02',
    name: 'Steam Autoclave 02 (Steelco VS 12)',
    code: 'AUT-02',
    status: 'Running',
    temperature: '134.1 °C',
    pressure: '2.12 bar',
    capacity: '1200 Liters (12 STU)',
    lastBowieDick: 'PASS',
    lastService: '2026-07-28'
  },
  {
    id: 'aut-03',
    name: 'Steam Autoclave 03 (Tuttnauer 5596)',
    code: 'AUT-03',
    status: 'Maintenance',
    temperature: '24.0 °C',
    pressure: '0.00 bar',
    capacity: '600 Liters (6 STU)',
    lastBowieDick: 'PENDING',
    lastService: '2026-08-08 (Gasket Replacement)'
  }
];

// Default initial packages ready for sterilization
const INITIAL_STERILIZATION_PACKAGES: ReceivedItem[] = [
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
    status: 'Ready for Sterilization',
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
    },
    packagingDetails: {
      packageId: 'PKG-2026-5158',
      packagingMethod: 'Nonwoven Wrap / CSR Wrap',
      operator: 'Tech PKG-102',
      packagingTime: '11:55 AM',
      packagingMaterial: 'SMS Nonwoven Heavy Duty 60g',
      lotBatchNumber: 'WRP-2026-9902',
      expiryDate: '2028-12-31',
      externalIndicator: { present: true, type: 'Class 1 Process Tape', lotNumber: 'EXT-IND-2026-04', status: 'Unprocessed' },
      internalIndicator: { present: true, type: 'Class 5 Integrating Indicator', lotNumber: 'INT-IND-2026-12', status: 'Unprocessed' },
      sealIntegrityPassed: true,
      decision: 'PASS — READY FOR STERILIZATION',
      notes: 'Double wrapped with CSR wrap. Corner fold secured.'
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
    status: 'Ready for Sterilization',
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
    },
    packagingDetails: {
      packageId: 'PKG-2026-5160',
      packagingMethod: 'Rigid Sterilization Container',
      operator: 'Tech PKG-102',
      packagingTime: '12:50 PM',
      containerId: 'CONT-OT-301',
      filterStatus: 'Single-Use PTFE Filter Installed',
      gasketStatus: 'Silicone Gasket Intact & Elastic',
      lockStatus: 'Dual Latch Engaged with Tamper Seals',
      externalIndicator: { present: true, type: 'Class 1 Indicator Card', lotNumber: 'EXT-IND-2026-04', status: 'Unprocessed' },
      internalIndicator: { present: true, type: 'Class 5 Integrating Strip', lotNumber: 'INT-IND-2026-12', status: 'Unprocessed' },
      sealIntegrityPassed: true,
      decision: 'PASS — READY FOR STERILIZATION',
      notes: 'Rigid aluminum container with filter retention plate locked.'
    }
  },
  {
    id: 'rcv-5',
    referenceId: 'RCV-2026-9042',
    department: 'Orthopaedics',
    trayName: 'Orthopedic Saw & Drill Set',
    quantity: 1,
    priority: 'Urgent',
    receivedFrom: 'Tech James (Ortho)',
    receivedBy: 'Tech RCV-104',
    timestamp: '12:10 PM',
    trayId: 'TRAY-ORTH-201',
    barcode: 'BC-201884',
    conditions: ['Intact'],
    remarks: 'Power saw attachments checked.',
    status: 'Ready for Sterilization',
    deconDetails: {
      deconRefId: 'DEC-2026-8805',
      method: 'Washer Disinfector',
      washerId: 'WD-02 (Steelco Thermal)',
      operator: 'Tech DEC-3029',
      startTime: '12:20 PM',
      completionTime: '12:55 PM',
      safetyChecksPassed: true,
      deconStatus: 'Cleaning Complete'
    },
    inspectionDetails: {
      inspectionRefId: 'INS-2026-7718',
      inspectedBy: 'Tech INS-502',
      inspectionTime: '01:05 PM',
      checklistPassed: true,
      missingInstruments: [],
      damagedInstruments: [],
      assemblyVerified: true,
      verifiedCount: 8,
      expectedCount: 8,
      decision: 'PASS — READY FOR PACKAGING',
      notes: 'Power tool components lumen flushed and verified.'
    },
    packagingDetails: {
      packageId: 'PKG-2026-5162',
      packagingMethod: 'Rigid Sterilization Container',
      operator: 'Tech PKG-201',
      packagingTime: '01:20 PM',
      containerId: 'CONT-ORTH-104',
      filterStatus: 'Single-Use PTFE Filter Installed',
      gasketStatus: 'Silicone Gasket Intact',
      lockStatus: 'Latch Engaged',
      externalIndicator: { present: true, type: 'Class 1 Indicator Card', lotNumber: 'EXT-IND-2026-04', status: 'Unprocessed' },
      internalIndicator: { present: true, type: 'Class 5 Integrating Strip', lotNumber: 'INT-IND-2026-12', status: 'Unprocessed' },
      sealIntegrityPassed: true,
      decision: 'PASS — READY FOR STERILIZATION',
      notes: 'Rigid container with biological challenge test pack included.'
    }
  }
];

const CYCLE_PRESETS = [
  { 
    id: 'Pre-vacuum Steam 134°C', 
    name: 'Pre-vacuum Steam — 134°C (4 min Exposure)', 
    temp: '134.0', 
    exposure: '4.0', 
    pressure: '2.10', 
    dryTime: '30.0', 
    program: 'P01 — Pre-Vac 134°C Standard',
    desc: 'For wrapped goods, rigid containers, surgical instruments & porous loads.'
  },
  { 
    id: 'Pre-vacuum Steam 121°C', 
    name: 'Pre-vacuum Steam — 121°C (15 min Exposure)', 
    temp: '121.0', 
    exposure: '15.0', 
    pressure: '1.15', 
    dryTime: '30.0', 
    program: 'P02 — Pre-Vac 121°C Sensitive',
    desc: 'For heat-sensitive items or specific rubber/silicone material IFU instructions.'
  },
  { 
    id: 'Gravity Steam 121°C', 
    name: 'Gravity Steam — 121°C (30 min Exposure)', 
    temp: '121.0', 
    exposure: '30.0', 
    pressure: '1.15', 
    dryTime: '45.0', 
    program: 'P03 — Gravity Displacement 121°C',
    desc: 'For unwrapped or non-porous items per sterilizer IFU validation.'
  },
  { 
    id: 'Hospital Approved Custom Cycle', 
    name: 'Other Hospital-Approved Steam Cycle', 
    temp: '134.0', 
    exposure: '5.0', 
    pressure: '2.15', 
    dryTime: '35.0', 
    program: 'P04 — Custom Hospital Validated SOP',
    desc: 'Configurable parameters per device manufacturer IFU and hospital validation protocol.'
  }
];

const EXCEPTION_CATEGORIES = [
  'Temperature deviation (Below 134°C target)',
  'Pressure deviation / Vacuum loss',
  'Exposure time deviation (Cycle premature termination)',
  'Sterilizer equipment alarm / abort',
  'Wet load / Moisture retention identified',
  'Package damage / torn wrap / broken container seal',
  'Chemical indicator failure (Class 5/6 not endpoint)',
  'Biological indicator failure (Positive growth detected)',
  'Load configuration error / improper spacing',
  'Other'
];

export const SterilizationModule: React.FC<SterilizationModuleProps> = ({
  user,
  onBackToDashboard,
  receivingQueue: propsQueue,
  onUpdateQueue
}) => {
  // Local queue state backup
  const [localQueue, setLocalQueue] = useState<ReceivedItem[]>(INITIAL_STERILIZATION_PACKAGES);
  const queue = propsQueue || localQueue;

  const updateQueueState = (newQueue: ReceivedItem[]) => {
    if (onUpdateQueue) {
      onUpdateQueue(newQueue);
    } else {
      setLocalQueue(newQueue);
    }
  };

  // Filter queue for items ready for sterilization or currently in sterilization
  const readyPackages = queue.filter(item => 
    item.status === 'Ready for Sterilization' ||
    item.status === 'In Sterilization' ||
    item.status === 'Sterilization Complete — Pending Release' ||
    item.status === 'Released to Sterile Storage' ||
    item.status === 'HOLD — Sterilization Exception' ||
    item.packagingDetails?.decision === 'PASS — READY FOR STERILIZATION'
  );

  // Active module tab
  const [activeTab, setActiveTab] = useState<'workstation' | 'monitoring' | 'logs'>('workstation');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [priorityFilter, setPriorityFilter] = useState<string>('ALL');

  // Selected sterilizer equipment
  const [selectedSterilizerCode, setSelectedSterilizerCode] = useState<string>('AUT-01');
  const availableSterilizers = AUTOCLAVE_EQUIPMENT.filter(a => a.status === 'Available' || a.code === selectedSterilizerCode);

  // Load Creation State
  const [loadId, setLoadId] = useState<string>('ST-2026-0810-001');
  const [loadType, setLoadType] = useState<string>('Pre-vacuum Standard Surgical Set Load');
  const [operatorName, setOperatorName] = useState<string>(user.name);
  const [loadNotes, setLoadNotes] = useState<string>('Regular morning surgical tray load. Stacked per rack SOP.');

  // Load Contents (Multiple Packages)
  const [packagesInLoad, setPackagesInLoad] = useState<ReceivedItem[]>(readyPackages.slice(0, 2));

  // Selected single package for detailed inspection/traceability viewer
  const [inspectedPackageId, setInspectedPackageId] = useState<string | null>(readyPackages[0]?.id || null);
  const inspectedPackage = readyPackages.find(p => p.id === inspectedPackageId) || readyPackages[0] || null;

  // Cycle Selection & Configurable Parameters
  const [selectedCycleId, setSelectedCycleId] = useState<string>('Pre-vacuum Steam 134°C');
  const [cycleProgramName, setCycleProgramName] = useState<string>('P01 — Pre-Vac 134°C Standard');
  const [configTemp, setConfigTemp] = useState<string>('134.0');
  const [configExposure, setConfigExposure] = useState<string>('4.0');
  const [configPressure, setConfigPressure] = useState<string>('2.10');
  const [configDryingTime, setConfigDryingTime] = useState<string>('30.0');

  // Pre-Cycle Safety Checks (10 mandatory checks)
  const [preCycleChecks, setPreCycleChecks] = useState({
    correctSterilizer: true,
    loadContentsVerified: true,
    packagesCompatible: true,
    packageIntegrityChecked: true,
    chemicalIndicatorsPresent: true,
    biologicalIndicatorReviewed: true,
    chamberDrainClean: true,
    sterilizerReadinessVerified: true,
    previousCycleCompleted: true,
    loadRecordPrepared: true
  });

  const allSafetyChecksPassed = Object.values(preCycleChecks).every(v => v);

  // Cycle Execution & Lifecycle state
  // Lifecycle steps: 1. Ready for Load | 2. Load Prepared | 3. Pre-Cycle Verification | 4. Cycle Running | 5. Exposure | 6. Drying | 7. Cycle Complete | 8. Monitoring Review | 9. Release Pending | 10. Released to Sterile Storage
  const [lifecycleStep, setLifecycleStep] = useState<number>(1);
  const [isCycleRunning, setIsCycleRunning] = useState<boolean>(false);
  const [telemetryPhase, setTelemetryPhase] = useState<'Conditioning (Pre-Vac)' | 'Heating' | 'Sterilization Exposure' | 'Exhaust & Drying' | 'Completed' | 'Aborted / Exception'>('Conditioning (Pre-Vac)');
  
  // Simulated Telemetry Data
  const [simTemp, setSimTemp] = useState<number>(134.2);
  const [simPressure, setSimPressure] = useState<number>(2.12);
  const [simExposureSeconds, setSimExposureSeconds] = useState<number>(240); // 4 min
  const [simDryingSeconds, setSimDryingSeconds] = useState<number>(1800); // 30 min
  const [simProgressPercent, setSimProgressPercent] = useState<number>(0);

  // Monitoring Results
  const [physicalParametersPassed, setPhysicalParametersPassed] = useState<boolean>(true);
  const [ciExternalResult, setCiExternalResult] = useState<'PASS' | 'FAIL'>('PASS');
  const [ciInternalResult, setCiInternalResult] = useState<'PASS' | 'FAIL'>('PASS');
  const [ciLotNumber, setCiLotNumber] = useState<string>('LOT-CI-2026-049');

  // Biological Indicator Monitoring
  const [biRequired, setBiRequired] = useState<boolean>(true);
  const [biLotNumber, setBiLotNumber] = useState<string>('LOT-BI-2026-102');
  const [biStatus, setBiStatus] = useState<'In Incubation (Rapid 24min)' | 'Completed Pass' | 'Completed Fail' | 'Not Required'>('In Incubation (Rapid 24min)');
  const [biResult, setBiResult] = useState<'PASS' | 'FAIL' | 'PENDING' | 'N/A'>('PASS');

  // Exception / Abort State
  const [selectedExceptionCategory, setSelectedExceptionCategory] = useState<string>('Temperature deviation (Below 134°C target)');
  const [exceptionNotes, setExceptionNotes] = useState<string>('');
  const [loadStatus, setLoadStatus] = useState<'Ready for Load' | 'In Sterilization' | 'Cycle Complete — Review Pending' | 'Released to Sterile Storage' | 'HOLD — CYCLE EXCEPTION'>('Ready for Load');

  // Activity Log State
  const [sterilizationLogs, setSterilizationLogs] = useState<SterilizationLogEntry[]>([
    {
      id: 'log-st-01',
      loadId: 'ST-2026-0809-004',
      sterilizerId: 'AUT-01 (Getinge)',
      cycleProgram: 'Pre-vacuum Steam 134°C (4 min)',
      packageCount: 3,
      packageIds: ['PKG-2026-5150', 'PKG-2026-5151', 'PKG-2026-5152'],
      receivingRefIds: ['RCV-2026-9030', 'RCV-2026-9031'],
      operator: user.name,
      startTime: '09:15 AM',
      completionTime: '10:10 AM',
      cycleStatus: 'Cycle Complete',
      releaseStatus: 'Released to Sterile Storage',
      temperature: '134.2 °C',
      pressure: '2.12 bar',
      ciResult: 'PASS',
      biResult: 'PASS'
    },
    {
      id: 'log-st-02',
      loadId: 'ST-2026-0809-003',
      sterilizerId: 'AUT-02 (Steelco)',
      cycleProgram: 'Pre-vacuum Steam 134°C (4 min)',
      packageCount: 2,
      packageIds: ['PKG-2026-5144', 'PKG-2026-5145'],
      receivingRefIds: ['RCV-2026-9022'],
      operator: 'Tech ST-301',
      startTime: '08:00 AM',
      completionTime: '08:55 AM',
      cycleStatus: 'Cycle Complete',
      releaseStatus: 'Released to Sterile Storage',
      temperature: '134.1 °C',
      pressure: '2.11 bar',
      ciResult: 'PASS',
      biResult: 'N/A'
    }
  ]);

  // Sync Cycle Presets to Form Parameters
  const handleSelectCycle = (cycleId: string) => {
    setSelectedCycleId(cycleId);
    const preset = CYCLE_PRESETS.find(c => c.id === cycleId);
    if (preset) {
      setConfigTemp(preset.temp);
      setConfigExposure(preset.exposure);
      setConfigPressure(preset.pressure);
      setConfigDryingTime(preset.dryTime);
      setCycleProgramName(preset.program);
    }
  };

  // Generate new Load ID
  const handleGenerateLoadId = () => {
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const randNum = Math.floor(100 + Math.random() * 900);
    setLoadId(`ST-${dateStr}-${randNum}`);
  };

  // Toggle pre-cycle safety check
  const togglePreCycleCheck = (key: keyof typeof preCycleChecks) => {
    setPreCycleChecks(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Add package to load
  const handleAddPackageToLoad = (item: ReceivedItem) => {
    if (packagesInLoad.some(p => p.id === item.id)) {
      alert('This package is already included in the sterilization load.');
      return;
    }
    setPackagesInLoad([...packagesInLoad, item]);
  };

  // Remove package from load
  const handleRemovePackageFromLoad = (itemId: string) => {
    if (packagesInLoad.length <= 1) {
      alert('A sterilization load must contain at least one package.');
      return;
    }
    setPackagesInLoad(packagesInLoad.filter(p => p.id !== itemId));
  };

  // Start Sterilization Cycle
  const handleStartCycle = () => {
    if (!allSafetyChecksPassed) {
      alert('Please complete all 10 mandatory Pre-Cycle Safety Verifications before starting the autoclave.');
      return;
    }

    if (packagesInLoad.length === 0) {
      alert('Please add at least one package to the sterilization load.');
      return;
    }

    const selectedEquip = AUTOCLAVE_EQUIPMENT.find(a => a.code === selectedSterilizerCode);
    if (selectedEquip && selectedEquip.status !== 'Available') {
      alert(`Selected sterilizer ${selectedSterilizerCode} is not in Available status.`);
      return;
    }

    setIsCycleRunning(true);
    setLifecycleStep(4); // Cycle Running
    setTelemetryPhase('Conditioning (Pre-Vac)');
    setLoadStatus('In Sterilization');
    setActiveTab('monitoring');

    // Update statuses of items in load
    const loadItemIds = packagesInLoad.map(p => p.id);
    const updatedQueue = queue.map(i => {
      if (loadItemIds.includes(i.id)) {
        return {
          ...i,
          status: 'In Sterilization' as const
        };
      }
      return i;
    });
    updateQueueState(updatedQueue);
  };

  // Simulate Telemetry Timer Progression when cycle is running
  useEffect(() => {
    let interval: any = null;
    if (isCycleRunning) {
      interval = setInterval(() => {
        setSimProgressPercent(prev => {
          if (prev >= 100) {
            setIsCycleRunning(false);
            setTelemetryPhase('Completed');
            setLifecycleStep(7); // Cycle Complete
            setLoadStatus('Cycle Complete — Review Pending');
            clearInterval(interval);
            return 100;
          }
          const next = prev + 10;
          if (next < 30) {
            setTelemetryPhase('Conditioning (Pre-Vac)');
            setSimTemp(120.5);
            setSimPressure(1.20);
          } else if (next < 70) {
            setTelemetryPhase('Sterilization Exposure');
            setSimTemp(parseFloat(configTemp));
            setSimPressure(parseFloat(configPressure));
          } else if (next < 100) {
            setTelemetryPhase('Exhaust & Drying');
            setSimTemp(95.0);
            setSimPressure(0.05);
          }
          return next;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isCycleRunning, configTemp, configPressure]);

  // Fast-Forward / Complete Simulation Button
  const handleFastForwardSimulation = () => {
    setIsCycleRunning(false);
    setSimProgressPercent(100);
    setTelemetryPhase('Completed');
    setLifecycleStep(7); // Cycle Complete
    setLoadStatus('Cycle Complete — Review Pending');
  };

  // Abort / Failure Action
  const handleAbortCycle = () => {
    if (!exceptionNotes.trim()) {
      alert('Please specify the reason/exception note for aborting the cycle.');
      return;
    }

    setIsCycleRunning(false);
    setTelemetryPhase('Aborted / Exception');
    setLifecycleStep(7);
    setLoadStatus('HOLD — CYCLE EXCEPTION');

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const loadItemIds = packagesInLoad.map(p => p.id);

    // Update items to exception hold
    const updatedQueue = queue.map(i => {
      if (loadItemIds.includes(i.id)) {
        return {
          ...i,
          status: 'HOLD — Sterilization Exception' as const,
          sterilizationDetails: {
            loadId,
            sterilizerId: selectedSterilizerCode,
            cycleName: cycleProgramName,
            sterilizationTime: timestamp,
            operator: user.name,
            physicalChecksPassed: false,
            chemicalIndicatorPassed: false,
            decision: 'HOLD — STERILIZATION EXCEPTION' as const,
            exceptionNotes: `${selectedExceptionCategory}: ${exceptionNotes.trim()}`
          }
        };
      }
      return i;
    });
    updateQueueState(updatedQueue);

    // Add log entry
    const newLog: SterilizationLogEntry = {
      id: `log-${Date.now()}`,
      loadId,
      sterilizerId: selectedSterilizerCode,
      cycleProgram: cycleProgramName,
      packageCount: packagesInLoad.length,
      packageIds: packagesInLoad.map(p => p.packagingDetails?.packageId || p.id),
      receivingRefIds: packagesInLoad.map(p => p.referenceId),
      operator: user.name,
      startTime: timestamp,
      completionTime: timestamp,
      cycleStatus: 'HOLD — CYCLE EXCEPTION',
      releaseStatus: 'Rejected / Repack',
      temperature: `${simTemp} °C`,
      pressure: `${simPressure} bar`,
      ciResult: 'FAIL',
      biResult: 'FAIL'
    };
    setSterilizationLogs([newLog, ...sterilizationLogs]);
    alert('Cycle aborted. Load status set to HOLD — CYCLE EXCEPTION.');
  };

  // Final Release Action: RELEASE TO STERILE STORAGE
  const handleReleaseToSterileStorage = () => {
    if (ciExternalResult !== 'PASS' || ciInternalResult !== 'PASS') {
      alert('External and Internal Chemical Indicators must be verified as PASS prior to load release.');
      return;
    }

    if (!physicalParametersPassed) {
      alert('Physical parameter chart verification (Temperature, Exposure Time, Pressure) must be confirmed.');
      return;
    }

    if (biRequired && biResult === 'FAIL') {
      alert('Biological Indicator test failed. Load cannot be released to Sterile Storage.');
      return;
    }

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setLifecycleStep(10); // Released to Sterile Storage
    setLoadStatus('Released to Sterile Storage');

    const loadItemIds = packagesInLoad.map(p => p.id);

    // Update items to Released status
    const updatedQueue = queue.map(i => {
      if (loadItemIds.includes(i.id)) {
        return {
          ...i,
          status: 'Released to Sterile Storage' as const,
          sterilizationDetails: {
            loadId,
            sterilizerId: selectedSterilizerCode,
            cycleName: cycleProgramName,
            sterilizationTime: timestamp,
            operator: user.name,
            releaseReviewer: user.name,
            physicalChecksPassed: true,
            chemicalIndicatorPassed: true,
            biologicalIndicatorPassed: biRequired ? (biResult === 'PASS') : undefined,
            decision: 'RELEASED TO STERILE STORAGE' as const,
            exceptionNotes: 'All physical parameters, chemical indicators, and biological indicators verified PASS per SOP.'
          }
        };
      }
      return i;
    });
    updateQueueState(updatedQueue);

    // Add activity log
    const newLog: SterilizationLogEntry = {
      id: `log-${Date.now()}`,
      loadId,
      sterilizerId: selectedSterilizerCode,
      cycleProgram: cycleProgramName,
      packageCount: packagesInLoad.length,
      packageIds: packagesInLoad.map(p => p.packagingDetails?.packageId || p.id),
      receivingRefIds: packagesInLoad.map(p => p.referenceId),
      operator: user.name,
      startTime: '10:00 AM',
      completionTime: timestamp,
      cycleStatus: 'Cycle Complete',
      releaseStatus: 'Released to Sterile Storage',
      temperature: `${configTemp} °C`,
      pressure: `${configPressure} bar`,
      ciResult: 'PASS',
      biResult: biRequired ? biResult : 'N/A'
    };

    setSterilizationLogs([newLog, ...sterilizationLogs]);
    alert(`Sterilization Load ${loadId} successfully RELEASED TO STERILE STORAGE.`);
  };

  // Filtered Queue Items
  const filteredQueue = readyPackages.filter(item => {
    const q = searchQuery.toLowerCase();
    const matchesSearch = 
      item.referenceId.toLowerCase().includes(q) ||
      item.trayName.toLowerCase().includes(q) ||
      item.department.toLowerCase().includes(q) ||
      item.trayId.toLowerCase().includes(q) ||
      (item.packagingDetails?.packageId && item.packagingDetails.packageId.toLowerCase().includes(q));

    const matchesPriority = priorityFilter === 'ALL' || item.priority === priorityFilter;
    return matchesSearch && matchesPriority;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fade-in relative pb-12">
      {/* 1. STERILIZATION HEADER */}
      <div className="relative overflow-hidden bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={onBackToDashboard}
                id="sterilization-back-dashboard-btn"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 text-xs font-medium transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Dashboard
              </button>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
                <Flame className="w-3.5 h-3.5 text-amber-400" /> Steam Sterilization Bay
              </span>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700">
                <Clock className="w-3 h-3 text-amber-400" /> {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
              Sterilization <span className="text-amber-400">Station</span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
              Steam Sterilization Load Preparation, Cycle Monitoring & Release • Autoclave load building, validated steam cycle configuration, telemetry monitoring & sterile barrier release.
            </p>
          </div>

          {/* Operator Badge & Station Status */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 shrink-0">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-amber-400">
                <Activity className="w-4 h-4 text-amber-400 animate-pulse" />
                <span>Steam Sterilization Operations Active</span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono">
                Workstation: <strong className="text-emerald-400">Autoclave Bay #01 (Chamber Nominal)</strong>
              </p>
            </div>

            <div className="hidden sm:block w-px h-8 bg-slate-800" />

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 text-amber-300 flex items-center justify-center font-bold text-sm font-mono">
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

      {/* NOTICE: ETO SEPARATION CALLOUT */}
      <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5 text-slate-300">
          <Info className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            <strong>Primary Module Focus:</strong> Steam Sterilization (Pre-vacuum & Gravity Autoclaves).
          </span>
        </div>
        <span className="px-3 py-1 rounded-full bg-slate-950 border border-slate-800 text-amber-300 text-[11px] font-mono shrink-0">
          * ETO Sterilization is handled in the separate ETO Sterilization module.
        </span>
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
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }
            `}
          >
            <Flame className="w-4 h-4 text-amber-400" />
            <span>Sterilization Workstation & Load Builder</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('monitoring')}
            className={`
              px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer relative
              ${activeTab === 'monitoring'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }
            `}
          >
            <Gauge className="w-4 h-4 text-rose-400" />
            <span>Cycle Telemetry & Monitoring</span>
            {isCycleRunning && (
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping absolute top-1 right-1" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('logs')}
            className={`
              px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer
              ${activeTab === 'logs'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }
            `}
          >
            <FileSpreadsheet className="w-4 h-4 text-cyan-400" />
            <span>Sterilization Activity Logs ({sterilizationLogs.length})</span>
          </button>
        </div>

        <div className="text-[11px] text-slate-400 font-mono hidden lg:flex items-center gap-2">
          <Info className="w-3.5 h-3.5 text-amber-400" />
          <span>Workflow Step 5/5: Decon → Inspection → Packaging → Sterilization → Release</span>
        </div>
      </div>

      {activeTab === 'workstation' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* 2. READY FOR STERILIZATION QUEUE (4 COLS) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                    <Box className="w-5 h-5 text-amber-400" />
                    <span>Ready for Sterilization Queue</span>
                  </h3>
                  <p className="text-xs text-slate-400">Packages passed from Packaging Station</p>
                </div>

                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-amber-500/10 text-amber-300 border border-amber-500/20">
                  {readyPackages.length} Packages
                </span>
              </div>

              {/* Search & Priority Filter */}
              <div className="space-y-2">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search RCV Ref, Package ID or Tray..."
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl py-2 px-3 pl-9 text-xs text-slate-200 placeholder-slate-500"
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
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          : 'bg-slate-950 text-slate-400 border border-slate-800'
                        }
                      `}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Package Queue List */}
              <div className="space-y-3 max-h-[640px] overflow-y-auto pr-1">
                {filteredQueue.length > 0 ? (
                  filteredQueue.map((item) => {
                    const isSelected = inspectedPackageId === item.id;
                    const pkgDetails = item.packagingDetails;
                    const pkgId = pkgDetails?.packageId || `PKG-2026-${item.id.replace(/\D/g, '') || '5000'}`;

                    return (
                      <div
                        key={item.id}
                        className={`
                          p-3.5 rounded-2xl border transition-all space-y-2.5
                          ${isSelected
                            ? 'bg-amber-950/30 border-amber-500/70 shadow-lg shadow-amber-950/40 ring-1 ring-amber-500/40'
                            : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                          }
                        `}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-1.5 flex-wrap font-mono text-[11px] font-extrabold">
                              <span className="text-amber-400">{item.referenceId}</span>
                              <span className="text-slate-600">•</span>
                              <span className="text-cyan-300">{pkgId}</span>
                            </div>
                            <h4 className="text-xs font-bold text-slate-100 leading-snug mt-0.5">
                              {item.trayName}
                            </h4>
                            <p className="text-[11px] text-slate-400">{item.department} • Tray ID: {item.trayId}</p>
                          </div>

                          <span className={`
                            px-2 py-0.5 rounded-full text-[10px] font-bold border shrink-0
                            ${item.priority === 'STAT'
                              ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse'
                              : item.priority === 'Urgent'
                              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                              : 'bg-slate-800 text-slate-300 border-slate-700'
                            }
                          `}>
                            {item.priority}
                          </span>
                        </div>

                        {/* Packaging Info Hand-off */}
                        <div className="bg-slate-900 p-2 rounded-xl text-[10px] font-mono text-slate-300 space-y-0.5 border border-slate-800/80">
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500">Method:</span>
                            <span className="text-slate-200 font-semibold">{pkgDetails?.packagingMethod || 'Nonwoven Wrap'}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500">Packager:</span>
                            <span className="text-slate-300">{pkgDetails?.operator || 'Tech PKG-102'}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500">Packaged At:</span>
                            <span className="text-slate-300">{pkgDetails?.packagingTime || '11:55 AM'}</span>
                          </div>
                        </div>

                        {/* Status Badge & Actions */}
                        <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-800/80">
                          <span className={`
                            px-2 py-0.5 rounded text-[10px] font-mono font-semibold border
                            ${item.status === 'Released to Sterile Storage'
                              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                              : item.status === 'In Sterilization'
                              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 animate-pulse'
                              : item.status === 'HOLD — Sterilization Exception'
                              ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                              : 'bg-teal-500/20 text-teal-300 border-teal-500/40'
                            }
                          `}>
                            {item.status}
                          </span>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setInspectedPackageId(item.id)}
                              className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-mono flex items-center gap-1 cursor-pointer"
                            >
                              <Eye className="w-3 h-3 text-amber-400" /> Trace
                            </button>

                            <button
                              type="button"
                              onClick={() => handleAddPackageToLoad(item)}
                              className="px-2.5 py-1 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[10px] font-mono flex items-center gap-1 cursor-pointer"
                            >
                              <Plus className="w-3 h-3" /> Add to Load
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="p-6 text-center text-xs text-slate-400 bg-slate-950/60 rounded-2xl border border-slate-800">
                    No packages ready for sterilization. Hand off packaged items from Packaging module.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 3. STERILIZATION LOAD BUILDER & TRACEABILITY (8 COLS) */}
          <div className="lg:col-span-8 space-y-6">

            {/* STERILIZER EQUIPMENT SELECTION CARD */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-amber-400" />
                  <span>5. Select Steam Autoclave Equipment</span>
                </h3>

                <span className="text-[11px] text-amber-400 font-mono">
                  Only Available Autoclaves can be selected
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {AUTOCLAVE_EQUIPMENT.map(equip => {
                  const isSelected = selectedSterilizerCode === equip.code;
                  const isAvailable = equip.status === 'Available';

                  return (
                    <button
                      key={equip.id}
                      type="button"
                      disabled={!isAvailable && !isSelected}
                      onClick={() => setSelectedSterilizerCode(equip.code)}
                      className={`
                        p-3.5 rounded-2xl border text-left transition-all space-y-2 cursor-pointer touch-manipulation
                        ${isSelected
                          ? 'bg-amber-950/40 border-amber-500 shadow-md ring-1 ring-amber-500/40'
                          : isAvailable
                          ? 'bg-slate-950 border-slate-800 hover:border-slate-700'
                          : 'bg-slate-950/40 border-slate-800/50 opacity-60 cursor-not-allowed'
                        }
                      `}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-slate-100 font-mono">{equip.code}</span>
                        <span className={`
                          px-2 py-0.5 rounded text-[10px] font-bold border font-mono
                          ${equip.status === 'Available'
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                            : equip.status === 'Running'
                            ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 animate-pulse'
                            : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                          }
                        `}>
                          {equip.status}
                        </span>
                      </div>

                      <h4 className="text-xs font-bold text-slate-300">{equip.name}</h4>

                      <div className="text-[10px] text-slate-400 font-mono space-y-0.5">
                        <div className="flex items-center justify-between">
                          <span>Chamber Temp:</span>
                          <span className="text-amber-300">{equip.temperature}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Chamber Pressure:</span>
                          <span className="text-slate-300">{equip.pressure}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Bowie-Dick Test:</span>
                          <span className="text-emerald-400 font-bold">{equip.lastBowieDick}</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* LOAD CREATION & CONFIGURATION CARD */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-6">

              {/* LOAD ID & HEADER */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-mono font-bold">
                        LOAD ID: {loadId}
                      </span>
                      <button
                        type="button"
                        onClick={handleGenerateLoadId}
                        className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-mono cursor-pointer"
                      >
                        New Load ID
                      </button>
                    </div>
                    <h2 className="text-base sm:text-lg font-extrabold text-slate-100">
                      Sterilization Load Assembly & Autoclave Batching
                    </h2>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 font-mono block">LOAD STATUS:</span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 mt-0.5">
                      <Flame className="w-3.5 h-3.5 text-amber-400" /> {loadStatus}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-300 block mb-1">Load Type / Category</label>
                    <input
                      type="text"
                      value={loadType}
                      onChange={(e) => setLoadType(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-amber-500 rounded-xl py-2 px-3 text-xs text-slate-200 font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-300 block mb-1">Sterilization Operator</label>
                    <input
                      type="text"
                      value={operatorName}
                      onChange={(e) => setOperatorName(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-amber-500 rounded-xl py-2 px-3 text-xs text-slate-200 font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-300 block mb-1">Load Batch Notes</label>
                    <input
                      type="text"
                      value={loadNotes}
                      onChange={(e) => setLoadNotes(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-amber-500 rounded-xl py-2 px-3 text-xs text-slate-200 font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* 9. LOAD CONTENTS (PACKAGES INCLUDED IN LOAD) */}
              <div className="space-y-3 pt-2 border-t border-slate-800">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                    <Layers className="w-4 h-4 text-amber-400" />
                    <span>9. Load Contents ({packagesInLoad.length} Packages Assigned)</span>
                  </h3>

                  <span className="text-[11px] font-mono text-slate-400">
                    Each package retains original RCV Ref ID and Package ID
                  </span>
                </div>

                <div className="space-y-2">
                  {packagesInLoad.map((pkg, idx) => {
                    const pkgId = pkg.packagingDetails?.packageId || `PKG-2026-50${idx + 10}`;
                    return (
                      <div
                        key={pkg.id}
                        className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap font-mono text-xs">
                            <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">
                              {pkgId}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30">
                              REF: {pkg.referenceId}
                            </span>
                            <span className="text-slate-400 text-[11px]">Tray ID: {pkg.trayId}</span>
                          </div>
                          <h4 className="text-xs font-bold text-slate-100">{pkg.trayName}</h4>
                          <p className="text-[11px] text-slate-400">
                            Dept: {pkg.department} • Method: {pkg.packagingDetails?.packagingMethod || 'Nonwoven Wrap'}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono font-bold">
                            CI Class 1/5 Verified
                          </span>

                          <button
                            type="button"
                            onClick={() => handleRemovePackageFromLoad(pkg.id)}
                            className="p-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 transition-colors cursor-pointer"
                            title="Remove Package from Load"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 7. CYCLE SELECTION & VALIDATION MANDATORY NOTICE */}
              <div className="space-y-4 pt-2 border-t border-slate-800">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                    <Thermometer className="w-4 h-4 text-amber-400" />
                    <span>7. Select Steam Sterilization Cycle Preset</span>
                  </h3>
                </div>

                {/* MANDATORY VALIDATION NOTICE */}
                <div className="bg-amber-950/40 border border-amber-500/50 p-3.5 rounded-2xl text-amber-200 text-xs flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <strong className="font-bold text-amber-300">Mandatory Device IFU & SOP Compliance Notice:</strong>
                    <p className="text-[11px] text-amber-200/90 leading-relaxed">
                      Use only the cycle validated for the device/load according to the sterilizer manufacturer's instructions, hospital-approved SOP, and applicable standards. Parameters below are configurable according to hospital validation/SOP.
                    </p>
                  </div>
                </div>

                {/* CYCLE PRESET BUTTONS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CYCLE_PRESETS.map(c => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => handleSelectCycle(c.id)}
                      className={`
                        p-3.5 rounded-2xl border text-left transition-all cursor-pointer space-y-1 touch-manipulation
                        ${selectedCycleId === c.id
                          ? 'bg-amber-950/40 border-amber-500 shadow-md ring-1 ring-amber-500/40'
                          : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                        }
                      `}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-100">{c.name}</span>
                        {selectedCycleId === c.id && <Check className="w-4 h-4 text-amber-400" />}
                      </div>
                      <p className="text-[11px] text-slate-400 leading-normal">{c.desc}</p>
                    </button>
                  ))}
                </div>

                {/* CONFIGURABLE PARAMETERS */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs font-mono font-bold text-amber-400">
                      Configured Parameters (Hospital Validated SOP):
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">Program: {cycleProgramName}</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div>
                      <label className="text-[11px] font-semibold text-slate-300 block mb-1">Target Temp (°C)</label>
                      <input
                        type="text"
                        value={configTemp}
                        onChange={(e) => setConfigTemp(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 focus:border-amber-500 rounded-xl py-2 px-3 text-xs text-slate-200 font-mono"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-semibold text-slate-300 block mb-1">Exposure Time (min)</label>
                      <input
                        type="text"
                        value={configExposure}
                        onChange={(e) => setConfigExposure(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 focus:border-amber-500 rounded-xl py-2 px-3 text-xs text-slate-200 font-mono"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-semibold text-slate-300 block mb-1">Saturated Pressure (bar)</label>
                      <input
                        type="text"
                        value={configPressure}
                        onChange={(e) => setConfigPressure(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 focus:border-amber-500 rounded-xl py-2 px-3 text-xs text-slate-200 font-mono"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-semibold text-slate-300 block mb-1">Drying Duration (min)</label>
                      <input
                        type="text"
                        value={configDryingTime}
                        onChange={(e) => setConfigDryingTime(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 focus:border-amber-500 rounded-xl py-2 px-3 text-xs text-slate-200 font-mono"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* 8. LOAD CONFIGURATION & PRE-CYCLE SAFETY CHECKS */}
              <div className="space-y-3 pt-2 border-t border-slate-800">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                    <CheckSquare className="w-4 h-4 text-amber-400" />
                    <span>8. Mandatory Pre-Cycle Safety & Loading Verifications (10 Checks)</span>
                  </h3>

                  <span className={`
                    px-2.5 py-0.5 rounded text-[11px] font-mono font-bold border
                    ${allSafetyChecksPassed
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                    }
                  `}>
                    {allSafetyChecksPassed ? '10/10 PASSED' : 'ACTION REQUIRED'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    { key: 'correctSterilizer', label: 'Correct sterilizer selected & chamber condition clean/dry' },
                    { key: 'loadContentsVerified', label: 'Load contents verified & arranged on loading rack per spacing SOP' },
                    { key: 'packagesCompatible', label: 'Packages compatible with selected steam cycle parameters' },
                    { key: 'packageIntegrityChecked', label: 'Package integrity visually checked (no tears, gaps, wet wraps)' },
                    { key: 'chemicalIndicatorsPresent', label: 'External Class 1 and Internal Class 5/6 chemical indicators present' },
                    { key: 'biologicalIndicatorReviewed', label: 'Biological indicator requirement reviewed per hospital policy & load type' },
                    { key: 'chamberDrainClean', label: 'Chamber drain strainer checked & clean of debris' },
                    { key: 'sterilizerReadinessVerified', label: 'Sterilizer readiness verified & utilities (steam, water, power) active' },
                    { key: 'previousCycleCompleted', label: 'Previous cycle completed & chamber available for loading' },
                    { key: 'loadRecordPrepared', label: 'Sterilization load record prepared & linked to package barcodes' }
                  ].map(({ key, label }) => {
                    const checked = preCycleChecks[key as keyof typeof preCycleChecks];
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => togglePreCycleCheck(key as keyof typeof preCycleChecks)}
                        className={`
                          p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-3 touch-manipulation
                          ${checked
                            ? 'bg-slate-950 border-amber-500/50 text-slate-200'
                            : 'bg-slate-950/60 border-slate-800/80 text-slate-400'
                          }
                        `}
                      >
                        <div className={`
                          w-5 h-5 rounded-lg flex items-center justify-center border shrink-0 transition-all
                          ${checked ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold' : 'border-slate-700 bg-slate-900'}
                        `}>
                          {checked && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <span className="text-[11px] leading-snug font-medium">{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ACTION BUTTON: START CYCLE */}
              <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-slate-400 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <span>
                    Confirming checks authorizes cycle execution in <strong>Autoclave {selectedSterilizerCode}</strong>.
                  </span>
                </div>

                <button
                  type="button"
                  disabled={!allSafetyChecksPassed || packagesInLoad.length === 0}
                  onClick={handleStartCycle}
                  id="sterilization-start-cycle-btn"
                  className={`
                    w-full sm:w-auto px-6 py-3 rounded-2xl font-extrabold text-xs transition-all flex items-center justify-center gap-2 shadow-xl cursor-pointer touch-manipulation
                    ${allSafetyChecksPassed && packagesInLoad.length > 0
                      ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-slate-950 shadow-amber-950/50'
                      : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
                    }
                  `}
                >
                  <Flame className="w-4 h-4" />
                  <span>START STERILIZATION CYCLE</span>
                </button>
              </div>

            </div>

            {/* 3. COMPLETE 5-STEP TRACEABILITY CARD FOR INSPECTED PACKAGE */}
            {inspectedPackage && (
              <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                    <Database className="w-4 h-4 text-cyan-400" />
                    <span>Unbroken CSSD Traceability Audit Chain</span>
                  </h3>

                  <span className="text-xs font-mono font-bold text-amber-400">
                    Package: {inspectedPackage.packagingDetails?.packageId || 'PKG-2026-5158'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-[11px] font-mono">
                  {/* Step 1: Receiving */}
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                    <span className="text-cyan-400 font-bold block text-[10px]">1. RECEIVING</span>
                    <p className="text-slate-200 font-bold truncate">{inspectedPackage.referenceId}</p>
                    <p className="text-slate-400 text-[10px] truncate">{inspectedPackage.department}</p>
                    <p className="text-slate-500 text-[10px]">By: {inspectedPackage.receivedBy}</p>
                  </div>

                  {/* Step 2: Decontamination */}
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                    <span className="text-teal-400 font-bold block text-[10px]">2. DECONTAMINATION</span>
                    <p className="text-slate-200 font-bold truncate">{inspectedPackage.deconDetails?.deconRefId || 'DEC-2026-8801'}</p>
                    <p className="text-teal-300 text-[10px]">{inspectedPackage.deconDetails?.method || 'Washer Disinfector'}</p>
                    <p className="text-slate-500 text-[10px]">Passed: {inspectedPackage.deconDetails?.completionTime || '10:55 AM'}</p>
                  </div>

                  {/* Step 3: Inspection */}
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                    <span className="text-indigo-400 font-bold block text-[10px]">3. INSPECTION</span>
                    <p className="text-slate-200 font-bold truncate">{inspectedPackage.inspectionDetails?.inspectionRefId || 'INS-2026-7712'}</p>
                    <p className="text-emerald-400 text-[10px]">PASS VERIFIED</p>
                    <p className="text-slate-500 text-[10px]">By: {inspectedPackage.inspectionDetails?.inspectedBy || 'Tech INS-502'}</p>
                  </div>

                  {/* Step 4: Packaging */}
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                    <span className="text-purple-400 font-bold block text-[10px]">4. PACKAGING</span>
                    <p className="text-slate-200 font-bold truncate">{inspectedPackage.packagingDetails?.packageId || 'PKG-2026-5158'}</p>
                    <p className="text-purple-300 text-[10px] truncate">{inspectedPackage.packagingDetails?.packagingMethod || 'Nonwoven Wrap'}</p>
                    <p className="text-slate-500 text-[10px]">By: {inspectedPackage.packagingDetails?.operator || 'Tech PKG-102'}</p>
                  </div>

                  {/* Step 5: Sterilization */}
                  <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/40 space-y-1">
                    <span className="text-amber-400 font-bold block text-[10px]">5. STERILIZATION</span>
                    <p className="text-amber-300 font-bold truncate">{loadId}</p>
                    <p className="text-slate-300 text-[10px]">{selectedSterilizerCode}</p>
                    <p className="text-amber-400 text-[10px] font-bold">{loadStatus}</p>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      ) : activeTab === 'monitoring' ? (

        /* 10. CYCLE TELEMETRY & MONITORING TAB */
        <div className="space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">

            {/* MONITORING HEADER BANNER */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-mono font-bold">
                    STERILIZER: {selectedSterilizerCode}
                  </span>
                  <span className="px-2.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-mono font-bold">
                    LOAD ID: {loadId}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 text-xs font-mono">
                    PROGRAM: {cycleProgramName}
                  </span>
                </div>
                <h2 className="text-xl font-extrabold text-slate-100 mt-2 flex items-center gap-2">
                  <Gauge className="w-5 h-5 text-rose-400" />
                  <span>Real-Time Chamber Cycle Telemetry & Monitoring</span>
                </h2>
              </div>

              {/* DEMO MONITORING DISCLAIMER BADGE */}
              <div className="bg-slate-950 p-2.5 rounded-2xl border border-slate-800 text-right">
                <span className="text-[10px] text-amber-400 font-mono font-bold block">
                  Demo Monitoring Data
                </span>
                <span className="text-[10px] text-slate-400 font-mono">
                  Simulated Telemetry for Demonstration Purposes
                </span>
              </div>
            </div>

            {/* LIFECYCLE STEP PROGRESS BAR (10 STEPS) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">Cycle Lifecycle Stage ({lifecycleStep}/10):</span>
                <span className="text-amber-300 font-bold">{telemetryPhase}</span>
              </div>

              <div className="w-full bg-slate-950 rounded-full h-3 border border-slate-800 p-0.5 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-amber-500 via-orange-500 to-emerald-400 h-full rounded-full transition-all duration-500"
                  style={{ width: `${(lifecycleStep / 10) * 100}%` }}
                />
              </div>

              <div className="grid grid-cols-5 sm:grid-cols-10 gap-1 text-[9px] font-mono text-center text-slate-500 pt-1">
                {['Ready', 'Prepared', 'Pre-Check', 'Running', 'Exposure', 'Drying', 'Complete', 'Review', 'Pending', 'Released'].map((step, i) => (
                  <span key={step} className={i + 1 <= lifecycleStep ? 'text-amber-400 font-bold' : ''}>
                    {i + 1}. {step}
                  </span>
                ))}
              </div>
            </div>

            {/* TELEMETRY GAUGES GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">

              {/* Temp Gauge */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2 relative overflow-hidden">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="flex items-center gap-1.5"><Thermometer className="w-4 h-4 text-rose-400" /> Chamber Temp</span>
                  <span className="text-slate-500">Target: {configTemp} °C</span>
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-100 font-mono tracking-tight">
                  {simTemp.toFixed(1)} <span className="text-rose-400 text-lg">°C</span>
                </div>
                <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-rose-500 h-full" style={{ width: `${Math.min((simTemp / 140) * 100, 100)}%` }} />
                </div>
              </div>

              {/* Pressure Gauge */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2 relative overflow-hidden">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="flex items-center gap-1.5"><Gauge className="w-4 h-4 text-cyan-400" /> Saturated Pressure</span>
                  <span className="text-slate-500">Target: {configPressure} bar</span>
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-100 font-mono tracking-tight">
                  {simPressure.toFixed(2)} <span className="text-cyan-400 text-lg">bar</span>
                </div>
                <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-cyan-400 h-full" style={{ width: `${Math.min((simPressure / 3.0) * 100, 100)}%` }} />
                </div>
              </div>

              {/* Exposure Countdown */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2 relative overflow-hidden">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="flex items-center gap-1.5"><Timer className="w-4 h-4 text-amber-400" /> Exposure Time</span>
                  <span className="text-slate-500">Total: {configExposure} min</span>
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-amber-300 font-mono tracking-tight">
                  03:45 <span className="text-xs text-slate-400 font-normal">rem</span>
                </div>
                <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-amber-400 h-full w-3/4" />
                </div>
              </div>

              {/* Drying Countdown */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2 relative overflow-hidden">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-teal-400" /> Vacuum Drying</span>
                  <span className="text-slate-500">Total: {configDryingTime} min</span>
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-teal-300 font-mono tracking-tight">
                  28:10 <span className="text-xs text-slate-400 font-normal">rem</span>
                </div>
                <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-teal-400 h-full w-1/2" />
                </div>
              </div>

            </div>

            {/* CONTROLS & SIMULATION ACTION BUTTONS */}
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="text-xs text-slate-400 flex items-center gap-2">
                <Activity className="w-4 h-4 text-amber-400" />
                <span>Simulated cycle progression active. You can fast-forward or simulate cycle completion for review.</span>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleFastForwardSimulation}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs font-mono flex items-center gap-1.5 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" /> Fast-Forward Cycle to Complete
                </button>
              </div>
            </div>

            {/* 11. PHYSICAL / CHEMICAL / BIOLOGICAL MONITORING SECTIONS */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2 border-t border-slate-800">

              {/* PHYSICAL MONITORING */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
                  <Activity className="w-4 h-4 text-amber-400" />
                  <span>Physical Monitoring</span>
                </h4>

                <div className="space-y-2 text-xs font-mono">
                  <div className="flex items-center justify-between p-2 rounded bg-slate-900">
                    <span className="text-slate-400">Peak Temperature:</span>
                    <span className="text-emerald-400 font-bold">{configTemp} °C (PASS)</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-slate-900">
                    <span className="text-slate-400">Saturated Pressure:</span>
                    <span className="text-emerald-400 font-bold">{configPressure} bar (PASS)</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-slate-900">
                    <span className="text-slate-400">Exposure Hold Time:</span>
                    <span className="text-emerald-400 font-bold">{configExposure} min (PASS)</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPhysicalParametersPassed(!physicalParametersPassed)}
                    className={`
                      w-full py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-between cursor-pointer transition-colors mt-2
                      ${physicalParametersPassed
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                      }
                    `}
                  >
                    <span>Physical Chart Record Verified</span>
                    {physicalParametersPassed ? <Check className="w-4 h-4 text-emerald-400" /> : <X className="w-4 h-4 text-rose-400" />}
                  </button>
                </div>
              </div>

              {/* CHEMICAL INDICATORS */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
                  <Tag className="w-4 h-4 text-amber-400" />
                  <span>Chemical Indicators (CI)</span>
                </h4>

                <div className="space-y-2 text-xs font-mono">
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">CI Lot / Batch Number</label>
                    <input
                      type="text"
                      value={ciLotNumber}
                      onChange={(e) => setCiLotNumber(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-amber-500 rounded-xl py-1.5 px-2.5 text-xs text-slate-200"
                    />
                  </div>

                  <div className="flex items-center justify-between p-2 rounded bg-slate-900">
                    <span className="text-slate-400">External CI (Class 1):</span>
                    <button
                      type="button"
                      onClick={() => setCiExternalResult(ciExternalResult === 'PASS' ? 'FAIL' : 'PASS')}
                      className={`px-2 py-0.5 rounded font-bold border cursor-pointer ${ciExternalResult === 'PASS' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-rose-500/20 text-rose-300 border-rose-500/40'}`}
                    >
                      {ciExternalResult}
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-2 rounded bg-slate-900">
                    <span className="text-slate-400">Internal CI (Class 5):</span>
                    <button
                      type="button"
                      onClick={() => setCiInternalResult(ciInternalResult === 'PASS' ? 'FAIL' : 'PASS')}
                      className={`px-2 py-0.5 rounded font-bold border cursor-pointer ${ciInternalResult === 'PASS' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-rose-500/20 text-rose-300 border-rose-500/40'}`}
                    >
                      {ciInternalResult}
                    </button>
                  </div>
                </div>
              </div>

              {/* BIOLOGICAL INDICATOR */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>Biological Indicator (BI)</span>
                  </h4>

                  <button
                    type="button"
                    onClick={() => setBiRequired(!biRequired)}
                    className="text-[10px] text-amber-400 font-mono underline cursor-pointer"
                  >
                    {biRequired ? 'BI Required' : 'BI Optional'}
                  </button>
                </div>

                {biRequired ? (
                  <div className="space-y-2 text-xs font-mono">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 text-[11px]">Test Organism:</span>
                      <span className="text-slate-300 text-[11px]">G. stearothermophilus 10^6</span>
                    </div>

                    <div>
                      <label className="text-[11px] text-slate-400 block mb-1">BI Lot Number</label>
                      <input
                        type="text"
                        value={biLotNumber}
                        onChange={(e) => setBiLotNumber(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 focus:border-amber-500 rounded-xl py-1.5 px-2.5 text-xs text-slate-200"
                      />
                    </div>

                    <div className="flex items-center justify-between p-2 rounded bg-slate-900">
                      <span className="text-slate-400">Incubation Result:</span>
                      <select
                        value={biResult}
                        onChange={(e) => setBiResult(e.target.value as any)}
                        className="bg-slate-950 border border-slate-800 text-slate-200 rounded px-2 py-0.5 text-xs font-bold"
                      >
                        <option value="PASS">PASS (Negative / No Growth)</option>
                        <option value="PENDING">PENDING (In Reader)</option>
                        <option value="FAIL">FAIL (Positive Growth)</option>
                      </select>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 text-center text-xs text-slate-400 font-mono bg-slate-900 rounded-xl">
                    Biological indicator not required for this non-implant standard cycle per hospital SOP.
                  </div>
                )}
              </div>

            </div>

            {/* COMPLIANCE DISCLAIMER BOX */}
            <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 text-slate-400 text-[11px] flex items-start gap-2.5">
              <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                <strong>CSSD Compliance Language:</strong> Chemical indicator or physical parameters alone do NOT prove absolute sterility; complete load release relies on physical parameter verification, CI endpoint match, and BI negative result per hospital SOP and applicable standards.
              </span>
            </div>

            {/* 13 & 14. EXCEPTION OR RELEASE ACTIONS */}
            <div className="pt-4 border-t border-slate-800 space-y-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

                {/* Left: Abort / Exception Drawer Toggle */}
                <div className="space-y-2 w-full sm:w-auto">
                  <div className="flex items-center gap-2">
                    <select
                      value={selectedExceptionCategory}
                      onChange={(e) => setSelectedExceptionCategory(e.target.value)}
                      className="bg-slate-950 border border-slate-800 text-slate-300 rounded-xl py-2 px-3 text-xs font-mono"
                    >
                      {EXCEPTION_CATEGORIES.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={handleAbortCycle}
                      className="px-4 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 text-xs font-bold font-mono flex items-center gap-1.5 cursor-pointer shrink-0"
                    >
                      <StopCircle className="w-4 h-4" /> Abort Cycle / Place on Hold
                    </button>
                  </div>

                  <input
                    type="text"
                    value={exceptionNotes}
                    onChange={(e) => setExceptionNotes(e.target.value)}
                    placeholder="Enter exception reason or notes if aborting cycle..."
                    className="w-full bg-slate-950 border border-slate-800 focus:border-rose-500 rounded-xl py-1.5 px-3 text-xs text-slate-200 placeholder-slate-500 font-mono"
                  />
                </div>

                {/* Right: RELEASE TO STERILE STORAGE BUTTON */}
                <div className="w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={handleReleaseToSterileStorage}
                    id="sterilization-release-btn"
                    className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-extrabold text-xs shadow-xl shadow-emerald-950/40 flex items-center justify-center gap-2 cursor-pointer touch-manipulation"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>RELEASE TO STERILE STORAGE</span>
                  </button>
                </div>

              </div>
            </div>

            {/* RELEASE CONFIRMATION SUMMARY CARD IF RELEASED */}
            {loadStatus === 'Released to Sterile Storage' && (
              <div className="bg-emerald-950/30 border border-emerald-500/50 p-5 rounded-2xl space-y-3">
                <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span>Load {loadId} Successfully Released to Sterile Storage</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono text-slate-300">
                  <div>
                    <span className="text-slate-500 block text-[10px]">Released By:</span>
                    <span>{user.name}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px]">Release Time:</span>
                    <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px]">Autoclave:</span>
                    <span>{selectedSterilizerCode}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px]">Package Count:</span>
                    <span>{packagesInLoad.length} Packages</span>
                  </div>
                </div>
                <p className="text-[11px] text-emerald-200/80">
                  Packages have been updated to status "Released to Sterile Storage" and are ready for the future Sterile Storage module.
                </p>
              </div>
            )}

          </div>
        </div>
      ) : (

        /* 16. STERILIZATION ACTIVITY LOG TAB */
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-cyan-400" />
                <span>Sterilization Batch & Release Activity Log</span>
              </h3>
              <p className="text-xs text-slate-400">Complete audit log for steam autoclave loads & sterile release</p>
            </div>

            <button
              type="button"
              onClick={() => alert('Exporting Sterilization Log to CSV / PDF report...')}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-medium flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-cyan-400" /> Export Log
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
                <tr>
                  <th className="py-3 px-3">Load ID</th>
                  <th className="py-3 px-3">Sterilizer</th>
                  <th className="py-3 px-3">Cycle Program</th>
                  <th className="py-3 px-3">Packages</th>
                  <th className="py-3 px-3">Operator</th>
                  <th className="py-3 px-3">Time</th>
                  <th className="py-3 px-3">CI / BI</th>
                  <th className="py-3 px-3">Cycle Status</th>
                  <th className="py-3 px-3">Release Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {sterilizationLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-950/50 font-mono">
                    <td className="py-3 px-3 font-bold text-amber-400">{log.loadId}</td>
                    <td className="py-3 px-3 text-slate-200 font-semibold">{log.sterilizerId}</td>
                    <td className="py-3 px-3 text-slate-300">{log.cycleProgram}</td>
                    <td className="py-3 px-3 text-cyan-300 font-bold">{log.packageCount} Sets</td>
                    <td className="py-3 px-3 text-slate-400">{log.operator}</td>
                    <td className="py-3 px-3 text-slate-400">{log.completionTime}</td>
                    <td className="py-3 px-3 text-[10px]">
                      CI: <span className="text-emerald-400 font-bold">{log.ciResult}</span> | BI: <span className="text-teal-300">{log.biResult}</span>
                    </td>
                    <td className="py-3 px-3">
                      <span className={`
                        px-2 py-0.5 rounded text-[10px] font-bold border
                        ${log.cycleStatus === 'Cycle Complete'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                        }
                      `}>
                        {log.cycleStatus}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <span className={`
                        px-2 py-0.5 rounded text-[10px] font-bold border
                        ${log.releaseStatus === 'Released to Sterile Storage'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                        }
                      `}>
                        {log.releaseStatus}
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
