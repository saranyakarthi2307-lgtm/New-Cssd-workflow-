import React, { useRef } from 'react';
import { Search, X, QrCode, Filter, RefreshCw } from 'lucide-react';

interface ArchiveSearchAndFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  recordTypeFilter: string;
  onRecordTypeChange: (val: string) => void;
  statusFilter: string;
  onStatusChange: (val: string) => void;
  dateFilter: string;
  onDateFilterChange: (val: string) => void;
  retentionFilter: string;
  onRetentionFilterChange: (val: string) => void;
  accessFilter: string;
  onAccessFilterChange: (val: string) => void;
  onOpenScanModal: () => void;
  onResetAllFilters: () => void;
}

export const ArchiveSearchAndFilters: React.FC<ArchiveSearchAndFiltersProps> = ({
  searchQuery,
  onSearchChange,
  recordTypeFilter,
  onRecordTypeChange,
  statusFilter,
  onStatusChange,
  dateFilter,
  onDateFilterChange,
  retentionFilter,
  onRetentionFilterChange,
  accessFilter,
  onAccessFilterChange,
  onOpenScanModal,
  onResetAllFilters
}) => {
  const searchInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 shadow-md space-y-3">
      {/* Search Header & Bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
            <Search className="w-3.5 h-3.5 text-cyan-400" />
            UNIVERSAL ARCHIVE SEARCH
          </label>
          <span className="text-[10px] text-slate-400">
            Searchable: Archive ID, Receiving Ref, Tray ID, Package ID, Load ID, ETO/Plasma Load, BI/CI Test/Lot, Dispatch, Report, Equipment, Employee ID
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search Archive ID, Load ID, Package ID, Tray ID, BI Lot, CI Test, Employee ID..."
              className="w-full pl-9 pr-8 py-2 bg-slate-950 border border-slate-800 focus:border-cyan-500/80 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 transition-all font-mono"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-0.5 rounded-full hover:bg-slate-800"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            onClick={() => onSearchChange(searchQuery)}
            className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-lg transition-all cursor-pointer shadow-sm"
          >
            Search
          </button>

          <button
            onClick={onResetAllFilters}
            className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-lg transition-all cursor-pointer flex items-center gap-1"
          >
            <X className="w-3.5 h-3.5" />
            Clear
          </button>

          <button
            onClick={onOpenScanModal}
            className="px-3 py-2 bg-emerald-950/70 hover:bg-emerald-900/80 text-emerald-300 border border-emerald-500/40 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
          >
            <QrCode className="w-4 h-4" />
            Scan Barcode / QR
          </button>
        </div>
      </div>

      {/* Advanced Filters Grid */}
      <div className="pt-2 border-t border-slate-800/80">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1">
            <Filter className="w-3 h-3 text-cyan-400" />
            ADVANCED ARCHIVE FILTERS
          </span>
          <button
            onClick={onResetAllFilters}
            className="text-[10px] text-cyan-400 hover:underline flex items-center gap-1 font-medium"
          >
            <RefreshCw className="w-3 h-3" />
            Reset Filters
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
          {/* Record Type */}
          <div>
            <label className="block text-[10px] font-medium text-slate-400 mb-1">
              Record Type
            </label>
            <select
              value={recordTypeFilter}
              onChange={(e) => onRecordTypeChange(e.target.value)}
              className="w-full px-2 py-1.5 bg-slate-950 border border-slate-800 rounded-md text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
            >
              <option value="ALL">All Types</option>
              <option value="Steam Sterilization">Steam Sterilization</option>
              <option value="ETO Sterilization">ETO Sterilization</option>
              <option value="Plasma / Low-Temperature">Plasma / Low-Temp</option>
              <option value="Biological Indicator">Biological Indicator</option>
              <option value="Chemical Indicator">Chemical Indicator</option>
              <option value="Traceability Chain">Traceability Chain</option>
              <option value="Receiving Record">Receiving</option>
              <option value="Decontamination Record">Decontamination</option>
              <option value="Packaging Record">Packaging</option>
              <option value="Storage Record">Storage</option>
              <option value="Dispatch Record">Dispatch</option>
              <option value="Inventory History">Inventory</option>
              <option value="Equipment Record">Equipment</option>
              <option value="Staff & Audit">Staff / Audit</option>
              <option value="Report Record">Reports</option>
            </select>
          </div>

          {/* Record Status */}
          <div>
            <label className="block text-[10px] font-medium text-slate-400 mb-1">
              Record Status
            </label>
            <select
              value={statusFilter}
              onChange={(e) => onStatusChange(e.target.value)}
              className="w-full px-2 py-1.5 bg-slate-950 border border-slate-800 rounded-md text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
            >
              <option value="ALL">All Statuses</option>
              <option value="ARCHIVED">Archived</option>
              <option value="PENDING ARCHIVE">Pending Archive</option>
              <option value="RETENTION ACTIVE">Retention Active</option>
              <option value="REVIEW DUE">Retention Review</option>
              <option value="QUALITY HOLD">Quality Hold</option>
              <option value="LEGAL HOLD">Legal Hold</option>
              <option value="RESTORE REQUESTED">Restorable</option>
              <option value="PENDING DISPOSAL REVIEW">Pending Disposal</option>
              <option value="DISPOSED">Disposed</option>
            </select>
          </div>

          {/* Date Filter */}
          <div>
            <label className="block text-[10px] font-medium text-slate-400 mb-1">
              Date Range
            </label>
            <select
              value={dateFilter}
              onChange={(e) => onDateFilterChange(e.target.value)}
              className="w-full px-2 py-1.5 bg-slate-950 border border-slate-800 rounded-md text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
            >
              <option value="ALL">All Time</option>
              <option value="TODAY">Today</option>
              <option value="7DAYS">Past 7 Days</option>
              <option value="30DAYS">Past 30 Days</option>
              <option value="90DAYS">Past 90 Days</option>
              <option value="1YEAR">Past 1 Year</option>
              <option value="CUSTOM">Custom Range</option>
            </select>
          </div>

          {/* Retention */}
          <div>
            <label className="block text-[10px] font-medium text-slate-400 mb-1">
              Retention Status
            </label>
            <select
              value={retentionFilter}
              onChange={(e) => onRetentionFilterChange(e.target.value)}
              className="w-full px-2 py-1.5 bg-slate-950 border border-slate-800 rounded-md text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
            >
              <option value="ALL">All Retention</option>
              <option value="ACTIVE">Active Retention</option>
              <option value="REVIEW DUE">Review Due</option>
              <option value="COMPLETE">Retention Complete</option>
              <option value="EXPIRED">Expired Retention</option>
              <option value="HOLD">Active Hold</option>
            </select>
          </div>

          {/* Access */}
          <div>
            <label className="block text-[10px] font-medium text-slate-400 mb-1">
              Access Level
            </label>
            <select
              value={accessFilter}
              onChange={(e) => onAccessFilterChange(e.target.value)}
              className="w-full px-2 py-1.5 bg-slate-950 border border-slate-800 rounded-md text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
            >
              <option value="ALL">All Levels</option>
              <option value="Standard">Standard</option>
              <option value="Restricted">Restricted</option>
              <option value="QA Only">QA Only</option>
              <option value="Administrator Only">Administrator Only</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
