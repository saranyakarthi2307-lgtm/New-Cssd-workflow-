import React, { useState } from 'react';
import {
  Wrench,
  Search,
  ArrowLeft,
  QrCode,
  AlertTriangle,
  CheckCircle2,
  AlertCircle,
  Clock,
  Layers,
  Package,
  FileText,
  Download,
  Tag,
  Eye,
  ShieldCheck,
  Building2,
  Sparkles,
  Flame,
  Wind,
  Warehouse,
  Send,
  RefreshCw,
  UserCheck,
  MapPin,
  Calendar,
  X,
  Info,
  Sliders,
  Plus,
  ArrowUpRight,
  Filter,
  Check,
  FileCheck,
  HelpCircle,
  FileSpreadsheet,
  Activity,
  Gauge,
  Thermometer,
  Zap,
  Droplets,
  CheckSquare,
  Square,
  BarChart2,
  CalendarCheck,
  FileSpreadsheet as FileReport
} from 'lucide-react';
import { User } from '../../types';
import { CreatorMark } from '../Common/CreatorMark';

interface EquipmentModuleProps {
  user: User;
  onBackToDashboard: () => void;
  onNavigateToTraceability: (packageOrRefId?: string) => void;
}

export interface EquipmentRecord {
  id: string;
  name: string;
  equipmentId: string;
  category: 
    | 'Steam Sterilizers'
    | 'ETO Sterilizers'
    | 'Low-Temperature / Plasma Sterilizers'
    | 'Washer / Disinfectors'
    | 'Ultrasonic Cleaners'
    | 'Heat Sealers'
    | 'BI Incubators / Readers'
    | 'RO / Water Systems'
    | 'Other CSSD Equipment';
  manufacturer: string;
  model: string;
  serialNumber: string;
  location: string;
  status: 'IN STERILIZATION' | 'READY' | 'AERATION' | 'WASHING' | 'INCUBATING' | 'OPERATIONAL' | 'IN USE' | 'MAINTENANCE / OUT OF SERVICE' | 'CALIBRATION DUE';
  temperature?: string;
  pressure?: string;
  humidity?: string;
  aerationTimeRemaining?: string;
  cycleNumber?: string;
  progress?: number;
  frequency?: string;
  conductivity?: string;
  differentialPressure?: string;
  biLot?: string;
  remainingTime?: string;
  lastBowieDick?: 'PASS' | 'FAIL' | 'N/A';
  lastPerformanceCheck?: 'PASS' | 'FAIL' | 'N/A';
  calibrationStatus?: 'PASS' | 'DUE SOON' | 'EXPIRED' | 'N/A';
  lastPMDate: string;
  nextPMDate: string;
  lastCalibrationDate?: string;
  nextCalibrationDate?: string;
  installationDate: string;
  responsibleDept: string;
  riskClassification: string;
  currentOperator: string;
  lastUpdated: string;
  relatedTraceabilityId?: string;
  description: string;
}

export interface MaintenanceScheduleItem {
  id: string;
  equipmentId: string;
  equipmentName: string;
  type: 'Preventive Maintenance' | 'Calibration' | 'Performance Qualification' | 'Annual Inspection';
  dueDate: string;
  assignedTechnician: string;
  status: 'Scheduled' | 'Due Soon' | 'Overdue' | 'In Progress';
}

export interface ServiceRecord {
  id: string;
  equipmentId: string;
  equipmentName: string;
  issue: string;
  reportedDate: string;
  reportedBy: string;
  status: 'OPEN' | 'IN PROGRESS' | 'CLOSED';
  actionTaken: string;
}

export interface AuditEvent {
  id: string;
  timestamp: string;
  equipmentId: string;
  event: string;
  operator: string;
}

// SAMPLE CSSD EQUIPMENT DATA (12 UNITS)
const INITIAL_EQUIPMENT: EquipmentRecord[] = [
  {
    id: 'eq-1',
    name: 'High Vacuum Steam Autoclave',
    equipmentId: 'AUT-01',
    category: 'Steam Sterilizers',
    manufacturer: 'Getinge',
    model: 'High Vacuum Steam Sterilizer 8800',
    serialNumber: 'DEMO-AUT01-2026',
    location: 'Sterilization Bay #01',
    status: 'IN STERILIZATION',
    temperature: '134.1 °C',
    pressure: '3.15 BAR',
    cycleNumber: 'CYCLE-2026-904',
    progress: 72,
    lastBowieDick: 'PASS',
    lastPMDate: '2026-07-28',
    nextPMDate: '2026-08-28',
    lastCalibrationDate: '2026-06-15',
    nextCalibrationDate: '2026-09-15',
    installationDate: '2021-04-12',
    responsibleDept: 'CSSD Sterilization Ops',
    riskClassification: 'Class IIb Critical Medical Equipment',
    currentOperator: 'EMP-8042 (Sterilization Specialist)',
    lastUpdated: 'Aug 10, 2026 01:05 PM',
    relatedTraceabilityId: 'ST-2026-0809-004',
    description: 'High-capacity 800L double-door steam autoclave for surgical tray processing.'
  },
  {
    id: 'eq-2',
    name: 'High Vacuum Steam Autoclave',
    equipmentId: 'AUT-02',
    category: 'Steam Sterilizers',
    manufacturer: 'Steelco',
    model: 'High Temp Steam Autoclave 600L',
    serialNumber: 'DEMO-AUT02-2026',
    location: 'Sterilization Bay #02',
    status: 'READY',
    temperature: '24.5 °C',
    pressure: '1.00 BAR',
    lastBowieDick: 'PASS',
    lastPMDate: '2026-07-05',
    nextPMDate: '2026-09-05',
    lastCalibrationDate: '2026-06-20',
    nextCalibrationDate: '2026-09-20',
    installationDate: '2022-01-18',
    responsibleDept: 'CSSD Sterilization Ops',
    riskClassification: 'Class IIb Critical Medical Equipment',
    currentOperator: 'Tech ST-301',
    lastUpdated: 'Aug 10, 2026 12:40 PM',
    relatedTraceabilityId: 'ST-2026-0809-002',
    description: '600L steam autoclave with automated motorized door lock system.'
  },
  {
    id: 'eq-3',
    name: 'ETO Gas Sterilizer',
    equipmentId: 'ETO-01',
    category: 'ETO Sterilizers',
    manufacturer: '3M / Steri-Vac',
    model: 'GS8X ETO Sterilizer / Aerator System',
    serialNumber: 'DEMO-ETO01-2026',
    location: 'ETO Gas Bay #01',
    status: 'AERATION',
    temperature: '55.0 °C',
    humidity: '55% RH',
    aerationTimeRemaining: '04h 15m Remaining',
    cycleNumber: 'ETO-2026-0809-01',
    progress: 82,
    lastPMDate: '2026-06-12',
    nextPMDate: '2026-09-12',
    lastCalibrationDate: '2026-07-01',
    nextCalibrationDate: '2026-10-01',
    installationDate: '2020-08-25',
    responsibleDept: 'CSSD Hazardous ETO Unit',
    riskClassification: 'Class IIb High Risk Chemical Sterilization',
    currentOperator: 'EMP-8042 (ETO Operator)',
    lastUpdated: 'Aug 10, 2026 12:15 PM',
    relatedTraceabilityId: 'ETO-2026-0809-01',
    description: '100% Ethylene Oxide low-temperature sterilizer with integrated aeration exhaust.'
  },
  {
    id: 'eq-3b',
    name: 'Hydrogen Peroxide Low-Temperature Sterilizer',
    equipmentId: 'PL-01',
    category: 'Low-Temperature / Plasma Sterilizers',
    manufacturer: 'ASP / Sterrad',
    model: 'Sterrad 100NX Hydrogen Peroxide System',
    serialNumber: 'DEMO-PL01-2026',
    location: 'Plasma Sterilization Bay #01',
    status: 'READY',
    temperature: '50.0 °C',
    pressure: '0.45 mbar',
    lastPMDate: '2026-07-20',
    nextPMDate: '2026-08-20',
    lastCalibrationDate: '2026-06-18',
    nextCalibrationDate: '2026-09-18',
    installationDate: '2022-03-10',
    responsibleDept: 'CSSD Low-Temp Sterilization',
    riskClassification: 'Class IIb Hydrogen Peroxide Vapor Sterilizer',
    currentOperator: 'EMP-8042 (Sterilization Specialist)',
    lastUpdated: 'Aug 10, 2026 01:10 PM',
    relatedTraceabilityId: 'PL-2026-0810-001',
    description: 'Vaporized hydrogen peroxide low-temperature gas plasma sterilizer for heat and moisture-sensitive optical/lumened devices.'
  },
  {
    id: 'eq-3c',
    name: 'Hydrogen Peroxide Low-Temperature Sterilizer',
    equipmentId: 'PL-02',
    category: 'Low-Temperature / Plasma Sterilizers',
    manufacturer: 'ASP / Sterrad',
    model: 'Sterrad NX System',
    serialNumber: 'DEMO-PL02-2026',
    location: 'Plasma Sterilization Bay #02',
    status: 'IN STERILIZATION',
    temperature: '50.2 °C (SIMULATED)',
    pressure: '0.45 mbar (SIMULATED)',
    cycleNumber: 'PL-2026-0810-001',
    progress: 68,
    lastPMDate: '2026-07-10',
    nextPMDate: '2026-08-25',
    lastCalibrationDate: '2026-05-30',
    nextCalibrationDate: '2026-08-30',
    installationDate: '2023-01-15',
    responsibleDept: 'CSSD Low-Temp Sterilization',
    riskClassification: 'Class IIb Hydrogen Peroxide Vapor Sterilizer',
    currentOperator: 'EMP-8042 (Sterilization Specialist)',
    lastUpdated: 'Aug 10, 2026 01:12 PM',
    relatedTraceabilityId: 'PL-2026-0810-001',
    description: 'Compact vaporized hydrogen peroxide low-temperature sterilizer for urgent endoscopic instruments.'
  },
  {
    id: 'eq-4',
    name: 'Automated Washer Disinfector',
    equipmentId: 'WD-01',
    category: 'Washer / Disinfectors',
    manufacturer: 'Getinge',
    model: 'Aquadis 5 Washer Disinfector',
    serialNumber: 'DEMO-WD01-2026',
    location: 'Decontamination Bay',
    status: 'WASHING',
    temperature: '93.0 °C',
    cycleNumber: 'WASH-7041',
    progress: 60,
    lastPMDate: '2026-07-15',
    nextPMDate: '2026-08-25',
    lastCalibrationDate: '2026-06-10',
    nextCalibrationDate: '2026-09-10',
    installationDate: '2021-09-10',
    responsibleDept: 'CSSD Decontamination Ops',
    riskClassification: 'Class IIa Medical Washing Equipment',
    currentOperator: 'DEC-3029 (Decon Specialist)',
    lastUpdated: 'Aug 10, 2026 01:00 PM',
    relatedTraceabilityId: 'WASH-7041',
    description: 'Multi-stage thermal washer disinfector with automated enzymatic dosing arms.'
  },
  {
    id: 'eq-5',
    name: 'Automated Washer Disinfector',
    equipmentId: 'WD-02',
    category: 'Washer / Disinfectors',
    manufacturer: 'Steelco',
    model: 'DS 1000 Washer Disinfector',
    serialNumber: 'DEMO-WD02-2026',
    location: 'Decontamination Bay',
    status: 'READY',
    temperature: '24.5 °C',
    pressure: '1.00 BAR',
    lastPMDate: '2026-06-22',
    nextPMDate: '2026-08-22',
    lastCalibrationDate: '2026-05-20',
    nextCalibrationDate: '2026-08-22',
    installationDate: '2022-03-01',
    responsibleDept: 'CSSD Decontamination Ops',
    riskClassification: 'Class IIa Medical Washing Equipment',
    currentOperator: 'DEC-1044',
    lastUpdated: 'Aug 10, 2026 11:30 AM',
    relatedTraceabilityId: 'WASH-7038',
    description: 'High-throughput dual-chamber washer disinfector for surgical instruments.'
  },
  {
    id: 'eq-6',
    name: 'Rotary Heat Sealer',
    equipmentId: 'HS-01',
    category: 'Heat Sealers',
    manufacturer: 'Hawo',
    model: 'hm 850 DC-V Medical Sealer',
    serialNumber: 'DEMO-HS01-2026',
    location: 'Packaging Bay #01',
    status: 'READY',
    temperature: '180 °C',
    calibrationStatus: 'DUE SOON',
    lastPMDate: '2026-06-18',
    nextPMDate: '2026-08-18',
    lastCalibrationDate: '2026-05-18',
    nextCalibrationDate: '2026-08-18',
    installationDate: '2023-02-14',
    responsibleDept: 'CSSD Inspection & Packaging',
    riskClassification: 'Class I Packaging Seal Equipment',
    currentOperator: 'PKG-202',
    lastUpdated: 'Aug 10, 2026 10:15 AM',
    relatedTraceabilityId: 'PKG-2026-5158',
    description: 'Microprocessor-controlled rotary pouch heat sealer with integrated font printer.'
  },
  {
    id: 'eq-7',
    name: 'Ultrasonic Cleaner',
    equipmentId: 'UC-01',
    category: 'Ultrasonic Cleaners',
    manufacturer: 'Bandelin',
    model: 'Sonorex Digital 30L',
    serialNumber: 'DEMO-UC01-2026',
    location: 'Decontamination Bay',
    status: 'READY',
    frequency: '40 kHz',
    lastPerformanceCheck: 'PASS',
    lastPMDate: '2026-07-10',
    nextPMDate: '2026-10-10',
    installationDate: '2021-11-05',
    responsibleDept: 'CSSD Decontamination Ops',
    riskClassification: 'Class I Ultrasonic Cavitation Cleaner',
    currentOperator: 'DEC-3029',
    lastUpdated: 'Aug 10, 2026 09:45 AM',
    description: 'Digital 40kHz ultrasonic bath for delicate lumen & micro-instrument cleaning.'
  },
  {
    id: 'eq-8',
    name: 'Rapid BI Incubator / Reader',
    equipmentId: 'BI-02',
    category: 'BI Incubators / Readers',
    manufacturer: '3M',
    model: 'Attest 490 Auto-reader',
    serialNumber: 'DEMO-BI02-2026',
    location: 'Quality Assurance Lab',
    status: 'INCUBATING',
    biLot: 'BI-LOT-8820',
    remainingTime: '01h 12m',
    calibrationStatus: 'PASS',
    lastPMDate: '2026-07-01',
    nextPMDate: '2026-10-01',
    installationDate: '2022-07-20',
    responsibleDept: 'CSSD Quality Assurance',
    riskClassification: 'Class I Quality Incubator',
    currentOperator: 'QA Lead (EMP-9011)',
    lastUpdated: 'Aug 10, 2026 12:50 PM',
    description: '24-channel rapid fluorescence biological indicator incubator and optical reader.'
  },
  {
    id: 'eq-9',
    name: 'RO / Pure Water System',
    equipmentId: 'RO-01',
    category: 'RO / Water Systems',
    manufacturer: 'BWT Aqua',
    model: 'Pure Water RO-200',
    serialNumber: 'DEMO-RO01-2026',
    location: 'Utility Plant / CSSD Water Bay',
    status: 'OPERATIONAL',
    conductivity: '0.8 µS/cm',
    temperature: '22.0 °C',
    calibrationStatus: 'PASS',
    lastPMDate: '2026-06-30',
    nextPMDate: '2026-09-30',
    installationDate: '2020-04-10',
    responsibleDept: 'Hospital Biomedical Engineering',
    riskClassification: 'Class II Support Water Utility',
    currentOperator: 'ENG-104',
    lastUpdated: 'Aug 10, 2026 08:00 AM',
    description: 'Reverse osmosis water filtration system feeding autoclaves and washer disinfectors.'
  },
  {
    id: 'eq-10',
    name: 'Medical Drying Cabinet',
    equipmentId: 'DC-01',
    category: 'Other CSSD Equipment',
    manufacturer: 'Steelco',
    model: 'ED 200 Drying Cabinet',
    serialNumber: 'DEMO-DC01-2026',
    location: 'Inspection & Assembly Bay',
    status: 'READY',
    temperature: '60.0 °C',
    lastPMDate: '2026-05-10',
    nextPMDate: '2026-11-10',
    installationDate: '2021-02-18',
    responsibleDept: 'CSSD Assembly Unit',
    riskClassification: 'Class I Drying Equipment',
    currentOperator: 'Tech INS-502',
    lastUpdated: 'Aug 10, 2026 11:00 AM',
    description: 'HEPA-filtered medical drying cabinet for anesthesia tubes and lumens.'
  },
  {
    id: 'eq-11',
    name: 'Steam Sterilizer (Pre-Vacuum)',
    equipmentId: 'AUT-03',
    category: 'Steam Sterilizers',
    manufacturer: 'Getinge',
    model: 'HS66 Sterilizer',
    serialNumber: 'DEMO-AUT03-2026',
    location: 'Sterilization Bay #03',
    status: 'MAINTENANCE / OUT OF SERVICE',
    lastPMDate: '2026-08-10',
    nextPMDate: '2026-08-10',
    installationDate: '2019-11-12',
    responsibleDept: 'CSSD Sterilization Ops',
    riskClassification: 'Class IIb Critical Medical Equipment',
    currentOperator: 'ENG-104 (Biomed Tech)',
    lastUpdated: 'Aug 10, 2026 09:15 AM',
    description: 'Chamber door gasket replacement & annual pressure calibration in progress.'
  },
  {
    id: 'eq-12',
    name: 'Pass-Through Lock System',
    equipmentId: 'PTL-01',
    category: 'Other CSSD Equipment',
    manufacturer: 'Cleanroom Tech',
    model: 'Interlock Monitor',
    serialNumber: 'DEMO-PTL01-2026',
    location: 'Cleanroom Barrier Wall',
    status: 'READY',
    differentialPressure: '+25 Pa',
    lastPMDate: '2026-04-15',
    nextPMDate: '2026-10-15',
    installationDate: '2021-06-01',
    responsibleDept: 'CSSD Facilities',
    riskClassification: 'Class I Cleanroom Barrier',
    currentOperator: 'CSSD Supervisor',
    lastUpdated: 'Aug 10, 2026 07:30 AM',
    description: 'Differential positive pressure airlock between clean and sterile storage zones.'
  }
];

// PREVENTIVE MAINTENANCE SCHEDULE DATA
const INITIAL_PM_SCHEDULE: MaintenanceScheduleItem[] = [
  {
    id: 'pm-1',
    equipmentId: 'AUT-01',
    equipmentName: 'High Vacuum Steam Autoclave (AUT-01)',
    type: 'Preventive Maintenance',
    dueDate: '2026-08-28',
    assignedTechnician: 'ENG-104 (Getinge Certified)',
    status: 'Scheduled'
  },
  {
    id: 'pm-2',
    equipmentId: 'WD-02',
    equipmentName: 'Automated Washer Disinfector (WD-02)',
    type: 'Preventive Maintenance',
    dueDate: '2026-08-22',
    assignedTechnician: 'ENG-202 (Steelco Tech)',
    status: 'Due Soon'
  },
  {
    id: 'pm-3',
    equipmentId: 'HS-01',
    equipmentName: 'Rotary Heat Sealer (HS-01)',
    type: 'Calibration',
    dueDate: '2026-08-18',
    assignedTechnician: 'ENG-108 (Hawo Service Tech)',
    status: 'Due Soon'
  },
  {
    id: 'pm-4',
    equipmentId: 'ETO-01',
    equipmentName: 'ETO Gas Sterilizer (ETO-01)',
    type: 'Preventive Maintenance',
    dueDate: '2026-09-12',
    assignedTechnician: 'ENG-305 (3M Authorized)',
    status: 'Scheduled'
  }
];

// SERVICE RECORDS DATA
const INITIAL_SERVICE_RECORDS: ServiceRecord[] = [
  {
    id: 'srv-1',
    equipmentId: 'AUT-02',
    equipmentName: 'High Vacuum Steam Autoclave (AUT-02)',
    issue: 'Door gasket inspection required',
    reportedDate: '2026-08-07',
    reportedBy: 'Tech ST-301',
    status: 'CLOSED',
    actionTaken: 'Inspection completed and gasket condition verified.'
  },
  {
    id: 'srv-2',
    equipmentId: 'WD-01',
    equipmentName: 'Automated Washer Disinfector (WD-01)',
    issue: 'Detergent dosing alarm',
    reportedDate: '2026-08-05',
    reportedBy: 'DEC-3029',
    status: 'CLOSED',
    actionTaken: 'Dosing line inspected and recalibrated.'
  },
  {
    id: 'srv-3',
    equipmentId: 'HS-01',
    equipmentName: 'Rotary Heat Sealer (HS-01)',
    issue: 'Seal temperature variation',
    reportedDate: '2026-08-09',
    reportedBy: 'PKG-202',
    status: 'OPEN',
    actionTaken: 'Calibration review pending by Biomedical Engineering.'
  }
];

// AUDIT LOG EVENTS
const INITIAL_AUDIT_LOG: AuditEvent[] = [
  {
    id: 'aud-1',
    timestamp: '08/10/2026 12:20 PM',
    equipmentId: 'AUT-01',
    event: 'Cycle telemetry reviewed & verified',
    operator: 'EMP-8042 (Sterilization Specialist)'
  },
  {
    id: 'aud-2',
    timestamp: '08/10/2026 11:40 AM',
    equipmentId: 'WD-01',
    event: 'Daily equipment check completed',
    operator: 'DEC-3029 (Decon Specialist)'
  },
  {
    id: 'aud-3',
    timestamp: '08/10/2026 10:15 AM',
    equipmentId: 'HS-01',
    event: 'Temperature verification recorded (180 °C)',
    operator: 'PKG-202 (Packaging Tech)'
  },
  {
    id: 'aud-4',
    timestamp: '08/09/2026 04:30 PM',
    equipmentId: 'AUT-02',
    event: 'Preventive maintenance completed',
    operator: 'ENG-104 (Biomedical Technician)'
  }
];

export const EquipmentModule: React.FC<EquipmentModuleProps> = ({
  user,
  onBackToDashboard,
  onNavigateToTraceability
}) => {
  // State
  const [equipmentList, setEquipmentList] = useState<EquipmentRecord[]>(INITIAL_EQUIPMENT);
  const [pmSchedule, setPmSchedule] = useState<MaintenanceScheduleItem[]>(INITIAL_PM_SCHEDULE);
  const [serviceRecords, setServiceRecords] = useState<ServiceRecord[]>(INITIAL_SERVICE_RECORDS);
  const [auditLog, setAuditLog] = useState<AuditEvent[]>(INITIAL_AUDIT_LOG);

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchInput, setSearchInput] = useState<string>('');
  
  // Modal State
  const [selectedEquipment, setSelectedEquipment] = useState<EquipmentRecord | null>(null);
  const [activeModalAction, setActiveModalAction] = useState<string | null>(null);
  const [modalTitle, setModalTitle] = useState<string>('');
  const [modalContent, setModalContent] = useState<React.ReactNode>(null);

  // Daily Checklists state
  const [autoclaveChecklist, setAutoclaveChecklist] = useState({
    doorGasket: true,
    drainStrainer: true,
    printerDoc: true,
    waterSupply: true,
    safetyInterlock: true,
    bowieDickStatus: true,
    prevCycleDoc: true,
  });

  const [washerChecklist, setWasherChecklist] = useState({
    chamberCleanliness: true,
    sprayArms: true,
    detergentLevel: true,
    waterSupply: true,
    drainVerified: true,
    tempDisplayChecked: true,
  });

  const [sealerChecklist, setSealerChecklist] = useState({
    sealingTempVerified: true,
    sealWidthVerified: true,
    rollerConditionChecked: true,
    indicatorAlarmChecked: true,
  });

  const categories = [
    'All',
    'Steam Sterilizers',
    'ETO Sterilizers',
    'Washer / Disinfectors',
    'Ultrasonic Cleaners',
    'Heat Sealers',
    'BI Incubators / Readers',
    'RO / Water Systems',
    'Other CSSD Equipment'
  ];

  // Filtering
  const filteredEquipment = equipmentList.filter((item) => {
    if (selectedCategory !== 'All' && item.category !== selectedCategory) {
      return false;
    }
    if (!searchInput.trim()) return true;

    const query = searchInput.toLowerCase().trim();
    return (
      item.name.toLowerCase().includes(query) ||
      item.equipmentId.toLowerCase().includes(query) ||
      item.manufacturer.toLowerCase().includes(query) ||
      item.model.toLowerCase().includes(query) ||
      item.location.toLowerCase().includes(query) ||
      item.serialNumber.toLowerCase().includes(query)
    );
  });

  // Handler for Action Buttons
  const handleActionClick = (actionName: string) => {
    setModalTitle(`${actionName} (FRONTEND SIMULATION)`);
    
    if (actionName === '+ Add Equipment') {
      setModalContent(
        <div className="space-y-4 text-xs text-slate-300 font-sans">
          <p className="text-amber-400 font-semibold">Simulated Equipment Registration Form</p>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-slate-400 block mb-1">Equipment Name</label>
              <input type="text" placeholder="e.g. Plasma Low-Temp Sterilizer" className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-200" />
            </div>
            <div>
              <label className="text-slate-400 block mb-1">Equipment ID</label>
              <input type="text" placeholder="e.g. PLS-01" className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-200" />
            </div>
            <div>
              <label className="text-slate-400 block mb-1">Manufacturer</label>
              <input type="text" placeholder="e.g. Steris" className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-200" />
            </div>
            <div>
              <label className="text-slate-400 block mb-1">Location</label>
              <input type="text" placeholder="e.g. Sterilization Bay #04" className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-200" />
            </div>
          </div>
          <p className="text-[10px] text-slate-500 pt-2 border-t border-slate-800">
            SIMULATED FRONTEND DATA • Submitting this form simulates equipment entry without persisting backend database records.
          </p>
        </div>
      );
    } else {
      setModalContent(
        <div className="space-y-3 text-xs text-slate-300">
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-1">
            <p className="font-bold text-cyan-300">{actionName} Executed</p>
            <p className="text-slate-400 text-[11px]">
              Recorded by <strong className="text-slate-200">{user.name}</strong> ({user.employeeId}) on terminal <strong className="text-slate-200">Terminal #04</strong>.
            </p>
          </div>
          <p className="text-[10px] text-slate-500">
            SIMULATED FRONTEND DATA • No actual equipment machine state altered.
          </p>
        </div>
      );
    }

    setActiveModalAction(actionName);
  };

  const getStatusBadge = (status: EquipmentRecord['status']) => {
    switch (status) {
      case 'IN STERILIZATION':
      case 'WASHING':
      case 'AERATION':
      case 'INCUBATING':
      case 'IN USE':
        return (
          <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-[10px] font-mono font-bold flex items-center gap-1">
            <Activity className="w-3 h-3 text-cyan-400 animate-pulse" /> {status}
          </span>
        );
      case 'READY':
      case 'OPERATIONAL':
        return (
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-[10px] font-mono font-bold flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" /> {status}
          </span>
        );
      case 'MAINTENANCE / OUT OF SERVICE':
        return (
          <span className="px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-300 border border-rose-500/30 text-[10px] font-mono font-bold flex items-center gap-1">
            <AlertCircle className="w-3 h-3 text-rose-400" /> SERVICE REQUIRED
          </span>
        );
      case 'CALIBRATION DUE':
        return (
          <span className="px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 text-[10px] font-mono font-bold flex items-center gap-1">
            <AlertTriangle className="w-3 h-3 text-amber-400" /> CALIBRATION DUE
          </span>
        );
      default:
        return null;
    }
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
                id="equipment-back-dashboard-btn"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-300 text-xs font-medium transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Return to Dashboard
              </button>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
                <Wrench className="w-3.5 h-3.5 text-cyan-400" /> CSSD Equipment Management
              </span>

              {/* REQUIRED DEMO BADGE */}
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold">
                <Info className="w-3 h-3 text-amber-400" /> DEMO / FRONTEND SIMULATION
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
              CSSD Equipment <span className="text-cyan-400">Management & Monitoring Workstation</span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
              Equipment Status, Preventive Maintenance, Calibration & Service Management • Simulated real-time telemetry for Autoclaves, Washers, ETO, Heat Sealers & Incubators.
            </p>
          </div>

          {/* User / Workstation Station Info Card */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 shrink-0">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-cyan-400">
                <Building2 className="w-4 h-4 text-cyan-400" />
                <span>EQUIPMENT CONTROL WORKSTATION</span>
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
                <p className="text-[11px] text-slate-400 font-mono">ID: {user.employeeId || 'EMP-8042'} • {user.role || 'Sterilization Specialist'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* REQUIRED DISCLAIMER NOTICE */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl flex items-start gap-3 shadow-lg">
        <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs text-slate-300">
          <p className="font-semibold text-slate-200 flex items-center gap-2">
            <span>Equipment Safety & Simulation Disclaimer:</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
              SIMULATED TELEMETRY ONLY
            </span>
          </p>
          <p className="text-slate-400 leading-relaxed text-[11px]">
            All equipment telemetry and maintenance values shown in this module are simulated frontend data. They must NOT be represented as live machine data. Actual equipment operation, maintenance, calibration, qualification, safety testing and release must be performed only by authorized personnel according to hospital-approved SOPs, manufacturer's IFU, applicable standards, and equipment-specific requirements.
          </p>
        </div>
      </div>

      {/* 2. EQUIPMENT SUMMARY TILES (EXACT REQUIRED NUMBERS) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        
        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-slate-400 font-mono uppercase block font-medium">Total Equipment</span>
          <span className="text-xl font-extrabold font-mono text-slate-100 block">12 Units</span>
          <span className="text-[10px] text-slate-500 font-mono">CSSD Active Inventory</span>
        </div>

        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-slate-400 font-mono uppercase block font-medium">Operational</span>
          <span className="text-xl font-extrabold font-mono text-emerald-300 block">08 Units</span>
          <span className="text-[10px] text-emerald-400/80 font-mono">Passed Qualification</span>
        </div>

        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-slate-400 font-mono uppercase block font-medium">In Use</span>
          <span className="text-xl font-extrabold font-mono text-cyan-300 block">05 Units</span>
          <span className="text-[10px] text-cyan-400/80 font-mono">Active Processing</span>
        </div>

        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-slate-400 font-mono uppercase block font-medium">Ready</span>
          <span className="text-xl font-extrabold font-mono text-blue-300 block">03 Units</span>
          <span className="text-[10px] text-blue-400/80 font-mono">Idle & Standby</span>
        </div>

        <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-amber-400 font-mono uppercase block font-bold">Maintenance Due</span>
          <span className="text-xl font-extrabold font-mono text-amber-300 block">02</span>
          <span className="text-[10px] text-amber-400/80 font-mono">Within 14 Days</span>
        </div>

        <div className="p-4 bg-purple-500/10 border border-purple-500/30 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-purple-400 font-mono uppercase block font-bold">Calibration Due</span>
          <span className="text-xl font-extrabold font-mono text-purple-300 block">01</span>
          <span className="text-[10px] text-purple-400/80 font-mono">Hawo Heat Sealer</span>
        </div>

        <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-2xl space-y-1 shadow-lg col-span-2 sm:col-span-1">
          <span className="text-[10px] text-rose-400 font-mono uppercase block font-bold">Breakdown / Out</span>
          <span className="text-xl font-extrabold font-mono text-rose-300 block">01</span>
          <span className="text-[10px] text-rose-400/80 font-mono">AUT-03 Door Seal</span>
        </div>

      </div>

      {/* 3. EQUIPMENT CATEGORIES FILTER & SEARCH */}
      <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-3xl shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h2 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Filter className="w-4 h-4 text-cyan-400" /> Equipment Category Filter
            </h2>
            <p className="text-xs text-slate-400">
              Filter machinery by sterilization technique, washing systems, sealing stations, and pure water utilities
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-slate-400 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
              Showing {filteredEquipment.length} of {equipmentList.length} Units
            </span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-stretch gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              id="equipment-search-input"
              placeholder="Search equipment by ID (e.g. AUT-01), Name, Manufacturer (Getinge, Steelco), or Location..."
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
        </div>

        {/* Category Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-slate-800">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                id={`equipment-category-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                className={`
                  px-3 py-1.5 rounded-xl text-xs font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer
                  ${isSelected
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold'
                    : 'bg-slate-950/80 text-slate-400 hover:text-slate-200 border border-slate-800/80 hover:bg-slate-800/60'
                  }
                `}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. WORKSTATION ACTIONS BUTTON BAR */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-lg flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-300 font-mono">
          <Sliders className="w-4 h-4 text-cyan-400" />
          <span>Workstation Controls & Reporting</span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => handleActionClick('+ Add Equipment')}
            id="equipment-add-btn"
            className="px-3 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> + Add Equipment
          </button>

          <button
            type="button"
            onClick={() => handleActionClick('Record Maintenance')}
            id="equipment-record-pm-btn"
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <CalendarCheck className="w-3.5 h-3.5 text-emerald-400" /> Record Maintenance
          </button>

          <button
            type="button"
            onClick={() => handleActionClick('Record Calibration')}
            id="equipment-record-cal-btn"
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Gauge className="w-3.5 h-3.5 text-amber-400" /> Record Calibration
          </button>

          <button
            type="button"
            onClick={() => handleActionClick('Report Breakdown')}
            id="equipment-report-breakdown-btn"
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-rose-300 border border-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-rose-400" /> Report Breakdown
          </button>

          <button
            type="button"
            onClick={() => handleActionClick('Export Equipment Report')}
            id="equipment-export-report-btn"
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-cyan-400" /> Export Equipment Report
          </button>
        </div>
      </div>

      {/* 5. EQUIPMENT STATUS DASHBOARD GRID */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" /> CSSD Equipment Telemetry & Status Cards ({filteredEquipment.length})
          </h3>
          <span className="text-[11px] text-slate-500 font-mono">
            Click any equipment card for full specifications & daily verification logs
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredEquipment.map((eq) => (
            <div
              key={eq.id}
              onClick={() => setSelectedEquipment(eq)}
              id={`equipment-card-${eq.equipmentId.toLowerCase()}`}
              className="bg-slate-900/90 border border-slate-800 hover:border-cyan-500/50 rounded-3xl p-5 space-y-4 cursor-pointer transition-all hover:shadow-2xl relative group"
            >
              <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-[10px] font-mono font-extrabold">
                      {eq.equipmentId}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {eq.manufacturer}
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-100 text-sm group-hover:text-cyan-300 transition-colors">
                    {eq.name}
                  </h4>
                  <p className="text-[11px] text-slate-400 font-mono">Loc: {eq.location}</p>
                </div>

                {getStatusBadge(eq.status)}
              </div>

              {/* Specific Live Progress Bar if active */}
              {eq.progress !== undefined && (
                <div className="space-y-1.5 bg-slate-950 p-2.5 rounded-2xl border border-slate-800">
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="text-cyan-400 font-semibold">{eq.cycleNumber || 'Active Cycle'}</span>
                    <span className="text-slate-300 font-bold">{eq.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-500"
                      style={{ width: `${eq.progress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Telemetry Metrics Grid */}
              <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-slate-950/80 p-3 rounded-2xl border border-slate-800/80">
                {eq.temperature && (
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase">Temperature</span>
                    <span className="font-bold text-emerald-400 flex items-center gap-1">
                      <Thermometer className="w-3 h-3" /> {eq.temperature}
                    </span>
                  </div>
                )}

                {eq.pressure && (
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase">Pressure</span>
                    <span className="font-bold text-cyan-300 flex items-center gap-1">
                      <Gauge className="w-3 h-3" /> {eq.pressure}
                    </span>
                  </div>
                )}

                {eq.humidity && (
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase">Humidity</span>
                    <span className="font-bold text-blue-300 flex items-center gap-1">
                      <Droplets className="w-3 h-3" /> {eq.humidity}
                    </span>
                  </div>
                )}

                {eq.aerationTimeRemaining && (
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase">Aeration Time</span>
                    <span className="font-bold text-purple-300 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {eq.aerationTimeRemaining}
                    </span>
                  </div>
                )}

                {eq.frequency && (
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase">Ultrasonic Freq</span>
                    <span className="font-bold text-indigo-300">{eq.frequency}</span>
                  </div>
                )}

                {eq.biLot && (
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase">BI Lot</span>
                    <span className="font-bold text-rose-300">{eq.biLot}</span>
                  </div>
                )}

                {eq.remainingTime && (
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase">Incubation</span>
                    <span className="font-bold text-amber-300">{eq.remainingTime}</span>
                  </div>
                )}

                {eq.conductivity && (
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase">Conductivity</span>
                    <span className="font-bold text-teal-300">{eq.conductivity}</span>
                  </div>
                )}

                {eq.differentialPressure && (
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase">Diff Pressure</span>
                    <span className="font-bold text-emerald-300">{eq.differentialPressure}</span>
                  </div>
                )}

                {eq.lastBowieDick && (
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase">Bowie-Dick</span>
                    <span className="font-bold text-emerald-400">{eq.lastBowieDick}</span>
                  </div>
                )}

                <div>
                  <span className="text-[10px] text-slate-500 block uppercase">Next Maintenance</span>
                  <span className="font-semibold text-slate-300 text-[11px]">{eq.nextPMDate}</span>
                </div>
              </div>

              {/* ETO Warning notice if ETO-01 */}
              {eq.equipmentId === 'ETO-01' && (
                <div className="p-2.5 bg-purple-500/10 border border-purple-500/30 rounded-xl text-[10px] text-purple-200">
                  <span className="font-bold text-purple-300 block mb-0.5">ETO Safety Notice:</span>
                  Simulated monitoring data only. ETO machine operations require physical safety interlocks and authorized controls.
                </div>
              )}

              {/* Footer Click Prompt */}
              <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono pt-1">
                <span>Serial: {eq.serialNumber}</span>
                <span className="text-cyan-400 font-bold group-hover:underline">View Specs →</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6. DAILY EQUIPMENT CHECKLIST PANEL */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-cyan-400" /> Daily Equipment Verification Checklists
            </h3>
            <p className="text-xs text-slate-400">
              Interactive daily check verification for Autoclaves, Washer-Disinfectors, and Rotary Heat Sealers.
            </p>
          </div>

          <span className="text-[10px] font-mono text-amber-300 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
            Frontend Interactive Only
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* AUTOCLAVE CHECKLIST */}
          <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="font-bold text-xs text-cyan-300 font-mono flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-amber-400" /> Steam Autoclave (AUT-01)
              </span>
              <span className="text-[10px] text-emerald-400 font-mono font-bold">ALL VERIFIED</span>
            </div>

            <div className="space-y-2 text-xs text-slate-300">
              <label className="flex items-center gap-2 cursor-pointer hover:text-slate-100">
                <input
                  type="checkbox"
                  checked={autoclaveChecklist.doorGasket}
                  onChange={(e) => setAutoclaveChecklist({ ...autoclaveChecklist, doorGasket: e.target.checked })}
                  className="rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-cyan-500/20"
                />
                <span>Chamber door / gasket visually checked</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer hover:text-slate-100">
                <input
                  type="checkbox"
                  checked={autoclaveChecklist.drainStrainer}
                  onChange={(e) => setAutoclaveChecklist({ ...autoclaveChecklist, drainStrainer: e.target.checked })}
                  className="rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-cyan-500/20"
                />
                <span>Drain strainer checked & cleared</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer hover:text-slate-100">
                <input
                  type="checkbox"
                  checked={autoclaveChecklist.printerDoc}
                  onChange={(e) => setAutoclaveChecklist({ ...autoclaveChecklist, printerDoc: e.target.checked })}
                  className="rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-cyan-500/20"
                />
                <span>Printer / documentation system checked</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer hover:text-slate-100">
                <input
                  type="checkbox"
                  checked={autoclaveChecklist.waterSupply}
                  onChange={(e) => setAutoclaveChecklist({ ...autoclaveChecklist, waterSupply: e.target.checked })}
                  className="rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-cyan-500/20"
                />
                <span>Steam / RO water supply verified</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer hover:text-slate-100">
                <input
                  type="checkbox"
                  checked={autoclaveChecklist.safetyInterlock}
                  onChange={(e) => setAutoclaveChecklist({ ...autoclaveChecklist, safetyInterlock: e.target.checked })}
                  className="rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-cyan-500/20"
                />
                <span>Safety interlock indication verified</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer hover:text-slate-100">
                <input
                  type="checkbox"
                  checked={autoclaveChecklist.bowieDickStatus}
                  onChange={(e) => setAutoclaveChecklist({ ...autoclaveChecklist, bowieDickStatus: e.target.checked })}
                  className="rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-cyan-500/20"
                />
                <span>Bowie-Dick test status reviewed (PASS)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer hover:text-slate-100">
                <input
                  type="checkbox"
                  checked={autoclaveChecklist.prevCycleDoc}
                  onChange={(e) => setAutoclaveChecklist({ ...autoclaveChecklist, prevCycleDoc: e.target.checked })}
                  className="rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-cyan-500/20"
                />
                <span>Previous cycle documentation reviewed</span>
              </label>
            </div>
          </div>

          {/* WASHER DISINFECTOR CHECKLIST */}
          <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="font-bold text-xs text-teal-300 font-mono flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-teal-400" /> Washer Disinfector (WD-01)
              </span>
              <span className="text-[10px] text-emerald-400 font-mono font-bold">ALL VERIFIED</span>
            </div>

            <div className="space-y-2 text-xs text-slate-300">
              <label className="flex items-center gap-2 cursor-pointer hover:text-slate-100">
                <input
                  type="checkbox"
                  checked={washerChecklist.chamberCleanliness}
                  onChange={(e) => setWasherChecklist({ ...washerChecklist, chamberCleanliness: e.target.checked })}
                  className="rounded border-slate-700 bg-slate-900 text-teal-500 focus:ring-teal-500/20"
                />
                <span>Chamber cleanliness checked</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer hover:text-slate-100">
                <input
                  type="checkbox"
                  checked={washerChecklist.sprayArms}
                  onChange={(e) => setWasherChecklist({ ...washerChecklist, sprayArms: e.target.checked })}
                  className="rounded border-slate-700 bg-slate-900 text-teal-500 focus:ring-teal-500/20"
                />
                <span>Spray arms rotation checked</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer hover:text-slate-100">
                <input
                  type="checkbox"
                  checked={washerChecklist.detergentLevel}
                  onChange={(e) => setWasherChecklist({ ...washerChecklist, detergentLevel: e.target.checked })}
                  className="rounded border-slate-700 bg-slate-900 text-teal-500 focus:ring-teal-500/20"
                />
                <span>Enzymatic detergent level checked</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer hover:text-slate-100">
                <input
                  type="checkbox"
                  checked={washerChecklist.waterSupply}
                  onChange={(e) => setWasherChecklist({ ...washerChecklist, waterSupply: e.target.checked })}
                  className="rounded border-slate-700 bg-slate-900 text-teal-500 focus:ring-teal-500/20"
                />
                <span>Hot / cold water supply verified</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer hover:text-slate-100">
                <input
                  type="checkbox"
                  checked={washerChecklist.drainVerified}
                  onChange={(e) => setWasherChecklist({ ...washerChecklist, drainVerified: e.target.checked })}
                  className="rounded border-slate-700 bg-slate-900 text-teal-500 focus:ring-teal-500/20"
                />
                <span>Sump drain verified clear</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer hover:text-slate-100">
                <input
                  type="checkbox"
                  checked={washerChecklist.tempDisplayChecked}
                  onChange={(e) => setWasherChecklist({ ...washerChecklist, tempDisplayChecked: e.target.checked })}
                  className="rounded border-slate-700 bg-slate-900 text-teal-500 focus:ring-teal-500/20"
                />
                <span>Temperature display checked (93.0 °C peak)</span>
              </label>
            </div>
          </div>

          {/* HEAT SEALER CHECKLIST */}
          <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="font-bold text-xs text-indigo-300 font-mono flex items-center gap-1.5">
                <Package className="w-3.5 h-3.5 text-indigo-400" /> Rotary Heat Sealer (HS-01)
              </span>
              <span className="text-[10px] text-emerald-400 font-mono font-bold">ALL VERIFIED</span>
            </div>

            <div className="space-y-2 text-xs text-slate-300">
              <label className="flex items-center gap-2 cursor-pointer hover:text-slate-100">
                <input
                  type="checkbox"
                  checked={sealerChecklist.sealingTempVerified}
                  onChange={(e) => setSealerChecklist({ ...sealerChecklist, sealingTempVerified: e.target.checked })}
                  className="rounded border-slate-700 bg-slate-900 text-indigo-500 focus:ring-indigo-500/20"
                />
                <span>Sealing temperature verified (180 °C)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer hover:text-slate-100">
                <input
                  type="checkbox"
                  checked={sealerChecklist.sealWidthVerified}
                  onChange={(e) => setSealerChecklist({ ...sealerChecklist, sealWidthVerified: e.target.checked })}
                  className="rounded border-slate-700 bg-slate-900 text-indigo-500 focus:ring-indigo-500/20"
                />
                <span>Seal seam width verified (12mm)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer hover:text-slate-100">
                <input
                  type="checkbox"
                  checked={sealerChecklist.rollerConditionChecked}
                  onChange={(e) => setSealerChecklist({ ...sealerChecklist, rollerConditionChecked: e.target.checked })}
                  className="rounded border-slate-700 bg-slate-900 text-indigo-500 focus:ring-indigo-500/20"
                />
                <span>Pressure roller condition checked</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer hover:text-slate-100">
                <input
                  type="checkbox"
                  checked={sealerChecklist.indicatorAlarmChecked}
                  onChange={(e) => setSealerChecklist({ ...sealerChecklist, indicatorAlarmChecked: e.target.checked })}
                  className="rounded border-slate-700 bg-slate-900 text-indigo-500 focus:ring-indigo-500/20"
                />
                <span>Indicator / temperature alarm function checked</span>
              </label>
            </div>
          </div>

        </div>

        <p className="text-[11px] text-slate-500 italic pt-1 font-mono">
          Note: Checking simulated verification boxes does NOT perform a real equipment safety certification or override physical biomedical engineering protocols.
        </p>
      </div>

      {/* 7. PREVENTIVE MAINTENANCE & CALIBRATION PANELS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* PREVENTIVE MAINTENANCE SCHEDULE */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-cyan-400" /> Preventive Maintenance Schedule
            </h3>
            <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-full border border-cyan-500/30">
              4 Upcoming Tasks
            </span>
          </div>

          <div className="space-y-2.5">
            {pmSchedule.map((item) => (
              <div 
                key={item.id}
                className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-2xl flex items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-0.5">
                  <p className="font-bold text-slate-100">{item.equipmentName}</p>
                  <p className="text-[11px] text-slate-400 font-mono">
                    Type: <strong className="text-slate-300">{item.type}</strong> • Tech: <strong className="text-slate-300">{item.assignedTechnician}</strong>
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold block mb-1 ${
                    item.status === 'Due Soon' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                  }`}>
                    {item.status}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">Due: {item.dueDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CALIBRATION & QUALITY PANEL */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Gauge className="w-4 h-4 text-cyan-400" /> Calibration & Performance Qualification
            </h3>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/30">
              ISO 17025 Aligned
            </span>
          </div>

          <div className="space-y-2.5 text-xs">
            
            <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-100">AUT-01 • Temperature Calibration</p>
                <p className="text-[11px] text-slate-400 font-mono">Sensor calibration across 134°C sterilization band</p>
              </div>
              <div className="text-right font-mono">
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold text-[10px]">PASS</span>
                <p className="text-[10px] text-slate-400 mt-1">Next: 09/15/2026</p>
              </div>
            </div>

            <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-100">AUT-02 • Pressure Transducer Calibration</p>
                <p className="text-[11px] text-slate-400 font-mono">3.15 BAR pressure transducer linearity check</p>
              </div>
              <div className="text-right font-mono">
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold text-[10px]">PASS</span>
                <p className="text-[10px] text-slate-400 mt-1">Next: 09/20/2026</p>
              </div>
            </div>

            <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-2xl flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-100">HS-01 • Heat Sealer Temperature Verification</p>
                <p className="text-[11px] text-amber-200/80 font-mono">180 °C temperature sensor calibration review</p>
              </div>
              <div className="text-right font-mono">
                <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold text-[10px]">DUE SOON</span>
                <p className="text-[10px] text-amber-300 mt-1">Next: 08/18/2026</p>
              </div>
            </div>

            <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-100">WD-01 • Temperature Verification</p>
                <p className="text-[11px] text-slate-400 font-mono">Thermal disinfection 93.0°C hold sensor check</p>
              </div>
              <div className="text-right font-mono">
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold text-[10px]">PASS</span>
                <p className="text-[10px] text-slate-400 mt-1">Next: 09/10/2026</p>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* 8. BREAKDOWN / SERVICE LOG & EQUIPMENT ALERTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* SERVICE HISTORY LOG */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <FileText className="w-4 h-4 text-cyan-400" /> Service & Breakdown Log
            </h3>
            <span className="text-[10px] font-mono text-slate-400">
              3 Service Records
            </span>
          </div>

          <div className="space-y-3 text-xs">
            {serviceRecords.map((srv) => (
              <div key={srv.id} className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1.5">
                <div className="flex items-center justify-between font-mono">
                  <span className="font-bold text-slate-100">{srv.equipmentName}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    srv.status === 'OPEN' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  }`}>
                    {srv.status}
                  </span>
                </div>
                <p className="text-slate-300 font-medium">Issue: {srv.issue}</p>
                <p className="text-[11px] text-slate-400">Action: {srv.actionTaken}</p>
                <p className="text-[10px] text-slate-500 font-mono">
                  Reported: {srv.reportedDate} by {srv.reportedBy}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* EQUIPMENT ALERTS PANEL */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" /> Equipment Quality & Maintenance Alerts
            </h3>
            <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/30">
              4 Critical Alerts
            </span>
          </div>

          <div className="space-y-3 text-xs">
            
            <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-2xl space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-amber-300 font-mono text-[10px]">MAINTENANCE DUE SOON</span>
                <Clock className="w-3.5 h-3.5 text-amber-400" />
              </div>
              <p className="font-bold text-slate-100">Automated Washer Disinfector (WD-02)</p>
              <p className="text-[11px] text-amber-200/80 font-mono">Preventive maintenance due in 12 days (08/22/2026).</p>
            </div>

            <div className="p-3 bg-purple-500/10 border border-purple-500/30 rounded-2xl space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-purple-300 font-mono text-[10px]">CALIBRATION DUE SOON</span>
                <Gauge className="w-3.5 h-3.5 text-purple-400" />
              </div>
              <p className="font-bold text-slate-100">Rotary Heat Sealer (HS-01)</p>
              <p className="text-[11px] text-purple-200/80 font-mono">Temperature calibration due 08/18/2026.</p>
            </div>

            <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-2xl space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-rose-300 font-mono text-[10px]">SERVICE REQUIRED</span>
                <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
              </div>
              <p className="font-bold text-slate-100">Rotary Heat Sealer (HS-01)</p>
              <p className="text-[11px] text-rose-200/80 font-mono">Seal temperature variation under investigation by Biomedical Eng.</p>
            </div>

            <div className="p-3 bg-purple-500/10 border border-purple-500/30 rounded-2xl space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-purple-300 font-mono text-[10px]">ETO SAFETY NOTICE</span>
                <Wind className="w-3.5 h-3.5 text-purple-400" />
              </div>
              <p className="font-bold text-slate-100">ETO Sterilizer (ETO-01)</p>
              <p className="text-[11px] text-purple-200/80 font-mono">Simulated telemetry only. Actual ETO operation must follow validated hospital SOP, manufacturer's IFU, safety requirements, and authorized controls.</p>
            </div>

          </div>
        </div>

      </div>

      {/* 9. EQUIPMENT UTILIZATION & AUDIT LOG GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* UTILIZATION PANEL */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <BarChart2 className="w-4 h-4 text-cyan-400" /> Equipment Utilization
              </h3>
              <p className="text-xs text-slate-400">Duty cycle and load capacity throughput percentage</p>
            </div>
            <span className="text-[10px] font-mono text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/30">
              DEMO / SIMULATED UTILIZATION DATA
            </span>
          </div>

          <div className="space-y-3 text-xs font-mono">
            
            <div className="space-y-1">
              <div className="flex items-center justify-between text-slate-300">
                <span>AUT-01 (Steam Sterilizer #01)</span>
                <span className="font-bold text-cyan-400">78%</span>
              </div>
              <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                <div className="h-full bg-cyan-500 rounded-full" style={{ width: '78%' }} />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-slate-300">
                <span>AUT-02 (Steam Sterilizer #02)</span>
                <span className="font-bold text-cyan-400">62%</span>
              </div>
              <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                <div className="h-full bg-cyan-500 rounded-full" style={{ width: '62%' }} />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-slate-300">
                <span>WD-01 (Washer Disinfector #01)</span>
                <span className="font-bold text-teal-400">71%</span>
              </div>
              <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                <div className="h-full bg-teal-500 rounded-full" style={{ width: '71%' }} />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-slate-300">
                <span>ETO-01 (ETO Gas Sterilizer)</span>
                <span className="font-bold text-purple-400">35%</span>
              </div>
              <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                <div className="h-full bg-purple-500 rounded-full" style={{ width: '35%' }} />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-slate-300">
                <span>HS-01 (Rotary Heat Sealer)</span>
                <span className="font-bold text-indigo-400">48%</span>
              </div>
              <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                <div className="h-full bg-indigo-500 rounded-full" style={{ width: '48%' }} />
              </div>
            </div>

          </div>
        </div>

        {/* AUDIT LOG EVENTS */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Clock className="w-4 h-4 text-cyan-400" /> Equipment Audit Log
            </h3>
            <span className="text-[10px] font-mono text-slate-400">
              Recent Verification Events
            </span>
          </div>

          <div className="space-y-2.5 text-xs font-mono">
            {auditLog.map((aud) => (
              <div key={aud.id} className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-0.5">
                <div className="flex items-center justify-between text-slate-400 text-[10px]">
                  <span>{aud.timestamp}</span>
                  <span className="text-cyan-400 font-bold">{aud.equipmentId}</span>
                </div>
                <p className="font-bold text-slate-200">{aud.event}</p>
                <p className="text-[10px] text-slate-500">Operator: {aud.operator}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 10. EQUIPMENT SPECIFICATIONS & DETAIL MODAL */}
      {selectedEquipment && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 space-y-5 max-h-[90vh] overflow-y-auto shadow-2xl relative animate-scale-up">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-[10px] font-mono font-bold">
                    Equipment ID: {selectedEquipment.equipmentId}
                  </span>
                  {getStatusBadge(selectedEquipment.status)}
                </div>
                <h2 className="text-xl font-extrabold text-slate-100">{selectedEquipment.name}</h2>
                <p className="text-xs text-slate-400">Manufacturer: <strong className="text-slate-200">{selectedEquipment.manufacturer}</strong> • Model: <strong className="text-slate-200">{selectedEquipment.model}</strong></p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedEquipment(null)}
                className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Description */}
            <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-2xl text-xs text-slate-300 space-y-1">
              <span className="text-[10px] text-slate-500 font-mono uppercase block font-semibold">Description & Purpose</span>
              <p>{selectedEquipment.description}</p>
            </div>

            {/* Specifications Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-mono">
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl space-y-1">
                <span className="text-[10px] text-slate-500 uppercase block">Serial Number</span>
                <span className="font-bold text-slate-200 text-[11px]">{selectedEquipment.serialNumber}</span>
              </div>

              <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl space-y-1">
                <span className="text-[10px] text-slate-500 uppercase block">Location</span>
                <span className="font-bold text-cyan-300 text-[11px]">{selectedEquipment.location}</span>
              </div>

              <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl space-y-1">
                <span className="text-[10px] text-slate-500 uppercase block">Installation Date</span>
                <span className="font-bold text-slate-300 text-[11px]">{selectedEquipment.installationDate}</span>
              </div>

              <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl space-y-1">
                <span className="text-[10px] text-slate-500 uppercase block">Last Maintenance</span>
                <span className="font-bold text-slate-300 text-[11px]">{selectedEquipment.lastPMDate}</span>
              </div>

              <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl space-y-1">
                <span className="text-[10px] text-slate-500 uppercase block">Next Maintenance</span>
                <span className="font-bold text-amber-300 text-[11px]">{selectedEquipment.nextPMDate}</span>
              </div>

              <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl space-y-1">
                <span className="text-[10px] text-slate-500 uppercase block">Calibration Status</span>
                <span className="font-bold text-emerald-400 text-[11px]">{selectedEquipment.calibrationStatus || 'PASS'}</span>
              </div>

              <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl space-y-1">
                <span className="text-[10px] text-slate-500 uppercase block">Risk Classification</span>
                <span className="font-bold text-slate-300 text-[10px]">{selectedEquipment.riskClassification}</span>
              </div>

              <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl space-y-1">
                <span className="text-[10px] text-slate-500 uppercase block">Responsible Dept</span>
                <span className="font-bold text-slate-300 text-[10px]">{selectedEquipment.responsibleDept}</span>
              </div>

              <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl space-y-1">
                <span className="text-[10px] text-slate-500 uppercase block">Current Operator</span>
                <span className="font-bold text-slate-300 text-[10px]">{selectedEquipment.currentOperator}</span>
              </div>
            </div>

            {/* Traceability Link Button if available */}
            {selectedEquipment.relatedTraceabilityId && (
              <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-2xl flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                    <QrCode className="w-4 h-4 text-cyan-400" /> Equipment Traceability Link
                  </p>
                  <p className="text-[11px] text-slate-400 font-mono">
                    Associated Record: <strong className="text-slate-200">{selectedEquipment.relatedTraceabilityId}</strong>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const refId = selectedEquipment.relatedTraceabilityId;
                    setSelectedEquipment(null);
                    onNavigateToTraceability(refId);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  View Related Traceability →
                </button>
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setSelectedEquipment(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono transition-colors"
              >
                Close Window
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 11. ACTION MODAL (FRONTEND SIMULATION) */}
      {activeModalAction && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl relative animate-scale-up">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-100 font-mono">{modalTitle}</h3>
              <button
                type="button"
                onClick={() => setActiveModalAction(null)}
                className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>{modalContent}</div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setActiveModalAction(null)}
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs font-mono transition-colors cursor-pointer"
              >
                Acknowledge & Close
              </button>
            </div>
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
