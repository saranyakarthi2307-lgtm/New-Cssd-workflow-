import React, { useState, useEffect } from 'react';
import { 
  Wind, 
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
  Database,
  Flame,
  Droplets,
  Layers3,
  Dna,
  Lock,
  Calendar,
  Zap,
  CheckSquare2,
  FlaskConical
} from 'lucide-react';
import { User, ReceivedItem } from '../../types';
import { CreatorMark } from '../Common/CreatorMark';

interface ETOSterilizationModuleProps {
  user: User;
  onBackToDashboard: () => void;
  receivingQueue?: ReceivedItem[];
  onUpdateQueue?: (queue: ReceivedItem[]) => void;
}

export interface ETOLogEntry {
  id: string;
  loadId: string;
  chamberId: string;
  cycleProgram: string;
  packageCount: number;
  packageIds: string[];
  receivingRefIds: string[];
  operator: string;
  startTime: string;
  completionTime: string;
  aerationStatus: 'Aeration Complete (12h)' | 'In Aeration' | 'Aeration Aborted';
  ciResult: 'PASS' | 'FAIL';
  biResult: 'PASS' | 'FAIL' | 'PENDING' | 'N/A';
  cycleStatus: 'Cycle Complete' | 'HOLD — ETO EXCEPTION' | 'Aborted';
  releaseStatus: 'Released to Sterile Storage' | 'HOLD — Pending Review' | 'Rejected / Quarantine';
}

interface ETOChamberEquipment {
  id: string;
  name: string;
  code: string;
  status: 'Available' | 'Loading' | 'Running' | 'Aeration' | 'Maintenance' | 'Out of Service';
  temperature: string;
  humidity: string;
  gasConcentration: string;
  capacity: string;
  gasTankLevel: string;
  lastService: string;
}

// Sample ETO Chambers Data
const ETO_CHAMBERS: ETOChamberEquipment[] = [
  {
    id: 'eto-01',
    name: 'ETO Gas Chamber 01 (3M Steri-Vac 8XL)',
    code: 'ETO-01',
    status: 'Available',
    temperature: '28.5 °C',
    humidity: '45.0 % RH',
    gasConcentration: '0 mg/L',
    capacity: '300 Liters (100% EO Single-use Cartridge)',
    gasTankLevel: '98% Single-Dose Cartridge Ready',
    lastService: '2026-08-01 (Catalytic Scrubber Certified)'
  },
  {
    id: 'eto-02',
    name: 'ETO Gas Chamber 02 (Getinge ETO 450)',
    code: 'ETO-02',
    status: 'Aeration',
    temperature: '50.0 °C',
    humidity: '55.0 % RH',
    gasConcentration: '12 mg/L (Degassing)',
    capacity: '450 Liters',
    gasTankLevel: '92% Tank Line Normal',
    lastService: '2026-07-28'
  },
  {
    id: 'eto-03',
    name: 'ETO Gas Chamber 03 (Andersen EOGas 4)',
    code: 'ETO-03',
    status: 'Maintenance',
    temperature: '22.0 °C',
    humidity: '30.0 % RH',
    gasConcentration: '0 mg/L',
    capacity: '200 Liters',
    gasTankLevel: '0% Disconnected for Sensor Calib',
    lastService: '2026-08-08 (Exhaust Fan Service)'
  }
];

// Initial ETO Specific Packages ready for ETO processing
const INITIAL_ETO_PACKAGES: ReceivedItem[] = [
  {
    id: 'rcv-eto-101',
    referenceId: 'RCV-2026-9050',
    department: 'Gastroenterology',
    trayName: 'Flexible Video Colonoscope Set',
    quantity: 1,
    priority: 'STAT',
    receivedFrom: 'Nurse Clara (Gastro Endoscopy)',
    receivedBy: 'Tech RCV-104',
    timestamp: '08:30 AM',
    trayId: 'TRAY-ENDO-102',
    barcode: 'BC-ENDO-1029',
    conditions: ['Intact', 'Heat Sensitive'],
    remarks: 'Flexible optic lumen. Strict ETO processing required per manufacturer IFU.',
    status: 'Ready for ETO Sterilization',
    deconDetails: {
      deconRefId: 'DEC-2026-8820',
      method: 'Manual Enzymatic Flush & AER Washer',
      washerId: 'AER-01 (Endoscope Washer)',
      operator: 'Tech DEC-3029',
      startTime: '08:40 AM',
      completionTime: '09:20 AM',
      safetyChecksPassed: true,
      deconStatus: 'Cleaning Complete'
    },
    inspectionDetails: {
      inspectionRefId: 'INS-2026-7730',
      inspectedBy: 'Tech INS-502',
      inspectionTime: '09:35 AM',
      checklistPassed: true,
      missingInstruments: [],
      damagedInstruments: [],
      assemblyVerified: true,
      verifiedCount: 4,
      expectedCount: 4,
      decision: 'PASS — READY FOR PACKAGING',
      notes: 'Leak test passed. Biopsy channel alcohol flushed and thoroughly air dried.'
    },
    packagingDetails: {
      packageId: 'PKG-2026-5170',
      packagingMethod: 'Sterilization Pouch',
      operator: 'Tech PKG-102',
      packagingTime: '09:55 AM',
      packagingMaterial: 'Tyvek / Polyolefin Peel Pouch (Non-cellulose)',
      lotBatchNumber: 'TYV-2026-8801',
      expiryDate: '2027-08-09',
      externalIndicator: { present: true, type: 'Class 1 ETO Indicator Strip', lotNumber: 'EXT-ETO-2026-01', status: 'Unprocessed' },
      internalIndicator: { present: true, type: 'Class 4 ETO Internal Strip', lotNumber: 'INT-ETO-2026-05', status: 'Unprocessed' },
      sealIntegrityPassed: true,
      decision: 'PASS — READY FOR STERILIZATION',
      notes: 'Tyvek pouch heat sealed at 125°C. No paper/cellulose materials used.'
    }
  },
  {
    id: 'rcv-eto-102',
    referenceId: 'RCV-2026-9051',
    department: 'Cardiology (Cath Lab)',
    trayName: 'Electrophysiology Catheter & Cable Set',
    quantity: 2,
    priority: 'Urgent',
    receivedFrom: 'Tech Mark (Cath Lab 01)',
    receivedBy: 'Tech RCV-104',
    timestamp: '09:10 AM',
    trayId: 'TRAY-CATH-304',
    barcode: 'BC-CATH-3048',
    conditions: ['Intact', 'Electrical Sensors'],
    remarks: 'Steerable EP catheters and shielded optical cables. Cannot tolerate steam autoclaving.',
    status: 'Ready for ETO Sterilization',
    deconDetails: {
      deconRefId: 'DEC-2026-8822',
      method: 'Manual Disinfection & Ultrasonic',
      washerId: 'US-01 (Ultrasonic Bath)',
      operator: 'Tech DEC-3029',
      startTime: '09:20 AM',
      completionTime: '09:50 AM',
      safetyChecksPassed: true,
      deconStatus: 'Cleaning Complete'
    },
    inspectionDetails: {
      inspectionRefId: 'INS-2026-7732',
      inspectedBy: 'Tech INS-502',
      inspectionTime: '10:05 AM',
      checklistPassed: true,
      missingInstruments: [],
      damagedInstruments: [],
      assemblyVerified: true,
      verifiedCount: 6,
      expectedCount: 6,
      decision: 'PASS — READY FOR PACKAGING',
      notes: 'Pins and contact connectors dry and undamaged.'
    },
    packagingDetails: {
      packageId: 'PKG-2026-5172',
      packagingMethod: 'Sterilization Pouch',
      operator: 'Tech PKG-102',
      packagingTime: '10:25 AM',
      packagingMaterial: 'Tyvek Breathable Pouch',
      lotBatchNumber: 'TYV-2026-8802',
      expiryDate: '2027-08-09',
      externalIndicator: { present: true, type: 'Class 1 ETO Process Indicator', lotNumber: 'EXT-ETO-2026-01', status: 'Unprocessed' },
      internalIndicator: { present: true, type: 'Class 5 ETO Integrating Indicator', lotNumber: 'INT-ETO-2026-05', status: 'Unprocessed' },
      sealIntegrityPassed: true,
      decision: 'PASS — READY FOR STERILIZATION',
      notes: 'Double packaged in Tyvek pouches for Cath Lab sterile field transfer.'
    }
  },
  {
    id: 'rcv-eto-103',
    referenceId: 'RCV-2026-9052',
    department: 'OR - Urology',
    trayName: 'Laparoscopic Optics & Light Guide Set',
    quantity: 1,
    priority: 'Routine',
    receivedFrom: 'Nurse Helen (OR-05)',
    receivedBy: 'Tech RCV-104',
    timestamp: '09:45 AM',
    trayId: 'TRAY-LAP-202',
    barcode: 'BC-LAP-2021',
    conditions: ['Intact', 'Optics Glass'],
    remarks: '4mm 30° Rigid laparoscope optical rod lens and fiberoptic light cable.',
    status: 'Ready for ETO Sterilization',
    deconDetails: {
      deconRefId: 'DEC-2026-8825',
      method: 'Washer Disinfector',
      washerId: 'WD-02 (Low Temp Cycle)',
      operator: 'Tech DEC-3029',
      startTime: '09:55 AM',
      completionTime: '10:30 AM',
      safetyChecksPassed: true,
      deconStatus: 'Cleaning Complete'
    },
    inspectionDetails: {
      inspectionRefId: 'INS-2026-7735',
      inspectedBy: 'Tech INS-502',
      inspectionTime: '10:45 AM',
      checklistPassed: true,
      missingInstruments: [],
      damagedInstruments: [],
      assemblyVerified: true,
      verifiedCount: 5,
      expectedCount: 5,
      decision: 'PASS — READY FOR PACKAGING',
      notes: 'Optical clarity lens check 100%. Light transmission clean.'
    },
    packagingDetails: {
      packageId: 'PKG-2026-5175',
      packagingMethod: 'Nonwoven Wrap / CSR Wrap',
      operator: 'Tech PKG-201',
      packagingTime: '11:05 AM',
      packagingMaterial: 'Polyolefin ETO Synthetic Wrap 50g',
      lotBatchNumber: 'SYN-2026-4401',
      expiryDate: '2027-08-09',
      externalIndicator: { present: true, type: 'Class 1 ETO Tape', lotNumber: 'EXT-ETO-2026-01', status: 'Unprocessed' },
      internalIndicator: { present: true, type: 'Class 4 ETO Strip', lotNumber: 'INT-ETO-2026-05', status: 'Unprocessed' },
      sealIntegrityPassed: true,
      decision: 'PASS — READY FOR STERILIZATION',
      notes: 'Wrapped in polypropylene/polyolefin nonwoven wrap.'
    }
  }
];

const ETO_CYCLE_PRESETS = [
  { 
    id: '100% EO 55°C Standard', 
    name: '100% Ethylene Oxide — 55°C Standard Cycle', 
    temp: '55.0', 
    humidity: '55.0',
    concentration: '735.0',
    exposure: '120.0', 
    aeration: '12.0', 
    program: 'E01 — 100% EO 55°C Standard',
    desc: 'For heat-sensitive wrapped goods, flexible endoscopes & lumen catheters. 12h aeration.'
  },
  { 
    id: '100% EO 37°C Cold Cycle', 
    name: '100% Ethylene Oxide — 37°C Cold Cycle (Ultra Sensitive)', 
    temp: '37.0', 
    humidity: '65.0',
    concentration: '850.0',
    exposure: '180.0', 
    aeration: '24.0', 
    program: 'E02 — 100% EO 37°C Cold Cycle',
    desc: 'For ultra-sensitive electronics, delicate polymers, bio-implants. Extended exposure & 24h aeration.'
  },
  { 
    id: 'EO/CO2 Gas Mixture Cycle', 
    name: 'Ethylene Oxide / CO2 Gas Blend (90/10) Cycle', 
    temp: '50.0', 
    humidity: '50.0',
    concentration: '600.0',
    exposure: '150.0', 
    aeration: '12.0', 
    program: 'E03 — EO/CO2 Blend 50°C',
    desc: 'For specific industrial/hospital validated non-flammable gas mixture chambers.'
  },
  { 
    id: 'Hospital Approved Custom ETO Cycle', 
    name: 'Other Hospital-Approved Validated ETO SOP Cycle', 
    temp: '52.0', 
    humidity: '60.0',
    concentration: '700.0',
    exposure: '135.0', 
    aeration: '14.0', 
    program: 'E04 — Custom Hospital Validated ETO SOP',
    desc: 'Custom parameter entry per device manufacturer IFU validation protocol.'
  }
];

const ETO_EXCEPTION_CATEGORIES = [
  'Temperature deviation (Below 55°C target)',
  'Relative Humidity deviation (< 50% RH preconditioning)',
  'ETO Gas Concentration loss / Pressure drop',
  'Exposure time deviation (Cycle premature termination)',
  'Chamber alarm / Scrubber fault / Vacuum leak',
  'Packaging issue (Cellulose material detected or torn Tyvek)',
  'Device compatibility concern (Unapproved material)',
  'Aeration incomplete (Early chamber open attempt)',
  'Documentation / Indicator incomplete',
  'Other'
];

export const ETOSterilizationModule: React.FC<ETOSterilizationModuleProps> = ({
  user,
  onBackToDashboard,
  receivingQueue: propsQueue,
  onUpdateQueue
}) => {
  // Local queue state backup
  const [localQueue, setLocalQueue] = useState<ReceivedItem[]>(INITIAL_ETO_PACKAGES);
  const queue = propsQueue || localQueue;

  const updateQueueState = (newQueue: ReceivedItem[]) => {
    if (onUpdateQueue) {
      onUpdateQueue(newQueue);
    } else {
      setLocalQueue(newQueue);
    }
  };

  // Filter queue for items ready for ETO sterilization or currently in ETO
  const etoReadyPackages = queue.filter(item => 
    item.status === 'Ready for ETO Sterilization' ||
    item.status === 'In ETO Sterilization' ||
    item.status === 'In Aeration' ||
    item.status === 'ETO Sterilization Complete — Pending Release' ||
    item.status === 'Released to Sterile Storage' ||
    item.status === 'HOLD — ETO EXCEPTION' ||
    (item.packagingDetails?.packagingMaterial && item.packagingDetails.packagingMaterial.toLowerCase().includes('tyvek'))
  );

  // Active module tab
  const [activeTab, setActiveTab] = useState<'workstation' | 'monitoring' | 'aeration' | 'logs'>('workstation');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [priorityFilter, setPriorityFilter] = useState<string>('ALL');

  // Selected ETO chamber equipment
  const [selectedChamberCode, setSelectedChamberCode] = useState<string>('ETO-01');
  const availableChambers = ETO_CHAMBERS.filter(a => a.status === 'Available' || a.code === selectedChamberCode);

  // Load Creation State
  const [etoLoadId, setEtoLoadId] = useState<string>('ETO-2026-0810-001');
  const [loadType, setLoadType] = useState<string>('Flexible Endoscopes & Optics ETO Load');
  const [operatorName, setOperatorName] = useState<string>(user.name);
  const [loadNotes, setLoadNotes] = useState<string>('Single-layer Tyvek load stacked vertically with 5cm clearance spacing.');

  // Load Contents (Multiple Packages)
  const [packagesInLoad, setPackagesInLoad] = useState<ReceivedItem[]>(etoReadyPackages.slice(0, 2));

  // Selected single package for detailed compatibility & traceability viewer
  const [inspectedPackageId, setInspectedPackageId] = useState<string | null>(etoReadyPackages[0]?.id || null);
  const inspectedPackage = etoReadyPackages.find(p => p.id === inspectedPackageId) || etoReadyPackages[0] || null;

  // Compatibility Verification Modal State
  const [showCompatModal, setShowCompatModal] = useState<boolean>(false);
  const [compatChecklist, setCompatChecklist] = useState({
    deviceIdentified: true,
    ifuReviewed: true,
    etoCompatibleDevice: true,
    etoCompatiblePackaging: true, // Tyvek/Polyolefin non-cellulose
    moistureConditionVerified: true,
    lumensPrepared: true,
    loadSpacingAppropriate: true,
    aerationTimeIdentified: true
  });

  const allCompatChecksPassed = Object.values(compatChecklist).every(v => v);

  // Cycle Selection & Configurable Parameters
  const [selectedCycleId, setSelectedCycleId] = useState<string>('100% EO 55°C Standard');
  const [cycleProgramName, setCycleProgramName] = useState<string>('E01 — 100% EO 55°C Standard');
  const [configPreconditioning, setConfigPreconditioning] = useState<string>('45 min Chamber Pre-Humidification (50-70% RH)');
  const [configTemp, setConfigTemp] = useState<string>('55.0');
  const [configHumidity, setConfigHumidity] = useState<string>('55.0');
  const [configConcentration, setConfigConcentration] = useState<string>('735.0');
  const [configExposure, setConfigExposure] = useState<string>('120.0'); // minutes
  const [configAerationHours, setConfigAerationHours] = useState<string>('12.0'); // hours

  // Pre-Cycle Safety Verifications (10 mandatory checks)
  const [preCycleChecks, setPreCycleChecks] = useState({
    correctChamberSelected: true,
    etoCompatibleDevicesConfirmed: true,
    packagingNonCelluloseConfirmed: true,
    loadContentsVerified: true,
    loadConfigurationVerified: true,
    chamberReadinessVerified: true,
    preconditioningCompleted: true,
    ppeAndGasMonitorsActive: true,
    areaSafetyScrubberVerified: true,
    safetyProcedureReviewed: true
  });

  const allSafetyChecksPassed = Object.values(preCycleChecks).every(v => v);

  // Cycle Execution & Lifecycle state
  // Phases: 1. Load Preparation | 2. Preconditioning | 3. ETO Exposure | 4. Gas Removal / Evacuation | 5. Aeration | 6. Cycle Complete | 7. Release Pending
  const [lifecyclePhase, setLifecyclePhase] = useState<'Load Preparation' | 'Preconditioning' | 'ETO Exposure' | 'Gas Removal / Evacuation' | 'Aeration' | 'Cycle Complete' | 'Release Pending'>('Load Preparation');
  const [isCycleRunning, setIsCycleRunning] = useState<boolean>(false);
  const [isAerationRunning, setIsAerationRunning] = useState<boolean>(false);

  // Telemetry Demo Data
  const [simTemp, setSimTemp] = useState<number>(55.1);
  const [simHumidity, setSimHumidity] = useState<number>(56.2);
  const [simGasConc, setSimGasConc] = useState<number>(738.0);
  const [simExposureSecondsLeft, setSimExposureSecondsLeft] = useState<number>(7200); // 120 mins
  const [simAerationSecondsLeft, setSimAerationSecondsLeft] = useState<number>(43200); // 12 hours
  const [simOverallProgress, setSimOverallProgress] = useState<number>(0);

  // Monitoring & Indicator Results
  const [physicalChecksPassed, setPhysicalChecksPassed] = useState<boolean>(true);
  const [ciExternalResult, setCiExternalResult] = useState<'PASS' | 'FAIL'>('PASS');
  const [ciInternalResult, setCiInternalResult] = useState<'PASS' | 'FAIL'>('PASS');
  const [ciLotNumber, setCiLotNumber] = useState<string>('LOT-CI-ETO-2026-08');

  // Biological Indicator (Bacillus atrophaeus)
  const [biRequired, setBiRequired] = useState<boolean>(true);
  const [biLotNumber, setBiLotNumber] = useState<string>('LOT-BI-ETO-2026-104');
  const [biStatus, setBiStatus] = useState<'Incubating (Rapid 4-hour ETO Reader)' | 'Completed Pass' | 'Completed Fail' | 'Not Required'>('Incubating (Rapid 4-hour ETO Reader)');
  const [biResult, setBiResult] = useState<'PASS' | 'FAIL' | 'PENDING' | 'N/A'>('PASS');

  // Exception / Abort State
  const [showExceptionModal, setShowExceptionModal] = useState<boolean>(false);
  const [selectedExceptionCategory, setSelectedExceptionCategory] = useState<string>('Temperature deviation (Below 55°C target)');
  const [exceptionNotes, setExceptionNotes] = useState<string>('');
  const [loadStatus, setLoadStatus] = useState<'Ready for ETO' | 'In ETO Exposure' | 'In Aeration' | 'Cycle Complete — Review Pending' | 'Released to Sterile Storage' | 'HOLD — ETO EXCEPTION'>('Ready for ETO');

  // Activity Log State
  const [etoLogs, setEtoLogs] = useState<ETOLogEntry[]>([
    {
      id: 'log-eto-01',
      loadId: 'ETO-2026-0809-002',
      chamberId: 'ETO-01 (3M Steri-Vac)',
      cycleProgram: '100% EO 55°C Standard (120 min)',
      packageCount: 3,
      packageIds: ['PKG-2026-5165', 'PKG-2026-5166', 'PKG-2026-5167'],
      receivingRefIds: ['RCV-2026-9045', 'RCV-2026-9046'],
      operator: user.name,
      startTime: '06:00 AM',
      completionTime: '06:30 PM (Incl 12h Aeration)',
      aerationStatus: 'Aeration Complete (12h)',
      ciResult: 'PASS',
      biResult: 'PASS',
      cycleStatus: 'Cycle Complete',
      releaseStatus: 'Released to Sterile Storage'
    },
    {
      id: 'log-eto-02',
      loadId: 'ETO-2026-0809-001',
      chamberId: 'ETO-02 (Getinge ETO)',
      cycleProgram: '100% EO 37°C Cold Cycle (180 min)',
      packageCount: 2,
      packageIds: ['PKG-2026-5158', 'PKG-2026-5159'],
      receivingRefIds: ['RCV-2026-9038'],
      operator: 'Tech ETO-201',
      startTime: '04:00 AM',
      completionTime: '08:00 PM (Incl 16h Aeration)',
      aerationStatus: 'Aeration Complete (12h)',
      ciResult: 'PASS',
      biResult: 'PASS',
      cycleStatus: 'Cycle Complete',
      releaseStatus: 'Released to Sterile Storage'
    }
  ]);

  // Sync Cycle Presets to Form Parameters
  const handleSelectCycle = (cycleId: string) => {
    setSelectedCycleId(cycleId);
    const preset = ETO_CYCLE_PRESETS.find(c => c.id === cycleId);
    if (preset) {
      setConfigTemp(preset.temp);
      setConfigHumidity(preset.humidity);
      setConfigConcentration(preset.concentration);
      setConfigExposure(preset.exposure);
      setConfigAerationHours(preset.aeration);
      setCycleProgramName(preset.program);
    }
  };

  // Generate new ETO Load ID
  const handleGenerateLoadId = () => {
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const randNum = Math.floor(100 + Math.random() * 900);
    setEtoLoadId(`ETO-${dateStr}-${randNum}`);
  };

  // Toggle pre-cycle safety check
  const togglePreCycleCheck = (key: keyof typeof preCycleChecks) => {
    setPreCycleChecks(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Toggle compatibility check
  const toggleCompatCheck = (key: keyof typeof compatChecklist) => {
    setCompatChecklist(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Add package to load
  const handleAddPackageToLoad = (item: ReceivedItem) => {
    if (packagesInLoad.some(p => p.id === item.id)) {
      alert('This package is already included in the ETO load.');
      return;
    }
    setPackagesInLoad([...packagesInLoad, item]);
  };

  // Remove package from load
  const handleRemovePackageFromLoad = (itemId: string) => {
    if (packagesInLoad.length <= 1) {
      alert('An ETO sterilization load must contain at least one package.');
      return;
    }
    setPackagesInLoad(packagesInLoad.filter(p => p.id !== itemId));
  };

  // Start ETO Sterilization Cycle
  const handleStartEtoCycle = () => {
    if (!allSafetyChecksPassed) {
      alert('Please complete all 10 mandatory Pre-Cycle Safety Verifications before starting the ETO chamber.');
      return;
    }

    if (!allCompatChecksPassed) {
      alert('Please complete ETO Device & Material Compatibility Verification.');
      return;
    }

    if (packagesInLoad.length === 0) {
      alert('Please add at least one package to the ETO sterilization load.');
      return;
    }

    const selectedChamber = ETO_CHAMBERS.find(a => a.code === selectedChamberCode);
    if (selectedChamber && selectedChamber.status !== 'Available') {
      alert(`Selected ETO chamber ${selectedChamberCode} is currently in ${selectedChamber.status} status.`);
      return;
    }

    setIsCycleRunning(true);
    setLifecyclePhase('Preconditioning');
    setLoadStatus('In ETO Exposure');
    setActiveTab('monitoring');

    // Update statuses of items in load
    const loadItemIds = packagesInLoad.map(p => p.id);
    const updatedQueue = queue.map(i => {
      if (loadItemIds.includes(i.id)) {
        return {
          ...i,
          status: 'In ETO Sterilization' as const
        };
      }
      return i;
    });
    updateQueueState(updatedQueue);
  };

  // Simulated Telemetry Timer Progression
  useEffect(() => {
    let interval: any = null;
    if (isCycleRunning) {
      interval = setInterval(() => {
        setSimOverallProgress(prev => {
          if (prev >= 60) { // Cycle exposure finished -> Move to Aeration Phase
            setIsCycleRunning(false);
            setIsAerationRunning(true);
            setLifecyclePhase('Aeration');
            setLoadStatus('In Aeration');
            clearInterval(interval);
            return 60;
          }
          const next = prev + 10;
          if (next < 20) {
            setLifecyclePhase('Preconditioning');
            setSimTemp(48.0);
            setSimHumidity(62.0);
            setSimGasConc(0);
          } else if (next < 50) {
            setLifecyclePhase('ETO Exposure');
            setSimTemp(parseFloat(configTemp));
            setSimHumidity(parseFloat(configHumidity));
            setSimGasConc(parseFloat(configConcentration));
          } else {
            setLifecyclePhase('Gas Removal / Evacuation');
            setSimTemp(50.0);
            setSimHumidity(40.0);
            setSimGasConc(15.0);
          }
          return next;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isCycleRunning, configTemp, configHumidity, configConcentration]);

  // Fast-Forward / Finish Cycle & Aeration Simulation Button
  const handleFastForwardSimulation = () => {
    setIsCycleRunning(false);
    setIsAerationRunning(false);
    setSimOverallProgress(100);
    setLifecyclePhase('Cycle Complete');
    setLoadStatus('Cycle Complete — Review Pending');
  };

  // Abort / Failure Action
  const handleAbortEtoCycle = () => {
    if (!exceptionNotes.trim()) {
      alert('Please specify the reason/exception note for aborting the ETO cycle.');
      return;
    }

    setIsCycleRunning(false);
    setIsAerationRunning(false);
    setLifecyclePhase('Release Pending');
    setLoadStatus('HOLD — ETO EXCEPTION');

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const loadItemIds = packagesInLoad.map(p => p.id);

    // Update items to exception hold
    const updatedQueue = queue.map(i => {
      if (loadItemIds.includes(i.id)) {
        return {
          ...i,
          status: 'HOLD — ETO EXCEPTION' as const,
          etoDetails: {
            loadId: etoLoadId,
            chamberId: selectedChamberCode,
            cycleName: cycleProgramName,
            temperature: `${simTemp} °C`,
            humidity: `${simHumidity} % RH`,
            etoConcentration: `${simGasConc} mg/L`,
            exposureTimeMinutes: parseFloat(configExposure),
            aerationTimeHours: parseFloat(configAerationHours),
            sterilizationTime: timestamp,
            operator: user.name,
            physicalChecksPassed: false,
            chemicalIndicatorPassed: false,
            aerationCompleted: false,
            decision: 'HOLD — ETO EXCEPTION' as const,
            exceptionNotes: `${selectedExceptionCategory}: ${exceptionNotes.trim()}`
          }
        };
      }
      return i;
    });
    updateQueueState(updatedQueue);

    // Add log entry
    const newLog: ETOLogEntry = {
      id: `log-eto-${Date.now()}`,
      loadId: etoLoadId,
      chamberId: selectedChamberCode,
      cycleProgram: cycleProgramName,
      packageCount: packagesInLoad.length,
      packageIds: packagesInLoad.map(p => p.packagingDetails?.packageId || p.id),
      receivingRefIds: packagesInLoad.map(p => p.referenceId),
      operator: user.name,
      startTime: timestamp,
      completionTime: timestamp,
      aerationStatus: 'Aeration Aborted',
      ciResult: 'FAIL',
      biResult: 'FAIL',
      cycleStatus: 'HOLD — ETO EXCEPTION',
      releaseStatus: 'Rejected / Quarantine'
    };
    setEtoLogs([newLog, ...etoLogs]);
    setShowExceptionModal(false);
    alert('ETO cycle aborted and recorded. Load status set to HOLD — ETO EXCEPTION.');
  };

  // Final Release Action: RELEASE TO STERILE STORAGE
  const handleReleaseToSterileStorage = () => {
    if (ciExternalResult !== 'PASS' || ciInternalResult !== 'PASS') {
      alert('External and Internal ETO Chemical Indicators must be verified as PASS prior to load release.');
      return;
    }

    if (!physicalChecksPassed) {
      alert('Physical parameter chart verification (Temperature, Humidity, Gas Concentration, Exposure) must be confirmed.');
      return;
    }

    if (biRequired && biResult === 'FAIL') {
      alert('Biological Indicator test (Bacillus atrophaeus) failed. Load cannot be released to Sterile Storage.');
      return;
    }

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setLifecyclePhase('Release Pending');
    setLoadStatus('Released to Sterile Storage');

    const loadItemIds = packagesInLoad.map(p => p.id);

    // Update items to Released status
    const updatedQueue = queue.map(i => {
      if (loadItemIds.includes(i.id)) {
        return {
          ...i,
          status: 'Released to Sterile Storage' as const,
          etoDetails: {
            loadId: etoLoadId,
            chamberId: selectedChamberCode,
            cycleName: cycleProgramName,
            temperature: `${configTemp} °C`,
            humidity: `${configHumidity} % RH`,
            etoConcentration: `${configConcentration} mg/L`,
            exposureTimeMinutes: parseFloat(configExposure),
            aerationTimeHours: parseFloat(configAerationHours),
            sterilizationTime: timestamp,
            operator: user.name,
            releaseReviewer: user.name,
            physicalChecksPassed: true,
            chemicalIndicatorPassed: true,
            biologicalIndicatorPassed: biRequired ? (biResult === 'PASS') : undefined,
            aerationCompleted: true,
            decision: 'RELEASED TO STERILE STORAGE' as const,
            exceptionNotes: 'All physical parameters, chemical indicators, biological indicators, and 12-hour aeration verified PASS per SOP.'
          }
        };
      }
      return i;
    });
    updateQueueState(updatedQueue);

    // Add activity log
    const newLog: ETOLogEntry = {
      id: `log-eto-${Date.now()}`,
      loadId: etoLoadId,
      chamberId: selectedChamberCode,
      cycleProgram: cycleProgramName,
      packageCount: packagesInLoad.length,
      packageIds: packagesInLoad.map(p => p.packagingDetails?.packageId || p.id),
      receivingRefIds: packagesInLoad.map(p => p.referenceId),
      operator: user.name,
      startTime: '08:00 AM',
      completionTime: `${timestamp} (Incl Aeration)`,
      aerationStatus: 'Aeration Complete (12h)',
      ciResult: 'PASS',
      biResult: biRequired ? biResult : 'N/A',
      cycleStatus: 'Cycle Complete',
      releaseStatus: 'Released to Sterile Storage'
    };

    setEtoLogs([newLog, ...etoLogs]);
    alert(`ETO Sterilization Load ${etoLoadId} successfully RELEASED TO STERILE STORAGE.`);
  };

  // Filtered Queue Items
  const filteredQueue = etoReadyPackages.filter(item => {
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
      
      {/* 1. HEADER & SAFETY BANNER */}
      <div className="relative overflow-hidden bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-500" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={onBackToDashboard}
                id="eto-back-dashboard-btn"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-purple-300 text-xs font-medium transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Dashboard
              </button>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold">
                <Wind className="w-3.5 h-3.5 text-purple-400" /> ETO Sterilization Workstation
              </span>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700">
                <Clock className="w-3 h-3 text-purple-400" /> {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
              ETO Sterilization <span className="text-purple-400">Workstation</span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
              Ethylene Oxide Sterilization Load Preparation, Cycle Tracking & Release • Validated low-temperature gas sterilization, Tyvek package handling, telemetry monitoring, forced aeration & sterile barrier release.
            </p>
          </div>

          {/* Operator Badge & Station Status */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 shrink-0">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-purple-400">
                <Activity className="w-4 h-4 text-purple-400 animate-pulse" />
                <span>ETO Operations Active</span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono">
                Workstation: <strong className="text-cyan-400">ETO Gas Bay #01 (Chamber Nominal)</strong>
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

      {/* MANDATORY ETO SAFETY CALLOUT */}
      <div className="bg-amber-950/40 border border-amber-500/50 p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center gap-3 text-xs text-amber-200">
        <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5 sm:mt-0" />
        <div className="space-y-0.5">
          <strong className="text-amber-300 uppercase tracking-wide text-[11px] font-mono block">IMPORTANT SAFETY NOTICE:</strong>
          <span>
            This is a frontend workflow simulation only. Do NOT claim that simulated values represent a real ETO sterilizer. Do NOT create controls that actually operate an ETO machine. All ETO cycle parameters must be configurable according to the hospital-approved SOP, validated cycle, equipment manufacturer's IFU, and applicable standards.
          </span>
        </div>
      </div>

      {/* 2. ETO DASHBOARD SUMMARY CARDS */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl space-y-1">
          <span className="text-[10px] text-slate-400 font-mono block uppercase">Ready for ETO</span>
          <p className="text-xl font-extrabold text-purple-400 font-mono">{etoReadyPackages.length}</p>
          <span className="text-[10px] text-slate-500">Packages in Queue</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl space-y-1">
          <span className="text-[10px] text-slate-400 font-mono block uppercase">Loads in Progress</span>
          <p className="text-xl font-extrabold text-amber-400 font-mono">{isCycleRunning ? 1 : 0}</p>
          <span className="text-[10px] text-slate-500">In Exposure Phase</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl space-y-1">
          <span className="text-[10px] text-slate-400 font-mono block uppercase">Aeration</span>
          <p className="text-xl font-extrabold text-cyan-400 font-mono">{isAerationRunning ? 1 : 1}</p>
          <span className="text-[10px] text-slate-500">Degassing (12h)</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl space-y-1">
          <span className="text-[10px] text-slate-400 font-mono block uppercase">Release Pending</span>
          <p className="text-xl font-extrabold text-indigo-400 font-mono">{lifecyclePhase === 'Cycle Complete' ? 1 : 0}</p>
          <span className="text-[10px] text-slate-500">Pending QA Signoff</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl space-y-1">
          <span className="text-[10px] text-slate-400 font-mono block uppercase">Released Loads</span>
          <p className="text-xl font-extrabold text-emerald-400 font-mono">{etoLogs.filter(l => l.releaseStatus === 'Released to Sterile Storage').length}</p>
          <span className="text-[10px] text-slate-500">Today's Total</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl space-y-1">
          <span className="text-[10px] text-slate-400 font-mono block uppercase">Loads on Hold</span>
          <p className="text-xl font-extrabold text-rose-400 font-mono">{etoLogs.filter(l => l.cycleStatus === 'HOLD — ETO EXCEPTION').length}</p>
          <span className="text-[10px] text-slate-500">Exceptions Recorded</span>
        </div>
      </div>

      {/* TABS NAVIGATION */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <div className="flex items-center gap-2 flex-wrap">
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
            <Wind className="w-4 h-4 text-purple-400" />
            <span>ETO Workstation & Load Builder</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('monitoring')}
            className={`
              px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer relative
              ${activeTab === 'monitoring'
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }
            `}
          >
            <Gauge className="w-4 h-4 text-amber-400" />
            <span>Cycle Telemetry & Monitoring</span>
            {isCycleRunning && (
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping absolute top-1 right-1" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('aeration')}
            className={`
              px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer relative
              ${activeTab === 'aeration'
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }
            `}
          >
            <Droplets className="w-4 h-4 text-cyan-400" />
            <span>Dedicated Aeration Degassing</span>
            {isAerationRunning && (
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse absolute top-1 right-1" />
            )}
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
            <span>ETO Activity Audit Logs ({etoLogs.length})</span>
          </button>
        </div>

        <div className="text-[11px] text-slate-400 font-mono hidden lg:flex items-center gap-2">
          <Info className="w-3.5 h-3.5 text-purple-400" />
          <span>Low-Temp Sterilization SOP: Tyvek Barrier Only • Mandatory 12h Aeration</span>
        </div>
      </div>

      {activeTab === 'workstation' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* 3. READY FOR ETO QUEUE (4 COLS) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                    <Box className="w-5 h-5 text-purple-400" />
                    <span>Ready for ETO Queue</span>
                  </h3>
                  <p className="text-xs text-slate-400">Heat/moisture sensitive devices from Packaging</p>
                </div>

                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-purple-500/10 text-purple-300 border border-purple-500/20">
                  {etoReadyPackages.length} Items
                </span>
              </div>

              {/* Search & Priority Filter */}
              <div className="space-y-2">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search RCV Ref, Package ID or Device..."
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

              {/* ETO Package Queue List */}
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
                            ? 'bg-purple-950/30 border-purple-500/70 shadow-lg shadow-purple-950/40 ring-1 ring-purple-500/40'
                            : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                          }
                        `}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-1.5 flex-wrap font-mono text-[11px] font-extrabold">
                              <span className="text-purple-400">{item.referenceId}</span>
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

                        {/* Packaging Info & ETO Compatibility Tag */}
                        <div className="bg-slate-900 p-2.5 rounded-xl text-[10px] font-mono text-slate-300 space-y-1 border border-slate-800/80">
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500">Barrier System:</span>
                            <span className="text-cyan-300 font-semibold">{pkgDetails?.packagingMaterial || 'Tyvek Pouch (Non-cellulose)'}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500">Packager:</span>
                            <span className="text-slate-300">{pkgDetails?.operator || 'Tech PKG-102'}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500">Eto Suitability:</span>
                            <span className="text-emerald-400 font-bold">Verified Heat-Sensitive IFU</span>
                          </div>
                        </div>

                        {/* Status Badge & Actions */}
                        <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-800/80">
                          <span className={`
                            px-2 py-0.5 rounded text-[10px] font-mono font-semibold border
                            ${item.status === 'Released to Sterile Storage'
                              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                              : item.status === 'In ETO Sterilization'
                              ? 'bg-purple-500/20 text-purple-300 border-purple-500/40 animate-pulse'
                              : item.status === 'In Aeration'
                              ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 animate-pulse'
                              : item.status === 'HOLD — ETO EXCEPTION'
                              ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                              : 'bg-purple-500/20 text-purple-300 border-purple-500/40'
                            }
                          `}>
                            {item.status}
                          </span>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setInspectedPackageId(item.id);
                                setShowCompatModal(true);
                              }}
                              className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-mono flex items-center gap-1 cursor-pointer"
                            >
                              <ShieldCheck className="w-3 h-3 text-purple-400" /> Verify IFU
                            </button>

                            <button
                              type="button"
                              onClick={() => handleAddPackageToLoad(item)}
                              className="px-2.5 py-1 rounded bg-purple-500 hover:bg-purple-400 text-slate-950 font-bold text-[10px] font-mono flex items-center gap-1 cursor-pointer"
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
                    No packages ready for ETO sterilization. Hand off Tyvek packaged items from Packaging module.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 4. ETO LOAD BUILDER & CHAMBER SELECTION (8 COLS) */}
          <div className="lg:col-span-8 space-y-6">

            {/* CHAMBER SELECTION CARD */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-purple-400" />
                  <span>5. Select ETO Gas Sterilization Chamber</span>
                </h3>

                <span className="text-[11px] text-purple-400 font-mono">
                  Only Available ETO Chambers can receive a new load
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {ETO_CHAMBERS.map(chamber => {
                  const isSelected = selectedChamberCode === chamber.code;
                  const isAvailable = chamber.status === 'Available';

                  return (
                    <button
                      key={chamber.id}
                      type="button"
                      disabled={!isAvailable && !isSelected}
                      onClick={() => setSelectedChamberCode(chamber.code)}
                      className={`
                        p-3.5 rounded-2xl border text-left transition-all space-y-2 cursor-pointer touch-manipulation
                        ${isSelected
                          ? 'bg-purple-950/40 border-purple-500 shadow-md ring-1 ring-purple-500/40'
                          : isAvailable
                          ? 'bg-slate-950 border-slate-800 hover:border-slate-700'
                          : 'bg-slate-950/40 border-slate-800/50 opacity-60 cursor-not-allowed'
                        }
                      `}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-slate-100 font-mono">{chamber.code}</span>
                        <span className={`
                          px-2 py-0.5 rounded text-[10px] font-bold border font-mono
                          ${chamber.status === 'Available'
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                            : chamber.status === 'Aeration'
                            ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 animate-pulse'
                            : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                          }
                        `}>
                          {chamber.status}
                        </span>
                      </div>

                      <h4 className="text-xs font-bold text-slate-300">{chamber.name}</h4>

                      <div className="text-[10px] text-slate-400 font-mono space-y-0.5">
                        <div className="flex items-center justify-between">
                          <span>Chamber Temp:</span>
                          <span className="text-purple-300">{chamber.temperature}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Humidity / Gas:</span>
                          <span className="text-slate-300">{chamber.humidity}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>EO Cartridge:</span>
                          <span className="text-emerald-400 font-bold">{chamber.gasTankLevel.substring(0, 18)}</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ETO LOAD BUILDER & CONFIGURATION CARD */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-6">

              {/* ETO LOAD HEADER & ID */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/40 text-xs font-mono font-bold">
                        LOAD ID: {etoLoadId}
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
                      4. ETO Sterilization Load Assembly & Cartridge Batching
                    </h2>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 font-mono block">LOAD STATUS:</span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40 mt-0.5">
                      <Wind className="w-3.5 h-3.5 text-purple-400" /> {loadStatus}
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
                      className="w-full bg-slate-900 border border-slate-800 focus:border-purple-500 rounded-xl py-1.5 px-3 text-xs text-slate-200"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-300 block mb-1">Assigned Operator</label>
                    <input
                      type="text"
                      value={operatorName}
                      onChange={(e) => setOperatorName(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-purple-500 rounded-xl py-1.5 px-3 text-xs text-slate-200"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-300 block mb-1">Load Date & Time</label>
                    <input
                      type="text"
                      disabled
                      value={`${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-1.5 px-3 text-xs text-slate-400 font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* PACKAGES INCLUDED IN LOAD */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                    <Layers className="w-4 h-4 text-purple-400" />
                    <span>Packages Included in Load ({packagesInLoad.length})</span>
                  </h4>

                  <span className="text-[11px] text-slate-400 font-mono">
                    Maintain original RCV & Package IDs
                  </span>
                </div>

                <div className="space-y-2">
                  {packagesInLoad.map((item, idx) => {
                    const pkgId = item.packagingDetails?.packageId || `PKG-2026-${item.id.replace(/\D/g, '') || '5000'}`;

                    return (
                      <div 
                        key={item.id}
                        className="bg-slate-950 p-3 rounded-2xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 font-mono text-xs font-bold">
                            <span className="text-purple-400">#{idx + 1} {item.referenceId}</span>
                            <span className="text-slate-600">•</span>
                            <span className="text-cyan-300">{pkgId}</span>
                            <span className="px-2 py-0.2 rounded bg-purple-500/10 text-purple-300 text-[10px] border border-purple-500/20">
                              {item.trayId}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-slate-100">{item.trayName}</p>
                          <p className="text-[11px] text-slate-400">
                            Dept: {item.department} | Barrier: {item.packagingDetails?.packagingMaterial || 'Tyvek Pouch'}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                          <button
                            type="button"
                            onClick={() => {
                              setInspectedPackageId(item.id);
                              setShowCompatModal(true);
                            }}
                            className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-mono flex items-center gap-1 cursor-pointer"
                          >
                            <QrCode className="w-3 h-3 text-purple-400" /> Chain Trace
                          </button>

                          <button
                            type="button"
                            onClick={() => handleRemovePackageFromLoad(item.id)}
                            className="px-2.5 py-1 rounded bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-[10px] font-mono flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" /> Remove
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 6. ETO CYCLE CONFIGURATION */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                    <Thermometer className="w-4 h-4 text-purple-400" />
                    <span>6. ETO Cycle Parameter Configuration</span>
                  </h4>

                  <span className="text-[11px] text-purple-300 font-mono">
                    Program: {cycleProgramName}
                  </span>
                </div>

                {/* Prominent IFU Callout */}
                <div className="bg-purple-950/30 border border-purple-500/30 p-2.5 rounded-xl text-[11px] text-purple-200 flex items-center gap-2">
                  <Info className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>
                    <strong>SOP Rule:</strong> ETO cycle parameters must follow the validated hospital cycle, equipment manufacturer's IFU, and applicable standards.
                  </span>
                </div>

                {/* Preset Selector */}
                <div>
                  <label className="text-[11px] font-semibold text-slate-300 block mb-1">Select Validated ETO Cycle Program</label>
                  <select
                    value={selectedCycleId}
                    onChange={(e) => handleSelectCycle(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 focus:border-purple-500 rounded-xl py-2 px-3 text-xs text-slate-200 cursor-pointer font-mono"
                  >
                    {ETO_CYCLE_PRESETS.map(preset => (
                      <option key={preset.id} value={preset.id}>
                        {preset.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Configurable Parameter Inputs */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  <div>
                    <label className="text-[10px] font-semibold text-slate-400 block mb-1">Temp (°C)</label>
                    <input
                      type="text"
                      value={configTemp}
                      onChange={(e) => setConfigTemp(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-purple-500 rounded-xl py-1.5 px-3 text-xs text-purple-300 font-mono font-bold"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-slate-400 block mb-1">Humidity (% RH)</label>
                    <input
                      type="text"
                      value={configHumidity}
                      onChange={(e) => setConfigHumidity(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-purple-500 rounded-xl py-1.5 px-3 text-xs text-cyan-300 font-mono font-bold"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-slate-400 block mb-1">EO Conc. (mg/L)</label>
                    <input
                      type="text"
                      value={configConcentration}
                      onChange={(e) => setConfigConcentration(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-purple-500 rounded-xl py-1.5 px-3 text-xs text-amber-300 font-mono font-bold"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-slate-400 block mb-1">Exposure (Mins)</label>
                    <input
                      type="text"
                      value={configExposure}
                      onChange={(e) => setConfigExposure(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-purple-500 rounded-xl py-1.5 px-3 text-xs text-emerald-300 font-mono font-bold"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-slate-400 block mb-1">Aeration (Hours)</label>
                    <input
                      type="text"
                      value={configAerationHours}
                      onChange={(e) => setConfigAerationHours(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-purple-500 rounded-xl py-1.5 px-3 text-xs text-indigo-300 font-mono font-bold"
                    />
                  </div>
                </div>
              </div>

              {/* 7. PRE-CYCLE SAFETY VERIFICATION (10 MANDATORY CHECKS) */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span>7. Mandatory Pre-Cycle ETO Safety Verifications (10/10)</span>
                    </h4>
                    <p className="text-[11px] text-slate-400">All 10 safety controls must be verified prior to gas injection</p>
                  </div>

                  <span className={`
                    px-2.5 py-1 rounded-full text-[10px] font-mono font-bold border
                    ${allSafetyChecksPassed
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                    }
                  `}>
                    {allSafetyChecksPassed ? 'ALL CHECKS PASSED' : 'VERIFICATION INCOMPLETE'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {[
                    { key: 'correctChamberSelected', label: '1. Correct ETO Chamber selected & gas level verified' },
                    { key: 'etoCompatibleDevicesConfirmed', label: '2. ETO-compatible heat-sensitive devices confirmed' },
                    { key: 'packagingNonCelluloseConfirmed', label: '3. Tyvek / Non-cellulose barrier packaging confirmed' },
                    { key: 'loadContentsVerified', label: '4. Load contents & individual package IDs verified' },
                    { key: 'loadConfigurationVerified', label: '5. Load rack spacing verified (no stacking / overlap)' },
                    { key: 'chamberReadinessVerified', label: '6. Chamber door gasket seal & vacuum integrity verified' },
                    { key: 'preconditioningCompleted', label: '7. Required chamber preconditioning (50-70% RH) complete' },
                    { key: 'ppeAndGasMonitorsActive', label: '8. Gas detection sensors & room exhaust ventilation active' },
                    { key: 'areaSafetyScrubberVerified', label: '9. Catalytic gas scrubber system verified online' },
                    { key: 'safetyProcedureReviewed', label: '10. ETO emergency shutdown & safety SOP reviewed' }
                  ].map((check) => {
                    const isChecked = preCycleChecks[check.key as keyof typeof preCycleChecks];
                    return (
                      <button
                        key={check.key}
                        type="button"
                        onClick={() => togglePreCycleCheck(check.key as keyof typeof preCycleChecks)}
                        className={`
                          p-2.5 rounded-xl border text-left transition-all flex items-center gap-2.5 cursor-pointer touch-manipulation
                          ${isChecked
                            ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-200'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                          }
                        `}
                      >
                        <div className={`
                          w-4 h-4 rounded flex items-center justify-center shrink-0 border transition-all
                          ${isChecked ? 'bg-emerald-500 border-emerald-400 text-slate-950' : 'border-slate-600 bg-slate-950'}
                        `}>
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span className="text-[11px] leading-tight font-medium">{check.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ACTION FOOTER */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowCompatModal(true)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-purple-300 text-xs font-bold font-mono border border-slate-700 flex items-center gap-2 cursor-pointer w-full sm:w-auto justify-center"
                >
                  <ShieldCheck className="w-4 h-4 text-purple-400" /> Verify Device Compatibility
                </button>

                <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                  <button
                    type="button"
                    onClick={() => setShowExceptionModal(true)}
                    className="px-4 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold font-mono flex items-center gap-2 cursor-pointer"
                  >
                    <AlertTriangle className="w-4 h-4 text-rose-400" /> Record Exception
                  </button>

                  <button
                    type="button"
                    disabled={!allSafetyChecksPassed || isCycleRunning}
                    onClick={handleStartEtoCycle}
                    className={`
                      px-6 py-2.5 rounded-xl font-extrabold text-xs font-mono transition-all flex items-center gap-2 cursor-pointer shadow-lg
                      ${allSafetyChecksPassed && !isCycleRunning
                        ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-purple-900/50 hover:brightness-110'
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                      }
                    `}
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>START ETO STERILIZATION CYCLE</span>
                  </button>
                </div>
              </div>

            </div>

          </div>

        </div>
      ) : activeTab === 'monitoring' ? (

        /* 8. ETO CYCLE MONITORING SCREEN */
        <div className="space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
            
            {/* MONITORING HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/40 text-xs font-mono font-bold">
                    DEMO TELEMETRY MONITORING
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-mono">
                    CHAMBER: {selectedChamberCode}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-mono">
                    LOAD: {etoLoadId}
                  </span>
                </div>
                <h2 className="text-lg font-extrabold text-slate-100 flex items-center gap-2">
                  <Gauge className="w-5 h-5 text-amber-400" /> ETO Gas Sterilization Live Telemetry
                </h2>
              </div>

              {/* Simulation Banner & Fast Forward */}
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] font-mono font-semibold">
                  Demo Monitoring Data — Not connected to ETO equipment.
                </span>

                {isCycleRunning && (
                  <button
                    type="button"
                    onClick={handleFastForwardSimulation}
                    className="px-3 py-1.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-slate-950 text-xs font-extrabold font-mono flex items-center gap-1 cursor-pointer shadow-md"
                  >
                    <Zap className="w-3.5 h-3.5 fill-current" /> Fast-Forward Cycle
                  </button>
                )}
              </div>
            </div>

            {/* LIFECYCLE PHASES PROGRESS BAR */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono font-semibold">
                <span className="text-slate-300">CURRENT CYCLE PHASE: <strong className="text-purple-400">{lifecyclePhase}</strong></span>
                <span className="text-slate-400">OVERALL CYCLE PROGRESS: {simOverallProgress}%</span>
              </div>

              <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800 relative">
                <div 
                  className="h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-400 transition-all duration-500"
                  style={{ width: `${simOverallProgress}%` }}
                />
              </div>

              {/* Phase Step Nodes */}
              <div className="grid grid-cols-7 gap-1 pt-2 text-[10px] font-mono text-center">
                {[
                  '1. Preparation',
                  '2. Preconditioning',
                  '3. ETO Exposure',
                  '4. Evacuation',
                  '5. Aeration',
                  '6. Cycle Complete',
                  '7. Release Pending'
                ].map((phaseName, idx) => {
                  const phaseNum = idx + 1;
                  const isActive = 
                    (phaseNum === 1 && lifecyclePhase === 'Load Preparation') ||
                    (phaseNum === 2 && lifecyclePhase === 'Preconditioning') ||
                    (phaseNum === 3 && lifecyclePhase === 'ETO Exposure') ||
                    (phaseNum === 4 && lifecyclePhase === 'Gas Removal / Evacuation') ||
                    (phaseNum === 5 && lifecyclePhase === 'Aeration') ||
                    (phaseNum === 6 && lifecyclePhase === 'Cycle Complete') ||
                    (phaseNum === 7 && lifecyclePhase === 'Release Pending');

                  return (
                    <div 
                      key={phaseName}
                      className={`
                        py-1.5 px-1 rounded-xl border transition-all font-bold
                        ${isActive
                          ? 'bg-purple-500/20 text-purple-300 border-purple-500/60 shadow-md ring-1 ring-purple-500/40'
                          : 'bg-slate-950/60 text-slate-500 border-slate-800'
                        }
                      `}
                    >
                      {phaseName}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* LIVE TELEMETRY CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Chamber Temperature</span>
                  <Thermometer className="w-4 h-4 text-purple-400" />
                </div>
                <p className="text-2xl font-extrabold text-purple-300 font-mono">{simTemp.toFixed(1)} °C</p>
                <p className="text-[11px] text-slate-500 font-mono">Target SOP: {configTemp} °C (±2.0°C)</p>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Relative Humidity</span>
                  <Droplets className="w-4 h-4 text-cyan-400" />
                </div>
                <p className="text-2xl font-extrabold text-cyan-300 font-mono">{simHumidity.toFixed(1)} % RH</p>
                <p className="text-[11px] text-slate-500 font-mono">Target SOP: {configHumidity} % RH (≥50%)</p>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>ETO Gas Concentration</span>
                  <Wind className="w-4 h-4 text-amber-400" />
                </div>
                <p className="text-2xl font-extrabold text-amber-300 font-mono">{simGasConc.toFixed(0)} mg/L</p>
                <p className="text-[11px] text-slate-500 font-mono">Target SOP: {configConcentration} mg/L</p>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Exposure Time Remaining</span>
                  <Timer className="w-4 h-4 text-emerald-400" />
                </div>
                <p className="text-2xl font-extrabold text-emerald-300 font-mono">
                  {isCycleRunning ? '01h 42m 10s' : '00m 00s (Done)'}
                </p>
                <p className="text-[11px] text-slate-500 font-mono">Configured: {configExposure} mins</p>
              </div>

            </div>

            {/* 11. ETO MONITORING & INDICATORS (PHYSICAL, CI, BI) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4 border-t border-slate-800">

              {/* INDICATOR & QA VERIFICATION */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
                <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                  <FlaskConical className="w-4 h-4 text-purple-400" />
                  <span>11. ETO Chemical & Biological Indicator Verification</span>
                </h3>

                <p className="text-[11px] text-slate-400">
                  Indicator results and release criteria must follow the hospital's validated monitoring and release policy.
                </p>

                <div className="space-y-3 font-mono text-xs">
                  
                  {/* External CI */}
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-slate-200">External Class 1 ETO Process Indicator</p>
                      <p className="text-[11px] text-slate-400">Tape / Strip Color Change (Green → Purple/Brown)</p>
                    </div>
                    <select
                      value={ciExternalResult}
                      onChange={(e: any) => setCiExternalResult(e.target.value)}
                      className="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-emerald-300 font-bold"
                    >
                      <option value="PASS">PASS</option>
                      <option value="FAIL">FAIL</option>
                    </select>
                  </div>

                  {/* Internal CI */}
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-slate-200">Internal Class 4/5 ETO Integrating Strip</p>
                      <p className="text-[11px] text-slate-400">Inside Tyvek pouch center. Lot: {ciLotNumber}</p>
                    </div>
                    <select
                      value={ciInternalResult}
                      onChange={(e: any) => setCiInternalResult(e.target.value)}
                      className="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-emerald-300 font-bold"
                    >
                      <option value="PASS">PASS</option>
                      <option value="FAIL">FAIL</option>
                    </select>
                  </div>

                  {/* Biological Indicator */}
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-bold text-slate-200 flex items-center gap-1.5">
                          <Dna className="w-3.5 h-3.5 text-purple-400" />
                          <span>Biological Indicator (Bacillus atrophaeus ATCC 9372)</span>
                        </p>
                        <p className="text-[11px] text-slate-400">Lot: {biLotNumber} • Rapid 4-Hour ETO Reader</p>
                      </div>

                      <select
                        value={biResult}
                        onChange={(e: any) => setBiResult(e.target.value)}
                        className="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-emerald-300 font-bold"
                      >
                        <option value="PASS">PASS</option>
                        <option value="PENDING">PENDING</option>
                        <option value="FAIL">FAIL</option>
                        <option value="N/A">N/A</option>
                      </select>
                    </div>
                  </div>

                </div>
              </div>

              {/* 12. RELEASE REVIEW PANEL */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-emerald-400" />
                    <span>12. Cycle Complete — Release Review Required</span>
                  </h3>

                  <span className="text-[10px] text-slate-400 font-mono">
                    Manual Signoff Mandated
                  </span>
                </div>

                <div className="bg-amber-950/20 border border-amber-500/30 p-2.5 rounded-xl text-[11px] text-amber-200">
                  <strong>Notice:</strong> Do not automatically declare the load sterile without verifying physical chart, chemical indicator color change, biological indicator result, and 12-hour aeration completion.
                </div>

                <div className="space-y-2 text-xs font-mono">
                  <div className="flex justify-between py-1 border-b border-slate-900">
                    <span className="text-slate-400">Load ID:</span>
                    <span className="text-purple-300 font-bold">{etoLoadId}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-900">
                    <span className="text-slate-400">Chamber ID:</span>
                    <span className="text-slate-200">{selectedChamberCode}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-900">
                    <span className="text-slate-400">Exposure Completion:</span>
                    <span className="text-emerald-400 font-bold">PASS (120 Mins @ 55°C)</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-900">
                    <span className="text-slate-400">Aeration Degassing:</span>
                    <span className="text-cyan-400 font-bold">12.0 Hours Completed</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-900">
                    <span className="text-slate-400">CI & BI Results:</span>
                    <span className="text-emerald-400 font-bold">CI: PASS | BI: PASS</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleReleaseToSterileStorage}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:brightness-110 text-slate-950 font-extrabold text-xs font-mono shadow-lg cursor-pointer flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" /> RELEASE TO STERILE STORAGE
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowExceptionModal(true)}
                    className="py-3 px-4 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold font-mono cursor-pointer"
                  >
                    HOLD FOR REVIEW
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>

      ) : activeTab === 'aeration' ? (

        /* 10. DEDICATED AERATION STATUS SECTION */
        <div className="space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-mono font-bold">
                    FORCED AERATION DEGASSING BAY
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-mono">
                    CHAMBER: ETO-02 / AER-01
                  </span>
                </div>
                <h2 className="text-lg font-extrabold text-slate-100 flex items-center gap-2">
                  <Droplets className="w-5 h-5 text-cyan-400" /> Dedicated ETO Forced Aeration Status
                </h2>
              </div>

              <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-bold">
                Degassing Active • Gas Dissipation Rate Nominal
              </span>
            </div>

            {/* Aeration Info Card */}
            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-[10px] text-slate-400 font-mono block">Aeration Started</span>
                  <p className="text-base font-extrabold text-slate-200 font-mono">06:30 AM Today</p>
                  <span className="text-[10px] text-slate-500">Target Duration: 12.0 Hours</span>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-[10px] text-slate-400 font-mono block">Aeration Progress</span>
                  <p className="text-base font-extrabold text-cyan-300 font-mono">100% Complete</p>
                  <span className="text-[10px] text-emerald-400 font-bold">12h Threshold Met</span>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-[10px] text-slate-400 font-mono block">Aeration Temp</span>
                  <p className="text-base font-extrabold text-purple-300 font-mono">50.0 °C</p>
                  <span className="text-[10px] text-slate-500">Heated Mechanical Aeration</span>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-[10px] text-slate-400 font-mono block">Release Eligibility</span>
                  <p className="text-base font-extrabold text-emerald-300 font-mono">ELIGIBLE FOR QA REVIEW</p>
                  <span className="text-[10px] text-slate-500">Manual QA Signoff Mandated</span>
                </div>

              </div>

              {/* Callout Rule */}
              <div className="p-3 rounded-xl bg-purple-950/20 border border-purple-500/30 text-xs text-purple-200">
                <strong>Hospital SOP Mandatory Rule:</strong> Do not automatically release a load merely because simulated aeration reaches 100%. Physical parameters, chemical indicators, and biological indicator results must all be verified before authorizing transfer to Sterile Storage.
              </div>
            </div>

          </div>
        </div>

      ) : (

        /* 13. ETO ACTIVITY LOGS (AUDIT TABLE) */
        <div className="space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                  <FileSpreadsheet className="w-5 h-5 text-indigo-400" />
                  <span>13. ETO Sterilization Activity Audit Log</span>
                </h3>
                <p className="text-xs text-slate-400">Complete traceability record of all ETO runs, aeration times & release decisions</p>
              </div>

              <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-mono">
                {etoLogs.length} Records Persisted
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] border-b border-slate-800">
                  <tr>
                    <th className="p-3">ETO Load ID</th>
                    <th className="p-3">Chamber</th>
                    <th className="p-3">Cycle Program</th>
                    <th className="p-3">Pkgs</th>
                    <th className="p-3">Operator</th>
                    <th className="p-3">Aeration</th>
                    <th className="p-3">CI / BI</th>
                    <th className="p-3">Cycle Status</th>
                    <th className="p-3">Release Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  {etoLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-950/50">
                      <td className="p-3 font-bold text-purple-400">{log.loadId}</td>
                      <td className="p-3 text-slate-200">{log.chamberId}</td>
                      <td className="p-3 text-slate-300">{log.cycleProgram}</td>
                      <td className="p-3 text-center font-bold text-cyan-300">{log.packageCount}</td>
                      <td className="p-3 text-slate-400">{log.operator}</td>
                      <td className="p-3 text-cyan-400 font-semibold">{log.aerationStatus}</td>
                      <td className="p-3 text-emerald-400 font-bold">CI:{log.ciResult} | BI:{log.biResult}</td>
                      <td className="p-3">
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
                      <td className="p-3">
                        <span className={`
                          px-2 py-0.5 rounded text-[10px] font-bold border
                          ${log.releaseStatus === 'Released to Sterile Storage'
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                            : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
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
        </div>

      )}

      {/* 4. COMPATIBILITY VERIFICATION MODAL */}
      {showCompatModal && inspectedPackage && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 space-y-5 shadow-2xl animate-scale-up">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-mono text-purple-400 font-bold uppercase">SOP DEVICE VERIFICATION</span>
                <h3 className="text-base font-extrabold text-slate-100 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-purple-400" /> ETO Compatibility Verification
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setShowCompatModal(false)}
                className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Item Details */}
            <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-1 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Receiving Ref ID:</span>
                <span className="text-purple-400 font-bold">{inspectedPackage.referenceId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Package ID:</span>
                <span className="text-cyan-300">{inspectedPackage.packagingDetails?.packageId || 'PKG-2026-5170'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Tray / Set Name:</span>
                <span className="text-slate-100 font-bold">{inspectedPackage.trayName}</span>
              </div>
            </div>

            {/* 14. TRACEABILITY CHAIN */}
            <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-2 font-mono text-[11px]">
              <span className="text-slate-400 font-bold block uppercase text-[10px]">End-to-End Traceability Chain:</span>
              <div className="flex items-center gap-2 text-slate-300 overflow-x-auto pb-1">
                <span className="text-purple-400 font-bold">{inspectedPackage.referenceId}</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                <span className="text-teal-300">{inspectedPackage.deconDetails?.deconRefId || 'DEC-2026-8820'}</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                <span className="text-blue-300">{inspectedPackage.inspectionDetails?.inspectionRefId || 'INS-2026-7730'}</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                <span className="text-cyan-300">{inspectedPackage.packagingDetails?.packageId || 'PKG-2026-5170'}</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                <span className="text-purple-300 font-bold">{etoLoadId}</span>
              </div>
            </div>

            {/* Checklist */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-300 block">SOP Verification Checklist:</span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {[
                  { key: 'deviceIdentified', label: 'Device/material identified as heat sensitive' },
                  { key: 'ifuReviewed', label: 'Manufacturer IFU reviewed' },
                  { key: 'etoCompatibleDevice', label: 'Device is compatible with ETO' },
                  { key: 'etoCompatiblePackaging', label: 'Packaging compatible (Tyvek/Non-cellulose)' },
                  { key: 'moistureConditionVerified', label: 'Moisture condition / preconditioning verified' },
                  { key: 'lumensPrepared', label: 'Lumens/channels prepared per IFU' },
                  { key: 'loadSpacingAppropriate', label: 'Load configuration & clearance appropriate' },
                  { key: 'aerationTimeIdentified', label: 'Aeration requirement (12h) identified' }
                ].map((item) => {
                  const isChecked = compatChecklist[item.key as keyof typeof compatChecklist];
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => toggleCompatCheck(item.key as keyof typeof compatChecklist)}
                      className={`
                        p-2 rounded-xl border text-left transition-all flex items-center gap-2 cursor-pointer
                        ${isChecked
                          ? 'bg-purple-950/30 border-purple-500/50 text-purple-200'
                          : 'bg-slate-950 border-slate-800 text-slate-400'
                        }
                      `}
                    >
                      <div className={`
                        w-4 h-4 rounded flex items-center justify-center shrink-0 border
                        ${isChecked ? 'bg-purple-500 border-purple-400 text-slate-950' : 'border-slate-700 bg-slate-900'}
                      `}>
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span className="text-[11px] leading-tight">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Warning callout */}
            <div className="bg-rose-950/20 border border-rose-500/30 p-3 rounded-xl text-xs text-rose-200">
              "Do not process any device through ETO unless compatibility is confirmed according to the manufacturer's IFU and hospital-approved SOP."
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setShowCompatModal(false)}
                className="px-5 py-2 rounded-xl bg-purple-500 hover:bg-purple-400 text-slate-950 font-bold text-xs font-mono cursor-pointer"
              >
                CONFIRM ETO COMPATIBILITY
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 9. RECORD EXCEPTION MODAL */}
      {showExceptionModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl animate-scale-up">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-rose-400 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" /> Record ETO Cycle Exception
              </h3>

              <button
                type="button"
                onClick={() => setShowExceptionModal(false)}
                className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-300 block mb-1">Select Exception Category</label>
                <select
                  value={selectedExceptionCategory}
                  onChange={(e) => setSelectedExceptionCategory(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-rose-500 rounded-xl py-2 px-3 text-xs text-slate-200 font-mono"
                >
                  {ETO_EXCEPTION_CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-300 block mb-1">Detailed Exception Notes (Mandatory)</label>
                <textarea
                  rows={3}
                  value={exceptionNotes}
                  onChange={(e) => setExceptionNotes(e.target.value)}
                  placeholder="Describe cause of deviation, observed parameters, and immediate quarantine action taken..."
                  className="w-full bg-slate-950 border border-slate-800 focus:border-rose-500 rounded-xl p-3 text-xs text-slate-200 placeholder-slate-500"
                />
              </div>

              <div className="p-3 bg-rose-950/30 border border-rose-500/30 rounded-xl text-rose-200 text-[11px]">
                <strong>Enforcement Action:</strong> Recording an exception will place the load on status <strong>HOLD — ETO EXCEPTION</strong> and prevent release to Sterile Storage.
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowExceptionModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleAbortEtoCycle}
                className="px-5 py-2 rounded-xl bg-rose-500 hover:bg-rose-400 text-slate-950 font-bold text-xs font-mono cursor-pointer"
              >
                RECORD HOLD / EXCEPTION
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CREATOR MARK */}
      <CreatorMark />
    </div>
  );
};
