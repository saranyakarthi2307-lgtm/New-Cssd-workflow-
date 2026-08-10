import React, { useState } from 'react';
import {
  Boxes,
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
  SearchCheck,
  PackageCheck,
  Flame,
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
  ArrowDownLeft,
  Filter,
  Check,
  FileCheck,
  HelpCircle,
  FileSpreadsheet
} from 'lucide-react';
import { User } from '../../types';
import { CreatorMark } from '../Common/CreatorMark';

interface InventoryModuleProps {
  user: User;
  onBackToDashboard: () => void;
  onNavigateToTraceability: (packageOrRefId?: string) => void;
}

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
    | 'Quarantine / Hold';
  status: 'AVAILABLE' | 'LOW STOCK' | 'EXPIRING SOON' | 'QUARANTINE' | 'RESERVED' | 'OUT OF STOCK';
  availableQty: number;
  reservedQty: number;
  sterileQty?: number;
  minStock: number;
  maxStock: number;
  location: string;
  lotNumber?: string;
  expiryDate?: string;
  packageId?: string;
  trayId?: string;
  barcode: string;
  description: string;
  lastMovement: string;
  updatedBy: string;
  
  // Instrument Set Specific Fields
  expectedInstruments?: number;
  currentInstruments?: number;
  missingDamaged?: number;
  lastInspection?: string;
  lastSterilizationLoad?: string;
}

export interface StockMovement {
  id: string;
  timestamp: string;
  type: 'RECEIVED' | 'STERILIZED' | 'DISPATCHED' | 'QUARANTINED' | 'ADJUSTED';
  quantityChange: string;
  itemName: string;
  referenceId: string;
  details: string;
  operator: string;
}

// SAMPLE DEMO INVENTORY DATA
const INITIAL_INVENTORY: InventoryItem[] = [
  {
    id: 'inv-1',
    name: 'Trauma Requisition Set',
    itemId: 'SET-TRM-502',
    category: 'Instrument Sets',
    status: 'AVAILABLE',
    availableQty: 24,
    reservedQty: 3,
    sterileQty: 21,
    minStock: 5,
    maxStock: 30,
    location: 'SS-01 (General Sterile Rack A)',
    lotNumber: 'BATCH-TRM-2026-08',
    expiryDate: '2026-08-17',
    packageId: 'PKG-2026-5158',
    trayId: 'TRAY-ER-502',
    barcode: 'BC-TRM-502-9038',
    description: 'High-priority trauma emergency set with vascular, orthopaedic & bone instruments.',
    lastMovement: 'DISPATCHED 4 units to OR-02 (Aug 10, 10:15 AM)',
    updatedBy: 'Sterilization Specialist (EMP-8042)',
    expectedInstruments: 24,
    currentInstruments: 24,
    missingDamaged: 0,
    lastInspection: 'Aug 09 11:30 AM (Tech INS-502)',
    lastSterilizationLoad: 'ST-2026-0809-004 (AUT-01 Getinge)'
  },
  {
    id: 'inv-2',
    name: 'Major Surgical Set',
    itemId: 'SET-MAJ-804',
    category: 'Instrument Sets',
    status: 'AVAILABLE',
    availableQty: 18,
    reservedQty: 2,
    sterileQty: 16,
    minStock: 6,
    maxStock: 25,
    location: 'SS-03 (General Sterile Rack C)',
    lotNumber: 'BATCH-MAJ-2026-04',
    expiryDate: '2026-08-16',
    packageId: 'PKG-2026-5130',
    trayId: 'TRAY-OT-804',
    barcode: 'BC-804921',
    description: 'Comprehensive general surgery abdominal laparotomy set.',
    lastMovement: 'DISPATCHED 2 units to OR-01 (Aug 10, 09:30 AM)',
    updatedBy: 'Tech INS-502',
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
    sterileQty: 9,
    minStock: 4,
    maxStock: 20,
    location: 'SS-01 (General Sterile Rack A)',
    lotNumber: 'BATCH-CATH-2026-11',
    expiryDate: '2026-08-15',
    packageId: 'PKG-2026-5112',
    trayId: 'TRAY-ICU-105',
    barcode: 'BC-105772',
    description: 'Sterile urinary catheter insertion procedure set.',
    lastMovement: 'RESTOCKED +5 units (Aug 09, 04:00 PM)',
    updatedBy: 'Tech PKG-202',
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
    minStock: 150,
    maxStock: 1000,
    location: 'RM-02 (Consumable Store Shelf B)',
    lotNumber: 'LOT-2026-PB884',
    expiryDate: '2028-12-31',
    barcode: 'BC-MAT-PCH-884',
    description: 'Self-seal medical grade paper/film pouch (200mm x 300mm). ISO 11607 compliant.',
    lastMovement: 'RECEIVED +200 pouches from PO-8812 (Aug 08, 04:30 PM)',
    updatedBy: 'Supply Chain Lead'
  },
  {
    id: 'inv-5',
    name: 'Class 5 Integrating Indicator',
    itemId: 'IND-CLS5-12',
    category: 'Chemical Indicators',
    status: 'LOW STOCK',
    availableQty: 86,
    reservedQty: 0,
    minStock: 100,
    maxStock: 500,
    location: 'RM-01 (Quality Testing Storage)',
    lotNumber: 'INT-IND-2026-12',
    expiryDate: '2027-10-15',
    barcode: 'BC-IND-CLS5-12',
    description: 'Steam chemical integrating indicator strip for 134°C sterilization cycles.',
    lastMovement: 'CONSUMED -30 strips for Steam Load #04 (Aug 09, 01:30 PM)',
    updatedBy: 'Quality Assurance Lead'
  },
  {
    id: 'inv-6',
    name: 'Rapid Biological Indicator',
    itemId: 'IND-BIO-082',
    category: 'Biological Indicators',
    status: 'EXPIRING SOON',
    availableQty: 42,
    reservedQty: 0,
    minStock: 50,
    maxStock: 300,
    location: 'RM-01 (Incubation Station Cabinet A)',
    lotNumber: '2026-B82',
    expiryDate: '2026-08-31',
    barcode: 'BC-IND-BIO-082',
    description: 'Geobacillus stearothermophilus 24-hr rapid readout vials for steam autoclaves.',
    lastMovement: 'USED 2 vials for Bowie-Dick incubation (Aug 10, 06:15 AM)',
    updatedBy: 'Quality Assurance Auditor'
  },
  {
    id: 'inv-7',
    name: 'Vascular Bypass Micro Instrument Set',
    itemId: 'SET-VAS-109',
    category: 'Quarantine / Hold',
    status: 'QUARANTINE',
    availableQty: 1,
    reservedQty: 0,
    sterileQty: 0,
    minStock: 2,
    maxStock: 10,
    location: 'SS-06 (Sterile Storage Quarantine Rack)',
    lotNumber: 'BATCH-VAS-2026-09',
    expiryDate: 'ON HOLD',
    packageId: 'PKG-2026-5145',
    trayId: 'TRAY-VAS-109',
    barcode: 'BC-VAS-109-9058',
    description: 'Micro-vascular delicate instrument set QUARANTINED due to CSR wrapper tear.',
    lastMovement: 'QUARANTINED -1 unit due to packaging exception (Aug 10, 11:15 AM)',
    updatedBy: 'QA Auditor (EMP-9011)',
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
    minStock: 20,
    maxStock: 100,
    location: 'ETO-STOR-01 (Hazardous Storage Vault)',
    lotNumber: 'EO-2026-0091',
    expiryDate: '2027-05-20',
    barcode: 'BC-ETO-CRT-100',
    description: 'Single-use 100g 100% Ethylene Oxide gas cartridge for 3M Steri-Vac sterilizers.',
    lastMovement: 'CONSUMED 1 cartridge for ETO Load ETO-2026-0809-01 (Aug 09, 05:00 PM)',
    updatedBy: 'ETO Operator'
  },
  {
    id: 'inv-9',
    name: 'Micro-Vascular Forceps (Individual 1.5mm)',
    itemId: 'INST-FOR-102',
    category: 'Individual Instruments',
    status: 'AVAILABLE',
    availableQty: 15,
    reservedQty: 1,
    sterileQty: 10,
    minStock: 5,
    maxStock: 40,
    location: 'SS-04 (Individual Backup Rack)',
    lotNumber: 'LOT-INST-882',
    expiryDate: '2028-12-31',
    barcode: 'BC-INST-FOR-102',
    description: 'Titanium micro-vascular forceps with 0.3mm platform tip.',
    lastMovement: 'ADDED +3 replacement forceps (Aug 07, 02:20 PM)',
    updatedBy: 'Tech INS-108'
  },
  {
    id: 'inv-10',
    name: 'Nonwoven CSR Wrap 36" x 36"',
    itemId: 'MAT-WRP-3636',
    category: 'Packaging Materials',
    status: 'AVAILABLE',
    availableQty: 310,
    reservedQty: 10,
    minStock: 200,
    maxStock: 800,
    location: 'RM-02 (Packaging Storage Rack C)',
    lotNumber: 'LOT-WRP-9921',
    expiryDate: '2029-01-15',
    barcode: 'BC-MAT-WRP-3636',
    description: 'Heavy duty dual-color SMS nonwoven sterile barrier wrap sheets.',
    lastMovement: 'RECEIVED +500 sheets (Aug 05, 11:00 AM)',
    updatedBy: 'Supply Chain Lead'
  },
  {
    id: 'inv-11',
    name: 'Orthopedic Power Tool Set',
    itemId: 'SET-ORTH-201',
    category: 'Instrument Sets',
    status: 'RESERVED',
    availableQty: 5,
    reservedQty: 3,
    sterileQty: 2,
    minStock: 2,
    maxStock: 10,
    location: 'SS-02 (Ortho Dedicated Bay)',
    lotNumber: 'BATCH-ORTH-2026-01',
    expiryDate: '2026-08-16',
    packageId: 'PKG-2026-5102',
    trayId: 'TRAY-ORTH-201',
    barcode: 'BC-201884',
    description: 'Power driver, sagittal saw, and reaming handpieces set for ortho joint cases.',
    lastMovement: 'RESERVED 3 sets for OR-04 Elective Ortho (Aug 10, 08:00 AM)',
    updatedBy: 'Tech DEC-3029',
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
    minStock: 15,
    maxStock: 100,
    location: 'RM-03 (Decontamination Chemical Store)',
    lotNumber: 'LOT-DET-2026-55',
    expiryDate: '2027-11-30',
    barcode: 'BC-CNS-DET-500',
    description: 'Multi-enzyme low-foaming concentrate for automated washer disinfectors & ultrasonic baths.',
    lastMovement: 'RESTOCKED +20 drums (Aug 06, 09:00 AM)',
    updatedBy: 'Decontamination Specialist'
  }
];

// RECENT DEMO STOCK MOVEMENTS
const DEMO_STOCK_MOVEMENTS: StockMovement[] = [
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

export const InventoryModule: React.FC<InventoryModuleProps> = ({
  user,
  onBackToDashboard,
  onNavigateToTraceability
}) => {
  // Search & Filter State
  const [searchInput, setSearchInput] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [inventoryList, setInventoryList] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [movements, setMovements] = useState<StockMovement[]>(DEMO_STOCK_MOVEMENTS);

  // Selected item modal / detail state
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);

  // Modal / Dialog state for action buttons
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [modalTitle, setModalTitle] = useState<string>('');
  const [modalBody, setModalBody] = useState<React.ReactNode>(null);

  // Quick category list
  const categories = [
    'All',
    'Instrument Sets',
    'Sterile Sets',
    'Individual Instruments',
    'Packaging Materials',
    'Chemical Indicators',
    'Biological Indicators',
    'Consumables',
    'ETO Supplies',
    'Quarantine / Hold'
  ];

  // Search and Category filtering
  const filteredItems = inventoryList.filter(item => {
    // Category match
    if (selectedCategory !== 'All') {
      if (selectedCategory === 'Sterile Sets' && item.category !== 'Sterile Sets' && item.category !== 'Instrument Sets') {
        return false;
      } else if (selectedCategory !== 'Sterile Sets' && item.category !== selectedCategory) {
        return false;
      }
    }

    // Search query match
    if (!searchInput.trim()) return true;

    const query = searchInput.toLowerCase().trim();
    return (
      item.name.toLowerCase().includes(query) ||
      item.itemId.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.location.toLowerCase().includes(query) ||
      item.barcode.toLowerCase().includes(query) ||
      (item.packageId && item.packageId.toLowerCase().includes(query)) ||
      (item.trayId && item.trayId.toLowerCase().includes(query)) ||
      (item.lotNumber && item.lotNumber.toLowerCase().includes(query)) ||
      (item.lastSterilizationLoad && item.lastSterilizationLoad.toLowerCase().includes(query))
    );
  });

  // Action Button Handler Simulation
  const handleActionClick = (actionName: string) => {
    setModalTitle(`${actionName} (FRONTEND SIMULATION)`);
    
    if (actionName === 'Scan Barcode / QR') {
      setModalBody(
        <div className="space-y-4 text-xs text-slate-300">
          <div className="p-3.5 bg-cyan-500/10 border border-cyan-500/30 rounded-2xl flex items-start gap-3">
            <QrCode className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-cyan-300">Scanner integration coming in a future phase.</p>
              <p className="text-[11px] text-slate-400 mt-1">
                USB / Bluetooth 2D GS1 DataMatrix scanner interface simulation. You can use the search bar to filter items instantly by Item ID, Lot #, or Package ID.
              </p>
            </div>
          </div>
        </div>
      );
    } else if (actionName === '+ Add Inventory Item') {
      setModalBody(
        <div className="space-y-3 text-xs text-slate-300 font-sans">
          <p className="text-amber-400 font-semibold">Demo Form — Frontend Simulation Only</p>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div>
              <label className="text-slate-400 block mb-1">Item Name</label>
              <input type="text" placeholder="e.g. Laparotomy Tray" className="w-full bg-slate-950 border border-slate-800 p-2 rounded-xl text-slate-200" />
            </div>
            <div>
              <label className="text-slate-400 block mb-1">Item ID</label>
              <input type="text" placeholder="e.g. SET-LAP-301" className="w-full bg-slate-950 border border-slate-800 p-2 rounded-xl text-slate-200" />
            </div>
          </div>
          <p className="text-[10px] text-slate-500 pt-2 border-t border-slate-800">
            Note: Adding items in demo mode does not mutate permanent hospital databases.
          </p>
        </div>
      );
    } else {
      setModalBody(
        <div className="space-y-3 text-xs text-slate-300">
          <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl">
            <p className="font-bold text-cyan-300">{actionName} Executed</p>
            <p className="text-[11px] text-slate-400 mt-1">
              Frontend interaction recorded for station <strong className="text-slate-200">Inventory Control Workstation (Terminal #04)</strong> by <strong className="text-slate-200">{user.name}</strong> ({user.employeeId}).
            </p>
          </div>
          <p className="text-[10px] text-slate-500">
            SIMULATED FRONTEND DATA • No backend transaction committed.
          </p>
        </div>
      );
    }

    setActiveModal(actionName);
  };

  const getStatusBadge = (status: InventoryItem['status']) => {
    switch (status) {
      case 'AVAILABLE':
        return (
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-[10px] font-mono font-bold flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" /> AVAILABLE
          </span>
        );
      case 'LOW STOCK':
        return (
          <span className="px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 text-[10px] font-mono font-bold flex items-center gap-1">
            <AlertTriangle className="w-3 h-3 text-amber-400 animate-pulse" /> LOW STOCK
          </span>
        );
      case 'EXPIRING SOON':
        return (
          <span className="px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/30 text-[10px] font-mono font-bold flex items-center gap-1">
            <Clock className="w-3 h-3 text-purple-400" /> EXPIRING SOON
          </span>
        );
      case 'QUARANTINE':
        return (
          <span className="px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-300 border border-rose-500/30 text-[10px] font-mono font-bold flex items-center gap-1">
            <AlertCircle className="w-3 h-3 text-rose-400" /> QUARANTINE
          </span>
        );
      case 'RESERVED':
        return (
          <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-[10px] font-mono font-bold flex items-center gap-1">
            <Tag className="w-3 h-3 text-cyan-400" /> RESERVED
          </span>
        );
      case 'OUT OF STOCK':
        return (
          <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-400 border border-slate-700 text-[10px] font-mono font-bold">
            OUT OF STOCK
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
                id="inventory-back-dashboard-btn"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-300 text-xs font-medium transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Return to Dashboard
              </button>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
                <Boxes className="w-3.5 h-3.5 text-cyan-400" /> CSSD Inventory Management
              </span>

              {/* DEMO / FRONTEND SIMULATION BADGE */}
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold">
                <Info className="w-3 h-3 text-amber-400" /> DEMO / FRONTEND SIMULATION
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
              CSSD Inventory <span className="text-cyan-400">Management Workstation</span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
              Instrument, Sterile Set, Consumable & CSSD Supply Inventory • Track sterile barriers, stock thresholds, lot numbers, and stock movements.
            </p>
          </div>

          {/* User / Workstation Station Info Card */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 shrink-0">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-cyan-400">
                <Warehouse className="w-4 h-4 text-cyan-400" />
                <span>Inventory Control Workstation</span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono">
                Terminal: <strong className="text-slate-200">Terminal #04</strong> • Shift: <strong className="text-emerald-400">{user.shift}</strong>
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
            <span>CSSD Safety & Inventory Quality Notice:</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
              SIMULATED FRONTEND DATA
            </span>
          </p>
          <p className="text-slate-400 leading-relaxed text-[11px]">
            Inventory status must be verified against physical stock, approved hospital SOP, sterilization records, expiry/event-related sterility requirements, and applicable manufacturer IFU before issue or use.
          </p>
        </div>
      </div>

      {/* 2. INVENTORY SUMMARY TILES */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        
        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-slate-400 font-mono uppercase block font-medium">Total Items</span>
          <span className="text-xl font-extrabold font-mono text-slate-100 block">1,842</span>
          <span className="text-[10px] text-slate-500 font-mono">All CSSD SKUs</span>
        </div>

        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-slate-400 font-mono uppercase block font-medium">Sterile Sets</span>
          <span className="text-xl font-extrabold font-mono text-cyan-300 block">1,240</span>
          <span className="text-[10px] text-cyan-400/80 font-mono">In Storage Racks</span>
        </div>

        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-slate-400 font-mono uppercase block font-medium">Instrument Sets</span>
          <span className="text-xl font-extrabold font-mono text-blue-300 block">386</span>
          <span className="text-[10px] text-slate-500 font-mono">Trays & Baskets</span>
        </div>

        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-slate-400 font-mono uppercase block font-medium">Consumables</span>
          <span className="text-xl font-extrabold font-mono text-indigo-300 block">216</span>
          <span className="text-[10px] text-slate-500 font-mono">Pouches & Wraps</span>
        </div>

        <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-amber-400 font-mono uppercase block font-bold">Low Stock</span>
          <span className="text-xl font-extrabold font-mono text-amber-300 block">08</span>
          <span className="text-[10px] text-amber-400/80 font-mono">Reorder Needed</span>
        </div>

        <div className="p-4 bg-purple-500/10 border border-purple-500/30 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-purple-400 font-mono uppercase block font-bold">Expiring Soon</span>
          <span className="text-xl font-extrabold font-mono text-purple-300 block">12</span>
          <span className="text-[10px] text-purple-400/80 font-mono">Within 30 Days</span>
        </div>

        <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-2xl space-y-1 shadow-lg col-span-2 sm:col-span-1">
          <span className="text-[10px] text-rose-400 font-mono uppercase block font-bold">Quarantine / Hold</span>
          <span className="text-xl font-extrabold font-mono text-rose-300 block">04</span>
          <span className="text-[10px] text-rose-400/80 font-mono">Blocked From Issue</span>
        </div>

      </div>

      {/* 3. UNIVERSAL SEARCH SECTION */}
      <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-3xl shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h2 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Search className="w-4 h-4 text-cyan-400" /> Universal Inventory Search
            </h2>
            <p className="text-xs text-slate-400">
              Search by Item Name, Tray ID, Instrument Set ID, Package ID, Barcode, Batch/Lot Number, or Department
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleActionClick('Scan Barcode / QR')}
              id="inventory-scan-barcode-btn"
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer"
            >
              <QrCode className="w-4 h-4 text-cyan-400" /> Scan Barcode / QR
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-stretch gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              id="inventory-search-input"
              placeholder="Search by Item Name, Item ID (e.g. SET-TRM-502), Package ID (e.g. PKG-2026-5158), Lot #..."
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

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchInput('')}
              className="px-4 py-3 rounded-2xl bg-slate-950 hover:bg-slate-800 text-slate-400 border border-slate-800 text-xs font-mono transition-all cursor-pointer"
            >
              Clear Filter
            </button>
          </div>
        </div>

        {/* 4. INVENTORY CATEGORY FILTERS */}
        <div className="space-y-2 pt-2 border-t border-slate-800/80">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-cyan-400" /> Filter by Category:
            </span>
            <span className="text-[10px] text-slate-500 font-mono">
              Showing {filteredItems.length} of {inventoryList.length} items
            </span>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-slate-800">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  id={`inventory-category-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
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
      </div>

      {/* 5. INVENTORY ACTIONS BUTTON BAR */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-lg flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-300 font-mono">
          <Sliders className="w-4 h-4 text-cyan-400" />
          <span>Workstation Actions</span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => handleActionClick('+ Add Inventory Item')}
            id="inventory-add-item-btn"
            className="px-3 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> + Add Inventory Item
          </button>

          <button
            type="button"
            onClick={() => handleActionClick('Stock Receive')}
            id="inventory-receive-btn"
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowDownLeft className="w-3.5 h-3.5 text-emerald-400" /> Stock Receive
          </button>

          <button
            type="button"
            onClick={() => handleActionClick('Stock Adjustment')}
            id="inventory-adjust-btn"
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5 text-amber-400" /> Stock Adjustment
          </button>

          <button
            type="button"
            onClick={() => handleActionClick('Transfer Location')}
            id="inventory-transfer-btn"
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-blue-300 border border-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5 text-blue-400" /> Transfer Location
          </button>

          <button
            type="button"
            onClick={() => handleActionClick('Reserve Stock')}
            id="inventory-reserve-btn"
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-indigo-300 border border-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Tag className="w-3.5 h-3.5 text-indigo-400" /> Reserve Stock
          </button>

          <button
            type="button"
            onClick={() => handleActionClick('Export Inventory Report')}
            id="inventory-export-btn"
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-cyan-400" /> Export Inventory Report
          </button>
        </div>
      </div>

      {/* 6. MAIN INVENTORY RECORDS LIST / TABLE (RESPONSIVE) */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl overflow-hidden shadow-xl space-y-4">
        
        <div className="p-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Boxes className="w-4 h-4 text-cyan-400" /> CSSD Stock Records ({filteredItems.length})
            </h3>
            <p className="text-[11px] text-slate-400">Click any row or card below to view detailed stock specifications, instrument counts, and traceability provenance.</p>
          </div>
          <span className="text-[10px] font-mono text-slate-500 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800">
            SIMULATED FRONTEND DATA
          </span>
        </div>

        {/* DESKTOP TABLE VIEW */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-950/90 text-slate-400 font-mono text-[11px] uppercase tracking-wider border-b border-slate-800">
                <th className="p-3.5 font-semibold">Item & ID</th>
                <th className="p-3.5 font-semibold">Category</th>
                <th className="p-3.5 font-semibold">Available Qty</th>
                <th className="p-3.5 font-semibold">Reserved / Sterile</th>
                <th className="p-3.5 font-semibold">Location</th>
                <th className="p-3.5 font-semibold">Status</th>
                <th className="p-3.5 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredItems.map((item) => (
                <tr 
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  className="hover:bg-slate-800/60 transition-colors cursor-pointer group"
                >
                  <td className="p-3.5">
                    <div className="space-y-0.5">
                      <p className="font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                        {item.name}
                      </p>
                      <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
                        <span className="text-cyan-400 font-semibold">{item.itemId}</span>
                        {item.lotNumber && <span className="text-slate-500">• Lot: {item.lotNumber}</span>}
                        {item.packageId && <span className="text-slate-500">• Pkg: {item.packageId}</span>}
                      </div>
                    </div>
                  </td>

                  <td className="p-3.5 text-slate-300 font-medium">
                    <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-[11px] font-mono">
                      {item.category}
                    </span>
                  </td>

                  <td className="p-3.5 font-mono">
                    <span className="text-sm font-extrabold text-slate-100">{item.availableQty}</span>
                    <span className="text-[10px] text-slate-500 block">Min: {item.minStock}</span>
                  </td>

                  <td className="p-3.5 font-mono text-[11px] text-slate-300">
                    <div>
                      Reserved: <strong className="text-cyan-400">{item.reservedQty}</strong>
                    </div>
                    {item.sterileQty !== undefined && (
                      <div className="text-[10px] text-emerald-400">
                        Sterile: <strong>{item.sterileQty}</strong>
                      </div>
                    )}
                  </td>

                  <td className="p-3.5 text-slate-300 font-mono text-[11px] truncate max-w-[160px]">
                    {item.location}
                  </td>

                  <td className="p-3.5">
                    {getStatusBadge(item.status)}
                  </td>

                  <td className="p-3.5 text-right">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedItem(item);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 text-xs font-mono font-medium transition-colors cursor-pointer"
                    >
                      Details
                    </button>
                  </td>
                </tr>
              ))}

              {filteredItems.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400">
                    <p className="text-sm font-semibold">No inventory items matched your filter.</p>
                    <p className="text-xs text-slate-500 mt-1">Try clearing your search query or selecting a different category filter.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* MOBILE CARDS VIEW */}
        <div className="block md:hidden p-4 space-y-3">
          {filteredItems.map((item) => (
            <div 
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="p-4 bg-slate-950/90 border border-slate-800 rounded-2xl space-y-3 cursor-pointer hover:border-cyan-500/50 transition-all"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="font-bold text-slate-100 text-sm">{item.name}</h4>
                  <p className="text-[11px] font-mono text-cyan-400 font-semibold">{item.itemId}</p>
                </div>
                {getStatusBadge(item.status)}
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase block">Available Qty</span>
                  <span className="font-bold text-slate-100 text-sm">{item.availableQty}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase block">Reserved / Sterile</span>
                  <span className="text-slate-300">Res: {item.reservedQty} {item.sterileQty !== undefined ? `• Ster: ${item.sterileQty}` : ''}</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 font-mono">
                <span>Loc: {item.location}</span>
                <span className="text-cyan-400 font-bold underline">Tap for details →</span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* 7. LOW STOCK & EXPIRY ALERTS PANEL */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-3">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" /> CSSD Low Stock & Expiry Quality Alerts
          </h3>
          <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/30">
            4 Action Items
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          
          <div className="p-3.5 bg-amber-500/10 border border-amber-500/30 rounded-2xl space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-amber-300 uppercase font-mono text-[10px]">LOW STOCK ALERT</span>
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
            </div>
            <p className="font-bold text-slate-100">Class 5 Integrating Indicator</p>
            <p className="text-[11px] text-amber-200/80 font-mono">
              86 available (Minimum required: 100)
            </p>
          </div>

          <div className="p-3.5 bg-purple-500/10 border border-purple-500/30 rounded-2xl space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-purple-300 uppercase font-mono text-[10px]">EXPIRING SOON</span>
              <Clock className="w-3.5 h-3.5 text-purple-400" />
            </div>
            <p className="font-bold text-slate-100">Rapid Biological Indicator</p>
            <p className="text-[11px] text-purple-200/80 font-mono">
              Lot #2026-B82 • Expiry: 08/31/2026
            </p>
          </div>

          <div className="p-3.5 bg-amber-500/10 border border-amber-500/30 rounded-2xl space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-amber-300 uppercase font-mono text-[10px]">LOW STOCK ALERT</span>
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
            </div>
            <p className="font-bold text-slate-100">ETO Gas Cartridge (100g 100% EO)</p>
            <p className="text-[11px] text-amber-200/80 font-mono">
              14 available (Below reorder threshold: 20)
            </p>
          </div>

          <div className="p-3.5 bg-rose-500/10 border border-rose-500/30 rounded-2xl space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-rose-300 uppercase font-mono text-[10px]">QUARANTINE / HOLD</span>
              <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
            </div>
            <p className="font-bold text-slate-100">Package PKG-2026-5145</p>
            <p className="text-[11px] text-rose-200/80 font-mono">
              Do not issue until QA clearance (Wrapper tear)
            </p>
          </div>

        </div>
      </div>

      {/* 8. RECENT STOCK MOVEMENTS LOG SECTION */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-cyan-400" /> Recent Stock Movements & Audits
            </h3>
            <p className="text-xs text-slate-400">Audit history of intake, sterilization additions, dispatches, and quarantine shifts.</p>
          </div>
          <span className="text-[10px] font-mono text-slate-500">
            Audit Log Active
          </span>
        </div>

        <div className="space-y-2">
          {movements.map((mov) => (
            <div 
              key={mov.id}
              className="p-3.5 bg-slate-950/80 border border-slate-800/80 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs"
            >
              <div className="flex items-center gap-3">
                <span className={`px-2.5 py-1 rounded-xl text-[10px] font-mono font-bold shrink-0 ${
                  mov.type === 'RECEIVED' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' :
                  mov.type === 'STERILIZED' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' :
                  mov.type === 'DISPATCHED' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40' :
                  'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                }`}>
                  {mov.type} {mov.quantityChange}
                </span>

                <div>
                  <p className="font-bold text-slate-100">{mov.itemName}</p>
                  <p className="text-[11px] text-slate-400">{mov.details}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-[11px] font-mono text-slate-400 shrink-0">
                <span>Ref: <strong className="text-cyan-300">{mov.referenceId}</strong></span>
                <span>{mov.timestamp}</span>
                <span className="text-slate-500">• {mov.operator}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 9. ITEM DETAIL MODAL / DRAWER */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 space-y-5 max-h-[90vh] overflow-y-auto shadow-2xl relative animate-scale-up">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-[10px] font-mono font-bold">
                    Item ID: {selectedItem.itemId}
                  </span>
                  {getStatusBadge(selectedItem.status)}
                </div>
                <h2 className="text-xl font-extrabold text-slate-100">{selectedItem.name}</h2>
                <p className="text-xs text-slate-400">Category: <strong className="text-slate-200">{selectedItem.category}</strong></p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Description */}
            <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-2xl text-xs text-slate-300 space-y-1">
              <span className="text-[10px] text-slate-500 font-mono uppercase block font-semibold">Description & Specifications</span>
              <p>{selectedItem.description}</p>
            </div>

            {/* Quantity Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl space-y-1">
                <span className="text-[10px] text-slate-500 uppercase block">Available Qty</span>
                <span className="text-base font-bold text-emerald-400">{selectedItem.availableQty}</span>
              </div>

              <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl space-y-1">
                <span className="text-[10px] text-slate-500 uppercase block">Reserved Qty</span>
                <span className="text-base font-bold text-cyan-400">{selectedItem.reservedQty}</span>
              </div>

              <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl space-y-1">
                <span className="text-[10px] text-slate-500 uppercase block">Min Stock Threshold</span>
                <span className="text-base font-bold text-amber-400">{selectedItem.minStock}</span>
              </div>

              <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl space-y-1">
                <span className="text-[10px] text-slate-500 uppercase block">Max Target Stock</span>
                <span className="text-base font-bold text-slate-300">{selectedItem.maxStock}</span>
              </div>
            </div>

            {/* Detailed Parameters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-2">
                <span className="text-[10px] text-slate-500 uppercase block font-semibold text-cyan-400">Location & Batch Info</span>
                <p><strong>Storage Location:</strong> {selectedItem.location}</p>
                <p><strong>Batch / Lot #:</strong> {selectedItem.lotNumber || 'N/A'}</p>
                <p><strong>Expiry Date:</strong> {selectedItem.expiryDate || 'N/A'}</p>
                <p><strong>Barcode:</strong> {selectedItem.barcode}</p>
              </div>

              <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-2">
                <span className="text-[10px] text-slate-500 uppercase block font-semibold text-cyan-400">Stock Activity Log</span>
                <p><strong>Last Movement:</strong> {selectedItem.lastMovement}</p>
                <p><strong>Last Updated By:</strong> {selectedItem.updatedBy}</p>
                <p><strong>Package Ref:</strong> {selectedItem.packageId || 'N/A'}</p>
              </div>
            </div>

            {/* Instrument Set Specific Block */}
            {selectedItem.expectedInstruments !== undefined && (
              <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-2xl text-xs space-y-2">
                <span className="font-bold text-cyan-300 uppercase font-mono text-[10px] block">Instrument Set Specific Audit</span>
                <div className="grid grid-cols-3 gap-2 text-center font-mono py-1">
                  <div className="p-2 bg-slate-950 rounded-xl">
                    <span className="text-[9px] text-slate-400 block">EXPECTED</span>
                    <span className="font-bold text-slate-100">{selectedItem.expectedInstruments}</span>
                  </div>
                  <div className="p-2 bg-slate-950 rounded-xl">
                    <span className="text-[9px] text-slate-400 block">CURRENT</span>
                    <span className="font-bold text-emerald-400">{selectedItem.currentInstruments}</span>
                  </div>
                  <div className="p-2 bg-slate-950 rounded-xl">
                    <span className="text-[9px] text-slate-400 block">MISSING/DAMAGED</span>
                    <span className="font-bold text-slate-300">{selectedItem.missingDamaged}</span>
                  </div>
                </div>
                <p className="text-[11px] text-slate-300"><strong>Last Inspection:</strong> {selectedItem.lastInspection}</p>
                <p className="text-[11px] text-slate-300"><strong>Last Sterilization Load:</strong> {selectedItem.lastSterilizationLoad}</p>
              </div>
            )}

            {/* Action Footer */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-800">
              {/* Traceability Link Button */}
              {selectedItem.packageId ? (
                <button
                  type="button"
                  onClick={() => {
                    const pkg = selectedItem.packageId;
                    setSelectedItem(null);
                    onNavigateToTraceability(pkg);
                  }}
                  id="inventory-view-traceability-btn"
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                >
                  <QrCode className="w-4 h-4" /> View Full Traceability ({selectedItem.packageId})
                </button>
              ) : (
                <span className="text-[11px] font-mono text-slate-500">Non-set consumable item (no package ID)</span>
              )}

              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-colors cursor-pointer"
              >
                Close Panel
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 10. ACTION SIMULATION MODAL */}
      {activeModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl relative animate-scale-up">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-slate-100 text-sm">{modalTitle}</h3>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="p-1 text-slate-400 hover:text-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>{modalBody}</div>

            <div className="pt-2 text-right">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-colors cursor-pointer"
              >
                Acknowledge
              </button>
            </div>

          </div>
        </div>
      )}

      {/* CREATOR MARK */}
      <div className="pt-8">
        <CreatorMark />
      </div>

    </div>
  );
};
