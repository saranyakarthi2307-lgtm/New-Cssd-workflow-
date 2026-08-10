import React, { useState } from 'react';
import { 
  Send, 
  PackageCheck, 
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
  MapPin, 
  AlertOctagon, 
  CheckSquare, 
  Square, 
  QrCode, 
  Layers, 
  Printer, 
  Building2, 
  UserCheck, 
  FileCheck, 
  Flame, 
  Wind, 
  Warehouse,
  ShieldCheck,
  Zap,
  Lock,
  Unlock,
  CornerDownRight,
  RefreshCw
} from 'lucide-react';
import { User, ReceivedItem } from '../../types';
import { CreatorMark } from '../Common/CreatorMark';

interface DispatchModuleProps {
  user: User;
  onBackToDashboard: () => void;
  receivingQueue?: ReceivedItem[];
  onUpdateQueue?: (queue: ReceivedItem[]) => void;
}

export interface DepartmentRequest {
  requestId: string;
  department: string;
  requestedBy: string;
  contactLocation: string;
  requestTimestamp: string;
  priority: 'STAT' | 'Urgent' | 'Routine';
  requiredSetName: string;
  quantity: number;
  requiredByTime: string;
  status: 'Pending Request' | 'Picking in Progress' | 'Picked — Awaiting Final Verification' | 'Dispatched — Handover Recorded' | 'On Hold' | 'Blocked';
  specialInstructions?: string;
  assignedPackageId?: string;
  dispatchId?: string;
}

export interface DispatchLogEntry {
  dispatchId: string;
  requestId: string;
  packageId: string;
  setName: string;
  department: string;
  quantity: number;
  priority: 'STAT' | 'Urgent' | 'Routine';
  operator: string;
  receivingStaff: string;
  dispatchTime: string;
  status: 'Dispatched — Handover Recorded' | 'On Hold' | 'Blocked';
}

// Demo Department Requests
const INITIAL_REQUESTS: DepartmentRequest[] = [
  {
    requestId: 'REQ-2026-OT-0185',
    department: 'Operating Theatre (OT)',
    requestedBy: 'Nurse Sarah (OT-02)',
    contactLocation: 'OR-02 Anteroom Ext 4012',
    requestTimestamp: '10:15 AM',
    priority: 'STAT',
    requiredSetName: 'Trauma Requisition Set',
    quantity: 1,
    requiredByTime: 'Immediate (10:30 AM)',
    status: 'Pending Request',
    specialInstructions: 'STAT Emergency Polytrauma case in OR-02. Immediate handover required to Anteroom.'
  },
  {
    requestId: 'REQ-2026-ORT-0190',
    department: 'Orthopaedics',
    requestedBy: 'Dr. Vance (Ortho OR-05)',
    contactLocation: 'OR-05 Clean Core Ext 4015',
    requestTimestamp: '09:45 AM',
    priority: 'Urgent',
    requiredSetName: 'Major Hip Reconstruction Set A',
    quantity: 1,
    requiredByTime: '11:00 AM',
    status: 'Picking in Progress',
    specialInstructions: 'Total Hip Arthroplasty scheduled 11:15 AM. Container verify filter seals.'
  },
  {
    requestId: 'REQ-2026-ENDO-0142',
    department: 'Gastroenterology',
    requestedBy: 'Nurse Clara (Endoscopy Bay 3)',
    contactLocation: 'Endo Suite 3 Ext 3088',
    requestTimestamp: '09:00 AM',
    priority: 'Routine',
    requiredSetName: 'Flexible Video Colonoscope Set',
    quantity: 1,
    requiredByTime: '12:00 PM',
    status: 'Picked — Awaiting Final Verification',
    specialInstructions: 'ETO sterilized scope. Verify aeration certificate before dispatch.'
  },
  {
    requestId: 'REQ-2026-GEN-0198',
    department: 'General Surgery',
    requestedBy: 'Nurse Joan (OR-04)',
    contactLocation: 'OR-04 Prep Bay Ext 4014',
    requestTimestamp: '08:30 AM',
    priority: 'Routine',
    requiredSetName: 'Laparoscopic Appendectomy Instrument Set',
    quantity: 1,
    requiredByTime: '01:30 PM',
    status: 'Dispatched — Handover Recorded',
    specialInstructions: 'Routine laparoscopic tray. Staged on OT Dispatch Rack.',
    assignedPackageId: 'PKG-2026-5182',
    dispatchId: 'DSP-2026-0810-001'
  },
  {
    requestId: 'REQ-2026-ICU-0205',
    department: 'ICU',
    requestedBy: 'Nurse Marcus (ICU Bed 8)',
    contactLocation: 'Main ICU Clean Room Ext 2200',
    requestTimestamp: '10:00 AM',
    priority: 'Urgent',
    requiredSetName: 'Tracheostomy Surgical Insertion Tray',
    quantity: 2,
    requiredByTime: '11:30 AM',
    status: 'Pending Request',
    specialInstructions: 'Bedside airway intervention kit for ICU Bed 8.'
  },
  {
    requestId: 'REQ-2026-EMG-0211',
    department: 'Emergency',
    requestedBy: 'Nurse David (ER Trauma Bay 1)',
    contactLocation: 'ER Trauma Storage Ext 1102',
    requestTimestamp: '10:20 AM',
    priority: 'STAT',
    requiredSetName: 'Vascular Bypass Micro Instrument Set',
    quantity: 1,
    requiredByTime: 'Immediate (10:35 AM)',
    status: 'On Hold',
    specialInstructions: 'ER Trauma Bay 1 requested set. Package PKG-2026-5145 in Quarantine.'
  }
];

// Initial Demo Sterile Stock Available in Storage
const DEMO_STORAGE_STOCK: ReceivedItem[] = [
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
    remarks: 'High turnover trauma set. Released from Steam Autoclave ST-2026-0809-004.',
    status: 'In Sterile Storage',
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
      expiryDate: '2026-08-13',
      externalIndicator: { present: true, type: 'Class 1 Autoclave Tape', lotNumber: 'EXT-ST-01', status: 'PASS' },
      internalIndicator: { present: true, type: 'Class 5 Integrating Indicator', lotNumber: 'INT-ST-05', status: 'PASS' },
      sealIntegrityPassed: true,
      decision: 'PASS — READY FOR STERILIZATION'
    },
    storageDetails: {
      storageRefId: 'STR-2026-3008',
      locationCode: 'SS-01',
      locationName: 'Sterile Rack A (Shelf A1)',
      receivedBy: 'Tech STR-104',
      storageTimestamp: '08:45 AM',
      packageIntegrityPassed: true,
      labelReadablePassed: true,
      sterilizationReleaseVerified: true,
      ciVerified: true,
      biVerified: true,
      status: 'In Sterile Storage',
      notes: 'Available for immediate dispatch.'
    }
  },
  {
    id: 'rcv-str-202',
    referenceId: 'RCV-2026-9042',
    department: 'Orthopaedics',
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
      expiryDate: '2026-08-17',
      externalIndicator: { present: true, type: 'Container Lock Indicator', lotNumber: 'EXT-LCK-02', status: 'PASS' },
      internalIndicator: { present: true, type: 'Class 6 Emulating Indicator', lotNumber: 'INT-ST-06', status: 'PASS' },
      sealIntegrityPassed: true,
      decision: 'PASS — READY FOR STERILIZATION'
    },
    storageDetails: {
      storageRefId: 'STR-2026-3010',
      locationCode: 'SS-01',
      locationName: 'Sterile Rack A (Shelf A2)',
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

export const DispatchModule: React.FC<DispatchModuleProps> = ({
  user,
  onBackToDashboard,
  receivingQueue: propsQueue,
  onUpdateQueue
}) => {
  // Department requests state
  const [requests, setRequests] = useState<DepartmentRequest[]>(INITIAL_REQUESTS);

  // Available stock state
  const [localStock, setLocalStock] = useState<ReceivedItem[]>(DEMO_STORAGE_STOCK);
  const availableStock = propsQueue ? propsQueue.filter(i => 
    i.status === 'In Sterile Storage' || 
    i.status === 'Ready for Issue' || 
    i.status === 'In Storage Quarantine / Hold' ||
    i.status === 'Released to Sterile Storage'
  ) : localStock;

  // Selected Department Request
  const [selectedRequest, setSelectedRequest] = useState<DepartmentRequest>(INITIAL_REQUESTS[0]);

  // Selected Package to fulfill request
  const [selectedPackage, setSelectedPackage] = useState<ReceivedItem | null>(
    DEMO_STORAGE_STOCK.find(p => p.trayName === INITIAL_REQUESTS[0].requiredSetName) || DEMO_STORAGE_STOCK[0]
  );

  // Active Tab
  const [activeTab, setActiveTab] = useState<'requests' | 'picking' | 'verification' | 'dispatch' | 'logs'>('requests');

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [priorityFilter, setPriorityFilter] = useState<string>('ALL'); // ALL, STAT, Urgent, Routine, Pending, Ready, Dispatched, On Hold

  // Picking Checklist (9 checks)
  const [pickingChecklist, setPickingChecklist] = useState({
    correctRequestVerified: true,
    correctDepartmentVerified: true,
    correctSetVerified: true,
    correctQuantityVerified: true,
    packageIdVerified: true,
    sterilizationReleaseVerified: true,
    packageIntegrityVerified: true,
    expirySterilityChecked: true,
    storageLocationVerified: true
  });

  // Final Dispatch Verification Checklist (7 checks)
  const [dispatchChecklist, setDispatchChecklist] = useState({
    labelMatchesRequest: true,
    packageIntegrityIntact: true,
    correctSetAndQuantity: true,
    correctDepartment: true,
    correctPriority: true,
    noQuarantineHoldStatus: true,
    documentationComplete: true
  });

  // Handover Form State
  const [receivingStaffName, setReceivingStaffName] = useState<string>('Nurse Sarah (OT Lead)');
  const [receivingLocation, setReceivingLocation] = useState<string>('OR-02 Anteroom');
  const [handoverRemarks, setHandoverRemarks] = useState<string>('Handover completed directly to OR-02 Anteroom staff with signed receipt.');

  // Handover Receipt Modal State
  const [completedHandoverReceipt, setCompletedHandoverReceipt] = useState<{
    dispatchId: string;
    requestId: string;
    packageId: string;
    setName: string;
    department: string;
    quantity: number;
    sterilizationMethod: string;
    loadId: string;
    dispatchedBy: string;
    receivedBy: string;
    location: string;
    timestamp: string;
    status: string;
  } | null>(null);

  // Dispatch Audit Log State
  const [dispatchLogs, setDispatchLogs] = useState<DispatchLogEntry[]>([
    {
      dispatchId: 'DSP-2026-0810-001',
      requestId: 'REQ-2026-GEN-0198',
      packageId: 'PKG-2026-5182',
      setName: 'Laparoscopic Appendectomy Instrument Set',
      department: 'General Surgery',
      quantity: 1,
      priority: 'Routine',
      operator: user.name,
      receivingStaff: 'Nurse Joan (OR-04)',
      dispatchTime: '09:15 AM',
      status: 'Dispatched — Handover Recorded'
    }
  ]);

  // Blocked Dispatch Reason Modal State
  const [blockedReasonMessage, setBlockedReasonMessage] = useState<string | null>(null);

  // Helpers
  const allPickingPassed = Object.values(pickingChecklist).every(v => v);
  const allDispatchPassed = Object.values(dispatchChecklist).every(v => v);

  const togglePickingCheck = (key: keyof typeof pickingChecklist) => {
    setPickingChecklist(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleDispatchCheck = (key: keyof typeof dispatchChecklist) => {
    setDispatchChecklist(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Helper to test if selected package is valid for dispatch
  const isPackageDispatchable = (pkg: ReceivedItem | null): { dispatchable: boolean; reason?: string } => {
    if (!pkg) return { dispatchable: false, reason: 'No sterile package selected for dispatch.' };

    if (pkg.status === 'In Storage Quarantine / Hold') {
      return { 
        dispatchable: false, 
        reason: `Package ${pkg.packagingDetails?.packageId || pkg.referenceId} is currently in STORAGE QUARANTINE / HOLD (${pkg.storageDetails?.quarantineReason || 'Integrity defect'}). Dispatch is strictly BLOCKED.` 
      };
    }

    if (pkg.packagingDetails?.decision === 'HOLD — PACKAGING EXCEPTION') {
      return { dispatchable: false, reason: 'Packaging exception hold detected on this item.' };
    }

    if (pkg.sterilizationDetails && pkg.sterilizationDetails.decision !== 'RELEASED TO STERILE STORAGE') {
      return { dispatchable: false, reason: 'Sterilization release decision is not approved.' };
    }

    if (pkg.etoDetails && pkg.etoDetails.decision !== 'RELEASED TO STERILE STORAGE') {
      return { dispatchable: false, reason: 'ETO Sterilization release decision is not approved.' };
    }

    if (pkg.packagingDetails?.sealIntegrityPassed === false) {
      return { dispatchable: false, reason: 'Package barrier integrity or seal check failed.' };
    }

    return { dispatchable: true };
  };

  // Select Request Handler
  const handleSelectRequest = (req: DepartmentRequest) => {
    setSelectedRequest(req);
    // Find matching package in stock
    const matchingStock = availableStock.find(p => p.trayName === req.requiredSetName && p.status !== 'In Storage Quarantine / Hold');
    if (matchingStock) {
      setSelectedPackage(matchingStock);
    } else {
      // Find any stock with same set
      const anyStock = availableStock.find(p => p.trayName === req.requiredSetName);
      setSelectedPackage(anyStock || null);
    }

    // Set default receiving staff/loc from request
    setReceivingStaffName(req.requestedBy);
    setReceivingLocation(req.contactLocation);
  };

  // Workflow Step 1: CONFIRM PICK
  const handleConfirmPick = () => {
    if (!selectedPackage) {
      alert('Please select a valid sterile package from Storage to fulfill this request.');
      return;
    }

    const { dispatchable, reason } = isPackageDispatchable(selectedPackage);
    if (!dispatchable) {
      setBlockedReasonMessage(reason || 'Package is not eligible for dispatch.');
      return;
    }

    if (!allPickingPassed) {
      alert('Please complete all 9 picking & verification checklist items before proceeding.');
      return;
    }

    // Update request status
    const updatedReqs = requests.map(r => {
      if (r.requestId === selectedRequest.requestId) {
        return {
          ...r,
          status: 'Picked — Awaiting Final Verification' as const,
          assignedPackageId: selectedPackage.packagingDetails?.packageId || selectedPackage.referenceId
        };
      }
      return r;
    });
    setRequests(updatedReqs);
    setSelectedRequest({
      ...selectedRequest,
      status: 'Picked — Awaiting Final Verification',
      assignedPackageId: selectedPackage.packagingDetails?.packageId || selectedPackage.referenceId
    });

    setActiveTab('verification');
  };

  // Workflow Step 2: EXECUTE FINAL DISPATCH & HANDOVER
  const handleExecuteDispatch = () => {
    if (!selectedPackage) {
      alert('No sterile package selected.');
      return;
    }

    const { dispatchable, reason } = isPackageDispatchable(selectedPackage);
    if (!dispatchable) {
      setBlockedReasonMessage(reason || 'Package is not eligible for dispatch.');
      return;
    }

    if (!allDispatchPassed) {
      alert('Please complete all 7 final dispatch verification checklist items.');
      return;
    }

    if (!receivingStaffName.trim()) {
      alert('Please enter receiving staff name or employee identifier.');
      return;
    }

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const dispatchId = `DSP-2026-${new Date().getMonth() + 1}${new Date().getDate()}-${Math.floor(100 + Math.random() * 900)}`;
    const pkgId = selectedPackage.packagingDetails?.packageId || selectedPackage.referenceId;
    const loadId = selectedPackage.sterilizationDetails?.loadId || selectedPackage.etoDetails?.loadId || 'ST-2026-LOAD-01';
    const method = selectedPackage.etoDetails ? 'ETO Gas Sterilization' : 'Steam Autoclave';

    // 1. Update Request
    const updatedReqs = requests.map(r => {
      if (r.requestId === selectedRequest.requestId) {
        return {
          ...r,
          status: 'Dispatched — Handover Recorded' as const,
          assignedPackageId: pkgId,
          dispatchId
        };
      }
      return r;
    });
    setRequests(updatedReqs);

    // 2. Update Queue in App State if applicable
    if (propsQueue && onUpdateQueue) {
      const updatedQ = propsQueue.map(item => {
        if (item.id === selectedPackage.id) {
          return {
            ...item,
            status: 'Ready for Issue' as const,
            dispatchDetails: {
              dispatchId,
              requestId: selectedRequest.requestId,
              receivingDepartment: selectedRequest.department,
              receivingStaff: receivingStaffName,
              receivingLocation,
              dispatchOperator: user.name,
              dispatchTimestamp: timestamp,
              handoverRemarks,
              status: 'Dispatched — Handover Recorded' as const
            }
          };
        }
        return item;
      });
      onUpdateQueue(updatedQ);
    }

    // 3. Add to Audit Log
    const newLog: DispatchLogEntry = {
      dispatchId,
      requestId: selectedRequest.requestId,
      packageId: pkgId,
      setName: selectedRequest.requiredSetName,
      department: selectedRequest.department,
      quantity: selectedRequest.quantity,
      priority: selectedRequest.priority,
      operator: user.name,
      receivingStaff: receivingStaffName,
      dispatchTime: timestamp,
      status: 'Dispatched — Handover Recorded'
    };
    setDispatchLogs([newLog, ...dispatchLogs]);

    // 4. Pop Handover Receipt Modal
    setCompletedHandoverReceipt({
      dispatchId,
      requestId: selectedRequest.requestId,
      packageId: pkgId,
      setName: selectedRequest.requiredSetName,
      department: selectedRequest.department,
      quantity: selectedRequest.quantity,
      sterilizationMethod: method,
      loadId,
      dispatchedBy: `${user.name} (${user.employeeId})`,
      receivedBy: receivingStaffName,
      location: receivingLocation,
      timestamp,
      status: 'HANDOVER COMPLETED'
    });
  };

  // Workflow Action: PLACE REQUEST ON HOLD
  const handlePlaceRequestOnHold = () => {
    const reason = prompt('Enter reason for placing this dispatch request on Hold:');
    if (!reason) return;

    const updatedReqs = requests.map(r => {
      if (r.requestId === selectedRequest.requestId) {
        return {
          ...r,
          status: 'On Hold' as const,
          specialInstructions: `${r.specialInstructions || ''} [ON HOLD: ${reason}]`
        };
      }
      return r;
    });
    setRequests(updatedReqs);
    setSelectedRequest({ ...selectedRequest, status: 'On Hold' });
    alert(`Request ${selectedRequest.requestId} placed on Hold.`);
  };

  // Filtered Requests
  const filteredRequests = requests.filter(req => {
    const q = searchQuery.toLowerCase();
    const matchesSearch = 
      req.requestId.toLowerCase().includes(q) ||
      req.department.toLowerCase().includes(q) ||
      req.requestedBy.toLowerCase().includes(q) ||
      req.requiredSetName.toLowerCase().includes(q) ||
      (req.assignedPackageId && req.assignedPackageId.toLowerCase().includes(q)) ||
      (req.dispatchId && req.dispatchId.toLowerCase().includes(q));

    let matchesPriority = true;
    if (priorityFilter === 'STAT') matchesPriority = req.priority === 'STAT';
    else if (priorityFilter === 'Urgent') matchesPriority = req.priority === 'Urgent';
    else if (priorityFilter === 'Routine') matchesPriority = req.priority === 'Routine';
    else if (priorityFilter === 'Pending') matchesPriority = req.status === 'Pending Request';
    else if (priorityFilter === 'Ready') matchesPriority = req.status === 'Picked — Awaiting Final Verification';
    else if (priorityFilter === 'Dispatched') matchesPriority = req.status === 'Dispatched — Handover Recorded';
    else if (priorityFilter === 'On Hold') matchesPriority = req.status === 'On Hold';

    return matchesSearch && matchesPriority;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fade-in relative pb-12">
      
      {/* 1. HEADER BANNER */}
      <div className="relative overflow-hidden bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={onBackToDashboard}
                id="dispatch-back-dashboard-btn"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-300 text-xs font-medium transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Dashboard
              </button>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
                <Send className="w-3.5 h-3.5 text-emerald-400" /> Issue & Dispatch Workstation
              </span>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700">
                <Clock className="w-3 h-3 text-emerald-400" /> {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
              Issue & <span className="text-emerald-400">Dispatch Workstation</span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
              Sterile Set Request, Picking, Verification, Handover & Dispatch • Direct OT & clinical department fulfillment with mandatory safety verification, STAT priority routing & full lifecycle traceability.
            </p>
          </div>

          {/* Operator Badge */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 shrink-0">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-emerald-400">
                <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
                <span>Dispatch Counter Active</span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono">
                Station: <strong className="text-cyan-300">OT Transfer Airlock #01</strong>
              </p>
            </div>

            <div className="hidden sm:block w-px h-8 bg-slate-800" />

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 flex items-center justify-center font-bold text-sm font-mono">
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

      {/* SAFETY & WORKFLOW RULE BANNER */}
      <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-2xl flex items-start gap-3 shadow-lg">
        <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs text-slate-300">
          <p className="font-semibold text-slate-200 flex items-center gap-2">
            <span>Mandatory CSSD Safety Rule:</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
              ISO 11607 & ST79 Compliant
            </span>
          </p>
          <p className="text-slate-400 leading-relaxed text-[11px]">
            Dispatch requires: <strong>Request verification</strong> + <strong>Package verification</strong> + <strong>Sterilization release verification</strong> + <strong>Package integrity verification</strong> + <strong>Final handover verification</strong>. Items in storage cannot be issued without complete physical barrier & indicator checks.
          </p>
        </div>
      </div>

      {/* 2. SUMMARY CARDS (6 OVERVIEW CARDS) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl space-y-1">
          <span className="text-[10px] text-slate-400 font-mono block uppercase">Pending Requests</span>
          <p className="text-xl font-extrabold text-blue-400 font-mono">
            {requests.filter(r => r.status === 'Pending Request').length}
          </p>
          <span className="text-[10px] text-slate-500">Awaiting Picking</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl space-y-1">
          <span className="text-[10px] text-slate-400 font-mono block uppercase">STAT / Priority</span>
          <p className="text-xl font-extrabold text-rose-400 font-mono flex items-center gap-1">
            <Zap className="w-4 h-4 text-rose-400 animate-bounce" />
            {requests.filter(r => r.priority === 'STAT').length}
          </p>
          <span className="text-[10px] text-slate-500">Immediate Action</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl space-y-1">
          <span className="text-[10px] text-slate-400 font-mono block uppercase">Picking in Progress</span>
          <p className="text-xl font-extrabold text-amber-400 font-mono">
            {requests.filter(r => r.status === 'Picking in Progress').length}
          </p>
          <span className="text-[10px] text-slate-500">Storage Retrieval</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl space-y-1">
          <span className="text-[10px] text-slate-400 font-mono block uppercase">Ready for Dispatch</span>
          <p className="text-xl font-extrabold text-cyan-400 font-mono">
            {requests.filter(r => r.status === 'Picked — Awaiting Final Verification').length}
          </p>
          <span className="text-[10px] text-slate-500">Awaiting Handover</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl space-y-1">
          <span className="text-[10px] text-slate-400 font-mono block uppercase">Dispatched Today</span>
          <p className="text-xl font-extrabold text-emerald-400 font-mono">
            {requests.filter(r => r.status === 'Dispatched — Handover Recorded').length}
          </p>
          <span className="text-[10px] text-slate-500">Handover Complete</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl space-y-1">
          <span className="text-[10px] text-slate-400 font-mono block uppercase">Handover Pending</span>
          <p className="text-xl font-extrabold text-indigo-400 font-mono">
            {requests.filter(r => r.status === 'On Hold').length}
          </p>
          <span className="text-[10px] text-slate-500">Review / Exception</span>
        </div>
      </div>

      {/* WORKFLOW LIFECYCLE STEPPER */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 shadow-lg">
        <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-2 flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-bold text-emerald-300">
            <QrCode className="w-3.5 h-3.5 text-emerald-400" /> CSSD Full Lifecycle Provenance Chain
          </span>
          <span className="text-slate-500">Step 8 of 8 • Final Issue & Dispatch</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 text-[10px] font-mono">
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

          <div className="p-2 rounded-xl bg-slate-950 text-slate-400 border border-slate-800/80 flex items-center gap-1.5">
            <span className="w-4 h-4 rounded-full bg-slate-800 text-slate-300 flex items-center justify-center font-bold text-[9px]">7</span>
            <span className="truncate">Storage</span>
          </div>

          <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 flex items-center gap-1.5 font-bold shadow-md">
            <span className="w-4 h-4 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center font-extrabold text-[9px]">8</span>
            <span className="truncate">Issue / Dispatch</span>
          </div>
        </div>
      </div>

      {/* TABS NAVIGATION */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setActiveTab('requests')}
            className={`
              px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer
              ${activeTab === 'requests'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }
            `}
          >
            <Building2 className="w-4 h-4 text-emerald-400" />
            <span>Department Requests ({requests.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('picking')}
            className={`
              px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer
              ${activeTab === 'picking'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }
            `}
          >
            <PackageCheck className="w-4 h-4 text-amber-400" />
            <span>Picking & Verification</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('verification')}
            className={`
              px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer
              ${activeTab === 'verification'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }
            `}
          >
            <CheckSquare className="w-4 h-4 text-cyan-400" />
            <span>Final Dispatch Verification</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('dispatch')}
            className={`
              px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer
              ${activeTab === 'dispatch'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }
            `}
          >
            <Send className="w-4 h-4 text-blue-400" />
            <span>Dispatch & Handover</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('logs')}
            className={`
              px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer
              ${activeTab === 'logs'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }
            `}
          >
            <FileSpreadsheet className="w-4 h-4 text-indigo-400" />
            <span>Dispatch Activity Log ({dispatchLogs.length})</span>
          </button>
        </div>
      </div>

      {/* TAB 1: DEPARTMENT REQUEST QUEUE & SELECTION */}
      {activeTab === 'requests' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* LEFT 2 COLS: REQUEST QUEUE */}
          <div className="lg:col-span-2 space-y-4">
            
            {/* SEARCH & FILTER BAR */}
            <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative flex-1 w-full">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by Request ID, Department, Set Name, or Staff..."
                  className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-2xl py-2.5 px-4 pl-10 text-xs text-slate-200 placeholder-slate-500"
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

              <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 text-xs">
                <span className="text-slate-500 font-mono text-[11px] shrink-0 mr-1">Filter:</span>
                {[
                  { id: 'ALL', label: 'All' },
                  { id: 'STAT', label: 'STAT' },
                  { id: 'Urgent', label: 'Urgent' },
                  { id: 'Routine', label: 'Routine' },
                  { id: 'Pending', label: 'Pending' },
                  { id: 'Ready', label: 'Ready' },
                  { id: 'Dispatched', label: 'Dispatched' }
                ].map(f => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setPriorityFilter(f.id)}
                    className={`
                      px-3 py-1.5 rounded-xl font-mono text-[11px] font-bold transition-all cursor-pointer shrink-0
                      ${priorityFilter === f.id
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-slate-200'
                      }
                    `}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* REQUEST LIST CARDS */}
            <div className="space-y-3">
              {filteredRequests.length > 0 ? (
                filteredRequests.map(req => {
                  const isSelected = selectedRequest.requestId === req.requestId;
                  const isStat = req.priority === 'STAT';

                  return (
                    <div
                      key={req.requestId}
                      onClick={() => handleSelectRequest(req)}
                      className={`
                        p-4 rounded-3xl border transition-all cursor-pointer space-y-3 relative overflow-hidden
                        ${isSelected
                          ? 'bg-slate-900/95 border-emerald-500/60 ring-2 ring-emerald-500/20 shadow-xl'
                          : 'bg-slate-900/80 border-slate-800/80 hover:border-slate-700'
                        }
                        ${isStat ? 'border-l-4 border-l-rose-500' : ''}
                      `}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/60 pb-2.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-xs font-bold text-slate-100 flex items-center gap-1.5">
                            <Building2 className="w-3.5 h-3.5 text-emerald-400" /> {req.requestId}
                          </span>

                          <span className={`
                            px-2.5 py-0.5 rounded-full text-[10px] font-mono font-extrabold uppercase border flex items-center gap-1
                            ${isStat 
                              ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse' 
                              : req.priority === 'Urgent'
                                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                                : 'bg-slate-800 text-slate-300 border-slate-700'
                            }
                          `}>
                            {isStat && <Zap className="w-3 h-3 text-rose-400" />}
                            {req.priority}
                          </span>

                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-semibold">
                            Required: {req.requiredByTime}
                          </span>
                        </div>

                        <span className={`
                          px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase border shrink-0
                          ${req.status === 'Dispatched — Handover Recorded'
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                            : req.status === 'Picked — Awaiting Final Verification'
                              ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                              : req.status === 'Picking in Progress'
                                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                                : req.status === 'On Hold'
                                  ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                                  : 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                          }
                        `}>
                          {req.status}
                        </span>
                      </div>

                      {/* ITEM & DEPT BRIEF */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div>
                          <p className="text-slate-400 font-mono text-[11px]">Requested Set / Tray:</p>
                          <p className="font-bold text-slate-100 text-sm">{req.requiredSetName}</p>
                          <p className="text-[11px] text-emerald-400 font-mono mt-0.5">Quantity: {req.quantity} Set(s)</p>
                        </div>

                        <div>
                          <p className="text-slate-400 font-mono text-[11px]">Target Department & Location:</p>
                          <p className="font-semibold text-slate-200">{req.department}</p>
                          <p className="text-[11px] text-slate-400 font-mono mt-0.5">{req.requestedBy} • {req.contactLocation}</p>
                        </div>
                      </div>

                      {req.specialInstructions && (
                        <div className="p-2.5 bg-slate-950/80 rounded-xl border border-slate-800 text-[11px] text-amber-300 flex items-start gap-2">
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                          <span>{req.specialInstructions}</span>
                        </div>
                      )}

                      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-1 border-t border-slate-800/40">
                        <span>Requested at: {req.requestTimestamp}</span>
                        <span className="text-emerald-400 font-semibold hover:underline flex items-center gap-1">
                          Select for Picking & Fulfillment <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="bg-slate-900/80 border border-slate-800 p-8 rounded-3xl text-center text-slate-400">
                  <p className="text-xs">No department requests match the search or priority filter.</p>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT 1 COL: ACTIVE REQUEST DETAILS & STOCK FULFILLMENT */}
          <div className="space-y-4">
            
            {/* SELECTED REQUEST CARD */}
            <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-3xl space-y-4 shadow-xl">
              <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-emerald-400 font-mono uppercase tracking-wider block">Fulfillment Target</span>
                  <h3 className="text-base font-bold text-slate-100 font-mono">{selectedRequest.requestId}</h3>
                </div>
                <span className={`
                  px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase border
                  ${selectedRequest.priority === 'STAT' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-slate-800 text-slate-300 border-slate-700'}
                `}>
                  {selectedRequest.priority}
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-slate-400 font-mono text-[11px]">Requested Set:</span>
                  <p className="font-extrabold text-slate-100 text-sm text-cyan-300">{selectedRequest.requiredSetName}</p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] font-mono pt-1">
                  <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block">Department:</span>
                    <strong className="text-slate-200">{selectedRequest.department}</strong>
                  </div>
                  <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block">Required By:</span>
                    <strong className="text-amber-300">{selectedRequest.requiredByTime}</strong>
                  </div>
                </div>

                <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 text-[11px]">
                  <span className="text-slate-400 font-mono block">Requesting Officer & Location:</span>
                  <p className="font-semibold text-slate-200 mt-0.5">{selectedRequest.requestedBy}</p>
                  <p className="text-slate-400 text-[10px] font-mono">{selectedRequest.contactLocation}</p>
                </div>
              </div>

              {/* STOCK SELECTION MODULE */}
              <div className="border-t border-slate-800 pt-3 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                    <Warehouse className="w-4 h-4 text-cyan-400" /> Match Sterile Storage Stock
                  </span>
                  <span className="text-[10px] font-mono text-cyan-300">
                    {availableStock.filter(s => s.trayName === selectedRequest.requiredSetName).length} In Stock
                  </span>
                </div>

                <p className="text-[11px] text-slate-400">
                  Select an available sterile package from storage for picking:
                </p>

                <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                  {availableStock.map(pkg => {
                    const pkgId = pkg.packagingDetails?.packageId || pkg.referenceId;
                    const isMatch = pkg.trayName === selectedRequest.requiredSetName;
                    const isSelectedPkg = selectedPackage?.id === pkg.id;
                    const isQuarantined = pkg.status === 'In Storage Quarantine / Hold';

                    return (
                      <div
                        key={pkg.id}
                        onClick={() => setSelectedPackage(pkg)}
                        className={`
                          p-3 rounded-2xl border text-xs transition-all cursor-pointer space-y-1.5
                          ${isSelectedPkg
                            ? 'bg-cyan-950/60 border-cyan-500 text-cyan-200 ring-1 ring-cyan-500/30'
                            : isMatch
                              ? 'bg-slate-950 border-slate-700 hover:border-cyan-500/50'
                              : 'bg-slate-950/50 border-slate-800/80 opacity-60 hover:opacity-100'
                          }
                          ${isQuarantined ? 'border-rose-500/60 bg-rose-950/20' : ''}
                        `}
                      >
                        <div className="flex items-center justify-between font-mono text-[11px]">
                          <span className="font-bold text-slate-100 flex items-center gap-1">
                            <Box className="w-3.5 h-3.5 text-cyan-400" /> {pkgId}
                          </span>
                          <span className={`
                            px-2 py-0.2 rounded-md font-extrabold text-[9px] uppercase border
                            ${isQuarantined
                              ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                              : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                            }
                          `}>
                            {pkg.status}
                          </span>
                        </div>

                        <p className="font-semibold text-slate-200 text-xs">{pkg.trayName}</p>

                        <div className="grid grid-cols-2 gap-1 text-[10px] font-mono text-slate-400 pt-1 border-t border-slate-800/40">
                          <span>Rack: <strong className="text-indigo-300">{pkg.storageDetails?.locationCode || 'SS-01'}</strong></span>
                          <span>Load: <strong className="text-slate-300">{pkg.sterilizationDetails?.loadId || pkg.etoDetails?.loadId || 'ST-004'}</strong></span>
                        </div>

                        {isQuarantined && (
                          <div className="text-[10px] text-rose-400 font-bold flex items-center gap-1 pt-1">
                            <ShieldAlert className="w-3 h-3 text-rose-400" /> Dispatch Blocked — Quarantined
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* ACTION BUTTON */}
                <button
                  type="button"
                  onClick={() => {
                    if (!selectedPackage) {
                      alert('Select a package first.');
                      return;
                    }
                    const { dispatchable, reason } = isPackageDispatchable(selectedPackage);
                    if (!dispatchable) {
                      setBlockedReasonMessage(reason || 'Dispatch blocked.');
                      return;
                    }
                    setActiveTab('picking');
                  }}
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <PackageCheck className="w-4 h-4" />
                  <span>PROCEED TO PICKING WORKFLOW</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PICKING & VERIFICATION WORKFLOW */}
      {activeTab === 'picking' && (
        <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-3xl space-y-6 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-wider block">Step 1 of 2 • Storage Fulfillment</span>
              <h2 className="text-xl font-extrabold text-slate-100 flex items-center gap-2">
                <PackageCheck className="w-5 h-5 text-amber-400" /> Sterile Stock Picking & Verification Checklist
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-slate-400">Request ID:</span>
              <span className="px-3 py-1 rounded-xl bg-slate-950 border border-slate-800 text-emerald-300 font-mono text-xs font-bold">
                {selectedRequest.requestId}
              </span>
            </div>
          </div>

          {/* DUAL COMPARISON CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* REQUEST CARD */}
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2 text-xs">
              <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold block">1. Target Department Requisition</span>
              <div className="flex items-center justify-between">
                <h4 className="font-extrabold text-slate-100 text-sm">{selectedRequest.requiredSetName}</h4>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 font-mono font-bold">Qty: {selectedRequest.quantity}</span>
              </div>
              <p className="text-slate-300 font-semibold">{selectedRequest.department} ({selectedRequest.requestedBy})</p>
              <p className="text-slate-400 font-mono text-[11px]">Priority: {selectedRequest.priority} • Required By: {selectedRequest.requiredByTime}</p>
            </div>

            {/* MATCHED PACKAGE CARD */}
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2 text-xs">
              <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold block">2. Selected Storage Package</span>
              <div className="flex items-center justify-between">
                <h4 className="font-extrabold text-slate-100 text-sm font-mono text-cyan-300">
                  {selectedPackage?.packagingDetails?.packageId || selectedPackage?.referenceId || 'N/A'}
                </h4>
                <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 font-mono font-bold">
                  Loc: {selectedPackage?.storageDetails?.locationCode || 'SS-01'}
                </span>
              </div>
              <p className="text-slate-300 font-semibold">{selectedPackage?.trayName}</p>
              <p className="text-slate-400 font-mono text-[11px]">
                Load: {selectedPackage?.sterilizationDetails?.loadId || selectedPackage?.etoDetails?.loadId || 'ST-004'} • Status: {selectedPackage?.status}
              </p>
            </div>
          </div>

          {/* 9 MANDATORY CHECKLIST ITEMS */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-200 uppercase font-mono tracking-wider flex items-center justify-between">
              <span>Required Picking & Barrier Verification Items (9 Checks):</span>
              <span className="text-cyan-400">{Object.values(pickingChecklist).filter(Boolean).length} / 9 Verified</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { key: 'correctRequestVerified', label: '1. Correct request ID & department verified' },
                { key: 'correctDepartmentVerified', label: '2. Destination department & location verified' },
                { key: 'correctSetVerified', label: '3. Instrument set name matches requisition' },
                { key: 'correctQuantityVerified', label: '4. Set count & item quantity verified' },
                { key: 'packageIdVerified', label: '5. Unique Package ID barcode matched' },
                { key: 'sterilizationReleaseVerified', label: '6. Sterilization release decision approved' },
                { key: 'packageIntegrityVerified', label: '7. Barrier wrap / container seal intact' },
                { key: 'expirySterilityChecked', label: '8. Expiry date & event sterility verified' },
                { key: 'storageLocationVerified', label: '9. Picked from authorized storage rack' },
              ].map(item => {
                const checked = pickingChecklist[item.key as keyof typeof pickingChecklist];
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => togglePickingCheck(item.key as keyof typeof pickingChecklist)}
                    className={`
                      p-3 rounded-2xl border text-xs font-medium transition-all text-left flex items-center gap-3 cursor-pointer
                      ${checked 
                        ? 'bg-emerald-950/60 border-emerald-500/80 text-emerald-200' 
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                      }
                    `}
                  >
                    {checked ? (
                      <CheckSquare className="w-5 h-5 text-emerald-400 shrink-0" />
                    ) : (
                      <Square className="w-5 h-5 text-slate-600 shrink-0" />
                    )}
                    <span className="text-xs leading-tight">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* FOOTER ACTIONS */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setActiveTab('requests')}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-colors cursor-pointer"
            >
              Back to Requests
            </button>

            <button
              type="button"
              onClick={handleConfirmPick}
              disabled={!allPickingPassed}
              className={`
                px-6 py-3 rounded-2xl font-bold text-xs shadow-xl transition-all flex items-center gap-2 cursor-pointer
                ${allPickingPassed
                  ? 'bg-gradient-to-r from-amber-600 to-emerald-600 hover:from-amber-500 hover:to-emerald-500 text-white'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                }
              `}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>CONFIRM PICK & PROCEED TO FINAL VERIFICATION</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: FINAL DISPATCH VERIFICATION */}
      {activeTab === 'verification' && (
        <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-3xl space-y-6 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider block">Step 2 of 2 • Pre-Dispatch Safety Check</span>
              <h2 className="text-xl font-extrabold text-slate-100 flex items-center gap-2">
                <CheckSquare className="w-5 h-5 text-cyan-400" /> Final Pre-Handover Dispatch Verification
              </h2>
            </div>

            <span className="px-3 py-1 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-xs font-bold">
              Package: {selectedPackage?.packagingDetails?.packageId || selectedPackage?.referenceId || 'PKG-5158'}
            </span>
          </div>

          {/* DISPATCH SUMMARY MATRIX */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
            <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-slate-500 text-[10px] uppercase block">Request ID</span>
              <strong className="text-slate-200">{selectedRequest.requestId}</strong>
            </div>

            <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-slate-500 text-[10px] uppercase block">Sterilization Load ID</span>
              <strong className="text-cyan-300">{selectedPackage?.sterilizationDetails?.loadId || selectedPackage?.etoDetails?.loadId || 'ST-2026-004'}</strong>
            </div>

            <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-slate-500 text-[10px] uppercase block">Destination</span>
              <strong className="text-emerald-300">{selectedRequest.department}</strong>
            </div>

            <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-slate-500 text-[10px] uppercase block">Priority / STAT</span>
              <strong className={selectedRequest.priority === 'STAT' ? 'text-rose-400' : 'text-amber-300'}>{selectedRequest.priority}</strong>
            </div>
          </div>

          {/* 7 MANDATORY FINAL VERIFICATION CHECKS */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-200 uppercase font-mono tracking-wider flex items-center justify-between">
              <span>Final Quality & Safety Clearance Checklist (7 Checks):</span>
              <span className="text-emerald-400">{Object.values(dispatchChecklist).filter(Boolean).length} / 7 Cleared</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { key: 'labelMatchesRequest', label: '1. Package label ID & set description match request' },
                { key: 'packageIntegrityIntact', label: '2. Barrier package integrity intact without punctures/tears' },
                { key: 'correctSetAndQuantity', label: '3. Correct set model & item quantity verified' },
                { key: 'correctDepartment', label: '4. Receiving department & staff contact verified' },
                { key: 'correctPriority', label: '5. Priority routing & time window confirmed' },
                { key: 'noQuarantineHoldStatus', label: '6. Package has NO quarantine, hold or defect status' },
                { key: 'documentationComplete', label: '7. Full sterilization & chemical indicator release documented' },
              ].map(item => {
                const checked = dispatchChecklist[item.key as keyof typeof dispatchChecklist];
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => toggleDispatchCheck(item.key as keyof typeof dispatchChecklist)}
                    className={`
                      p-3.5 rounded-2xl border text-xs font-medium transition-all text-left flex items-center gap-3 cursor-pointer
                      ${checked 
                        ? 'bg-emerald-950/60 border-emerald-500/80 text-emerald-200' 
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                      }
                    `}
                  >
                    {checked ? (
                      <CheckSquare className="w-5 h-5 text-emerald-400 shrink-0" />
                    ) : (
                      <Square className="w-5 h-5 text-slate-600 shrink-0" />
                    )}
                    <span className="text-xs leading-tight">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* FOOTER ACTIONS */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setActiveTab('picking')}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-colors cursor-pointer"
            >
              Back to Picking
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('dispatch')}
              disabled={!allDispatchPassed}
              className={`
                px-6 py-3 rounded-2xl font-bold text-xs shadow-xl transition-all flex items-center gap-2 cursor-pointer
                ${allDispatchPassed
                  ? 'bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-500 hover:to-emerald-500 text-white'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                }
              `}
            >
              <Send className="w-4 h-4" />
              <span>CLEAR FOR HANDOVER & DISPATCH</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB 4: DISPATCH & HANDOVER FORM */}
      {activeTab === 'dispatch' && (
        <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-3xl space-y-6 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider block">Final Action • Custody Transfer</span>
              <h2 className="text-xl font-extrabold text-slate-100 flex items-center gap-2">
                <Send className="w-5 h-5 text-emerald-400" /> Department Handover & Dispatch Recording
              </h2>
            </div>

            <span className="px-3 py-1 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs font-bold">
              Dispatch ID: DSP-2026-0810-001
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* LEFT FORM FIELDS */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-200 uppercase font-mono tracking-wider">
                Handover Verification Fields:
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-400 font-mono text-[11px] mb-1">Receiving Department</label>
                  <input
                    type="text"
                    value={selectedRequest.department}
                    readOnly
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 font-semibold text-slate-200"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-mono text-[11px] mb-1">Receiving Staff / Nurse Identifier *</label>
                  <input
                    type="text"
                    value={receivingStaffName}
                    onChange={(e) => setReceivingStaffName(e.target.value)}
                    placeholder="e.g. Nurse Sarah (OT-02 Lead)"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl py-2.5 px-3 text-slate-100"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-mono text-[11px] mb-1">Handover Location / Transfer Point *</label>
                  <input
                    type="text"
                    value={receivingLocation}
                    onChange={(e) => setReceivingLocation(e.target.value)}
                    placeholder="e.g. OR-02 Anteroom Transfer Counter"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl py-2.5 px-3 text-slate-100"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-mono text-[11px] mb-1">Dispatching Operator (Logged In)</label>
                  <input
                    type="text"
                    value={`${user.name} (${user.employeeId}) — ${user.role}`}
                    readOnly
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-emerald-300 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-mono text-[11px] mb-1">Handover Remarks & Notes</label>
                  <textarea
                    rows={3}
                    value={handoverRemarks}
                    onChange={(e) => setHandoverRemarks(e.target.value)}
                    placeholder="Enter any special handover remarks..."
                    className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl py-2.5 px-3 text-slate-200"
                  />
                </div>
              </div>
            </div>

            {/* RIGHT DISPATCH PREVIEW BOX */}
            <div className="bg-slate-950 p-5 rounded-3xl border border-slate-800 space-y-4 text-xs">
              <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold block">
                Dispatch Summary Preview:
              </span>

              <div className="space-y-2 border-b border-slate-800 pb-3 font-mono">
                <div className="flex justify-between">
                  <span className="text-slate-400">Request ID:</span>
                  <strong className="text-slate-100">{selectedRequest.requestId}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Package ID:</span>
                  <strong className="text-cyan-300">{selectedPackage?.packagingDetails?.packageId || selectedPackage?.referenceId || 'PKG-2026-5158'}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Instrument Set:</span>
                  <strong className="text-emerald-300">{selectedRequest.requiredSetName}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Sterilization Load:</span>
                  <strong className="text-slate-200">{selectedPackage?.sterilizationDetails?.loadId || selectedPackage?.etoDetails?.loadId || 'ST-2026-004'}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Storage Rack:</span>
                  <strong className="text-indigo-300">{selectedPackage?.storageDetails?.locationCode || 'SS-01'}</strong>
                </div>
              </div>

              <div className="p-3 bg-emerald-950/40 rounded-2xl border border-emerald-500/30 text-emerald-300 space-y-1">
                <p className="font-bold text-xs flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Safety & Quality Verification Passed
                </p>
                <p className="text-[11px] text-emerald-200/80 leading-relaxed">
                  9 Picking checks & 7 Final Verification items cleared. Package barrier integrity verified. Item is ready for department custody transfer.
                </p>
              </div>

              {/* ACTION BUTTONS */}
              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={handleExecuteDispatch}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-extrabold text-xs shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>DISPATCH & RECORD HANDOVER</span>
                </button>

                <button
                  type="button"
                  onClick={handlePlaceRequestOnHold}
                  className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-amber-300 font-bold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                  <span>PLACE REQUEST ON HOLD</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: DISPATCH ACTIVITY LOG */}
      {activeTab === 'logs' && (
        <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-3xl space-y-4 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider block">Audit Trail</span>
              <h2 className="text-xl font-extrabold text-slate-100 flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-indigo-400" /> Dispatch & Handover Audit Records
              </h2>
            </div>

            <button
              type="button"
              onClick={() => alert('Exporting dispatch audit logs as CSV file...')}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" /> Export CSV
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 text-[11px] uppercase bg-slate-950/60">
                  <th className="p-3 font-semibold">Dispatch ID</th>
                  <th className="p-3 font-semibold">Request ID</th>
                  <th className="p-3 font-semibold">Package ID</th>
                  <th className="p-3 font-semibold">Set Name</th>
                  <th className="p-3 font-semibold">Department</th>
                  <th className="p-3 font-semibold">Qty</th>
                  <th className="p-3 font-semibold">Priority</th>
                  <th className="p-3 font-semibold">Operator</th>
                  <th className="p-3 font-semibold">Receiving Staff</th>
                  <th className="p-3 font-semibold">Time</th>
                  <th className="p-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {dispatchLogs.map((log) => (
                  <tr key={log.dispatchId} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-3 font-bold text-cyan-300">{log.dispatchId}</td>
                    <td className="p-3 text-slate-200">{log.requestId}</td>
                    <td className="p-3 text-emerald-300 font-bold">{log.packageId}</td>
                    <td className="p-3 font-semibold text-slate-100">{log.setName}</td>
                    <td className="p-3 text-slate-300">{log.department}</td>
                    <td className="p-3 font-bold text-cyan-400">{log.quantity}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${log.priority === 'STAT' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'bg-slate-800 text-slate-300'}`}>
                        {log.priority}
                      </span>
                    </td>
                    <td className="p-3 text-slate-400">{log.operator}</td>
                    <td className="p-3 text-slate-200">{log.receivingStaff}</td>
                    <td className="p-3 text-slate-400">{log.dispatchTime}</td>
                    <td className="p-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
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

      {/* 8. HANDOVER CONFIRMATION RECEIPT MODAL */}
      {completedHandoverReceipt && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-emerald-500/50 max-w-lg w-full rounded-3xl p-6 space-y-6 shadow-2xl relative animate-scale-in">
            
            <div className="text-center space-y-1 border-b border-slate-800 pb-4">
              <span className="text-[10px] font-mono font-bold text-emerald-400 tracking-widest uppercase block">CSSD CONNECT • STERILE SET DISPATCH</span>
              <h3 className="text-xl font-extrabold text-slate-100 font-mono">OFFICIAL HANDOVER RECEIPT</h3>
              <p className="text-xs text-slate-400 font-mono">ISO 11607 Hospital Dispatch & Custody Record</p>
            </div>

            {/* RECEIPT FIELDS */}
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 font-mono text-xs space-y-2.5 text-slate-300">
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-500">Dispatch ID:</span>
                <strong className="text-cyan-300 text-sm">{completedHandoverReceipt.dispatchId}</strong>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">Request ID:</span>
                <strong className="text-slate-100">{completedHandoverReceipt.requestId}</strong>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">Package ID:</span>
                <strong className="text-emerald-300">{completedHandoverReceipt.packageId}</strong>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">Instrument Set:</span>
                <strong className="text-slate-100">{completedHandoverReceipt.setName}</strong>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">Department:</span>
                <strong className="text-slate-200">{completedHandoverReceipt.department}</strong>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">Quantity:</span>
                <strong className="text-slate-200">{completedHandoverReceipt.quantity} Set(s)</strong>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">Sterilization Method / Load:</span>
                <strong className="text-slate-200">{completedHandoverReceipt.sterilizationMethod} ({completedHandoverReceipt.loadId})</strong>
              </div>

              <div className="flex justify-between border-t border-slate-800 pt-2">
                <span className="text-slate-500">Dispatched By:</span>
                <strong className="text-emerald-400">{completedHandoverReceipt.dispatchedBy}</strong>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">Received By:</span>
                <strong className="text-cyan-300">{completedHandoverReceipt.receivedBy}</strong>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">Location & Time:</span>
                <strong className="text-slate-300">{completedHandoverReceipt.location} ({completedHandoverReceipt.timestamp})</strong>
              </div>

              <div className="pt-2 text-center">
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 font-bold text-xs uppercase inline-block">
                  {completedHandoverReceipt.status}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3">
              <button
                type="button"
                onClick={() => alert(`Printing official dispatch receipt ${completedHandoverReceipt.dispatchId}...`)}
                className="w-full sm:flex-1 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>PRINT DISPATCH RECORD</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setCompletedHandoverReceipt(null);
                  setActiveTab('requests');
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 10. BLOCKED DISPATCH WARNING MODAL */}
      {blockedReasonMessage && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-rose-500/60 max-w-md w-full rounded-3xl p-6 space-y-4 shadow-2xl relative animate-scale-in">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-3 text-rose-400">
              <AlertOctagon className="w-6 h-6 shrink-0 animate-bounce" />
              <div>
                <h3 className="text-base font-extrabold text-slate-100 font-mono">DISPATCH BLOCKED</h3>
                <p className="text-[10px] text-rose-300 font-mono uppercase">CSSD Barrier Quality Constraint Violation</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-4 rounded-2xl border border-slate-800 font-mono">
              {blockedReasonMessage}
            </p>

            <p className="text-[11px] text-slate-400">
              Safety directive: Quarantined, unreleased, compromised, or hold items cannot be dispatched under any circumstances. Select a clear sterile package or resolve the quarantine hold first.
            </p>

            <button
              type="button"
              onClick={() => setBlockedReasonMessage(null)}
              className="w-full py-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs transition-colors cursor-pointer"
            >
              Acknowledge & Return
            </button>
          </div>
        </div>
      )}

      {/* FOOTER CREATOR MARK */}
      <div className="pt-6 border-t border-slate-800/60 text-center">
        <CreatorMark />
      </div>
    </div>
  );
};
