import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { 
  User, 
  EquipmentItem, 
  QualityTestStatus, 
  ReceivedItem, 
  CSSDAlert,
  NavModule
} from '../types';

// ==========================================
// 1. EXTENDED INTERFACES FOR CENTRAL DATA
// ==========================================

export interface InventoryItem {
  id: string;
  name: string;
  itemId: string;
  category: 
    | 'Instrument Sets'
    | 'Sterile Sets'
    | 'Individual Instruments'
    | 'Packaging Materials'
    | 'Chemical Indicators'
    | 'Biological Indicators'
    | 'Consumables'
    | 'ETO Supplies'
    | 'Plasma / Low-Temp Supplies'
    | 'Quarantine / Hold';
  status: 'AVAILABLE' | 'LOW STOCK' | 'EXPIRING SOON' | 'QUARANTINE' | 'RESERVED' | 'OUT OF STOCK' | 'DISPOSED';
  availableQty: number;
  reservedQty: number;
  consumedQty?: number;
  quarantinedQty?: number;
  expiredQty?: number;
  disposedQty?: number;
  sterileQty?: number;
  minStock: number;
  maxStock: number;
  unit?: string;
  location: string;
  lotNumber?: string;
  expiryDate?: string;
  packageId?: string;
  trayId?: string;
  barcode: string;
  description: string;
  lastMovement: string;
  updatedBy: string;
  lastUpdated?: string;
  
  // Instrument Set / Specific Fields
  expectedInstruments?: number;
  currentInstruments?: number;
  missingDamaged?: number;
  lastInspection?: string;
  lastSterilizationLoad?: string;
}

export interface StockMovement {
  id: string;
  timestamp: string;
  type: 'RECEIVED' | 'STERILIZED' | 'DISPATCHED' | 'QUARANTINED' | 'ADJUSTED' | 'CONSUMED' | 'ISSUED' | 'RESERVED' | 'RESTORED' | 'DISPOSED';
  quantityChange: string;
  itemName: string;
  referenceId: string;
  details: string;
  operator: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  action: string;
  entityType: string;
  entityId: string;
  operator: string;
  details: string;
  previousValue?: string;
  newValue?: string;
  reason?: string;
}

export interface StaffMember {
  id: string;
  employeeId: string;
  name: string;
  role: string;
  department: string;
  shift: string;
  status: 'Active' | 'On Shift' | 'On Leave' | 'Inactive';
  stationId: string;
  phone?: string;
  email?: string;
  attendance: string;
  trainingStatus: 'Up to Date' | 'Pending Renewal' | 'In Progress';
  competencyStatus: 'Fully Certified' | 'Under Supervision' | 'Certified';
  authorizationStatus: 'Authorized' | 'Restricted' | 'Suspended';
  authorizationExpiry: string;
  lastUpdated: string;
}

export interface SterilizationLoad {
  loadId: string;
  process: 'Steam' | 'ETO' | 'Plasma';
  equipmentId: string;
  equipmentCode: string;
  equipmentName: string;
  cycleNumber: string;
  cycleType: string;
  status: 'In Progress' | 'Cooling' | 'Aeration' | 'Pending Release' | 'Released' | 'HOLD — Exception';
  operator: string;
  startTime: string;
  completionTime?: string;
  packagesCount: number;
  traysCount: number;
  biStatus: 'PASS' | 'FAIL' | 'IN_INCUBATION' | 'PENDING' | 'N/A';
  ciStatus: 'PASS' | 'FAIL' | 'PENDING';
  physicalChecksPassed: boolean;
  notes?: string;
}

// ==========================================
// 2. INITIAL DEFAULT DATASETS
// ==========================================

export const INITIAL_INVENTORY: InventoryItem[] = [
  {
    id: 'inv-1',
    name: 'Trauma Requisition Set',
    itemId: 'SET-TRM-502',
    category: 'Instrument Sets',
    status: 'AVAILABLE',
    availableQty: 24,
    reservedQty: 3,
    consumedQty: 8,
    quarantinedQty: 0,
    disposedQty: 0,
    sterileQty: 21,
    minStock: 5,
    maxStock: 30,
    unit: 'Sets',
    location: 'SS-01 (General Sterile Rack A)',
    lotNumber: 'BATCH-TRM-2026-08',
    expiryDate: '2026-08-17',
    packageId: 'PKG-2026-5158',
    trayId: 'TRAY-ER-502',
    barcode: 'BC-TRM-502-9038',
    description: 'High-priority trauma emergency set with vascular, orthopaedic & bone instruments.',
    lastMovement: 'DISPATCHED 4 units to OR-02 (Aug 10, 10:15 AM)',
    updatedBy: 'Sterilization Specialist (EMP-8042)',
    lastUpdated: '2026-08-10 10:15 AM',
    expectedInstruments: 24,
    currentInstruments: 24,
    missingDamaged: 0,
    lastInspection: 'Aug 09 11:30 AM (Tech INS-502)',
    lastSterilizationLoad: 'ST-2026-0809-004 (AUT-01 Getinge)'
  },
  {
    id: 'inv-pl-1',
    name: 'Hydrogen Peroxide Chemical Indicators & Tyvek Rolls',
    itemId: 'SUP-PL-101',
    category: 'Plasma / Low-Temp Supplies',
    status: 'AVAILABLE',
    availableQty: 450,
    reservedQty: 50,
    consumedQty: 120,
    quarantinedQty: 0,
    disposedQty: 0,
    minStock: 100,
    maxStock: 1000,
    unit: 'Rolls',
    location: 'Low-Temp Consumables Cabinet Bay 01',
    lotNumber: 'LOT-H2O2-2026-A',
    expiryDate: '2027-02-15',
    barcode: 'BC-SUP-PL-101',
    description: 'Vaporized Hydrogen Peroxide Class 1 & 5 indicators and breathable Tyvek sterile barrier rolls.',
    lastMovement: 'RESTOCKED 200 rolls (Aug 09, 02:00 PM)',
    updatedBy: 'Sterilization Specialist (EMP-8042)',
    lastUpdated: '2026-08-09 02:00 PM'
  },
  {
    id: 'inv-2',
    name: 'Major Surgical Set',
    itemId: 'SET-MAJ-804',
    category: 'Instrument Sets',
    status: 'AVAILABLE',
    availableQty: 18,
    reservedQty: 2,
    consumedQty: 6,
    quarantinedQty: 0,
    disposedQty: 0,
    sterileQty: 16,
    minStock: 6,
    maxStock: 25,
    unit: 'Sets',
    location: 'SS-03 (General Sterile Rack C)',
    lotNumber: 'BATCH-MAJ-2026-04',
    expiryDate: '2026-08-16',
    packageId: 'PKG-2026-5130',
    trayId: 'TRAY-OT-804',
    barcode: 'BC-804921',
    description: 'Comprehensive general surgery abdominal laparotomy set.',
    lastMovement: 'DISPATCHED 2 units to OR-01 (Aug 10, 09:30 AM)',
    updatedBy: 'Tech INS-502',
    lastUpdated: '2026-08-10 09:30 AM',
    expectedInstruments: 32,
    currentInstruments: 32,
    missingDamaged: 0,
    lastInspection: 'Aug 09 09:15 AM',
    lastSterilizationLoad: 'ST-2026-0809-001'
  },
  {
    id: 'inv-3',
    name: 'Catheterization Tray',
    itemId: 'SET-CATH-192',
    category: 'Instrument Sets',
    status: 'AVAILABLE',
    availableQty: 11,
    reservedQty: 2,
    consumedQty: 4,
    quarantinedQty: 0,
    disposedQty: 0,
    sterileQty: 9,
    minStock: 4,
    maxStock: 20,
    unit: 'Trays',
    location: 'SS-01 (General Sterile Rack A)',
    lotNumber: 'BATCH-CATH-2026-11',
    expiryDate: '2026-08-15',
    packageId: 'PKG-2026-5112',
    trayId: 'TRAY-ICU-105',
    barcode: 'BC-105772',
    description: 'Sterile urinary catheter insertion procedure set.',
    lastMovement: 'RESTOCKED +5 units (Aug 09, 04:00 PM)',
    updatedBy: 'Tech PKG-202',
    lastUpdated: '2026-08-09 04:00 PM',
    expectedInstruments: 12,
    currentInstruments: 12,
    missingDamaged: 0,
    lastInspection: 'Aug 08 02:00 PM',
    lastSterilizationLoad: 'ST-2026-0808-003'
  },
  {
    id: 'inv-4',
    name: 'Medical Grade Sterilization Pouch',
    itemId: 'MAT-PCH-884',
    category: 'Packaging Materials',
    status: 'AVAILABLE',
    availableQty: 420,
    reservedQty: 0,
    consumedQty: 180,
    quarantinedQty: 0,
    disposedQty: 0,
    minStock: 150,
    maxStock: 1000,
    unit: 'Pouches',
    location: 'RM-02 (Consumable Store Shelf B)',
    lotNumber: 'LOT-2026-PB884',
    expiryDate: '2028-12-31',
    barcode: 'BC-MAT-PCH-884',
    description: 'Self-seal medical grade paper/film pouch (200mm x 300mm). ISO 11607 compliant.',
    lastMovement: 'RECEIVED +200 pouches from PO-8812 (Aug 08, 04:30 PM)',
    updatedBy: 'Supply Chain Lead',
    lastUpdated: '2026-08-08 04:30 PM'
  },
  {
    id: 'inv-5',
    name: 'Class 5 Integrating Indicator',
    itemId: 'IND-CLS5-12',
    category: 'Chemical Indicators',
    status: 'LOW STOCK',
    availableQty: 86,
    reservedQty: 0,
    consumedQty: 314,
    quarantinedQty: 0,
    disposedQty: 0,
    minStock: 100,
    maxStock: 500,
    unit: 'Strips',
    location: 'RM-01 (Quality Testing Storage)',
    lotNumber: 'INT-IND-2026-12',
    expiryDate: '2027-10-15',
    barcode: 'BC-IND-CLS5-12',
    description: 'Steam chemical integrating indicator strip for 134°C sterilization cycles.',
    lastMovement: 'CONSUMED -30 strips for Steam Load #04 (Aug 09, 01:30 PM)',
    updatedBy: 'Quality Assurance Lead',
    lastUpdated: '2026-08-09 01:30 PM'
  },
  {
    id: 'inv-6',
    name: 'Rapid Biological Indicator',
    itemId: 'IND-BIO-082',
    category: 'Biological Indicators',
    status: 'EXPIRING SOON',
    availableQty: 42,
    reservedQty: 0,
    consumedQty: 158,
    quarantinedQty: 0,
    disposedQty: 0,
    minStock: 50,
    maxStock: 300,
    unit: 'Vials',
    location: 'RM-01 (Incubation Station Cabinet A)',
    lotNumber: '2026-B82',
    expiryDate: '2026-08-31',
    barcode: 'BC-IND-BIO-082',
    description: 'Geobacillus stearothermophilus 24-hr rapid readout vials for steam autoclaves.',
    lastMovement: 'USED 2 vials for Bowie-Dick incubation (Aug 10, 06:15 AM)',
    updatedBy: 'Quality Assurance Auditor',
    lastUpdated: '2026-08-10 06:15 AM'
  },
  {
    id: 'inv-7',
    name: 'Vascular Bypass Micro Instrument Set',
    itemId: 'SET-VAS-109',
    category: 'Quarantine / Hold',
    status: 'QUARANTINE',
    availableQty: 0,
    reservedQty: 0,
    consumedQty: 0,
    quarantinedQty: 1,
    disposedQty: 0,
    sterileQty: 0,
    minStock: 2,
    maxStock: 10,
    unit: 'Sets',
    location: 'SS-06 (Sterile Storage Quarantine Rack)',
    lotNumber: 'BATCH-VAS-2026-09',
    expiryDate: 'ON HOLD',
    packageId: 'PKG-2026-5145',
    trayId: 'TRAY-VAS-109',
    barcode: 'BC-VAS-109-9058',
    description: 'Micro-vascular delicate instrument set QUARANTINED due to CSR wrapper tear.',
    lastMovement: 'QUARANTINED -1 unit due to packaging exception (Aug 10, 11:15 AM)',
    updatedBy: 'QA Auditor (EMP-9011)',
    lastUpdated: '2026-08-10 11:15 AM',
    expectedInstruments: 18,
    currentInstruments: 18,
    missingDamaged: 0,
    lastInspection: 'Aug 09 08:00 AM',
    lastSterilizationLoad: 'ST-2026-0809-003'
  },
  {
    id: 'inv-8',
    name: 'ETO Gas Cartridge (100g 100% EO)',
    itemId: 'ETO-CRT-100',
    category: 'ETO Supplies',
    status: 'LOW STOCK',
    availableQty: 14,
    reservedQty: 2,
    consumedQty: 34,
    quarantinedQty: 0,
    disposedQty: 0,
    minStock: 20,
    maxStock: 100,
    unit: 'Cartridges',
    location: 'ETO-STOR-01 (Hazardous Storage Vault)',
    lotNumber: 'EO-2026-0091',
    expiryDate: '2027-05-20',
    barcode: 'BC-ETO-CRT-100',
    description: 'Single-use 100g 100% Ethylene Oxide gas cartridge for 3M Steri-Vac sterilizers.',
    lastMovement: 'CONSUMED 1 cartridge for ETO Load ETO-2026-0809-01 (Aug 09, 05:00 PM)',
    updatedBy: 'ETO Operator',
    lastUpdated: '2026-08-09 05:00 PM'
  },
  {
    id: 'inv-9',
    name: 'Micro-Vascular Forceps (Individual 1.5mm)',
    itemId: 'INST-FOR-102',
    category: 'Individual Instruments',
    status: 'AVAILABLE',
    availableQty: 15,
    reservedQty: 1,
    consumedQty: 2,
    quarantinedQty: 0,
    disposedQty: 0,
    sterileQty: 10,
    minStock: 5,
    maxStock: 40,
    unit: 'Units',
    location: 'SS-04 (Individual Backup Rack)',
    lotNumber: 'LOT-INST-882',
    expiryDate: '2028-12-31',
    barcode: 'BC-INST-FOR-102',
    description: 'Titanium micro-vascular forceps with 0.3mm platform tip.',
    lastMovement: 'ADDED +3 replacement forceps (Aug 07, 02:20 PM)',
    updatedBy: 'Tech INS-108',
    lastUpdated: '2026-08-07 02:20 PM'
  },
  {
    id: 'inv-10',
    name: 'Nonwoven CSR Wrap 36" x 36"',
    itemId: 'MAT-WRP-3636',
    category: 'Packaging Materials',
    status: 'AVAILABLE',
    availableQty: 310,
    reservedQty: 10,
    consumedQty: 180,
    quarantinedQty: 0,
    disposedQty: 0,
    minStock: 200,
    maxStock: 800,
    unit: 'Sheets',
    location: 'RM-02 (Packaging Storage Rack C)',
    lotNumber: 'LOT-WRP-9921',
    expiryDate: '2029-01-15',
    barcode: 'BC-MAT-WRP-3636',
    description: 'Heavy duty dual-color SMS nonwoven sterile barrier wrap sheets.',
    lastMovement: 'RECEIVED +500 sheets (Aug 05, 11:00 AM)',
    updatedBy: 'Supply Chain Lead',
    lastUpdated: '2026-08-05 11:00 AM'
  },
  {
    id: 'inv-11',
    name: 'Orthopedic Power Tool Set',
    itemId: 'SET-ORTH-201',
    category: 'Instrument Sets',
    status: 'RESERVED',
    availableQty: 5,
    reservedQty: 3,
    consumedQty: 2,
    quarantinedQty: 0,
    disposedQty: 0,
    sterileQty: 2,
    minStock: 2,
    maxStock: 10,
    unit: 'Sets',
    location: 'SS-02 (Ortho Dedicated Bay)',
    lotNumber: 'BATCH-ORTH-2026-01',
    expiryDate: '2026-08-16',
    packageId: 'PKG-2026-5102',
    trayId: 'TRAY-ORTH-201',
    barcode: 'BC-201884',
    description: 'Power driver, sagittal saw, and reaming handpieces set for ortho joint cases.',
    lastMovement: 'RESERVED 3 sets for OR-04 Elective Ortho (Aug 10, 08:00 AM)',
    updatedBy: 'Tech DEC-3029',
    lastUpdated: '2026-08-10 08:00 AM',
    expectedInstruments: 14,
    currentInstruments: 14,
    missingDamaged: 0,
    lastInspection: 'Aug 09 03:45 PM',
    lastSterilizationLoad: 'ST-2026-0809-002'
  },
  {
    id: 'inv-12',
    name: 'Enzymatic Detergent Solution (5 Liters)',
    itemId: 'CNS-DET-500',
    category: 'Consumables',
    status: 'AVAILABLE',
    availableQty: 38,
    reservedQty: 0,
    consumedQty: 12,
    quarantinedQty: 0,
    disposedQty: 0,
    minStock: 15,
    maxStock: 100,
    unit: 'Containers',
    location: 'RM-03 (Decontamination Chemical Store)',
    lotNumber: 'LOT-DET-2026-55',
    expiryDate: '2027-11-30',
    barcode: 'BC-CNS-DET-500',
    description: 'Multi-enzyme low-foaming concentrate for automated washer disinfectors & ultrasonic baths.',
    lastMovement: 'RESTOCKED +20 drums (Aug 06, 09:00 AM)',
    updatedBy: 'Decontamination Specialist',
    lastUpdated: '2026-08-06 09:00 AM'
  }
];

export const INITIAL_STOCK_MOVEMENTS: StockMovement[] = [
  {
    id: 'mov-1',
    timestamp: 'Aug 09, 12:15 PM',
    type: 'RECEIVED',
    quantityChange: '+20',
    itemName: 'Trauma Requisition Set',
    referenceId: 'PKG-2026-5158',
    details: 'From Inspection & Assembly Stage 4',
    operator: 'Tech PKG-202'
  },
  {
    id: 'mov-2',
    timestamp: 'Aug 09, 02:00 PM',
    type: 'STERILIZED',
    quantityChange: '+12',
    itemName: 'Trauma Requisition Set',
    referenceId: 'ST-2026-0809-004',
    details: 'Autoclave #01 Getinge — Class 5 CI & BI Verified',
    operator: 'Tech STR-102'
  },
  {
    id: 'mov-3',
    timestamp: 'Aug 10, 09:30 AM',
    type: 'DISPATCHED',
    quantityChange: '-4',
    itemName: 'Major Surgical Set',
    referenceId: 'REQ-2026-OT-0185',
    details: 'Handover to Nurse Sarah (Operating Theatre OR-02)',
    operator: 'Tech DSP-104'
  },
  {
    id: 'mov-4',
    timestamp: 'Aug 10, 11:15 AM',
    type: 'QUARANTINED',
    quantityChange: '-1',
    itemName: 'Vascular Bypass Micro Instrument Set',
    referenceId: 'PKG-2026-5145',
    details: 'Package integrity exception (Corner wrap tear detected in SS-06)',
    operator: 'Tech STR-104 & QA Lead'
  },
  {
    id: 'mov-5',
    timestamp: 'Aug 08, 04:30 PM',
    type: 'RECEIVED',
    quantityChange: '+200',
    itemName: 'Medical Grade Sterilization Pouch',
    referenceId: 'PO-2026-8812',
    details: 'Purchase Order Intake — Verified ISO 11607 Certificate',
    operator: 'Supply Chain Lead'
  }
];

export const INITIAL_EQUIPMENT: EquipmentItem[] = [
  {
    id: 'eq-1',
    name: 'Getinge Steam Sterilizer 01',
    code: 'AUT-01',
    type: 'Autoclave',
    status: 'In Sterilization',
    temperature: '134.2 °C',
    pressure: '2.15 bar',
    remainingTime: '18 min',
    cycleNumber: 'CYC-2026-0841',
    lastBowieDick: 'PASS',
    progress: 68
  },
  {
    id: 'eq-2',
    name: 'Getinge Steam Sterilizer 02',
    code: 'AUT-02',
    type: 'Autoclave',
    status: 'Cooling',
    temperature: '84.0 °C',
    pressure: '0.05 bar',
    remainingTime: '10 min',
    cycleNumber: 'CYC-2026-0840',
    lastBowieDick: 'PASS',
    progress: 90
  },
  {
    id: 'eq-3',
    name: 'Tuttnauer Heavy Duty Autoclave',
    code: 'AUT-03',
    type: 'Autoclave',
    status: 'Ready',
    temperature: '24.5 °C',
    pressure: '0.00 bar',
    remainingTime: '0 min',
    cycleNumber: 'CYC-2026-0839',
    lastBowieDick: 'PASS',
    progress: 100
  },
  {
    id: 'eq-4',
    name: '3M Steri-Vac ETO Sterilizer 100',
    code: 'ETO-01',
    type: 'ETO',
    status: 'In Sterilization',
    temperature: '55.0 °C',
    pressure: '0.45 bar',
    remainingTime: '04 hr 15 min',
    cycleNumber: 'ETO-CYC-2026-11',
    lastBowieDick: 'PASS',
    progress: 42
  },
  {
    id: 'eq-5',
    name: 'Steelco Thermal Washer Disinfector 01',
    code: 'WD-01',
    type: 'Washer',
    status: 'Washing',
    temperature: '93.0 °C',
    pressure: '1.20 bar',
    remainingTime: '12 min',
    cycleNumber: 'WASH-2026-302',
    lastBowieDick: 'PASS',
    progress: 80
  },
  {
    id: 'eq-6',
    name: 'Steelco Thermal Washer Disinfector 02',
    code: 'WD-02',
    type: 'Washer',
    status: 'Idle',
    temperature: '22.0 °C',
    pressure: '0.00 bar',
    remainingTime: '0 min',
    cycleNumber: 'WASH-2026-301',
    lastBowieDick: 'PASS',
    progress: 100
  },
  {
    id: 'eq-7',
    name: 'Rotary Continuous Heat Sealer',
    code: 'SLR-01',
    type: 'Sealer',
    status: 'Ready',
    temperature: '180.0 °C',
    lastBowieDick: 'PASS',
    progress: 100
  },
  {
    id: 'eq-8',
    name: 'Vaporized H2O2 Plasma Sterilizer',
    code: 'PL-01',
    type: 'Plasma',
    status: 'Ready',
    temperature: '48.0 °C',
    cycleNumber: 'PL-CYC-2026-08',
    lastBowieDick: 'PASS',
    progress: 100
  }
];

export const INITIAL_STAFF: StaffMember[] = [
  {
    id: 'stf-1',
    employeeId: 'EMP-8042',
    name: 'Ahmad Faisal bin Rosli',
    role: 'Sterilization Technician',
    department: 'Central Sterilization',
    shift: 'Morning (06:00 - 14:00)',
    status: 'On Shift',
    stationId: 'Autoclave Bay #01',
    phone: '+60 12-345 6789',
    email: 'ahmad.faisal@hospital.gov.my',
    attendance: 'Present (Checked in 05:55 AM)',
    trainingStatus: 'Up to Date',
    competencyStatus: 'Fully Certified',
    authorizationStatus: 'Authorized',
    authorizationExpiry: '2027-04-30',
    lastUpdated: 'Today, 06:00 AM'
  },
  {
    id: 'stf-2',
    employeeId: 'DEC-3029',
    name: 'Siti Nurhaliza binti Hamid',
    role: 'Decontamination Specialist',
    department: 'Decontamination & Wash Area',
    shift: 'Morning (06:00 - 14:00)',
    status: 'On Shift',
    stationId: 'Decon Wash Station #02',
    phone: '+60 13-987 6543',
    email: 'siti.nurhaliza@hospital.gov.my',
    attendance: 'Present (Checked in 06:02 AM)',
    trainingStatus: 'Up to Date',
    competencyStatus: 'Fully Certified',
    authorizationStatus: 'Authorized',
    authorizationExpiry: '2026-11-15',
    lastUpdated: 'Today, 06:05 AM'
  },
  {
    id: 'stf-3',
    employeeId: 'EMP-9011',
    name: 'Karthi Subramaniam',
    role: 'CSSD Supervisor',
    department: 'CSSD Operations Management',
    shift: 'Morning (06:00 - 14:00)',
    status: 'On Shift',
    stationId: 'Command & Admin Hub',
    phone: '+60 16-221 8899',
    email: 'karthi.subramaniam@hospital.gov.my',
    attendance: 'Present (Checked in 05:45 AM)',
    trainingStatus: 'Up to Date',
    competencyStatus: 'Fully Certified',
    authorizationStatus: 'Authorized',
    authorizationExpiry: '2028-01-01',
    lastUpdated: 'Today, 05:50 AM'
  },
  {
    id: 'stf-4',
    employeeId: 'EMP-1042',
    name: 'Nurul Ain binti Zulkifli',
    role: 'OR Liaison Specialist',
    department: 'Operating Theatre Dispatch',
    shift: 'Morning (06:00 - 14:00)',
    status: 'On Shift',
    stationId: 'Sterile Store Dispatch Desk',
    phone: '+60 19-445 1122',
    email: 'nurul.ain@hospital.gov.my',
    attendance: 'Present (Checked in 06:10 AM)',
    trainingStatus: 'Up to Date',
    competencyStatus: 'Fully Certified',
    authorizationStatus: 'Authorized',
    authorizationExpiry: '2026-09-30',
    lastUpdated: 'Today, 06:12 AM'
  },
  {
    id: 'stf-5',
    employeeId: 'EMP-5021',
    name: 'Dr. Evelyn Tan',
    role: 'Quality Assurance Auditor',
    department: 'Infection Control & QA',
    shift: 'Morning (06:00 - 14:00)',
    status: 'Active',
    stationId: 'QA Testing Lab #01',
    phone: '+60 17-332 9900',
    email: 'evelyn.tan@hospital.gov.my',
    attendance: 'Present (Checked in 07:30 AM)',
    trainingStatus: 'Up to Date',
    competencyStatus: 'Fully Certified',
    authorizationStatus: 'Authorized',
    authorizationExpiry: '2027-12-31',
    lastUpdated: 'Today, 07:35 AM'
  }
];

export const INITIAL_QUALITY_TESTS: QualityTestStatus[] = [
  {
    id: 'bd-101',
    type: 'Bowie-Dick',
    testName: 'Daily Air Removal & Steam Penetration Test',
    equipmentCode: 'AUT-01',
    result: 'PASS',
    timestamp: 'Today, 06:15 AM',
    operator: 'Ahmad Faisal (EMP-8042)',
    lotNumber: 'BD-2026-0810-A'
  },
  {
    id: 'bi-202',
    type: 'Biological Indicator',
    testName: 'Rapid Readout Geobacillus Incubator Test',
    equipmentCode: 'AUT-01',
    result: 'IN_INCUBATION',
    timestamp: 'Today, 09:30 AM',
    operator: 'Ahmad Faisal (EMP-8042)',
    lotNumber: 'BI-STEAM-881',
    incubationTimeLeft: '1 hr 15 min'
  },
  {
    id: 'ci-303',
    type: 'Chemical Indicator',
    testName: 'Class 5 Integrating Indicator Check',
    equipmentCode: 'AUT-02',
    result: 'PASS',
    timestamp: 'Today, 10:10 AM',
    operator: 'Ahmad Faisal (EMP-8042)',
    lotNumber: 'CI-CLS5-902'
  },
  {
    id: 'bi-203',
    type: 'Biological Indicator',
    testName: 'ETO Spore Strip Biological Test',
    equipmentCode: 'ETO-01',
    result: 'IN_INCUBATION',
    timestamp: 'Yesterday, 05:00 PM',
    operator: 'ETO Operator',
    lotNumber: 'EO-BI-2026-04',
    incubationTimeLeft: '18 hr 30 min'
  }
];

export const INITIAL_RECEIVING_QUEUE: ReceivedItem[] = [
  {
    id: 'rcv-1',
    referenceId: 'RCV-2026-9041',
    department: 'Operating Theatre (OT)',
    trayName: 'Major Surgical Set',
    quantity: 2,
    priority: 'STAT',
    receivedFrom: 'Nurse Sarah (OT OR-02)',
    receivedBy: 'Ahmad Faisal bin Rosli',
    timestamp: '11:42 AM',
    trayId: 'TRAY-OT-804',
    barcode: 'BC-804921',
    conditions: ['Intact', 'Grossly Soiled'],
    remarks: 'Returned immediately post-op from OR 02.',
    status: 'Received - Queued for Decon'
  },
  {
    id: 'rcv-2',
    referenceId: 'RCV-2026-9040',
    department: 'Orthopaedics',
    trayName: 'Orthopedic Power Tool Set',
    quantity: 1,
    priority: 'Urgent',
    receivedFrom: 'Tech James (Ortho)',
    receivedBy: 'Siti Nurhaliza binti Hamid',
    timestamp: '11:15 AM',
    trayId: 'TRAY-ORTH-201',
    barcode: 'BC-201884',
    conditions: ['Intact'],
    remarks: 'Power saws detached and verified.',
    status: 'In Decontamination'
  },
  {
    id: 'rcv-3',
    referenceId: 'RCV-2026-9039',
    department: 'ICU',
    trayName: 'Central Line Set',
    quantity: 3,
    priority: 'Routine',
    receivedFrom: 'Nurse Paul (ICU Bed 04)',
    receivedBy: 'Siti Nurhaliza binti Hamid',
    timestamp: '10:50 AM',
    trayId: 'TRAY-ICU-105',
    barcode: 'BC-105772',
    conditions: ['Sharps Present', 'Grossly Soiled'],
    remarks: 'Sharps safely disposed into biohazard sharps bin prior to wash.',
    status: 'Received - Queued for Decon'
  },
  {
    id: 'rcv-4',
    referenceId: 'RCV-2026-9038',
    department: 'Emergency',
    trayName: 'Trauma Requisition Set',
    quantity: 1,
    priority: 'STAT',
    receivedFrom: 'ER Courier Mark',
    receivedBy: 'Ahmad Faisal bin Rosli',
    timestamp: '10:10 AM',
    trayId: 'TRAY-ER-502',
    barcode: 'BC-502110',
    conditions: ['Wet'],
    remarks: 'Pre-treated with enzymatic spray at ER decon station.',
    status: 'Ready for Packaging',
    deconDetails: {
      deconRefId: 'DEC-2026-8801',
      method: 'Washer Disinfector',
      washerId: 'WD-02 (Steelco Thermal)',
      operator: 'Siti Nurhaliza binti Hamid',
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
    }
  }
];

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'aud-101',
    timestamp: '2026-08-10 11:42 AM',
    action: 'RECEIVE_TRAYS',
    entityType: 'Receiving',
    entityId: 'RCV-2026-9041',
    operator: 'Ahmad Faisal bin Rosli (EMP-8042)',
    details: 'Received 2x Major Surgical Set from Operating Theatre (OT)',
    previousValue: 'N/A',
    newValue: 'Received - Queued for Decon'
  },
  {
    id: 'aud-102',
    timestamp: '2026-08-10 11:15 AM',
    action: 'QUARANTINE_STOCK',
    entityType: 'Inventory',
    entityId: 'SET-VAS-109',
    operator: 'Karthi Subramaniam (EMP-9011)',
    details: 'Quarantined 1x Vascular Bypass Micro Set due to packaging wrap tear',
    previousValue: 'AVAILABLE',
    newValue: 'QUARANTINE',
    reason: 'Packaging Seal Integrity Compromised'
  },
  {
    id: 'aud-103',
    timestamp: '2026-08-10 09:30 AM',
    action: 'DISPATCH_ISSUE',
    entityType: 'Inventory',
    entityId: 'SET-MAJ-804',
    operator: 'Nurul Ain binti Zulkifli (EMP-1042)',
    details: 'Dispatched 2x Major Surgical Set to Operating Theatre OR-01',
    previousValue: 'Available: 20',
    newValue: 'Available: 18'
  }
];

export const INITIAL_ALERTS: CSSDAlert[] = [
  {
    id: 'alt-1',
    severity: 'warning',
    title: 'Low Stock: Class 5 Integrating Indicators',
    description: 'Current available stock is 86 strips (Minimum threshold: 100 strips). Reorder required.',
    timestamp: 'Today, 10:30 AM',
    location: 'RM-01 Quality Testing Cabinet',
    actionRequired: 'Initiate inventory stock requisition via Purchasing.'
  },
  {
    id: 'alt-2',
    severity: 'info',
    title: 'Biological Indicator Incubation In Progress',
    description: 'Rapid BI Incubator AUT-01 (Lot: BI-STEAM-881) incubation completion in 1 hr 15 min.',
    timestamp: 'Today, 09:30 AM',
    location: 'Incubation Station #01',
    actionRequired: 'Verify final fluorescence reading upon completion.'
  },
  {
    id: 'alt-3',
    severity: 'critical',
    title: 'Inventory Item Quarantined',
    description: 'Vascular Bypass Micro Instrument Set (SET-VAS-109) placed on Hold due to packaging tear.',
    timestamp: 'Today, 11:15 AM',
    location: 'SS-06 Sterile Quarantine Bay',
    actionRequired: 'Perform re-inspection, re-cleaning and re-packaging process.'
  }
];

// ==========================================
// 3. CONTEXT STATE & INTERFACE DEFINITION
// ==========================================

export interface CSSDContextType {
  // State Arrays
  inventory: InventoryItem[];
  stockMovements: StockMovement[];
  receivingQueue: ReceivedItem[];
  equipment: EquipmentItem[];
  staff: StaffMember[];
  qualityTests: QualityTestStatus[];
  auditLogs: AuditLogEntry[];
  alerts: CSSDAlert[];

  // Inventory Functional Operations
  receiveStock: (itemData: Partial<InventoryItem>, quantity: number, details: string, operator: string) => { success: boolean; message: string };
  issueStock: (itemId: string, quantity: number, department: string, recipient: string, operator: string) => { success: boolean; message: string };
  consumeStock: (itemId: string, quantity: number, reason: string, operator: string) => { success: boolean; message: string };
  adjustQuantity: (itemId: string, newQty: number, reason: string, operator: string) => { success: boolean; message: string };
  reserveStock: (itemId: string, quantity: number, reservedFor: string, operator: string) => { success: boolean; message: string };
  releaseReservation: (itemId: string, quantity: number, operator: string) => { success: boolean; message: string };
  transferLocation: (itemId: string, newLocation: string, operator: string) => { success: boolean; message: string };
  quarantineStock: (itemId: string, quantity: number, reason: string, operator: string) => { success: boolean; message: string };
  disposeStock: (itemId: string, quantity: number, reason: string, operator: string) => { success: boolean; message: string };
  restoreStock: (itemId: string, quantity: number, operator: string) => { success: boolean; message: string };

  // FEFO Helper
  getFEFORecommendation: (categoryOrItemId: string) => { recommendedLot?: InventoryItem; priorityReason: string; list: InventoryItem[] };

  // Staff & Equipment Operations
  addStaffMember: (staffData: Omit<StaffMember, 'id'>) => void;
  updateStaffMember: (id: string, staffData: Partial<StaffMember>) => void;
  deleteStaffMember: (id: string) => void;
  updateEquipmentStatus: (id: string, status: EquipmentItem['status'], extra?: Partial<EquipmentItem>) => void;
  
  // Queue & Quality Operations
  setReceivingQueue: React.Dispatch<React.SetStateAction<ReceivedItem[]>>;
  updateReceivingStatus: (id: string, status: ReceivedItem['status'], details?: any) => void;
  updateQualityTestResult: (id: string, result: QualityTestStatus['result'], operator: string) => void;

  // System Data Controls
  addAuditEvent: (action: string, entityType: string, entityId: string, operator: string, details: string, previousValue?: string, newValue?: string, reason?: string) => void;
  dismissAlert: (id: string) => void;
  resetDemoData: () => void;
  exportApplicationData: () => string;
  importApplicationData: (jsonString: string) => { success: boolean; message: string };

  // Active Navigation Module State
  activeModule: NavModule | 'Login';
  setActiveModule: (module: NavModule | 'Login') => void;

  // Derived Summary Counters
  computedStats: {
    totalInventoryItems: number;
    availableStockCount: number;
    lowStockCount: number;
    expiringSoonCount: number;
    quarantineCount: number;
    sterileSetsCount: number;
    consumablesCount: number;
    todayReceivingTrays: number;
    deconQueueCount: number;
    assemblyPackagingCount: number;
    activeSteamCycles: number;
    activeETOCycles: number;
    activePlasmaCycles: number;
    readyForStoragePacks: number;
    readyForDispatchOrders: number;
    activeAlertsCount: number;
    pendingBiIncubationsCount: number;
    activeStaffCount: number;
  };
}

const STORAGE_KEY = 'CSSD_CONNECT_CENTRAL_STORE_V2';

const CSSDContext = createContext<CSSDContextType | undefined>(undefined);

export const CSSDProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Active Navigation Module State
  const [activeModule, setActiveModule] = useState<NavModule | 'Login'>('Login');

  // 1. Initialize State with localStorage Fallback
  const [inventory, setInventory] = useState<InventoryItem[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_inventory`);
      return saved ? JSON.parse(saved) : INITIAL_INVENTORY;
    } catch (e) {
      return INITIAL_INVENTORY;
    }
  });

  const [stockMovements, setStockMovements] = useState<StockMovement[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_stockMovements`);
      return saved ? JSON.parse(saved) : INITIAL_STOCK_MOVEMENTS;
    } catch (e) {
      return INITIAL_STOCK_MOVEMENTS;
    }
  });

  const [receivingQueue, setReceivingQueue] = useState<ReceivedItem[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_receivingQueue`);
      return saved ? JSON.parse(saved) : INITIAL_RECEIVING_QUEUE;
    } catch (e) {
      return INITIAL_RECEIVING_QUEUE;
    }
  });

  const [equipment, setEquipment] = useState<EquipmentItem[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_equipment`);
      return saved ? JSON.parse(saved) : INITIAL_EQUIPMENT;
    } catch (e) {
      return INITIAL_EQUIPMENT;
    }
  });

  const [staff, setStaff] = useState<StaffMember[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_staff`);
      return saved ? JSON.parse(saved) : INITIAL_STAFF;
    } catch (e) {
      return INITIAL_STAFF;
    }
  });

  const [qualityTests, setQualityTests] = useState<QualityTestStatus[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_qualityTests`);
      return saved ? JSON.parse(saved) : INITIAL_QUALITY_TESTS;
    } catch (e) {
      return INITIAL_QUALITY_TESTS;
    }
  });

  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_auditLogs`);
      return saved ? JSON.parse(saved) : INITIAL_AUDIT_LOGS;
    } catch (e) {
      return INITIAL_AUDIT_LOGS;
    }
  });

  const [alerts, setAlerts] = useState<CSSDAlert[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_alerts`);
      return saved ? JSON.parse(saved) : INITIAL_ALERTS;
    } catch (e) {
      return INITIAL_ALERTS;
    }
  });

  // 2. Persist to localStorage on State Change
  useEffect(() => {
    try {
      localStorage.setItem(`${STORAGE_KEY}_inventory`, JSON.stringify(inventory));
      localStorage.setItem(`${STORAGE_KEY}_stockMovements`, JSON.stringify(stockMovements));
      localStorage.setItem(`${STORAGE_KEY}_receivingQueue`, JSON.stringify(receivingQueue));
      localStorage.setItem(`${STORAGE_KEY}_equipment`, JSON.stringify(equipment));
      localStorage.setItem(`${STORAGE_KEY}_staff`, JSON.stringify(staff));
      localStorage.setItem(`${STORAGE_KEY}_qualityTests`, JSON.stringify(qualityTests));
      localStorage.setItem(`${STORAGE_KEY}_auditLogs`, JSON.stringify(auditLogs));
      localStorage.setItem(`${STORAGE_KEY}_alerts`, JSON.stringify(alerts));
    } catch (err) {
      console.warn('Failed to save state to localStorage:', err);
    }
  }, [inventory, stockMovements, receivingQueue, equipment, staff, qualityTests, auditLogs, alerts]);

  // Helper function to append audit logs
  const addAuditEvent = useCallback((
    action: string, 
    entityType: string, 
    entityId: string, 
    operator: string, 
    details: string, 
    previousValue?: string, 
    newValue?: string, 
    reason?: string
  ) => {
    const newEntry: AuditLogEntry = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }),
      action,
      entityType,
      entityId,
      operator,
      details,
      previousValue,
      newValue,
      reason
    };
    setAuditLogs(prev => [newEntry, ...prev]);
  }, []);

  // Helper to re-evaluate item status based on stock numbers and expiry
  const calculateItemStatus = (item: InventoryItem): InventoryItem['status'] => {
    if (item.status === 'QUARANTINE' || (item.quarantinedQty && item.quarantinedQty > 0 && item.availableQty === 0)) {
      return 'QUARANTINE';
    }
    if (item.availableQty <= 0) {
      return 'OUT OF STOCK';
    }
    if (item.availableQty <= item.minStock) {
      return 'LOW STOCK';
    }
    if (item.expiryDate && item.expiryDate !== 'ON HOLD' && item.expiryDate !== 'N/A') {
      const exp = new Date(item.expiryDate).getTime();
      const now = new Date().getTime();
      const daysLeft = (exp - now) / (1000 * 3600 * 24);
      if (daysLeft <= 30) {
        return 'EXPIRING SOON';
      }
    }
    if (item.reservedQty > 0 && item.availableQty <= item.reservedQty) {
      return 'RESERVED';
    }
    return 'AVAILABLE';
  };

  // 3. Functional Operations Implementations

  // Receive Stock
  const receiveStock = useCallback((itemData: Partial<InventoryItem>, quantity: number, details: string, operator: string) => {
    if (quantity <= 0) {
      return { success: false, message: 'Received quantity must be greater than zero.' };
    }

    setInventory(prev => {
      const existingIdx = prev.findIndex(i => i.id === itemData.id || i.itemId === itemData.itemId);
      if (existingIdx >= 0) {
        const updated = [...prev];
        const target = updated[existingIdx];
        const newQty = target.availableQty + quantity;
        const updatedItem: InventoryItem = {
          ...target,
          availableQty: newQty,
          lastMovement: `RECEIVED +${quantity} units (${details})`,
          updatedBy: operator,
          lastUpdated: new Date().toLocaleString()
        };
        updatedItem.status = calculateItemStatus(updatedItem);
        updated[existingIdx] = updatedItem;
        return updated;
      } else {
        const newItem: InventoryItem = {
          id: itemData.id || `inv-${Date.now()}`,
          name: itemData.name || 'New Received Item',
          itemId: itemData.itemId || `SKU-${Date.now()}`,
          category: itemData.category || 'Consumables',
          status: 'AVAILABLE',
          availableQty: quantity,
          reservedQty: 0,
          minStock: itemData.minStock || 10,
          maxStock: itemData.maxStock || 100,
          unit: itemData.unit || 'Units',
          location: itemData.location || 'SS-01 Storage Bay',
          lotNumber: itemData.lotNumber || `LOT-${Date.now()}`,
          expiryDate: itemData.expiryDate || '2027-12-31',
          barcode: itemData.barcode || `BC-${Date.now()}`,
          description: itemData.description || 'Newly received stock item.',
          lastMovement: `RECEIVED +${quantity} units`,
          updatedBy: operator,
          lastUpdated: new Date().toLocaleString()
        };
        newItem.status = calculateItemStatus(newItem);
        return [newItem, ...prev];
      }
    });

    // Record Stock Movement
    const mov: StockMovement = {
      id: `mov-${Date.now()}`,
      timestamp: new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }),
      type: 'RECEIVED',
      quantityChange: `+${quantity}`,
      itemName: itemData.name || 'Item',
      referenceId: itemData.itemId || 'INVENT-RCV',
      details: details || 'Stock Receive Operation',
      operator
    };
    setStockMovements(prev => [mov, ...prev]);

    // Audit Log
    addAuditEvent('RECEIVE_STOCK', 'Inventory', itemData.itemId || 'INV', operator, `Received ${quantity} units. Details: ${details}`);

    return { success: true, message: `Successfully received ${quantity} units of ${itemData.name || 'item'}.` };
  }, [addAuditEvent]);

  // Issue Stock
  const issueStock = useCallback((itemId: string, quantity: number, department: string, recipient: string, operator: string) => {
    let result = { success: false, message: '' };

    setInventory(prev => {
      const idx = prev.findIndex(i => i.id === itemId || i.itemId === itemId);
      if (idx === -1) {
        result = { success: false, message: `Item ID "${itemId}" not found in inventory.` };
        return prev;
      }

      const item = prev[idx];
      if (item.status === 'QUARANTINE') {
        result = { success: false, message: `BLOCK ISSUE: Item "${item.name}" is QUARANTINED and cannot be issued.` };
        return prev;
      }

      if (item.availableQty < quantity) {
        result = { 
          success: false, 
          message: `INSUFFICIENT STOCK: Cannot issue ${quantity} units. Available: ${item.availableQty} ${item.unit || 'units'}.` 
        };
        return prev;
      }

      const updated = [...prev];
      const updatedItem: InventoryItem = {
        ...item,
        availableQty: item.availableQty - quantity,
        lastMovement: `ISSUED -${quantity} units to ${department} (${recipient})`,
        updatedBy: operator,
        lastUpdated: new Date().toLocaleString()
      };
      updatedItem.status = calculateItemStatus(updatedItem);
      updated[idx] = updatedItem;

      // Log movement & audit
      const mov: StockMovement = {
        id: `mov-${Date.now()}`,
        timestamp: new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }),
        type: 'DISPATCHED',
        quantityChange: `-${quantity}`,
        itemName: item.name,
        referenceId: item.itemId,
        details: `Issued to ${department} (${recipient})`,
        operator
      };
      setStockMovements(m => [mov, ...m]);

      addAuditEvent(
        'ISSUE_STOCK', 
        'Inventory', 
        item.itemId, 
        operator, 
        `Issued ${quantity} units to ${department}. Recipient: ${recipient}.`,
        `Available: ${item.availableQty}`,
        `Available: ${updatedItem.availableQty}`
      );

      result = { success: true, message: `Successfully issued ${quantity} units of ${item.name} to ${department}.` };
      return updated;
    });

    return result;
  }, [addAuditEvent]);

  // Consume Stock
  const consumeStock = useCallback((itemId: string, quantity: number, reason: string, operator: string) => {
    let result = { success: false, message: '' };

    setInventory(prev => {
      const idx = prev.findIndex(i => i.id === itemId || i.itemId === itemId);
      if (idx === -1) {
        result = { success: false, message: `Item ID "${itemId}" not found.` };
        return prev;
      }

      const item = prev[idx];
      if (item.status === 'QUARANTINE') {
        result = { success: false, message: `BLOCK CONSUMPTION: Item "${item.name}" is QUARANTINED.` };
        return prev;
      }

      if (item.availableQty < quantity) {
        result = { 
          success: false, 
          message: `INSUFFICIENT STOCK Required: ${quantity} Available: ${item.availableQty}` 
        };
        return prev;
      }

      const updated = [...prev];
      const newAvailable = item.availableQty - quantity;
      const newConsumed = (item.consumedQty || 0) + quantity;
      const updatedItem: InventoryItem = {
        ...item,
        availableQty: newAvailable,
        consumedQty: newConsumed,
        lastMovement: `CONSUMED -${quantity} units (${reason})`,
        updatedBy: operator,
        lastUpdated: new Date().toLocaleString()
      };
      updatedItem.status = calculateItemStatus(updatedItem);
      updated[idx] = updatedItem;

      const mov: StockMovement = {
        id: `mov-${Date.now()}`,
        timestamp: new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }),
        type: 'ADJUSTED',
        quantityChange: `-${quantity}`,
        itemName: item.name,
        referenceId: item.itemId,
        details: `Consumed: ${reason}`,
        operator
      };
      setStockMovements(m => [mov, ...m]);

      addAuditEvent('CONSUME_STOCK', 'Inventory', item.itemId, operator, `Consumed ${quantity} units. Reason: ${reason}`);

      result = { success: true, message: `Consumed ${quantity} units of ${item.name}.` };
      return updated;
    });

    return result;
  }, [addAuditEvent]);

  // Adjust Quantity
  const adjustQuantity = useCallback((itemId: string, newQty: number, reason: string, operator: string) => {
    if (newQty < 0) return { success: false, message: 'Stock quantity cannot be negative.' };

    let result = { success: false, message: '' };

    setInventory(prev => {
      const idx = prev.findIndex(i => i.id === itemId || i.itemId === itemId);
      if (idx === -1) {
        result = { success: false, message: `Item "${itemId}" not found.` };
        return prev;
      }

      const item = prev[idx];
      const diff = newQty - item.availableQty;
      const diffStr = diff >= 0 ? `+${diff}` : `${diff}`;

      const updated = [...prev];
      const updatedItem: InventoryItem = {
        ...item,
        availableQty: newQty,
        lastMovement: `ADJUSTED to ${newQty} units (${reason})`,
        updatedBy: operator,
        lastUpdated: new Date().toLocaleString()
      };
      updatedItem.status = calculateItemStatus(updatedItem);
      updated[idx] = updatedItem;

      const mov: StockMovement = {
        id: `mov-${Date.now()}`,
        timestamp: new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }),
        type: 'ADJUSTED',
        quantityChange: diffStr,
        itemName: item.name,
        referenceId: item.itemId,
        details: `Stock Adjustment: ${reason}`,
        operator
      };
      setStockMovements(m => [mov, ...m]);

      addAuditEvent(
        'ADJUST_STOCK', 
        'Inventory', 
        item.itemId, 
        operator, 
        `Adjusted stock from ${item.availableQty} to ${newQty}. Reason: ${reason}`,
        `Available: ${item.availableQty}`,
        `Available: ${newQty}`,
        reason
      );

      result = { success: true, message: `Stock adjusted to ${newQty} for ${item.name}.` };
      return updated;
    });

    return result;
  }, [addAuditEvent]);

  // Reserve Stock
  const reserveStock = useCallback((itemId: string, quantity: number, reservedFor: string, operator: string) => {
    let result = { success: false, message: '' };

    setInventory(prev => {
      const idx = prev.findIndex(i => i.id === itemId || i.itemId === itemId);
      if (idx === -1) {
        result = { success: false, message: `Item "${itemId}" not found.` };
        return prev;
      }

      const item = prev[idx];
      if (item.availableQty < quantity) {
        result = { success: false, message: `Insufficient available stock (${item.availableQty}) to reserve ${quantity} units.` };
        return prev;
      }

      const updated = [...prev];
      const updatedItem: InventoryItem = {
        ...item,
        availableQty: item.availableQty - quantity,
        reservedQty: item.reservedQty + quantity,
        lastMovement: `RESERVED ${quantity} units for ${reservedFor}`,
        updatedBy: operator,
        lastUpdated: new Date().toLocaleString()
      };
      updatedItem.status = calculateItemStatus(updatedItem);
      updated[idx] = updatedItem;

      addAuditEvent('RESERVE_STOCK', 'Inventory', item.itemId, operator, `Reserved ${quantity} units for ${reservedFor}.`);

      result = { success: true, message: `Reserved ${quantity} units of ${item.name} for ${reservedFor}.` };
      return updated;
    });

    return result;
  }, [addAuditEvent]);

  // Release Reservation
  const releaseReservation = useCallback((itemId: string, quantity: number, operator: string) => {
    let result = { success: false, message: '' };

    setInventory(prev => {
      const idx = prev.findIndex(i => i.id === itemId || i.itemId === itemId);
      if (idx === -1) {
        result = { success: false, message: `Item "${itemId}" not found.` };
        return prev;
      }

      const item = prev[idx];
      const releaseQty = Math.min(quantity, item.reservedQty);

      const updated = [...prev];
      const updatedItem: InventoryItem = {
        ...item,
        availableQty: item.availableQty + releaseQty,
        reservedQty: item.reservedQty - releaseQty,
        lastMovement: `RELEASED RESERVATION ${releaseQty} units back to available`,
        updatedBy: operator,
        lastUpdated: new Date().toLocaleString()
      };
      updatedItem.status = calculateItemStatus(updatedItem);
      updated[idx] = updatedItem;

      addAuditEvent('RELEASE_RESERVATION', 'Inventory', item.itemId, operator, `Released ${releaseQty} reserved units back to available stock.`);

      result = { success: true, message: `Released ${releaseQty} reserved units of ${item.name}.` };
      return updated;
    });

    return result;
  }, [addAuditEvent]);

  // Transfer Location
  const transferLocation = useCallback((itemId: string, newLocation: string, operator: string) => {
    let result = { success: false, message: '' };

    setInventory(prev => {
      const idx = prev.findIndex(i => i.id === itemId || i.itemId === itemId);
      if (idx === -1) {
        result = { success: false, message: `Item "${itemId}" not found.` };
        return prev;
      }

      const item = prev[idx];
      const oldLocation = item.location;

      const updated = [...prev];
      const updatedItem: InventoryItem = {
        ...item,
        location: newLocation,
        lastMovement: `TRANSFERRED location from "${oldLocation}" to "${newLocation}"`,
        updatedBy: operator,
        lastUpdated: new Date().toLocaleString()
      };
      updated[idx] = updatedItem;

      addAuditEvent('TRANSFER_LOCATION', 'Inventory', item.itemId, operator, `Transferred from ${oldLocation} to ${newLocation}`, oldLocation, newLocation);

      result = { success: true, message: `Transferred ${item.name} to ${newLocation}.` };
      return updated;
    });

    return result;
  }, [addAuditEvent]);

  // Quarantine Stock
  const quarantineStock = useCallback((itemId: string, quantity: number, reason: string, operator: string) => {
    let result = { success: false, message: '' };

    setInventory(prev => {
      const idx = prev.findIndex(i => i.id === itemId || i.itemId === itemId);
      if (idx === -1) {
        result = { success: false, message: `Item "${itemId}" not found.` };
        return prev;
      }

      const item = prev[idx];
      const qQty = Math.min(quantity, item.availableQty);

      const updated = [...prev];
      const updatedItem: InventoryItem = {
        ...item,
        availableQty: item.availableQty - qQty,
        quarantinedQty: (item.quarantinedQty || 0) + qQty,
        status: 'QUARANTINE',
        lastMovement: `QUARANTINED ${qQty} units (${reason})`,
        updatedBy: operator,
        lastUpdated: new Date().toLocaleString()
      };
      updated[idx] = updatedItem;

      const mov: StockMovement = {
        id: `mov-${Date.now()}`,
        timestamp: new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }),
        type: 'QUARANTINED',
        quantityChange: `-${qQty}`,
        itemName: item.name,
        referenceId: item.itemId,
        details: `Quarantined: ${reason}`,
        operator
      };
      setStockMovements(m => [mov, ...m]);

      addAuditEvent('QUARANTINE_STOCK', 'Inventory', item.itemId, operator, `Quarantined ${qQty} units. Reason: ${reason}`);

      result = { success: true, message: `Quarantined ${qQty} units of ${item.name}.` };
      return updated;
    });

    return result;
  }, [addAuditEvent]);

  // Dispose Stock
  const disposeStock = useCallback((itemId: string, quantity: number, reason: string, operator: string) => {
    let result = { success: false, message: '' };

    setInventory(prev => {
      const idx = prev.findIndex(i => i.id === itemId || i.itemId === itemId);
      if (idx === -1) {
        result = { success: false, message: `Item "${itemId}" not found.` };
        return prev;
      }

      const item = prev[idx];
      const dQty = Math.min(quantity, item.availableQty + (item.quarantinedQty || 0));

      const updated = [...prev];
      const updatedItem: InventoryItem = {
        ...item,
        availableQty: Math.max(0, item.availableQty - dQty),
        disposedQty: (item.disposedQty || 0) + dQty,
        lastMovement: `DISPOSED ${dQty} units (${reason})`,
        updatedBy: operator,
        lastUpdated: new Date().toLocaleString()
      };
      updatedItem.status = calculateItemStatus(updatedItem);
      updated[idx] = updatedItem;

      addAuditEvent('DISPOSE_STOCK', 'Inventory', item.itemId, operator, `Disposed ${dQty} units. Reason: ${reason}`);

      result = { success: true, message: `Disposed ${dQty} units of ${item.name}.` };
      return updated;
    });

    return result;
  }, [addAuditEvent]);

  // Restore Stock
  const restoreStock = useCallback((itemId: string, quantity: number, operator: string) => {
    let result = { success: false, message: '' };

    setInventory(prev => {
      const idx = prev.findIndex(i => i.id === itemId || i.itemId === itemId);
      if (idx === -1) {
        result = { success: false, message: `Item "${itemId}" not found.` };
        return prev;
      }

      const item = prev[idx];
      const qQty = item.quarantinedQty || 0;
      const restoreAmount = Math.min(quantity, qQty > 0 ? qQty : quantity);

      const updated = [...prev];
      const updatedItem: InventoryItem = {
        ...item,
        availableQty: item.availableQty + restoreAmount,
        quarantinedQty: Math.max(0, qQty - restoreAmount),
        lastMovement: `RESTORED ${restoreAmount} units back to active inventory`,
        updatedBy: operator,
        lastUpdated: new Date().toLocaleString()
      };
      updatedItem.status = calculateItemStatus(updatedItem);
      updated[idx] = updatedItem;

      addAuditEvent('RESTORE_STOCK', 'Inventory', item.itemId, operator, `Restored ${restoreAmount} units back to available stock.`);

      result = { success: true, message: `Restored ${restoreAmount} units of ${item.name} to available stock.` };
      return updated;
    });

    return result;
  }, [addAuditEvent]);

  // FEFO Helper (First Expired, First Out)
  const getFEFORecommendation = useCallback((categoryOrItemId: string) => {
    const candidateList = inventory.filter(item => {
      if (item.status === 'QUARANTINE' || item.status === 'OUT OF STOCK' || item.status === 'DISPOSED') return false;
      if (item.availableQty <= 0) return false;
      return (
        item.category === categoryOrItemId || 
        item.id === categoryOrItemId || 
        item.itemId === categoryOrItemId || 
        categoryOrItemId === 'All'
      );
    });

    // Sort by expiry date ascending (earliest expiry first)
    candidateList.sort((a, b) => {
      if (!a.expiryDate || a.expiryDate === 'ON HOLD' || a.expiryDate === 'N/A') return 1;
      if (!b.expiryDate || b.expiryDate === 'ON HOLD' || b.expiryDate === 'N/A') return -1;
      return new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime();
    });

    const recommendedLot = candidateList[0];
    let priorityReason = 'FEFO Priority Lot: Recommended based on earliest valid expiration date.';
    if (recommendedLot && recommendedLot.expiryDate) {
      priorityReason = `FEFO Priority Lot (${recommendedLot.lotNumber || recommendedLot.itemId}): Earliest Expiry on ${recommendedLot.expiryDate}. Pick this lot first.`;
    }

    return {
      recommendedLot,
      priorityReason,
      list: candidateList
    };
  }, [inventory]);

  // Staff & Equipment Operations
  const addStaffMember = useCallback((staffData: Omit<StaffMember, 'id'>) => {
    const newStaff: StaffMember = {
      ...staffData,
      id: `stf-${Date.now()}`
    };
    setStaff(prev => [newStaff, ...prev]);
    addAuditEvent('ADD_STAFF', 'Staff', newStaff.employeeId, 'Admin', `Added new staff member ${newStaff.name} (${newStaff.role}).`);
  }, [addAuditEvent]);

  const updateStaffMember = useCallback((id: string, staffData: Partial<StaffMember>) => {
    setStaff(prev => prev.map(s => s.id === id ? { ...s, ...staffData, lastUpdated: 'Just now' } : s));
    addAuditEvent('UPDATE_STAFF', 'Staff', id, 'Admin', `Updated staff record for ID: ${id}`);
  }, [addAuditEvent]);

  const deleteStaffMember = useCallback((id: string) => {
    setStaff(prev => prev.filter(s => s.id !== id));
    addAuditEvent('DELETE_STAFF', 'Staff', id, 'Admin', `Deleted staff member ID: ${id}`);
  }, [addAuditEvent]);

  const updateEquipmentStatus = useCallback((id: string, status: EquipmentItem['status'], extra?: Partial<EquipmentItem>) => {
    setEquipment(prev => prev.map(e => {
      if (e.id === id || e.code === id) {
        return {
          ...e,
          status,
          ...extra
        };
      }
      return e;
    }));
    addAuditEvent('UPDATE_EQUIPMENT_STATUS', 'Equipment', id, 'Operator', `Changed status to ${status}`);
  }, [addAuditEvent]);

  // Receiving & Queue Operations
  const updateReceivingStatus = useCallback((id: string, status: ReceivedItem['status'], details?: any) => {
    setReceivingQueue(prev => prev.map(item => {
      if (item.id === id || item.referenceId === id) {
        return {
          ...item,
          status,
          ...(details ? details : {})
        };
      }
      return item;
    }));
    addAuditEvent('UPDATE_RECEIVING_STATUS', 'Receiving', id, 'Operator', `Status updated to ${status}`);
  }, [addAuditEvent]);

  // Quality Tests Updates
  const updateQualityTestResult = useCallback((id: string, result: QualityTestStatus['result'], operator: string) => {
    setQualityTests(prev => prev.map(t => {
      if (t.id === id) {
        return {
          ...t,
          result,
          operator
        };
      }
      return t;
    }));
    addAuditEvent('UPDATE_QUALITY_TEST', 'QualityAssurance', id, operator, `Result set to ${result}`);
  }, [addAuditEvent]);

  const dismissAlert = useCallback((id: string) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
  }, []);

  // System Data Management: Reset
  const resetDemoData = useCallback(() => {
    setInventory(INITIAL_INVENTORY);
    setStockMovements(INITIAL_STOCK_MOVEMENTS);
    setReceivingQueue(INITIAL_RECEIVING_QUEUE);
    setEquipment(INITIAL_EQUIPMENT);
    setStaff(INITIAL_STAFF);
    setQualityTests(INITIAL_QUALITY_TESTS);
    setAuditLogs(INITIAL_AUDIT_LOGS);
    setAlerts(INITIAL_ALERTS);

    try {
      localStorage.removeItem(`${STORAGE_KEY}_inventory`);
      localStorage.removeItem(`${STORAGE_KEY}_stockMovements`);
      localStorage.removeItem(`${STORAGE_KEY}_receivingQueue`);
      localStorage.removeItem(`${STORAGE_KEY}_equipment`);
      localStorage.removeItem(`${STORAGE_KEY}_staff`);
      localStorage.removeItem(`${STORAGE_KEY}_qualityTests`);
      localStorage.removeItem(`${STORAGE_KEY}_auditLogs`);
      localStorage.removeItem(`${STORAGE_KEY}_alerts`);
    } catch (e) {
      console.warn('Failed to clear localStorage on reset:', e);
    }

    addAuditEvent('RESET_DEMO_DATA', 'System', 'ALL', 'System Admin', 'Restored initial demo dataset.');
  }, [addAuditEvent]);

  // Export Data
  const exportApplicationData = useCallback(() => {
    const data = {
      exportTimestamp: new Date().toISOString(),
      inventory,
      stockMovements,
      receivingQueue,
      equipment,
      staff,
      qualityTests,
      auditLogs,
      alerts
    };
    return JSON.stringify(data, null, 2);
  }, [inventory, stockMovements, receivingQueue, equipment, staff, qualityTests, auditLogs, alerts]);

  // Import Data
  const importApplicationData = useCallback((jsonString: string) => {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.inventory) setInventory(parsed.inventory);
      if (parsed.stockMovements) setStockMovements(parsed.stockMovements);
      if (parsed.receivingQueue) setReceivingQueue(parsed.receivingQueue);
      if (parsed.equipment) setEquipment(parsed.equipment);
      if (parsed.staff) setStaff(parsed.staff);
      if (parsed.qualityTests) setQualityTests(parsed.qualityTests);
      if (parsed.auditLogs) setAuditLogs(parsed.auditLogs);
      if (parsed.alerts) setAlerts(parsed.alerts);

      addAuditEvent('IMPORT_DATA', 'System', 'ALL', 'Admin', 'Imported application state from JSON file.');
      return { success: true, message: 'Application state imported successfully!' };
    } catch (err) {
      return { success: false, message: 'Invalid JSON file format.' };
    }
  }, [addAuditEvent]);

  // Computed Real-Time Statistics
  const computedStats = {
    totalInventoryItems: (inventory || []).reduce((acc, curr) => acc + curr.availableQty, 0),
    availableStockCount: (inventory || []).filter(i => i.status === 'AVAILABLE').length,
    lowStockCount: (inventory || []).filter(i => i.status === 'LOW STOCK' || i.availableQty <= i.minStock).length,
    expiringSoonCount: (inventory || []).filter(i => i.status === 'EXPIRING SOON').length,
    quarantineCount: (inventory || []).filter(i => i.status === 'QUARANTINE' || (i.quarantinedQty && i.quarantinedQty > 0)).length,
    sterileSetsCount: (inventory || []).filter(i => i.category === 'Sterile Sets' || i.category === 'Instrument Sets').reduce((acc, curr) => acc + curr.availableQty, 0),
    consumablesCount: (inventory || []).filter(i => i.category === 'Consumables' || i.category === 'Packaging Materials').reduce((acc, curr) => acc + curr.availableQty, 0),
    todayReceivingTrays: receivingQueue.length,
    deconQueueCount: receivingQueue.filter(r => r.status.includes('Decon') || r.status.includes('Queued')).length,
    assemblyPackagingCount: receivingQueue.filter(r => r.status.includes('Packaging') || r.status.includes('Inspection')).length,
    activeSteamCycles: equipment.filter(e => e.type === 'Autoclave' && (e.status === 'In Sterilization' || e.status === 'Cooling')).length,
    activeETOCycles: equipment.filter(e => e.type === 'ETO' && (e.status === 'In Sterilization' || e.status === 'In Aeration')).length,
    activePlasmaCycles: equipment.filter(e => e.type === 'Plasma' && e.status === 'In Sterilization').length,
    readyForStoragePacks: receivingQueue.filter(r => r.status.includes('Storage') || r.status.includes('Released')).length,
    readyForDispatchOrders: receivingQueue.filter(r => r.status.includes('Issue') || r.status.includes('Dispatch')).length,
    activeAlertsCount: alerts.length,
    pendingBiIncubationsCount: qualityTests.filter(q => q.result === 'IN_INCUBATION' || q.result === 'PENDING').length,
    activeStaffCount: staff.filter(s => s.status === 'On Shift' || s.status === 'Active').length
  };

  return (
    <CSSDContext.Provider
      value={{
        inventory,
        stockMovements,
        receivingQueue,
        equipment,
        staff,
        qualityTests,
        auditLogs,
        alerts,
        receiveStock,
        issueStock,
        consumeStock,
        adjustQuantity,
        reserveStock,
        releaseReservation,
        transferLocation,
        quarantineStock,
        disposeStock,
        restoreStock,
        getFEFORecommendation,
        addStaffMember,
        updateStaffMember,
        deleteStaffMember,
        updateEquipmentStatus,
        setReceivingQueue,
        updateReceivingStatus,
        updateQualityTestResult,
        addAuditEvent,
        dismissAlert,
        resetDemoData,
        exportApplicationData,
        importApplicationData,
        activeModule,
        setActiveModule,
        computedStats
      }}
    >
      {children}
    </CSSDContext.Provider>
  );
};

export const useCSSD = () => {
  const context = useContext(CSSDContext);
  if (!context) {
    throw new Error('useCSSD must be used within a CSSDProvider');
  }
  return context;
};
