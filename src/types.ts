export type UserRole = 
  | 'Sterilization Technician'
  | 'Decontamination Specialist'
  | 'CSSD Supervisor'
  | 'OR Liaison Specialist'
  | 'Quality Assurance Auditor';

export type ShiftType = 'Morning (06:00 - 14:00)' | 'Evening (14:00 - 22:00)' | 'Night (22:00 - 06:00)';

export type NavModule = 
  | 'Dashboard'
  | 'Receiving'
  | 'Cleaning / Decontamination'
  | 'Inspection & Assembly'
  | 'Packaging'
  | 'Sterilization'
  | 'ETO Sterilization'
  | 'Plasma / Low-Temperature Sterilization'
  | 'Storage'
  | 'Issue / Dispatch'
  | 'Traceability'
  | 'Inventory'
  | 'Equipment'
  | 'Chemical Indicators'
  | 'Biological Indicators'
  | 'Staff'
  | 'Reports'
  | 'Archive'
  | 'Settings';

export interface User {
  id: string;
  employeeId: string;
  name: string;
  role: UserRole;
  department: string;
  stationId: string;
  shift: ShiftType;
  avatarUrl?: string;
  lastLogin?: string;
}

export interface DemoCredential {
  label: string;
  employeeId: string;
  role: UserRole;
  badgeColor: string;
  station: string;
}

export interface EquipmentItem {
  id: string;
  name: string;
  code: string;
  type: 'Autoclave' | 'ETO' | 'Washer' | 'Sealer' | 'Drying Cabinet' | 'Plasma';
  status: 'In Sterilization' | 'Ready' | 'Cooling' | 'Maintenance' | 'Washing' | 'Idle';
  temperature?: string;
  pressure?: string;
  remainingTime?: string;
  cycleNumber?: string;
  lastBowieDick?: 'PASS' | 'FAIL' | 'PENDING';
  progress?: number; // 0 - 100
}

export interface QualityTestStatus {
  id: string;
  type: 'Bowie-Dick' | 'Biological Indicator' | 'Chemical Indicator' | 'Air Removal';
  testName: string;
  equipmentCode: string;
  result: 'PASS' | 'FAIL' | 'IN_INCUBATION' | 'PENDING';
  timestamp: string;
  operator: string;
  lotNumber: string;
  incubationTimeLeft?: string;
}

export interface ReceivedItem {
  id: string;
  referenceId: string;
  department: string;
  trayName: string;
  quantity: number;
  priority: 'Routine' | 'Urgent' | 'STAT';
  receivedFrom: string;
  receivedBy: string;
  timestamp: string;
  trayId: string;
  barcode: string;
  conditions: string[];
  remarks?: string;
  status: 'Received - Queued for Decon' | 'In Decontamination' | 'Cleaning Complete' | 'Hold / Exception' | 'Routed to Washer' | 'Inspection In Progress' | 'HOLD — Inspection Exception' | 'Ready for Packaging' | 'Ready for Sterilization' | 'HOLD — Packaging Exception' | 'In Sterilization' | 'Sterilization Complete — Pending Release' | 'Released to Sterile Storage' | 'HOLD — Sterilization Exception' | 'Ready for ETO Sterilization' | 'In ETO Sterilization' | 'In Aeration' | 'ETO Sterilization Complete — Pending Release' | 'HOLD — ETO EXCEPTION' | 'In Sterile Storage' | 'Ready for Issue' | 'In Storage Quarantine / Hold';
  deconDetails?: {
    deconRefId: string;
    method: string;
    detergent?: string;
    concentration?: string;
    waterTemp?: string;
    cleaningTime?: string;
    washerId?: string;
    ultrasonicCycle?: string;
    operator: string;
    startTime?: string;
    completionTime?: string;
    safetyChecksPassed: boolean;
    exceptions?: string[];
    exceptionNotes?: string;
    deconStatus: 'Awaiting' | 'In Progress' | 'Cleaning Complete' | 'Hold / Exception';
  };
  inspectionDetails?: {
    inspectionRefId: string;
    inspectedBy: string;
    inspectionTime: string;
    checklistPassed: boolean;
    missingInstruments: Array<{ name: string; quantity: number; notes?: string }>;
    damagedInstruments: Array<{ name: string; quantity: number; notes?: string; action?: string }>;
    assemblyVerified: boolean;
    verifiedCount: number;
    expectedCount: number;
    decision: 'PASS — READY FOR PACKAGING' | 'HOLD — INSPECTION EXCEPTION' | 'RETURN TO DECONTAMINATION';
    notes?: string;
  };
  packagingDetails?: {
    packageId: string;
    packagingMethod: 'Sterilization Pouch' | 'Nonwoven Wrap / CSR Wrap' | 'Rigid Sterilization Container' | 'Other Packaging System';
    operator: string;
    packagingTime: string;
    packagingMaterial?: string;
    lotBatchNumber?: string;
    expiryDate?: string;
    sealerId?: string;
    sealWidth?: string;
    containerId?: string;
    filterStatus?: string;
    gasketStatus?: string;
    lockStatus?: string;
    externalIndicator?: { present: boolean; type: string; lotNumber: string; status: string };
    internalIndicator?: { present: boolean; type: string; lotNumber: string; status: string };
    sealIntegrityPassed: boolean;
    decision: 'PASS — READY FOR STERILIZATION' | 'HOLD — PACKAGING EXCEPTION' | 'REWORK / REPACK';
    exceptionReason?: string;
    notes?: string;
  };
  sterilizationDetails?: {
    loadId: string;
    sterilizerId: string;
    cycleName: string;
    sterilizationTime: string;
    operator: string;
    releaseReviewer?: string;
    physicalChecksPassed: boolean;
    chemicalIndicatorPassed: boolean;
    biologicalIndicatorPassed?: boolean;
    decision: 'RELEASED TO STERILE STORAGE' | 'HOLD — STERILIZATION EXCEPTION';
    exceptionNotes?: string;
  };
  etoDetails?: {
    loadId: string;
    chamberId: string;
    cycleName: string;
    temperature: string;
    humidity: string;
    etoConcentration: string;
    exposureTimeMinutes: number;
    aerationTimeHours: number;
    sterilizationTime: string;
    operator: string;
    releaseReviewer?: string;
    physicalChecksPassed: boolean;
    chemicalIndicatorPassed: boolean;
    biologicalIndicatorPassed?: boolean;
    aerationCompleted: boolean;
    decision: 'RELEASED TO STERILE STORAGE' | 'HOLD — ETO EXCEPTION';
    exceptionNotes?: string;
  };
  storageDetails?: {
    storageRefId: string;
    locationCode: string;
    locationName: string;
    receivedBy: string;
    storageTimestamp: string;
    packageIntegrityPassed: boolean;
    labelReadablePassed: boolean;
    sterilizationReleaseVerified: boolean;
    ciVerified: boolean;
    biVerified: boolean;
    status: 'In Sterile Storage' | 'Ready for Issue' | 'In Storage Quarantine / Hold';
    quarantineReason?: string;
    notes?: string;
  };
  dispatchDetails?: {
    dispatchId: string;
    requestId: string;
    receivingDepartment: string;
    receivingStaff: string;
    receivingLocation: string;
    dispatchOperator: string;
    dispatchTimestamp: string;
    handoverRemarks?: string;
    status: 'Pending Request' | 'Picking in Progress' | 'Picked — Awaiting Final Verification' | 'Dispatched — Handover Recorded' | 'On Hold' | 'Blocked';
  };
}

export interface CSSDAlert {
  id: string;
  severity: 'critical' | 'warning' | 'info';
  title: string;
  description: string;
  timestamp: string;
  location: string;
  actionRequired: string;
}

