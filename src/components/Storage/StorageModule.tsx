import React, { useState } from 'react';
import { 
  Warehouse, 
  Package, 
  ShieldAlert, 
  Clock, 
  ArrowLeft, 
  Tag, 
  AlertTriangle, 
  Check, 
  X, 
  Search, 
  FileSpreadsheet, 
  Info, 
  ChevronRight, 
  Activity, 
  Eye, 
  Box, 
  CheckCircle2, 
  AlertCircle, 
  Thermometer, 
  Droplets, 
  Lock, 
  Calendar, 
  MapPin, 
  Send, 
  AlertOctagon, 
  Filter, 
  RefreshCw,
  ShieldCheck,
  CheckSquare,
  Square,
  QrCode,
  Layers,
  Sparkles,
  Flame,
  Wind
} from 'lucide-react';
import { User, ReceivedItem } from '../../types';
import { CreatorMark } from '../Common/CreatorMark';

interface StorageModuleProps {
  user: User;
  onBackToDashboard: () => void;
  receivingQueue?: ReceivedItem[];
  onUpdateQueue?: (queue: ReceivedItem[]) => void;
}

export interface StorageLogEntry {
  id: string;
  timestamp: string;
  packageId: string;
  setName: string;
  action: 'Received into Storage' | 'Moved Location' | 'Placed on Hold' | 'Released from Hold' | 'Marked Ready for Issue';
  location: string;
  operator: string;
  sterilizationMethod: string;
  loadId: string;
  status: string;
}

interface StorageLocationItem {
  code: string;
  name: string;
  description: string;
  capacity: number;
  occupied: number;
  type: 'General' | 'OT Priority' | 'Emergency' | 'ETO Storage' | 'Quarantine';
  status: 'Optimal' | 'Near Capacity' | 'Quarantine Restricted';
  temperatureRange: string;
}

// Demo Storage Locations
const STORAGE_LOCATIONS: StorageLocationItem[] = [
  {
    code: 'SS-01',
    name: 'Sterile Rack A',
    description: 'General Surgical Trays & Ortho Sets',
    capacity: 250,
    occupied: 184,
    type: 'General',
    status: 'Optimal',
    temperatureRange: '18 - 22 °C'
  },
  {
    code: 'SS-02',
    name: 'Sterile Rack B',
    description: 'Laparoscopy, Neuro & General Soft Packs',
    capacity: 200,
    occupied: 152,
    type: 'General',
    status: 'Optimal',
    temperatureRange: '18 - 22 °C'
  },
  {
    code: 'SS-03',
    name: 'OT Priority Shelf',
    description: 'Fast-turnaround Major Surgical Kits for OT 1-6',
    capacity: 100,
    occupied: 88,
    type: 'OT Priority',
    status: 'Near Capacity',
    temperatureRange: '18 - 22 °C'
  },
  {
    code: 'SS-04',
    name: 'Emergency Shelf',
    description: 'Trauma, Resuscitation & ER Immediate Use Packs',
    capacity: 80,
    occupied: 42,
    type: 'Emergency',
    status: 'Optimal',
    temperatureRange: '18 - 22 °C'
  },
  {
    code: 'SS-05',
    name: 'ETO Sterile Storage',
    description: 'Aerated & Degassed ETO Optics & Endoscopes',
    capacity: 120,
    occupied: 65,
    type: 'ETO Storage',
    status: 'Optimal',
    temperatureRange: '18 - 22 °C'
  },
  {
    code: 'SS-06',
    name: 'Quarantine / Hold',
    description: 'Isolated Holding Rack for Compromised or Pending Packs',
    capacity: 50,
    occupied: 8,
    type: 'Quarantine',
    status: 'Quarantine Restricted',
    temperatureRange: '18 - 22 °C'
  }
];

// Initial Demo Packages in Storage Queue
const INITIAL_STORAGE_PACKAGES: ReceivedItem[] = [
  {
    id: 'rcv-str-201',
    referenceId: 'RCV-2026-9040',
    department: 'Emergency / Trauma',
    trayName: 'Trauma Requisition Set',
    quantity: 1,
    priority: 'STAT',
    receivedFrom: 'Dr. Vance (ER Bay 2)',
    receivedBy: 'Tech RCV-101',
    timestamp: '07:15 AM',
    trayId: 'TRAY-EMG-401',
    barcode: 'BC-EMG-4019',
    conditions: ['Intact'],
    remarks: 'High turnover trauma set. Steam sterilized load ST-2026-0809-004.',
    status: 'Released to Sterile Storage',
    sterilizationDetails: {
      loadId: 'ST-2026-0809-004',
      sterilizerId: 'Steam Autoclave #01',
      cycleName: '134°C Porous Load 4 Min',
      sterilizationTime: '08:20 AM',
      operator: 'Tech STR-102',
      releaseReviewer: 'Tech STR-102',
      physicalChecksPassed: true,
      chemicalIndicatorPassed: true,
      biologicalIndicatorPassed: true,
      decision: 'RELEASED TO STERILE STORAGE'
    },
    packagingDetails: {
      packageId: 'PKG-2026-5158',
      packagingMethod: 'Nonwoven Wrap / CSR Wrap',
      operator: 'Tech PKG-201',
      packagingTime: '07:45 AM',
      packagingMaterial: 'Double CSR Nonwoven Wrap 60g',
      lotBatchNumber: 'LOT-CSR-2026-09',
      expiryDate: '2026-08-13', // Expiring in 3 days for demo
      externalIndicator: { present: true, type: 'Class 1 Autoclave Tape', lotNumber: 'EXT-ST-01', status: 'PASS - Turn Dark Green' },
      internalIndicator: { present: true, type: 'Class 5 Integrating Indicator', lotNumber: 'INT-ST-05', status: 'PASS' },
      sealIntegrityPassed: true,
      decision: 'PASS — READY FOR STERILIZATION'
    }
  },
  {
    id: 'rcv-str-202',
    referenceId: 'RCV-2026-9042',
    department: 'Orthopedics',
    trayName: 'Major Hip Reconstruction Set A',
    quantity: 1,
    priority: 'Urgent',
    receivedFrom: 'Nurse Sarah (OR-02)',
    receivedBy: 'Tech RCV-102',
    timestamp: '08:00 AM',
    trayId: 'TRAY-ORT-802',
    barcode: 'BC-ORT-8022',
    conditions: ['Intact'],
    remarks: 'Heavy orthopedic tray with implants. Steam sterilized.',
    status: 'In Sterile Storage',
    sterilizationDetails: {
      loadId: 'ST-2026-0809-005',
      sterilizerId: 'Steam Autoclave #02',
      cycleName: '134°C Heavy Instrument Load 5 Min',
      sterilizationTime: '09:10 AM',
      operator: 'Tech STR-102',
      releaseReviewer: 'Tech STR-102',
      physicalChecksPassed: true,
      chemicalIndicatorPassed: true,
      biologicalIndicatorPassed: true,
      decision: 'RELEASED TO STERILE STORAGE'
    },
    packagingDetails: {
      packageId: 'PKG-2026-5160',
      packagingMethod: 'Rigid Sterilization Container',
      operator: 'Tech PKG-202',
      packagingTime: '08:30 AM',
      packagingMaterial: 'Aluminum Rigid Container with HEPA Filter',
      lotBatchNumber: 'LOT-RGD-2026-12',
      expiryDate: '2026-08-17', // Expiring in 7 days
      externalIndicator: { present: true, type: 'Container Lock Indicator', lotNumber: 'EXT-LCK-02', status: 'PASS' },
      internalIndicator: { present: true, type: 'Class 6 Emulating Indicator', lotNumber: 'INT-ST-06', status: 'PASS' },
      sealIntegrityPassed: true,
      decision: 'PASS — READY FOR STERILIZATION'
    },
    storageDetails: {
      storageRefId: 'STR-2026-3010',
      locationCode: 'SS-01',
      locationName: 'Sterile Rack A',
      receivedBy: 'Tech STR-104',
      storageTimestamp: '09:40 AM',
      packageIntegrityPassed: true,
      labelReadablePassed: true,
      sterilizationReleaseVerified: true,
      ciVerified: true,
      biVerified: true,
      status: 'In Sterile Storage',
      notes: 'Placed on Shelf A2.'
    }
  },
  {
    id: 'rcv-str-203',
    referenceId: 'RCV-2026-9050',
    department: 'Gastroenterology',
    trayName: 'Flexible Video Colonoscope Set',
    quantity: 1,
    priority: 'STAT',
    receivedFrom: 'Nurse Clara (Endoscopy)',
    receivedBy: 'Tech RCV-104',
    timestamp: '08:30 AM',
    trayId: 'TRAY-ENDO-102',
    barcode: 'BC-ENDO-1029',
    conditions: ['Intact', 'Heat Sensitive'],
    remarks: 'Flexible optic lumen. ETO sterilized with 12h aeration.',
    status: 'In Sterile Storage',
    etoDetails: {
      loadId: 'ETO-2026-0809-002',
      chamberId: 'ETO-01 (3M Steri-Vac)',
      cycleName: '100% EO 55°C Standard Cycle',
      temperature: '55.0 °C',
      humidity: '55.0 % RH',
      etoConcentration: '735.0 mg/L',
      exposureTimeMinutes: 120,
      aerationTimeHours: 12,
      sterilizationTime: '06:30 PM',
      operator: 'Tech ETO-201',
      releaseReviewer: 'Tech ETO-201',
      physicalChecksPassed: true,
      chemicalIndicatorPassed: true,
      biologicalIndicatorPassed: true,
      aerationCompleted: true,
      decision: 'RELEASED TO STERILE STORAGE'
    },
    packagingDetails: {
      packageId: 'PKG-2026-5170',
      packagingMethod: 'Sterilization Pouch',
      operator: 'Tech PKG-102',
      packagingTime: '09:55 AM',
      packagingMaterial: 'Tyvek / Polyolefin Peel Pouch',
      lotBatchNumber: 'TYV-2026-8801',
      expiryDate: '2027-08-09',
      externalIndicator: { present: true, type: 'Class 1 ETO Indicator Strip', lotNumber: 'EXT-ETO-01', status: 'PASS' },
      internalIndicator: { present: true, type: 'Class 4 ETO Internal Strip', lotNumber: 'INT-ETO-05', status: 'PASS' },
      sealIntegrityPassed: true,
      decision: 'PASS — READY FOR STERILIZATION'
    },
    storageDetails: {
      storageRefId: 'STR-2026-3011',
      locationCode: 'SS-05',
      locationName: 'ETO Sterile Storage',
      receivedBy: 'Tech STR-104',
      storageTimestamp: '07:00 AM',
      packageIntegrityPassed: true,
      labelReadablePassed: true,
      sterilizationReleaseVerified: true,
      ciVerified: true,
      biVerified: true,
      status: 'In Sterile Storage',
      notes: 'Stored in ETO dedicated climate cabinet.'
    }
  },
  {
    id: 'rcv-str-204',
    referenceId: 'RCV-2026-9055',
    department: 'General Surgery',
    trayName: 'Laparoscopic Appendectomy Instrument Set',
    quantity: 1,
    priority: 'Routine',
    receivedFrom: 'Nurse Joan (OR-04)',
    receivedBy: 'Tech RCV-101',
    timestamp: '09:15 AM',
    trayId: 'TRAY-LAP-301',
    barcode: 'BC-LAP-3011',
    conditions: ['Intact'],
    remarks: 'Ready for OT distribution.',
    status: 'Ready for Issue',
    sterilizationDetails: {
      loadId: 'ST-2026-0809-006',
      sterilizerId: 'Steam Autoclave #01',
      cycleName: '134°C Porous Load 4 Min',
      sterilizationTime: '10:15 AM',
      operator: 'Tech STR-102',
      releaseReviewer: 'Tech STR-102',
      physicalChecksPassed: true,
      chemicalIndicatorPassed: true,
      biologicalIndicatorPassed: true,
      decision: 'RELEASED TO STERILE STORAGE'
    },
    packagingDetails: {
      packageId: 'PKG-2026-5182',
      packagingMethod: 'Nonwoven Wrap / CSR Wrap',
      operator: 'Tech PKG-201',
      packagingTime: '09:40 AM',
      packagingMaterial: 'Double CSR Nonwoven Wrap',
      lotBatchNumber: 'LOT-CSR-2026-10',
      expiryDate: '2027-02-10',
      externalIndicator: { present: true, type: 'Class 1 Autoclave Tape', lotNumber: 'EXT-ST-02', status: 'PASS' },
      internalIndicator: { present: true, type: 'Class 5 Integrating Indicator', lotNumber: 'INT-ST-06', status: 'PASS' },
      sealIntegrityPassed: true,
      decision: 'PASS — READY FOR STERILIZATION'
    },
    storageDetails: {
      storageRefId: 'STR-2026-3015',
      locationCode: 'SS-03',
      locationName: 'OT Priority Shelf',
      receivedBy: 'Tech STR-104',
      storageTimestamp: '10:45 AM',
      packageIntegrityPassed: true,
      labelReadablePassed: true,
      sterilizationReleaseVerified: true,
      ciVerified: true,
      biVerified: true,
      status: 'Ready for Issue',
      notes: 'Staged on OT Dispatch Shelf 3B.'
    }
  },
  {
    id: 'rcv-str-205',
    referenceId: 'RCV-2026-9058',
    department: 'Cardiovascular',
    trayName: 'Vascular Bypass Micro Instrument Set',
    quantity: 1,
    priority: 'Urgent',
    receivedFrom: 'Nurse Helen (CVOR-1)',
    receivedBy: 'Tech RCV-103',
    timestamp: '10:00 AM',
    trayId: 'TRAY-VAS-109',
    barcode: 'BC-VAS-1090',
    conditions: ['Corner Tear Noted on Outer Wrap'],
    remarks: 'Corner tear detected during storage inspection. Transferred to Quarantine.',
    status: 'In Storage Quarantine / Hold',
    sterilizationDetails: {
      loadId: 'ST-2026-0809-003',
      sterilizerId: 'Steam Autoclave #02',
      cycleName: '134°C Porous Load 4 Min',
      sterilizationTime: '07:30 AM',
      operator: 'Tech STR-102',
      releaseReviewer: 'Tech STR-102',
      physicalChecksPassed: true,
      chemicalIndicatorPassed: true,
      biologicalIndicatorPassed: true,
      decision: 'RELEASED TO STERILE STORAGE'
    },
    packagingDetails: {
      packageId: 'PKG-2026-5145',
      packagingMethod: 'Nonwoven Wrap / CSR Wrap',
      operator: 'Tech PKG-202',
      packagingTime: '06:50 AM',
      packagingMaterial: 'Single CSR Wrap',
      lotBatchNumber: 'LOT-CSR-2026-08',
      expiryDate: '2026-08-11',
      externalIndicator: { present: true, type: 'Class 1 Autoclave Tape', lotNumber: 'EXT-ST-01', status: 'PASS' },
      internalIndicator: { present: true, type: 'Class 5 Integrating Indicator', lotNumber: 'INT-ST-04', status: 'PASS' },
      sealIntegrityPassed: false,
      decision: 'PASS — READY FOR STERILIZATION'
    },
    storageDetails: {
      storageRefId: 'STR-2026-3020',
      locationCode: 'SS-06',
      locationName: 'Quarantine / Hold',
      receivedBy: 'Tech STR-104',
      storageTimestamp: '11:15 AM',
      packageIntegrityPassed: false,
      labelReadablePassed: true,
      sterilizationReleaseVerified: true,
      ciVerified: true,
      biVerified: true,
      status: 'In Storage Quarantine / Hold',
      quarantineReason: 'Package damage (Corner tear on outer CSR wrap)',
      notes: 'Outer wrapper compromised during transport. Placed in Quarantine Rack SS-06 for repackaging.'
    }
  }
];

export const StorageModule: React.FC<StorageModuleProps> = ({
  user,
  onBackToDashboard,
  receivingQueue: propsQueue,
  onUpdateQueue
}) => {
  // Queue state
  const [localQueue, setLocalQueue] = useState<ReceivedItem[]>(INITIAL_STORAGE_PACKAGES);
  const queue = propsQueue || localQueue;

  const updateQueueState = (newQueue: ReceivedItem[]) => {
    if (onUpdateQueue) {
      onUpdateQueue(newQueue);
    } else {
      setLocalQueue(newQueue);
    }
  };

  // Filter queue for items relevant to Storage:
  // - Released to Sterile Storage
  // - In Sterile Storage
  // - Ready for Issue
  // - In Storage Quarantine / Hold
  const storagePackages = queue.filter(item => 
    item.status === 'Released to Sterile Storage' ||
    item.status === 'In Sterile Storage' ||
    item.status === 'Ready for Issue' ||
    item.status === 'In Storage Quarantine / Hold' ||
    (item.sterilizationDetails?.decision === 'RELEASED TO STERILE STORAGE') ||
    (item.etoDetails?.decision === 'RELEASED TO STERILE STORAGE')
  );

  // Active Tab
  const [activeTab, setActiveTab] = useState<'queue' | 'receive' | 'locations' | 'expiry' | 'quarantine' | 'logs'>('queue');

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL'); // ALL, Released, Stored, Ready, Quarantine, Steam, ETO

  // Selected package for details modal
  const [selectedItemForView, setSelectedItemForView] = useState<ReceivedItem | null>(null);

  // Receive into Storage Workflow State
  const [selectedItemToReceive, setSelectedItemToReceive] = useState<ReceivedItem | null>(null);
  const [targetLocationCode, setTargetLocationCode] = useState<string>('SS-01');
  const [receiveChecklist, setReceiveChecklist] = useState({
    packageIdVerified: true,
    sterilizationReleaseVerified: true,
    chemicalIndicatorVerified: true,
    biologicalIndicatorVerified: true,
    packageIntegrityIntact: true,
    labelReadable: true,
    correctSetIdentified: true,
    correctLocationSelected: true,
    storageRecordCompleted: true
  });
  const [receiveNotes, setReceiveNotes] = useState<string>('');
  const [storageSuccessMessage, setStorageSuccessMessage] = useState<string | null>(null);

  // Location Move State
  const [showMoveModal, setShowMoveModal] = useState<boolean>(false);
  const [itemToMove, setItemToMove] = useState<ReceivedItem | null>(null);
  const [newLocationCode, setNewLocationCode] = useState<string>('SS-02');

  // Quarantine / Hold Modal State
  const [showQuarantineModal, setShowQuarantineModal] = useState<boolean>(false);
  const [itemToQuarantine, setItemToQuarantine] = useState<ReceivedItem | null>(null);
  const [quarantineReasonCategory, setQuarantineReasonCategory] = useState<string>('Package damage');
  const [quarantineNotesInput, setQuarantineNotesInput] = useState<string>('');

  // Activity Log State
  const [storageLogs, setStorageLogs] = useState<StorageLogEntry[]>([
    {
      id: 'slog-01',
      timestamp: '09:40 AM',
      packageId: 'PKG-2026-5160',
      setName: 'Major Hip Reconstruction Set A',
      action: 'Received into Storage',
      location: 'SS-01 (Sterile Rack A)',
      operator: user.name,
      sterilizationMethod: 'Steam Autoclave',
      loadId: 'ST-2026-0809-005',
      status: 'In Sterile Storage'
    },
    {
      id: 'slog-02',
      timestamp: '07:00 AM',
      packageId: 'PKG-2026-5170',
      setName: 'Flexible Video Colonoscope Set',
      action: 'Received into Storage',
      location: 'SS-05 (ETO Sterile Storage)',
      operator: user.name,
      sterilizationMethod: 'ETO Gas',
      loadId: 'ETO-2026-0809-002',
      status: 'In Sterile Storage'
    },
    {
      id: 'slog-03',
      timestamp: '10:45 AM',
      packageId: 'PKG-2026-5182',
      setName: 'Laparoscopic Appendectomy Instrument Set',
      action: 'Marked Ready for Issue',
      location: 'SS-03 (OT Priority Shelf)',
      operator: user.name,
      sterilizationMethod: 'Steam Autoclave',
      loadId: 'ST-2026-0809-006',
      status: 'Ready for Issue'
    },
    {
      id: 'slog-04',
      timestamp: '11:15 AM',
      packageId: 'PKG-2026-5145',
      setName: 'Vascular Bypass Micro Instrument Set',
      action: 'Placed on Hold',
      location: 'SS-06 (Quarantine / Hold)',
      operator: user.name,
      sterilizationMethod: 'Steam Autoclave',
      loadId: 'ST-2026-0809-003',
      status: 'In Storage Quarantine / Hold'
    }
  ]);

  const allReceiveChecksPassed = Object.values(receiveChecklist).every(v => v);

  const toggleReceiveCheck = (key: keyof typeof receiveChecklist) => {
    setReceiveChecklist(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Helper to get location object
  const getLocationByCode = (code: string) => STORAGE_LOCATIONS.find(l => l.code === code) || STORAGE_LOCATIONS[0];

  // Helper to determine expiry status
  const getExpiryStatus = (expiryDateStr?: string) => {
    if (!expiryDateStr) return { status: 'No Immediate Expiry Concern', daysLeft: 999, badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' };
    const today = new Date('2026-08-10');
    const exp = new Date(expiryDateStr);
    const diffTime = exp.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays <= 3) {
      return { status: 'Expiring Within 3 Days', daysLeft: diffDays, badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse' };
    } else if (diffDays <= 7) {
      return { status: 'Expiring Within 7 Days', daysLeft: diffDays, badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30' };
    } else {
      return { status: 'No Immediate Expiry Concern', daysLeft: diffDays, badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' };
    }
  };

  // Workflow Action 1: RECEIVE INTO STERILE STORAGE
  const handleExecuteReceiveIntoStorage = () => {
    if (!selectedItemToReceive) {
      alert('Please select a package released from Sterilization to receive into Storage.');
      return;
    }

    if (!allReceiveChecksPassed) {
      alert('Please complete all 9 verification checklist items before receiving the package into sterile storage.');
      return;
    }

    // Check if target location is Quarantine
    if (targetLocationCode === 'SS-06') {
      alert('Quarantine rack (SS-06) cannot be selected for normal Sterile Storage. To quarantine a package, use the "Place on Hold" action.');
      return;
    }

    const loc = getLocationByCode(targetLocationCode);
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const storageRefId = `STR-2026-${Math.floor(3000 + Math.random() * 900)}`;

    const pkgDetails = selectedItemToReceive.packagingDetails;
    const loadId = selectedItemToReceive.sterilizationDetails?.loadId || selectedItemToReceive.etoDetails?.loadId || 'ST-2026-LOAD-01';
    const method = selectedItemToReceive.etoDetails ? 'ETO Gas' : 'Steam Autoclave';

    // Update Queue Item
    const updatedQueue = queue.map(i => {
      if (i.id === selectedItemToReceive.id) {
        return {
          ...i,
          status: 'In Sterile Storage' as const,
          storageDetails: {
            storageRefId,
            locationCode: loc.code,
            locationName: loc.name,
            receivedBy: user.name,
            storageTimestamp: timestamp,
            packageIntegrityPassed: true,
            labelReadablePassed: true,
            sterilizationReleaseVerified: true,
            ciVerified: true,
            biVerified: true,
            status: 'In Sterile Storage' as const,
            notes: receiveNotes.trim() || 'Received into sterile barrier storage.'
          }
        };
      }
      return i;
    });

    updateQueueState(updatedQueue);

    // Add Audit Log
    const newLog: StorageLogEntry = {
      id: `slog-${Date.now()}`,
      timestamp,
      packageId: pkgDetails?.packageId || `PKG-${selectedItemToReceive.id}`,
      setName: selectedItemToReceive.trayName,
      action: 'Received into Storage',
      location: `${loc.code} (${loc.name})`,
      operator: user.name,
      sterilizationMethod: method,
      loadId,
      status: 'In Sterile Storage'
    };
    setStorageLogs([newLog, ...storageLogs]);

    setStorageSuccessMessage(`Package ${pkgDetails?.packageId || selectedItemToReceive.referenceId} successfully stored in ${loc.code} — ${loc.name}. Transaction ID: ${storageRefId}`);
    setSelectedItemToReceive(null);
    setReceiveNotes('');
    setTimeout(() => setStorageSuccessMessage(null), 5000);
  };

  // Workflow Action 2: MOVE STORAGE LOCATION
  const handleExecuteMoveLocation = () => {
    if (!itemToMove) return;

    if (newLocationCode === 'SS-06') {
      alert('Cannot move normal package directly into Quarantine location SS-06 without initiating a formal Hold / Quarantine action.');
      return;
    }

    const loc = getLocationByCode(newLocationCode);
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const pkgDetails = itemToMove.packagingDetails;
    const loadId = itemToMove.sterilizationDetails?.loadId || itemToMove.etoDetails?.loadId || 'ST-LOAD-01';
    const method = itemToMove.etoDetails ? 'ETO Gas' : 'Steam Autoclave';

    const updatedQueue = queue.map(i => {
      if (i.id === itemToMove.id) {
        return {
          ...i,
          storageDetails: {
            ...(i.storageDetails || {
              storageRefId: `STR-2026-${Math.floor(3000 + Math.random() * 900)}`,
              receivedBy: user.name,
              storageTimestamp: timestamp,
              packageIntegrityPassed: true,
              labelReadablePassed: true,
              sterilizationReleaseVerified: true,
              ciVerified: true,
              biVerified: true,
              status: 'In Sterile Storage'
            }),
            locationCode: loc.code,
            locationName: loc.name,
            notes: `Relocated to ${loc.name} at ${timestamp} by ${user.name}`
          }
        };
      }
      return i;
    });

    updateQueueState(updatedQueue);

    const newLog: StorageLogEntry = {
      id: `slog-${Date.now()}`,
      timestamp,
      packageId: pkgDetails?.packageId || itemToMove.referenceId,
      setName: itemToMove.trayName,
      action: 'Moved Location',
      location: `${loc.code} (${loc.name})`,
      operator: user.name,
      sterilizationMethod: method,
      loadId,
      status: itemToMove.status
    };
    setStorageLogs([newLog, ...storageLogs]);

    setShowMoveModal(false);
    setItemToMove(null);
    alert(`Location updated. Package moved to ${loc.code} — ${loc.name}.`);
  };

  // Workflow Action 3: PLACE ON HOLD / QUARANTINE
  const handleExecutePlaceOnHold = () => {
    if (!itemToQuarantine) return;

    if (!quarantineNotesInput.trim()) {
      alert('Please enter a specific note/explanation for placing this package on Hold / Quarantine.');
      return;
    }

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const pkgDetails = itemToQuarantine.packagingDetails;
    const loadId = itemToQuarantine.sterilizationDetails?.loadId || itemToQuarantine.etoDetails?.loadId || 'ST-LOAD-01';
    const method = itemToQuarantine.etoDetails ? 'ETO Gas' : 'Steam Autoclave';

    const updatedQueue = queue.map(i => {
      if (i.id === itemToQuarantine.id) {
        return {
          ...i,
          status: 'In Storage Quarantine / Hold' as const,
          storageDetails: {
            storageRefId: i.storageDetails?.storageRefId || `STR-2026-${Math.floor(3000 + Math.random() * 900)}`,
            locationCode: 'SS-06',
            locationName: 'Quarantine / Hold',
            receivedBy: user.name,
            storageTimestamp: timestamp,
            packageIntegrityPassed: false,
            labelReadablePassed: true,
            sterilizationReleaseVerified: true,
            ciVerified: true,
            biVerified: true,
            status: 'In Storage Quarantine / Hold' as const,
            quarantineReason: `${quarantineReasonCategory}: ${quarantineNotesInput.trim()}`,
            notes: `Quarantined by ${user.name} at ${timestamp}. Reason: ${quarantineNotesInput.trim()}`
          }
        };
      }
      return i;
    });

    updateQueueState(updatedQueue);

    const newLog: StorageLogEntry = {
      id: `slog-${Date.now()}`,
      timestamp,
      packageId: pkgDetails?.packageId || itemToQuarantine.referenceId,
      setName: itemToQuarantine.trayName,
      action: 'Placed on Hold',
      location: 'SS-06 (Quarantine / Hold)',
      operator: user.name,
      sterilizationMethod: method,
      loadId,
      status: 'In Storage Quarantine / Hold'
    };
    setStorageLogs([newLog, ...storageLogs]);

    setShowQuarantineModal(false);
    setItemToQuarantine(null);
    setQuarantineNotesInput('');
    alert('Package placed on Quarantine Hold in SS-06. Item will NOT appear as Ready for Issue.');
  };

  // Workflow Action 4: RELEASE FROM HOLD
  const handleExecuteReleaseFromHold = (item: ReceivedItem) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const pkgDetails = item.packagingDetails;
    const loadId = item.sterilizationDetails?.loadId || item.etoDetails?.loadId || 'ST-LOAD-01';
    const method = item.etoDetails ? 'ETO Gas' : 'Steam Autoclave';

    const updatedQueue = queue.map(i => {
      if (i.id === item.id) {
        return {
          ...i,
          status: 'In Sterile Storage' as const,
          storageDetails: {
            ...(i.storageDetails || {
              storageRefId: `STR-2026-${Math.floor(3000 + Math.random() * 900)}`,
              receivedBy: user.name,
              storageTimestamp: timestamp,
              packageIntegrityPassed: true,
              labelReadablePassed: true,
              sterilizationReleaseVerified: true,
              ciVerified: true,
              biVerified: true,
            }),
            locationCode: 'SS-01',
            locationName: 'Sterile Rack A',
            status: 'In Sterile Storage' as const,
            notes: `Quarantine hold cleared by ${user.name} at ${timestamp}. Returned to SS-01.`
          }
        };
      }
      return i;
    });

    updateQueueState(updatedQueue);

    const newLog: StorageLogEntry = {
      id: `slog-${Date.now()}`,
      timestamp,
      packageId: pkgDetails?.packageId || item.referenceId,
      setName: item.trayName,
      action: 'Released from Hold',
      location: 'SS-01 (Sterile Rack A)',
      operator: user.name,
      sterilizationMethod: method,
      loadId,
      status: 'In Sterile Storage'
    };
    setStorageLogs([newLog, ...storageLogs]);
    alert('Package quarantine hold cleared. Returned to Sterile Storage (SS-01).');
  };

  // Workflow Action 5: MARK READY FOR ISSUE
  const handleExecuteMarkReadyForIssue = (item: ReceivedItem) => {
    if (item.status === 'In Storage Quarantine / Hold') {
      alert('Quarantined or held packages cannot be marked as Ready for Issue.');
      return;
    }

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const pkgDetails = item.packagingDetails;
    const loadId = item.sterilizationDetails?.loadId || item.etoDetails?.loadId || 'ST-LOAD-01';
    const method = item.etoDetails ? 'ETO Gas' : 'Steam Autoclave';

    const updatedQueue = queue.map(i => {
      if (i.id === item.id) {
        return {
          ...i,
          status: 'Ready for Issue' as const,
          storageDetails: {
            ...(i.storageDetails || {
              storageRefId: `STR-2026-${Math.floor(3000 + Math.random() * 900)}`,
              locationCode: 'SS-03',
              locationName: 'OT Priority Shelf',
              receivedBy: user.name,
              storageTimestamp: timestamp,
              packageIntegrityPassed: true,
              labelReadablePassed: true,
              sterilizationReleaseVerified: true,
              ciVerified: true,
              biVerified: true
            }),
            status: 'Ready for Issue' as const,
            notes: `Staged for dispatch by ${user.name} at ${timestamp}.`
          }
        };
      }
      return i;
    });

    updateQueueState(updatedQueue);

    const newLog: StorageLogEntry = {
      id: `slog-${Date.now()}`,
      timestamp,
      packageId: pkgDetails?.packageId || item.referenceId,
      setName: item.trayName,
      action: 'Marked Ready for Issue',
      location: item.storageDetails?.locationName || 'OT Priority Shelf (SS-03)',
      operator: user.name,
      sterilizationMethod: method,
      loadId,
      status: 'Ready for Issue'
    };
    setStorageLogs([newLog, ...storageLogs]);
    alert('Package marked as Ready for Issue and staged for OT/Department dispatch.');
  };

  // Filtered Queue
  const filteredQueue = storagePackages.filter(item => {
    const q = searchQuery.toLowerCase();
    const matchesSearch = 
      item.referenceId.toLowerCase().includes(q) ||
      item.trayName.toLowerCase().includes(q) ||
      item.department.toLowerCase().includes(q) ||
      (item.packagingDetails?.packageId && item.packagingDetails.packageId.toLowerCase().includes(q)) ||
      (item.storageDetails?.locationCode && item.storageDetails.locationCode.toLowerCase().includes(q)) ||
      (item.storageDetails?.locationName && item.storageDetails.locationName.toLowerCase().includes(q));

    let matchesStatus = true;
    if (statusFilter === 'Released') matchesStatus = item.status === 'Released to Sterile Storage';
    else if (statusFilter === 'Stored') matchesStatus = item.status === 'In Sterile Storage';
    else if (statusFilter === 'Ready') matchesStatus = item.status === 'Ready for Issue';
    else if (statusFilter === 'Quarantine') matchesStatus = item.status === 'In Storage Quarantine / Hold';
    else if (statusFilter === 'Steam') matchesStatus = !!item.sterilizationDetails;
    else if (statusFilter === 'ETO') matchesStatus = !!item.etoDetails;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fade-in relative pb-12">
      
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
                id="storage-back-dashboard-btn"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-300 text-xs font-medium transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Dashboard
              </button>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
                <Warehouse className="w-3.5 h-3.5 text-cyan-400" /> Sterile Storage Workstation
              </span>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700">
                <Clock className="w-3 h-3 text-cyan-400" /> {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
              Sterile Storage & <span className="text-cyan-400">Inventory Holding</span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
              Sterile Barrier Storage, Quarantine Control, Expiry Monitoring & Issue Readiness • Validated storage locations, event-related sterility verification, climate compliance & full audit chain traceability.
            </p>
          </div>

          {/* Operator Badge */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 shrink-0">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-cyan-400">
                <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
                <span>Storage Area Active</span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono">
                Location: <strong className="text-indigo-300">Cleanroom Zone 4 (Positive Press.)</strong>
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

      {/* SUCCESS NOTIFICATION BANNER */}
      {storageSuccessMessage && (
        <div className="bg-emerald-950/80 border border-emerald-500/50 p-4 rounded-2xl flex items-center justify-between text-xs text-emerald-200 animate-fade-in shadow-lg">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span className="font-medium">{storageSuccessMessage}</span>
          </div>
          <button 
            type="button"
            onClick={() => setStorageSuccessMessage(null)}
            className="text-emerald-400 hover:text-white text-xs font-bold"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* 2. SUMMARY CARDS (6 COLS OVERVIEW) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl space-y-1">
          <span className="text-[10px] text-slate-400 font-mono block uppercase">Ready for Storage</span>
          <p className="text-xl font-extrabold text-blue-400 font-mono">
            {storagePackages.filter(p => p.status === 'Released to Sterile Storage').length}
          </p>
          <span className="text-[10px] text-slate-500">Awaiting Shelf Placement</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl space-y-1">
          <span className="text-[10px] text-slate-400 font-mono block uppercase">Stored Sterile Sets</span>
          <p className="text-xl font-extrabold text-cyan-400 font-mono">
            {storagePackages.filter(p => p.status === 'In Sterile Storage').length}
          </p>
          <span className="text-[10px] text-slate-500">In Active Sterile Racks</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl space-y-1">
          <span className="text-[10px] text-slate-400 font-mono block uppercase">Expiring Soon</span>
          <p className="text-xl font-extrabold text-amber-400 font-mono">
            {storagePackages.filter(p => getExpiryStatus(p.packagingDetails?.expiryDate).daysLeft <= 7).length}
          </p>
          <span className="text-[10px] text-slate-500">Within 7 Days / Policy</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl space-y-1">
          <span className="text-[10px] text-slate-400 font-mono block uppercase">Quarantine / Hold</span>
          <p className="text-xl font-extrabold text-rose-400 font-mono">
            {storagePackages.filter(p => p.status === 'In Storage Quarantine / Hold').length}
          </p>
          <span className="text-[10px] text-slate-500">Isolated Packages</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl space-y-1">
          <span className="text-[10px] text-slate-400 font-mono block uppercase">Ready for Issue</span>
          <p className="text-xl font-extrabold text-emerald-400 font-mono">
            {storagePackages.filter(p => p.status === 'Ready for Issue').length}
          </p>
          <span className="text-[10px] text-slate-500">Staged for OT Dispatch</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl space-y-1">
          <span className="text-[10px] text-slate-400 font-mono block uppercase">Storage Racks</span>
          <p className="text-xl font-extrabold text-indigo-400 font-mono">{STORAGE_LOCATIONS.length}</p>
          <span className="text-[10px] text-slate-500">Configured Locations</span>
        </div>
      </div>

      {/* WORKFLOW TRACEABILITY STEPPER BANNER */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 shadow-lg">
        <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-2 flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-bold text-cyan-300">
            <QrCode className="w-3.5 h-3.5 text-cyan-400" /> CSSD Full Lifecycle Provenance Chain
          </span>
          <span className="text-slate-500">Step 7 of 8 • Sterile Storage Holding</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-[10px] font-mono">
          <div className="p-2 rounded-xl bg-slate-950 text-slate-400 border border-slate-800/80 flex items-center gap-1.5">
            <span className="w-4 h-4 rounded-full bg-slate-800 text-slate-300 flex items-center justify-center font-bold text-[9px]">1</span>
            <span className="truncate">Receiving</span>
          </div>

          <div className="p-2 rounded-xl bg-slate-950 text-slate-400 border border-slate-800/80 flex items-center gap-1.5">
            <span className="w-4 h-4 rounded-full bg-slate-800 text-slate-300 flex items-center justify-center font-bold text-[9px]">2</span>
            <span className="truncate">Decon</span>
          </div>

          <div className="p-2 rounded-xl bg-slate-950 text-slate-400 border border-slate-800/80 flex items-center gap-1.5">
            <span className="w-4 h-4 rounded-full bg-slate-800 text-slate-300 flex items-center justify-center font-bold text-[9px]">3</span>
            <span className="truncate">Inspection</span>
          </div>

          <div className="p-2 rounded-xl bg-slate-950 text-slate-400 border border-slate-800/80 flex items-center gap-1.5">
            <span className="w-4 h-4 rounded-full bg-slate-800 text-slate-300 flex items-center justify-center font-bold text-[9px]">4</span>
            <span className="truncate">Packaging</span>
          </div>

          <div className="p-2 rounded-xl bg-slate-950 text-slate-400 border border-slate-800/80 flex items-center gap-1.5">
            <span className="w-4 h-4 rounded-full bg-slate-800 text-slate-300 flex items-center justify-center font-bold text-[9px]">5</span>
            <span className="truncate">Sterilization</span>
          </div>

          <div className="p-2 rounded-xl bg-slate-950 text-slate-400 border border-slate-800/80 flex items-center gap-1.5">
            <span className="w-4 h-4 rounded-full bg-slate-800 text-slate-300 flex items-center justify-center font-bold text-[9px]">6</span>
            <span className="truncate">Release</span>
          </div>

          <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 flex items-center gap-1.5 font-bold shadow-md">
            <span className="w-4 h-4 rounded-full bg-cyan-500 text-slate-950 flex items-center justify-center font-extrabold text-[9px]">7</span>
            <span className="truncate">Sterile Storage</span>
          </div>
        </div>
      </div>

      {/* TABS NAVIGATION */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setActiveTab('queue')}
            className={`
              px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer
              ${activeTab === 'queue'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }
            `}
          >
            <Box className="w-4 h-4 text-cyan-400" />
            <span>Sterile Storage Queue ({storagePackages.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('receive')}
            className={`
              px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer
              ${activeTab === 'receive'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }
            `}
          >
            <CheckSquare className="w-4 h-4 text-emerald-400" />
            <span>Receive into Storage Workflow</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('locations')}
            className={`
              px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer
              ${activeTab === 'locations'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }
            `}
          >
            <MapPin className="w-4 h-4 text-indigo-400" />
            <span>Storage Locations ({STORAGE_LOCATIONS.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('expiry')}
            className={`
              px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer
              ${activeTab === 'expiry'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }
            `}
          >
            <Calendar className="w-4 h-4 text-amber-400" />
            <span>Expiry & Event-Related Sterility</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('quarantine')}
            className={`
              px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer relative
              ${activeTab === 'quarantine'
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }
            `}
          >
            <ShieldAlert className="w-4 h-4 text-rose-400" />
            <span>Quarantine / Hold</span>
            {storagePackages.filter(p => p.status === 'In Storage Quarantine / Hold').length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-rose-500 text-slate-950 font-mono text-[10px] font-bold">
                {storagePackages.filter(p => p.status === 'In Storage Quarantine / Hold').length}
              </span>
            )}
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
            <span>Storage Audit Logs ({storageLogs.length})</span>
          </button>
        </div>
      </div>

      {/* TAB 1: STERILE STORAGE QUEUE & ACTIONS */}
      {activeTab === 'queue' && (
        <div className="space-y-4">
          
          {/* SEARCH & FILTER BAR */}
          <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Package ID, Set Name, RCV Ref, Department, or Location..."
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-2xl py-2.5 px-4 pl-10 text-xs text-slate-200 placeholder-slate-500"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              {searchQuery && (
                <button 
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-white text-xs"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
              <span className="text-slate-500 font-mono text-[11px] shrink-0 mr-1">Filter:</span>
              {[
                { id: 'ALL', label: 'All Packages' },
                { id: 'Released', label: 'Released to Storage' },
                { id: 'Stored', label: 'In Storage' },
                { id: 'Ready', label: 'Ready for Issue' },
                { id: 'Quarantine', label: 'Quarantine / Hold' },
                { id: 'Steam', label: 'Steam Load' },
                { id: 'ETO', label: 'ETO Load' }
              ].map(f => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setStatusFilter(f.id)}
                  className={`
                    px-3 py-1.5 rounded-xl font-mono text-[11px] font-bold transition-all cursor-pointer shrink-0
                    ${statusFilter === f.id
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                      : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-slate-200'
                    }
                  `}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* PACKAGE QUEUE CARDS / LIST */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredQueue.length > 0 ? (
              filteredQueue.map(item => {
                const pkgDetails = item.packagingDetails;
                const storageDet = item.storageDetails;
                const stDetails = item.sterilizationDetails;
                const etoDet = item.etoDetails;
                const pkgId = pkgDetails?.packageId || `PKG-2026-${item.id.replace(/\D/g, '') || '5000'}`;
                const loadId = stDetails?.loadId || etoDet?.loadId || 'ST-2026-LOAD';
                const method = etoDet ? 'ETO Gas Sterilization' : 'Steam Autoclave';
                const methodIcon = etoDet ? Wind : Flame;
                const MethodComp = methodIcon;
                const expiryInfo = getExpiryStatus(pkgDetails?.expiryDate);

                return (
                  <div
                    key={item.id}
                    className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4 hover:border-slate-700 transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      {/* Top Header & Priority */}
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-1.5 font-mono text-xs font-extrabold text-cyan-400">
                            <span>{pkgId}</span>
                            <span className="text-slate-600">•</span>
                            <span className="text-slate-400">{item.referenceId}</span>
                          </div>
                          <h3 className="text-sm font-bold text-slate-100 leading-snug mt-1">
                            {item.trayName}
                          </h3>
                          <p className="text-xs text-slate-400 mt-0.5">{item.department} • Tray: {item.trayId}</p>
                        </div>

                        <span className={`
                          px-2.5 py-0.5 rounded-full text-[10px] font-bold border shrink-0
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

                      {/* Status Badge & Location Tag */}
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className={`
                          px-2.5 py-1 rounded-xl text-xs font-mono font-bold border flex items-center gap-1.5
                          ${item.status === 'In Storage Quarantine / Hold'
                            ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                            : item.status === 'Ready for Issue'
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                            : item.status === 'In Sterile Storage'
                            ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                            : 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                          }
                        `}>
                          <Box className="w-3.5 h-3.5" />
                          <span>{item.status}</span>
                        </span>

                        <span className="px-2.5 py-1 rounded-xl bg-slate-950 text-indigo-300 font-mono text-xs border border-slate-800 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                          <span>{storageDet ? `${storageDet.locationCode} (${storageDet.locationName})` : 'Unassigned'}</span>
                        </span>
                      </div>

                      {/* Sterilization Provenance Panel */}
                      <div className="bg-slate-950 p-3 rounded-2xl space-y-1.5 text-xs font-mono border border-slate-800/80">
                        <div className="flex items-center justify-between text-slate-300">
                          <span className="text-slate-500 flex items-center gap-1">
                            <MethodComp className="w-3.5 h-3.5 text-amber-400" /> Method:
                          </span>
                          <span className="font-semibold text-slate-200">{method}</span>
                        </div>

                        <div className="flex items-center justify-between text-slate-300">
                          <span className="text-slate-500">Sterilizer / Load ID:</span>
                          <span className="text-cyan-300 font-semibold">{loadId}</span>
                        </div>

                        <div className="flex items-center justify-between text-slate-300">
                          <span className="text-slate-500">Sterilization Release:</span>
                          <span className="text-emerald-400 font-bold flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> VERIFIED PASS
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-slate-300 pt-1 border-t border-slate-900">
                          <span className="text-slate-500">Packaging Barrier:</span>
                          <span className="text-slate-300">{pkgDetails?.packagingMaterial || 'Double CSR Wrap'}</span>
                        </div>
                      </div>

                      {/* Expiry & Event-Related Status */}
                      <div className="flex items-center justify-between text-xs font-mono bg-slate-950/60 p-2.5 rounded-2xl border border-slate-800/60">
                        <span className="text-slate-500">Expiry / Event Sterility:</span>
                        <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border ${expiryInfo.badgeColor}`}>
                          {pkgDetails?.expiryDate ? `Exp: ${pkgDetails.expiryDate}` : 'Event-Related'}
                        </span>
                      </div>

                      {/* Quarantine Reason Callout if applicable */}
                      {item.status === 'In Storage Quarantine / Hold' && storageDet?.quarantineReason && (
                        <div className="bg-rose-950/40 border border-rose-500/50 p-2.5 rounded-2xl text-xs text-rose-300 space-y-1">
                          <div className="font-bold flex items-center gap-1.5 font-mono text-[11px] text-rose-200">
                            <AlertOctagon className="w-3.5 h-3.5 text-rose-400" /> QUARANTINE REASON
                          </div>
                          <p className="text-[11px] font-mono leading-relaxed">{storageDet.quarantineReason}</p>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-2 border-t border-slate-800 space-y-2">
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <button
                          type="button"
                          onClick={() => setSelectedItemForView(item)}
                          className="py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5 text-cyan-400" /> View Record
                        </button>

                        {item.status === 'Released to Sterile Storage' ? (
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedItemToReceive(item);
                              setActiveTab('receive');
                            }}
                            className="py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <CheckSquare className="w-3.5 h-3.5" /> Receive Package
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setItemToMove(item);
                              setNewLocationCode(storageDet?.locationCode || 'SS-02');
                              setShowMoveModal(true);
                            }}
                            className="py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-indigo-300 font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <MapPin className="w-3.5 h-3.5 text-indigo-400" /> Move Location
                          </button>
                        )}
                      </div>

                      {/* Secondary Actions Row */}
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        {item.status === 'In Storage Quarantine / Hold' ? (
                          <button
                            type="button"
                            onClick={() => handleExecuteReleaseFromHold(item)}
                            className="col-span-2 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <ShieldCheck className="w-3.5 h-3.5" /> Clear Hold & Return to Storage
                          </button>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                setItemToQuarantine(item);
                                setShowQuarantineModal(true);
                              }}
                              className="py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <ShieldAlert className="w-3.5 h-3.5 text-rose-400" /> Place on Hold
                            </button>

                            <button
                              type="button"
                              onClick={() => handleExecuteMarkReadyForIssue(item)}
                              disabled={item.status === 'Ready for Issue'}
                              className={`
                                py-2 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer
                                ${item.status === 'Ready for Issue'
                                  ? 'bg-emerald-950/40 text-emerald-400/60 border border-emerald-900/40 cursor-not-allowed'
                                  : 'bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40'
                                }
                              `}
                            >
                              <Send className="w-3.5 h-3.5 text-emerald-400" />
                              <span>{item.status === 'Ready for Issue' ? 'Staged Ready' : 'Ready for Issue'}</span>
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-span-full bg-slate-900/60 border border-slate-800 rounded-3xl p-12 text-center space-y-3">
                <Warehouse className="w-12 h-12 text-slate-600 mx-auto" />
                <h3 className="text-base font-bold text-slate-300">No Packages Match Search Filter</h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Try adjusting search keywords or selecting "All Packages" filter above.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setStatusFilter('ALL');
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-mono font-bold transition-colors cursor-pointer inline-flex items-center gap-2"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: RECEIVE INTO STERILE STORAGE WORKFLOW */}
      {activeTab === 'receive' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                <CheckSquare className="w-5 h-5 text-emerald-400" />
                <span>Receive Package into Sterile Storage</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Mandatory verification checklist prior to assigning physical rack storage location.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setActiveTab('queue')}
              className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono font-medium transition-colors cursor-pointer self-start md:self-auto"
            >
              Back to Queue
            </button>
          </div>

          {/* Package Selection */}
          <div className="space-y-3">
            <label className="text-xs font-mono font-bold text-cyan-300 uppercase block">
              1. Select Package Released from Sterilization:
            </label>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {storagePackages.map(item => {
                const isSelected = selectedItemToReceive?.id === item.id;
                const pkgId = item.packagingDetails?.packageId || `PKG-${item.id}`;

                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedItemToReceive(item)}
                    className={`
                      p-4 rounded-2xl border cursor-pointer transition-all space-y-2
                      ${isSelected
                        ? 'bg-cyan-950/40 border-cyan-500 shadow-lg ring-1 ring-cyan-500/50'
                        : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                      }
                    `}
                  >
                    <div className="flex items-center justify-between font-mono text-xs font-bold">
                      <span className="text-cyan-400">{pkgId}</span>
                      <span className="text-slate-400">{item.referenceId}</span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-100">{item.trayName}</h4>
                    <p className="text-xs text-slate-400">{item.department} • Priority: {item.priority}</p>

                    <div className="flex items-center justify-between text-[11px] font-mono pt-2 border-t border-slate-900">
                      <span className="text-slate-500">Sterilization Load:</span>
                      <span className="text-emerald-400 font-bold">
                        {item.sterilizationDetails?.loadId || item.etoDetails?.loadId || 'ST-2026-0809'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {selectedItemToReceive && (
            <div className="space-y-6 pt-4 border-t border-slate-800 animate-fade-in">
              
              {/* Target Location Selector */}
              <div className="space-y-3">
                <label className="text-xs font-mono font-bold text-cyan-300 uppercase block">
                  2. Select Target Storage Location:
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {STORAGE_LOCATIONS.filter(l => l.code !== 'SS-06').map(loc => {
                    const isSelected = targetLocationCode === loc.code;
                    return (
                      <div
                        key={loc.code}
                        onClick={() => setTargetLocationCode(loc.code)}
                        className={`
                          p-3.5 rounded-2xl border cursor-pointer transition-all space-y-2
                          ${isSelected
                            ? 'bg-indigo-950/40 border-indigo-500 ring-1 ring-indigo-500/50 shadow-lg'
                            : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                          }
                        `}
                      >
                        <div className="flex items-center justify-between font-mono text-xs font-bold">
                          <span className="text-indigo-400 flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-indigo-400" /> {loc.code}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[10px] ${loc.status === 'Optimal' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'}`}>
                            {loc.status}
                          </span>
                        </div>

                        <h4 className="text-xs font-bold text-slate-100">{loc.name}</h4>
                        <p className="text-[11px] text-slate-400">{loc.description}</p>

                        <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pt-1 border-t border-slate-900">
                          <span>Capacity: {loc.occupied}/{loc.capacity}</span>
                          <span className="text-cyan-300">Temp: {loc.temperatureRange}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Mandatory Checklist */}
              <div className="space-y-3 bg-slate-950 p-5 rounded-3xl border border-slate-800">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h3 className="text-xs font-mono font-bold text-cyan-300 uppercase flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" /> 3. Verification Checklist (All 9 Mandatory):
                  </h3>

                  <button
                    type="button"
                    onClick={() => setReceiveChecklist({
                      packageIdVerified: true,
                      sterilizationReleaseVerified: true,
                      chemicalIndicatorVerified: true,
                      biologicalIndicatorVerified: true,
                      packageIntegrityIntact: true,
                      labelReadable: true,
                      correctSetIdentified: true,
                      correctLocationSelected: true,
                      storageRecordCompleted: true
                    })}
                    className="text-[11px] font-mono text-cyan-400 hover:underline cursor-pointer"
                  >
                    Check All
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 text-xs">
                  {[
                    { key: 'packageIdVerified', label: 'Package ID barcode and physical label verified' },
                    { key: 'sterilizationReleaseVerified', label: 'Sterilization load release verified by authorized reviewer' },
                    { key: 'chemicalIndicatorVerified', label: 'External Class 1 & internal Class 4/5/6 indicators verified PASS' },
                    { key: 'biologicalIndicatorVerified', label: 'Biological Indicator requirement/result verified per hospital policy' },
                    { key: 'packageIntegrityIntact', label: 'Barrier system intact (No tears, punctures, wet spots, or broken seals)' },
                    { key: 'labelReadable', label: 'Sterilization lot number, date, and expiry/event label fully readable' },
                    { key: 'correctSetIdentified', label: 'Correct set content and department destination verified' },
                    { key: 'correctLocationSelected', label: 'Appropriate storage rack/shelf selected for device type' },
                    { key: 'storageRecordCompleted', label: 'Storage location record entry finalized' }
                  ].map(chk => {
                    const isChecked = receiveChecklist[chk.key as keyof typeof receiveChecklist];
                    return (
                      <div
                        key={chk.key}
                        onClick={() => toggleReceiveCheck(chk.key as keyof typeof receiveChecklist)}
                        className={`
                          p-3 rounded-2xl border cursor-pointer transition-all flex items-center gap-3
                          ${isChecked
                            ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-200'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                          }
                        `}
                      >
                        {isChecked ? (
                          <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-600 shrink-0" />
                        )}
                        <span className="font-medium text-xs leading-tight">{chk.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Optional Storage Notes Input */}
              <div className="space-y-2">
                <label className="text-xs font-mono font-bold text-slate-300 uppercase block">
                  Storage Notes / Handling Remarks:
                </label>
                <textarea
                  rows={2}
                  value={receiveNotes}
                  onChange={(e) => setReceiveNotes(e.target.value)}
                  placeholder="E.g., Staged on Shelf A2 facing forward. Handle with clean gloves."
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-2xl p-3 text-xs text-slate-200 placeholder-slate-600"
                />
              </div>

              {/* Submit Action */}
              <button
                type="button"
                onClick={handleExecuteReceiveIntoStorage}
                disabled={!allReceiveChecksPassed}
                className={`
                  w-full py-3.5 rounded-2xl font-mono text-sm font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xl
                  ${allReceiveChecksPassed
                    ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-950/40'
                    : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
                  }
                `}
              >
                <CheckSquare className="w-5 h-5" />
                <span>RECEIVE INTO STERILE STORAGE</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: STORAGE LOCATIONS GRID & CAPACITY */}
      {activeTab === 'locations' && (
        <div className="space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-indigo-400" />
                  <span>Configured Sterile Storage Locations</span>
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Climate-controlled storage zones, rack capacities, and status overview.
                </p>
              </div>

              <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 font-mono text-xs border border-slate-700 self-start sm:self-auto">
                Total Capacity: 900 Items
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {STORAGE_LOCATIONS.map(loc => {
                const percent = Math.round((loc.occupied / loc.capacity) * 100);
                const isQuarantine = loc.type === 'Quarantine';

                return (
                  <div
                    key={loc.code}
                    className={`
                      p-5 rounded-3xl border space-y-4 shadow-xl transition-all
                      ${isQuarantine
                        ? 'bg-rose-950/20 border-rose-500/40'
                        : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                      }
                    `}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 font-mono text-xs font-extrabold">
                          <span className={isQuarantine ? 'text-rose-400' : 'text-indigo-400'}>{loc.code}</span>
                          <span className="text-slate-600">•</span>
                          <span className="text-slate-400">{loc.type}</span>
                        </div>
                        <h3 className="text-base font-bold text-slate-100 mt-1">{loc.name}</h3>
                        <p className="text-xs text-slate-400 mt-0.5">{loc.description}</p>
                      </div>

                      <span className={`
                        px-2.5 py-1 rounded-xl text-[10px] font-mono font-bold border shrink-0
                        ${loc.status === 'Optimal'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : loc.status === 'Near Capacity'
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                          : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                        }
                      `}>
                        {loc.status}
                      </span>
                    </div>

                    {/* Capacity Progress Bar */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between font-mono text-xs text-slate-400">
                        <span>Occupancy Capacity:</span>
                        <span className="font-bold text-slate-200">{loc.occupied} / {loc.capacity} ({percent}%)</span>
                      </div>

                      <div className="w-full bg-slate-900 rounded-full h-2.5 overflow-hidden p-0.5 border border-slate-800">
                        <div 
                          className={`h-full rounded-full transition-all ${percent > 85 ? 'bg-amber-400' : isQuarantine ? 'bg-rose-500' : 'bg-cyan-400'}`} 
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-2 border-t border-slate-900">
                      <span>Temp Spec:</span>
                      <span className="text-cyan-300 font-bold">{loc.temperatureRange}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECTION 5: STORAGE CONDITIONS PANEL */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                <Thermometer className="w-5 h-5 text-cyan-400" />
                <span>Sterile Storage Area Environmental Conditions</span>
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 text-[10px] font-mono font-bold uppercase">
                DEMO / Simulated Telemetry Data
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs font-mono">
              <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-slate-500 block text-[10px] uppercase">Room Status</span>
                <p className="text-sm font-extrabold text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Nominal
                </p>
                <span className="text-[10px] text-slate-500">ISO Class 8 Spec</span>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-slate-500 block text-[10px] uppercase">Temperature</span>
                <p className="text-sm font-extrabold text-cyan-300">20.5 °C</p>
                <span className="text-[10px] text-slate-500">Target: 18 - 22 °C</span>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-slate-500 block text-[10px] uppercase">Relative Humidity</span>
                <p className="text-sm font-extrabold text-cyan-300">42.0 % RH</p>
                <span className="text-[10px] text-slate-500">Target: 30 - 60 %</span>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-slate-500 block text-[10px] uppercase">Positive Pressure</span>
                <p className="text-sm font-extrabold text-cyan-300">+ 15.2 Pa</p>
                <span className="text-[10px] text-slate-500">Active Air Differential</span>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-slate-500 block text-[10px] uppercase">Access Control</span>
                <p className="text-sm font-extrabold text-indigo-300">Restricted</p>
                <span className="text-[10px] text-slate-500">Biometric Door Active</span>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-slate-500 block text-[10px] uppercase">Cleanliness Audit</span>
                <p className="text-sm font-extrabold text-emerald-400">PASSED</p>
                <span className="text-[10px] text-slate-500">Daily Dust Particle Sync</span>
              </div>
            </div>

            <div className="bg-slate-950/80 p-3 rounded-2xl border border-slate-800/80 text-xs text-slate-400 flex items-center gap-2">
              <Info className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>
                <strong>Required SOP Policy:</strong> Follow hospital-approved sterile storage policy and applicable environmental requirements. Environmental monitoring values shown above are simulated for demonstration purposes.
              </span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: EXPIRY & EVENT-RELATED STERILITY MONITORING */}
      {activeTab === 'expiry' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-amber-400" />
                <span>Expiry & Event-Related Sterility Control</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Monitoring package shelf life and package barrier integrity events per hospital policy.
              </p>
            </div>

            <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 font-mono text-xs border border-slate-700 self-start sm:self-auto">
              Policy Protocol: Event-Related Sterility
            </span>
          </div>

          {/* Mandatory Policy Disclaimer Callout */}
          <div className="bg-amber-950/30 border border-amber-500/40 p-4 rounded-2xl text-xs text-amber-200 flex items-start gap-3">
            <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <strong className="text-amber-300 font-mono uppercase text-[11px] block">CRITICAL POLICY MANDATE:</strong>
              <p>
                Sterile storage and event-related sterility decisions must follow hospital policy, packaging manufacturer's instructions, and applicable standards. Sterility is event-related rather than time-based, provided packaging integrity, environmental cleanliness, and dry conditions are maintained without compromise.
              </p>
            </div>
          </div>

          {/* Expiry Breakdown Sections */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold text-cyan-300 uppercase">
              Package Expiry Status Categories:
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Expiring within 3 days */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-rose-500/40 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-rose-300 font-mono flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-rose-400" /> Expiring Within 3 Days
                  </h4>
                  <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-mono text-xs font-bold">
                    {storagePackages.filter(p => getExpiryStatus(p.packagingDetails?.expiryDate).daysLeft <= 3).length}
                  </span>
                </div>

                <div className="space-y-2">
                  {storagePackages
                    .filter(p => getExpiryStatus(p.packagingDetails?.expiryDate).daysLeft <= 3)
                    .map(item => (
                      <div key={item.id} className="bg-slate-900 p-2.5 rounded-xl border border-slate-800 text-xs space-y-1">
                        <div className="flex items-center justify-between font-mono font-bold text-[11px]">
                          <span className="text-rose-400">{item.packagingDetails?.packageId || item.id}</span>
                          <span className="text-slate-400">{item.packagingDetails?.expiryDate}</span>
                        </div>
                        <p className="font-bold text-slate-200 text-xs">{item.trayName}</p>
                        <p className="text-[10px] text-slate-400">{item.department} • Loc: {item.storageDetails?.locationCode || 'SS-01'}</p>
                      </div>
                    ))}
                </div>
              </div>

              {/* Expiring within 7 days */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-amber-500/40 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-amber-300 font-mono flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-amber-400" /> Expiring Within 7 Days
                  </h4>
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-xs font-bold">
                    {storagePackages.filter(p => {
                      const d = getExpiryStatus(p.packagingDetails?.expiryDate).daysLeft;
                      return d > 3 && d <= 7;
                    }).length}
                  </span>
                </div>

                <div className="space-y-2">
                  {storagePackages
                    .filter(p => {
                      const d = getExpiryStatus(p.packagingDetails?.expiryDate).daysLeft;
                      return d > 3 && d <= 7;
                    })
                    .map(item => (
                      <div key={item.id} className="bg-slate-900 p-2.5 rounded-xl border border-slate-800 text-xs space-y-1">
                        <div className="flex items-center justify-between font-mono font-bold text-[11px]">
                          <span className="text-amber-400">{item.packagingDetails?.packageId || item.id}</span>
                          <span className="text-slate-400">{item.packagingDetails?.expiryDate}</span>
                        </div>
                        <p className="font-bold text-slate-200 text-xs">{item.trayName}</p>
                        <p className="text-[10px] text-slate-400">{item.department} • Loc: {item.storageDetails?.locationCode || 'SS-01'}</p>
                      </div>
                    ))}
                </div>
              </div>

              {/* No Immediate Expiry Concern */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-emerald-500/40 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-emerald-300 font-mono flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> No Immediate Concern
                  </h4>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold">
                    {storagePackages.filter(p => getExpiryStatus(p.packagingDetails?.expiryDate).daysLeft > 7).length}
                  </span>
                </div>

                <div className="space-y-2">
                  {storagePackages
                    .filter(p => getExpiryStatus(p.packagingDetails?.expiryDate).daysLeft > 7)
                    .map(item => (
                      <div key={item.id} className="bg-slate-900 p-2.5 rounded-xl border border-slate-800 text-xs space-y-1">
                        <div className="flex items-center justify-between font-mono font-bold text-[11px]">
                          <span className="text-emerald-400">{item.packagingDetails?.packageId || item.id}</span>
                          <span className="text-slate-400">{item.packagingDetails?.expiryDate || 'Event-Based'}</span>
                        </div>
                        <p className="font-bold text-slate-200 text-xs">{item.trayName}</p>
                        <p className="text-[10px] text-slate-400">{item.department} • Loc: {item.storageDetails?.locationCode || 'SS-01'}</p>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: QUARANTINE / HOLD DEDICATED AREA */}
      {activeTab === 'quarantine' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-rose-400" />
                <span>Dedicated Storage Quarantine / Hold Isolation Zone</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Packages placed on quarantine hold are strictly blocked and cannot be issued or dispatched to OT.
              </p>
            </div>

            <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 font-mono text-xs border border-rose-500/40 self-start sm:self-auto">
              Location: SS-06 (Restricted)
            </span>
          </div>

          {/* Quarantined Packages List */}
          <div className="space-y-3">
            {storagePackages.filter(p => p.status === 'In Storage Quarantine / Hold').length > 0 ? (
              storagePackages
                .filter(p => p.status === 'In Storage Quarantine / Hold')
                .map(item => {
                  const pkgDetails = item.packagingDetails;
                  const storageDet = item.storageDetails;

                  return (
                    <div
                      key={item.id}
                      className="bg-slate-950 p-5 rounded-3xl border border-rose-500/50 space-y-3 shadow-xl"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2 font-mono text-xs font-extrabold text-rose-400">
                            <span>{pkgDetails?.packageId || item.id}</span>
                            <span className="text-slate-600">•</span>
                            <span className="text-slate-400">{item.referenceId}</span>
                          </div>
                          <h3 className="text-base font-bold text-slate-100 mt-1">{item.trayName}</h3>
                          <p className="text-xs text-slate-400">{item.department} • Tray ID: {item.trayId}</p>
                        </div>

                        <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 text-xs font-mono font-bold">
                          SS-06 Quarantine
                        </span>
                      </div>

                      <div className="bg-rose-950/30 border border-rose-500/40 p-3 rounded-2xl text-xs space-y-1">
                        <span className="text-rose-300 font-bold font-mono block">QUARANTINE EXPLANATION:</span>
                        <p className="text-slate-200 font-mono">{storageDet?.quarantineReason || 'Packaging or sterility discrepancy noted.'}</p>
                        <p className="text-[11px] text-slate-400">Logged by {storageDet?.receivedBy || user.name} at {storageDet?.storageTimestamp || '11:15 AM'}</p>
                      </div>

                      <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-900">
                        <button
                          type="button"
                          onClick={() => setSelectedItemForView(item)}
                          className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono font-medium cursor-pointer"
                        >
                          View Full Record
                        </button>

                        <button
                          type="button"
                          onClick={() => handleExecuteReleaseFromHold(item)}
                          className="px-4 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-mono font-bold cursor-pointer"
                        >
                          Clear Hold & Return to Storage
                        </button>
                      </div>
                    </div>
                  );
                })
            ) : (
              <div className="bg-slate-950 p-8 rounded-3xl border border-slate-800 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h3 className="text-sm font-bold text-slate-200">No Packages Currently in Quarantine</h3>
                <p className="text-xs text-slate-500">
                  All sterile packages in inventory are in optimal storage locations.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 6: STORAGE ACTIVITY LOGS */}
      {activeTab === 'logs' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-blue-400" />
                <span>Sterile Storage Audit Transactions</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Comprehensive audit trail of package receipts, movements, hold status changes, and issue staging.
              </p>
            </div>

            <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 font-mono text-xs border border-slate-700 self-start sm:self-auto">
              Total Logged Entries: {storageLogs.length}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 bg-slate-950/80">
                  <th className="p-3 font-semibold">Time</th>
                  <th className="p-3 font-semibold">Package ID</th>
                  <th className="p-3 font-semibold">Set / Instrument Name</th>
                  <th className="p-3 font-semibold">Action</th>
                  <th className="p-3 font-semibold">Location</th>
                  <th className="p-3 font-semibold">Operator</th>
                  <th className="p-3 font-semibold">Method</th>
                  <th className="p-3 font-semibold">Load ID</th>
                  <th className="p-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 text-slate-200">
                {storageLogs.map(log => (
                  <tr key={log.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="p-3 text-slate-400">{log.timestamp}</td>
                    <td className="p-3 font-bold text-cyan-400">{log.packageId}</td>
                    <td className="p-3 font-medium text-slate-100">{log.setName}</td>
                    <td className="p-3">
                      <span className={`
                        px-2 py-0.5 rounded text-[10px] font-bold border
                        ${log.action === 'Received into Storage'
                          ? 'bg-blue-500/20 text-blue-300 border-blue-500/30'
                          : log.action === 'Placed on Hold'
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                          : log.action === 'Marked Ready for Issue'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                          : 'bg-slate-800 text-slate-300 border-slate-700'
                        }
                      `}>
                        {log.action}
                      </span>
                    </td>
                    <td className="p-3 text-indigo-300">{log.location}</td>
                    <td className="p-3 text-slate-300">{log.operator}</td>
                    <td className="p-3 text-amber-300">{log.sterilizationMethod}</td>
                    <td className="p-3 text-cyan-300">{log.loadId}</td>
                    <td className="p-3 text-slate-400">{log.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW PACKAGE DETAILS MODAL */}
      {selectedItemForView && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 space-y-5 max-h-[90vh] overflow-y-auto shadow-2xl animate-fade-in relative">
            <button
              type="button"
              onClick={() => setSelectedItemForView(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-xl bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="border-b border-slate-800 pb-3">
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase">
                Sterile Package Full Traceability Profile
              </span>
              <h2 className="text-xl font-extrabold text-slate-100 mt-1">
                {selectedItemForView.trayName}
              </h2>
              <p className="text-xs text-slate-400">
                Package ID: <strong className="text-cyan-300">{selectedItemForView.packagingDetails?.packageId || selectedItemForView.id}</strong> • RCV Ref: {selectedItemForView.referenceId}
              </p>
            </div>

            {/* Traceability Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
              <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-slate-500 block text-[10px]">Department & Tray ID</span>
                <p className="font-bold text-slate-200">{selectedItemForView.department} ({selectedItemForView.trayId})</p>
              </div>

              <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-slate-500 block text-[10px]">Priority & Condition</span>
                <p className="font-bold text-slate-200">{selectedItemForView.priority} • {selectedItemForView.conditions.join(', ')}</p>
              </div>

              <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-slate-500 block text-[10px]">Barrier Material</span>
                <p className="font-bold text-cyan-300">{selectedItemForView.packagingDetails?.packagingMaterial || 'CSR Nonwoven Wrap'}</p>
              </div>

              <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-slate-500 block text-[10px]">Sterilization Load ID</span>
                <p className="font-bold text-amber-300">
                  {selectedItemForView.sterilizationDetails?.loadId || selectedItemForView.etoDetails?.loadId || 'ST-2026-LOAD-01'}
                </p>
              </div>

              <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-slate-500 block text-[10px]">Storage Location</span>
                <p className="font-bold text-indigo-300">
                  {selectedItemForView.storageDetails ? `${selectedItemForView.storageDetails.locationCode} (${selectedItemForView.storageDetails.locationName})` : 'Unassigned'}
                </p>
              </div>

              <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-slate-500 block text-[10px]">Current Status</span>
                <p className="font-bold text-emerald-400">{selectedItemForView.status}</p>
              </div>
            </div>

            {/* Indicator Results */}
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2 text-xs font-mono">
              <h4 className="font-bold text-cyan-300 uppercase text-[11px]">Sterilization Release & Indicator Verification</h4>
              <div className="grid grid-cols-2 gap-2 text-slate-300">
                <div>External Indicator: <strong className="text-emerald-400">PASS</strong></div>
                <div>Internal Indicator: <strong className="text-emerald-400">PASS</strong></div>
                <div>Physical Chart Check: <strong className="text-emerald-400">VERIFIED</strong></div>
                <div>Biological Indicator: <strong className="text-emerald-400">PASS / RELEASED</strong></div>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedItemForView(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono font-bold cursor-pointer"
              >
                Close Record
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MOVE LOCATION MODAL */}
      {showMoveModal && itemToMove && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-2xl animate-fade-in relative">
            <button
              type="button"
              onClick={() => setShowMoveModal(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-xl bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-indigo-400" />
                <span>Move Package Storage Location</span>
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Package: <strong className="text-cyan-300">{itemToMove.packagingDetails?.packageId || itemToMove.referenceId}</strong> ({itemToMove.trayName})
              </p>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-mono font-bold text-slate-300 uppercase block">
                Select New Storage Rack / Shelf:
              </label>

              <select
                value={newLocationCode}
                onChange={(e) => setNewLocationCode(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-2xl p-3 text-xs text-slate-200 font-mono"
              >
                {STORAGE_LOCATIONS.filter(l => l.code !== 'SS-06').map(l => (
                  <option key={l.code} value={l.code}>
                    {l.code} — {l.name} ({l.occupied}/{l.capacity} occupied)
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setShowMoveModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono font-bold cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleExecuteMoveLocation}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-bold cursor-pointer shadow-lg"
              >
                Confirm Relocation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* QUARANTINE / HOLD MODAL */}
      {showQuarantineModal && itemToQuarantine && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-rose-500/50 rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-2xl animate-fade-in relative">
            <button
              type="button"
              onClick={() => setShowQuarantineModal(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-xl bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-rose-300 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-rose-400" />
                <span>Place Package on Quarantine / Hold</span>
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Package: <strong className="text-cyan-300">{itemToQuarantine.packagingDetails?.packageId || itemToQuarantine.referenceId}</strong>
              </p>
            </div>

            <div className="space-y-4 text-xs font-mono">
              <div className="space-y-2">
                <label className="text-slate-300 font-bold uppercase block">
                  Select Quarantine Reason Category:
                </label>
                <select
                  value={quarantineReasonCategory}
                  onChange={(e) => setQuarantineReasonCategory(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-rose-500 rounded-2xl p-3 text-slate-200"
                >
                  <option value="Package damage">Package damage (Tear, puncture, or split seal)</option>
                  <option value="Wet / compromised package">Wet or compromised package (Moisture spots)</option>
                  <option value="Missing label">Missing or unreadable barcode label</option>
                  <option value="Unclear sterilization release">Unclear sterilization release or missing signoff</option>
                  <option value="Failed / pending indicator result">Failed / pending indicator result</option>
                  <option value="Expired or policy-defined review required">Expired or policy-defined review required</option>
                  <option value="Traceability discrepancy">Traceability discrepancy</option>
                  <option value="Other">Other storage exception</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-slate-300 font-bold uppercase block">
                  Detailed Reason / Notes (Mandatory):
                </label>
                <textarea
                  rows={3}
                  value={quarantineNotesInput}
                  onChange={(e) => setQuarantineNotesInput(e.target.value)}
                  placeholder="Explain why this package is being quarantined..."
                  className="w-full bg-slate-950 border border-slate-800 focus:border-rose-500 rounded-2xl p-3 text-slate-200 placeholder-slate-600"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setShowQuarantineModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono font-bold cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleExecutePlaceOnHold}
                className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-mono font-bold cursor-pointer shadow-lg"
              >
                Place on Quarantine Hold
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DISCREET CREATOR MARK */}
      <div className="pt-6 border-t border-slate-800/80">
        <CreatorMark />
      </div>

    </div>
  );
};
