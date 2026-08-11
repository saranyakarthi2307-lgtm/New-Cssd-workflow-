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
import { useCSSD, InventoryItem, StockMovement } from '../../context/CSSDContext';

interface InventoryModuleProps {
  user: User;
  onBackToDashboard: () => void;
  onNavigateToTraceability: (packageOrRefId?: string) => void;
}

export const InventoryModule: React.FC<InventoryModuleProps> = ({
  user,
  onBackToDashboard,
  onNavigateToTraceability
}) => {
  const { 
    inventory = [], 
    stockMovements = [], 
    receiveStock, 
    issueStock, 
    consumeStock, 
    adjustQuantity: adjustStock, 
    quarantineStock, 
    disposeStock, 
    reserveStock 
  } = useCSSD();

  const inventoryList = inventory;
  const movements = stockMovements;

  // Search & Filter State
  const [searchInput, setSearchInput] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Selected item modal / detail state
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);

  // Functional Modal / Dialog state for stock actions
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [modalTitle, setModalTitle] = useState<string>('');
  const [modalBody, setModalBody] = useState<React.ReactNode>(null);

  // Form states for stock operations
  const [opItemId, setOpItemId] = useState<string>('');
  const [opQuantity, setOpQuantity] = useState<number>(1);
  const [opReason, setOpReason] = useState<string>('');
  const [opRef, setOpRef] = useState<string>('');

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

  // Dynamic statistics
  const totalItems = inventoryList.reduce((acc, item) => acc + item.availableQty, 0);
  const sterileSetsCount = inventoryList
    .filter(i => i.category === 'Sterile Sets' || i.category === 'Instrument Sets')
    .reduce((acc, item) => acc + (item.sterileQty || 0), 0);
  const instrumentSetsCount = inventoryList
    .filter(i => i.category === 'Instrument Sets')
    .reduce((acc, item) => acc + item.availableQty, 0);
  const consumablesCount = inventoryList
    .filter(i => i.category === 'Consumables' || i.category === 'Packaging Materials')
    .reduce((acc, item) => acc + item.availableQty, 0);
  const lowStockItems = inventoryList.filter(i => i.status === 'LOW STOCK' || i.availableQty <= i.minStock);
  const expiringSoonItems = inventoryList.filter(i => i.status === 'EXPIRING SOON');
  const quarantineItems = inventoryList.filter(i => i.status === 'QUARANTINE' || i.category === 'Quarantine / Hold');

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

  // Action Handlers for Functional Stock Operations
  const handleOpenReceiveModal = () => {
    const firstItem = inventoryList[0];
    setOpItemId(firstItem ? firstItem.id : '');
    setOpQuantity(10);
    setOpRef('PO-' + Math.floor(1000 + Math.random() * 9000));
    setOpReason('Stock Intake Intake');
    setModalTitle('Stock Receive Operation');
    setActiveModal('receive');
  };

  const handleOpenAdjustModal = () => {
    const firstItem = inventoryList[0];
    setOpItemId(firstItem ? firstItem.id : '');
    setOpQuantity(0);
    setOpReason('Physical Count Reconciliation');
    setOpRef('AUD-' + Math.floor(1000 + Math.random() * 9000));
    setModalTitle('Stock Quantity Adjustment');
    setActiveModal('adjust');
  };

  const handleOpenReserveModal = () => {
    const firstItem = inventoryList[0];
    setOpItemId(firstItem ? firstItem.id : '');
    setOpQuantity(1);
    setOpReason('OR Reservation Request');
    setOpRef('RES-' + Math.floor(1000 + Math.random() * 9000));
    setModalTitle('Reserve Stock for OR');
    setActiveModal('reserve');
  };

  const handleOpenQuarantineModal = (item?: InventoryItem) => {
    const target = item || inventoryList[0];
    setOpItemId(target ? target.id : '');
    setOpReason('Packaging Integrity Defect / Wrapper Tear');
    setModalTitle('Quarantine Item');
    setActiveModal('quarantine');
  };

  const handleOpenDisposeModal = (item?: InventoryItem) => {
    const target = item || inventoryList[0];
    setOpItemId(target ? target.id : '');
    setOpQuantity(1);
    setOpReason('Expired / Damaged Disposal');
    setModalTitle('Dispose / Condemn Item');
    setActiveModal('dispose');
  };

  const handleExecuteReceive = (e: React.FormEvent) => {
    e.preventDefault();
    if (!opItemId) return;
    receiveStock(opItemId, Number(opQuantity), user.name, opRef, opReason);
    setActiveModal(null);
  };

  const handleExecuteAdjust = (e: React.FormEvent) => {
    e.preventDefault();
    if (!opItemId) return;
    adjustStock(opItemId, Number(opQuantity), user.name, opReason);
    setActiveModal(null);
  };

  const handleExecuteReserve = (e: React.FormEvent) => {
    e.preventDefault();
    if (!opItemId) return;
    reserveStock(opItemId, Number(opQuantity), user.name, opReason);
    setActiveModal(null);
  };

  const handleExecuteQuarantine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!opItemId) return;
    quarantineStock(opItemId, user.name, opReason);
    if (selectedItem && selectedItem.id === opItemId) {
      setSelectedItem(null);
    }
    setActiveModal(null);
  };

  const handleExecuteDispose = (e: React.FormEvent) => {
    e.preventDefault();
    if (!opItemId) return;
    disposeStock(opItemId, Number(opQuantity), user.name, opReason);
    if (selectedItem && selectedItem.id === opItemId) {
      setSelectedItem(null);
    }
    setActiveModal(null);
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
          <span className="text-xl font-extrabold font-mono text-slate-100 block">{totalItems.toLocaleString()}</span>
          <span className="text-[10px] text-slate-500 font-mono">All CSSD SKUs ({inventoryList.length} Types)</span>
        </div>

        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-slate-400 font-mono uppercase block font-medium">Sterile Sets</span>
          <span className="text-xl font-extrabold font-mono text-cyan-300 block">{sterileSetsCount}</span>
          <span className="text-[10px] text-cyan-400/80 font-mono">In Storage Racks</span>
        </div>

        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-slate-400 font-mono uppercase block font-medium">Instrument Sets</span>
          <span className="text-xl font-extrabold font-mono text-blue-300 block">{instrumentSetsCount}</span>
          <span className="text-[10px] text-slate-500 font-mono">Trays & Baskets</span>
        </div>

        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-slate-400 font-mono uppercase block font-medium">Consumables</span>
          <span className="text-xl font-extrabold font-mono text-indigo-300 block">{consumablesCount}</span>
          <span className="text-[10px] text-slate-500 font-mono">Pouches & Wraps</span>
        </div>

        <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-amber-400 font-mono uppercase block font-bold">Low Stock</span>
          <span className="text-xl font-extrabold font-mono text-amber-300 block">{lowStockItems.length}</span>
          <span className="text-[10px] text-amber-400/80 font-mono">Reorder Needed</span>
        </div>

        <div className="p-4 bg-purple-500/10 border border-purple-500/30 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-purple-400 font-mono uppercase block font-bold">Expiring Soon</span>
          <span className="text-xl font-extrabold font-mono text-purple-300 block">{expiringSoonItems.length}</span>
          <span className="text-[10px] text-purple-400/80 font-mono">Within 30 Days</span>
        </div>

        <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-2xl space-y-1 shadow-lg col-span-2 sm:col-span-1">
          <span className="text-[10px] text-rose-400 font-mono uppercase block font-bold">Quarantine / Hold</span>
          <span className="text-xl font-extrabold font-mono text-rose-300 block">{quarantineItems.length}</span>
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
              onClick={() => {
                setModalTitle('Scan Barcode / QR Scanner');
                setModalBody(
                  <div className="space-y-3 text-xs text-slate-300">
                    <p className="text-slate-400">Enter or scan any Barcode or Package GS1 DataMatrix code:</p>
                    <input 
                      type="text" 
                      placeholder="e.g. BC-TRM-502-9038 or PKG-2026-5158" 
                      className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-100 font-mono"
                      onChange={(e) => setSearchInput(e.target.value)}
                    />
                    <p className="text-[11px] text-cyan-400">Searching updates main table automatically.</p>
                  </div>
                );
                setActiveModal('scan');
              }}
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
          <span>Workstation Operations</span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={handleOpenReceiveModal}
            id="inventory-receive-btn"
            className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowDownLeft className="w-4 h-4" /> Stock Receive
          </button>

          <button
            type="button"
            onClick={handleOpenAdjustModal}
            id="inventory-adjust-btn"
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5 text-amber-400" /> Stock Adjustment
          </button>

          <button
            type="button"
            onClick={handleOpenReserveModal}
            id="inventory-reserve-btn"
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Tag className="w-3.5 h-3.5 text-cyan-400" /> Reserve Stock
          </button>

          <button
            type="button"
            onClick={() => handleOpenQuarantineModal()}
            id="inventory-quarantine-btn"
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-rose-300 border border-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <AlertCircle className="w-3.5 h-3.5 text-rose-400" /> Quarantine
          </button>

          <button
            type="button"
            onClick={() => handleOpenDisposeModal()}
            id="inventory-dispose-btn"
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-purple-300 border border-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <X className="w-3.5 h-3.5 text-purple-400" /> Condemn / Dispose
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
            {lowStockItems.length + expiringSoonItems.length + quarantineItems.length} Quality Warnings
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {lowStockItems.map(item => (
            <div key={'low-' + item.id} className="p-3.5 bg-amber-500/10 border border-amber-500/30 rounded-2xl space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-amber-300 uppercase font-mono text-[10px]">LOW STOCK ALERT</span>
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
              </div>
              <p className="font-bold text-slate-100">{item.name}</p>
              <p className="text-[11px] text-amber-200/80 font-mono">
                {item.availableQty} available (Minimum required: {item.minStock})
              </p>
            </div>
          ))}

          {expiringSoonItems.map(item => (
            <div key={'exp-' + item.id} className="p-3.5 bg-purple-500/10 border border-purple-500/30 rounded-2xl space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-purple-300 uppercase font-mono text-[10px]">EXPIRING SOON</span>
                <Clock className="w-3.5 h-3.5 text-purple-400" />
              </div>
              <p className="font-bold text-slate-100">{item.name}</p>
              <p className="text-[11px] text-purple-200/80 font-mono">
                Lot #{item.lotNumber || 'N/A'} • Expiry: {item.expiryDate || 'N/A'}
              </p>
            </div>
          ))}

          {quarantineItems.map(item => (
            <div key={'qua-' + item.id} className="p-3.5 bg-rose-500/10 border border-rose-500/30 rounded-2xl space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-rose-300 uppercase font-mono text-[10px]">QUARANTINE / HOLD</span>
                <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
              </div>
              <p className="font-bold text-slate-100">{item.name}</p>
              <p className="text-[11px] text-rose-200/80 font-mono">
                Do not issue until QA clearance ({item.itemId})
              </p>
            </div>
          ))}

          {lowStockItems.length === 0 && expiringSoonItems.length === 0 && quarantineItems.length === 0 && (
            <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl col-span-full text-center text-emerald-300 text-xs">
              <p className="font-bold">All inventory items are within normal operational limits.</p>
            </div>
          )}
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

            {/* Quick Action Bar for Item */}
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-between gap-2 flex-wrap">
              <span className="text-xs font-mono font-bold text-slate-300">Item Management:</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleOpenQuarantineModal(selectedItem)}
                  className="px-3 py-1.5 rounded-xl bg-rose-500/20 text-rose-300 border border-rose-500/40 text-xs font-bold hover:bg-rose-500/30 transition-colors"
                >
                  Quarantine Item
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenDisposeModal(selectedItem)}
                  className="px-3 py-1.5 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/40 text-xs font-bold hover:bg-purple-500/30 transition-colors"
                >
                  Condemn / Dispose
                </button>
              </div>
            </div>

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

      {/* 10. ACTION DIALOG MODALS */}
      {activeModal === 'receive' && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <form onSubmit={handleExecuteReceive} className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-slate-100 text-sm">{modalTitle}</h3>
              <button type="button" onClick={() => setActiveModal(null)} className="p-1 text-slate-400 hover:text-slate-100"><X className="w-4 h-4" /></button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1 font-mono">Select Inventory Item</label>
                <select value={opItemId} onChange={e => setOpItemId(e.target.value)} className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-100 font-mono">
                  {inventoryList.map(i => <option key={i.id} value={i.id}>{i.name} ({i.itemId})</option>)}
                </select>
              </div>

              <div>
                <label className="text-slate-400 block mb-1 font-mono">Quantity Received</label>
                <input type="number" min="1" value={opQuantity} onChange={e => setOpQuantity(Number(e.target.value))} className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-100 font-mono" />
              </div>

              <div>
                <label className="text-slate-400 block mb-1 font-mono">PO / Delivery Reference #</label>
                <input type="text" value={opRef} onChange={e => setOpRef(e.target.value)} className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-100 font-mono" />
              </div>

              <div>
                <label className="text-slate-400 block mb-1 font-mono">Intake Note / Supplier</label>
                <input type="text" value={opReason} onChange={e => setOpReason(e.target.value)} className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-100 font-mono" />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button type="button" onClick={() => setActiveModal(null)} className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold">Cancel</button>
              <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs">Commit Receive</button>
            </div>
          </form>
        </div>
      )}

      {activeModal === 'adjust' && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <form onSubmit={handleExecuteAdjust} className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-slate-100 text-sm">{modalTitle}</h3>
              <button type="button" onClick={() => setActiveModal(null)} className="p-1 text-slate-400 hover:text-slate-100"><X className="w-4 h-4" /></button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1 font-mono">Select Inventory Item</label>
                <select value={opItemId} onChange={e => setOpItemId(e.target.value)} className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-100 font-mono">
                  {inventoryList.map(i => <option key={i.id} value={i.id}>{i.name} (Cur: {i.availableQty})</option>)}
                </select>
              </div>

              <div>
                <label className="text-slate-400 block mb-1 font-mono">New Exact Available Qty</label>
                <input type="number" min="0" value={opQuantity} onChange={e => setOpQuantity(Number(e.target.value))} className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-100 font-mono" />
              </div>

              <div>
                <label className="text-slate-400 block mb-1 font-mono">Adjustment Reason / Audit Notes</label>
                <input type="text" value={opReason} onChange={e => setOpReason(e.target.value)} className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-100 font-mono" />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button type="button" onClick={() => setActiveModal(null)} className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold">Cancel</button>
              <button type="submit" className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs">Update Stock</button>
            </div>
          </form>
        </div>
      )}

      {activeModal === 'reserve' && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <form onSubmit={handleExecuteReserve} className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-slate-100 text-sm">{modalTitle}</h3>
              <button type="button" onClick={() => setActiveModal(null)} className="p-1 text-slate-400 hover:text-slate-100"><X className="w-4 h-4" /></button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1 font-mono">Select Inventory Item</label>
                <select value={opItemId} onChange={e => setOpItemId(e.target.value)} className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-100 font-mono">
                  {inventoryList.map(i => <option key={i.id} value={i.id}>{i.name} (Avail: {i.availableQty})</option>)}
                </select>
              </div>

              <div>
                <label className="text-slate-400 block mb-1 font-mono">Reservation Quantity</label>
                <input type="number" min="1" value={opQuantity} onChange={e => setOpQuantity(Number(e.target.value))} className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-100 font-mono" />
              </div>

              <div>
                <label className="text-slate-400 block mb-1 font-mono">OR / Surgery Request Details</label>
                <input type="text" value={opReason} onChange={e => setOpReason(e.target.value)} className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-100 font-mono" />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button type="button" onClick={() => setActiveModal(null)} className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold">Cancel</button>
              <button type="submit" className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs">Reserve Stock</button>
            </div>
          </form>
        </div>
      )}

      {activeModal === 'quarantine' && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <form onSubmit={handleExecuteQuarantine} className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-slate-100 text-sm text-rose-400">{modalTitle}</h3>
              <button type="button" onClick={() => setActiveModal(null)} className="p-1 text-slate-400 hover:text-slate-100"><X className="w-4 h-4" /></button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1 font-mono">Item to Quarantine</label>
                <select value={opItemId} onChange={e => setOpItemId(e.target.value)} className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-100 font-mono">
                  {inventoryList.map(i => <option key={i.id} value={i.id}>{i.name} ({i.itemId})</option>)}
                </select>
              </div>

              <div>
                <label className="text-slate-400 block mb-1 font-mono">Reason for Quarantine / Hold</label>
                <textarea rows={3} value={opReason} onChange={e => setOpReason(e.target.value)} className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-100 font-mono" />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button type="button" onClick={() => setActiveModal(null)} className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold">Cancel</button>
              <button type="submit" className="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-400 text-slate-950 font-bold text-xs">Set Quarantine</button>
            </div>
          </form>
        </div>
      )}

      {activeModal === 'dispose' && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <form onSubmit={handleExecuteDispose} className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-slate-100 text-sm text-purple-400">{modalTitle}</h3>
              <button type="button" onClick={() => setActiveModal(null)} className="p-1 text-slate-400 hover:text-slate-100"><X className="w-4 h-4" /></button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1 font-mono">Item to Condemn / Dispose</label>
                <select value={opItemId} onChange={e => setOpItemId(e.target.value)} className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-100 font-mono">
                  {inventoryList.map(i => <option key={i.id} value={i.id}>{i.name} (Avail: {i.availableQty})</option>)}
                </select>
              </div>

              <div>
                <label className="text-slate-400 block mb-1 font-mono">Quantity to Condemn</label>
                <input type="number" min="1" value={opQuantity} onChange={e => setOpQuantity(Number(e.target.value))} className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-100 font-mono" />
              </div>

              <div>
                <label className="text-slate-400 block mb-1 font-mono">Disposal / Condemn Justification</label>
                <input type="text" value={opReason} onChange={e => setOpReason(e.target.value)} className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-slate-100 font-mono" />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button type="button" onClick={() => setActiveModal(null)} className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold">Cancel</button>
              <button type="submit" className="px-4 py-2 rounded-xl bg-purple-500 hover:bg-purple-400 text-slate-950 font-bold text-xs">Confirm Disposal</button>
            </div>
          </form>
        </div>
      )}

      {activeModal === 'scan' && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-slate-100 text-sm">{modalTitle}</h3>
              <button type="button" onClick={() => setActiveModal(null)} className="p-1 text-slate-400 hover:text-slate-100"><X className="w-4 h-4" /></button>
            </div>

            <div>{modalBody}</div>

            <div className="pt-2 text-right">
              <button type="button" onClick={() => setActiveModal(null)} className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs">Close</button>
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
