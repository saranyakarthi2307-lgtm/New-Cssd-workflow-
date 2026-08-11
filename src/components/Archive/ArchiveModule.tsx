import React, { useState, useMemo } from 'react';
import { User } from '../../types';
import { 
  ArchiveRecord, 
  RetentionReviewItem, 
  QualityHoldItem, 
  RestoreRequest, 
  ArchiveAlert, 
  ArchiveAuditEntry 
} from './archiveTypes';
import { 
  INITIAL_ARCHIVE_RECORDS, 
  INITIAL_RETENTION_ITEMS, 
  INITIAL_QUALITY_HOLDS, 
  INITIAL_RESTORE_REQUESTS, 
  INITIAL_ALERTS, 
  INITIAL_AUDIT_TRAIL 
} from './archiveMockData';

import { ArchiveHeader } from './ArchiveHeader';
import { ArchiveMetrics } from './ArchiveMetrics';
import { ArchiveCategories } from './ArchiveCategories';
import { ArchiveQuickActions } from './ArchiveQuickActions';
import { ArchiveSearchAndFilters } from './ArchiveSearchAndFilters';
import { ArchiveRecordTable } from './ArchiveRecordTable';
import { ArchiveRecordDetailModal } from './ArchiveRecordDetailModal';

// Views
import { SterilizationArchivesView } from './Views/SterilizationArchivesView';
import { QualityArchivesView } from './Views/QualityArchivesView';
import { ReportsArchiveView } from './Views/ReportsArchiveView';
import { RetentionManagementView } from './Views/RetentionManagementView';
import { RestoreReopenView } from './Views/RestoreReopenView';
import { AccessControlAuditView } from './Views/AccessControlAuditView';
import { ArchiveAlertsIntegrityView } from './Views/ArchiveAlertsIntegrityView';
import { ArchiveAnalyticsView } from './Views/ArchiveAnalyticsView';

// Modals
import { ArchiveRecordModal } from './Modals/ArchiveRecordModal';
import { ScanBarcodeModal } from './Modals/ScanBarcodeModal';
import { ArchiveLabelModal } from './Modals/ArchiveLabelModal';
import { ExportModal } from './Modals/ExportModal';

interface ArchiveModuleProps {
  user: User;
  onBackToDashboard: () => void;
  onNavigateToTraceability?: (referenceId: string) => void;
}

export const ArchiveModule: React.FC<ArchiveModuleProps> = ({
  user,
  onBackToDashboard,
  onNavigateToTraceability
}) => {
  // Main Module Tab Navigation
  const [activeTab, setActiveTab] = useState<
    'records' | 'sterilization' | 'quality' | 'reports' | 'retention' | 'restore' | 'access' | 'alerts' | 'analytics'
  >('records');

  // Primary Data States
  const [records, setRecords] = useState<ArchiveRecord[]>(INITIAL_ARCHIVE_RECORDS);
  const [retentionItems, setRetentionItems] = useState<RetentionReviewItem[]>(INITIAL_RETENTION_ITEMS);
  const [qualityHolds, setQualityHolds] = useState<QualityHoldItem[]>(INITIAL_QUALITY_HOLDS);
  const [restoreRequests, setRestoreRequests] = useState<RestoreRequest[]>(INITIAL_RESTORE_REQUESTS);
  const [alerts, setAlerts] = useState<ArchiveAlert[]>(INITIAL_ALERTS);
  const [auditEntries, setAuditEntries] = useState<ArchiveAuditEntry[]>(INITIAL_AUDIT_TRAIL);

  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [recordTypeFilter, setRecordTypeFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [dateFilter, setDateFilter] = useState('ALL');
  const [retentionFilter, setRetentionFilter] = useState('ALL');
  const [accessFilter, setAccessFilter] = useState('ALL');

  // Selected Rows
  const [selectedRecordIds, setSelectedRecordIds] = useState<string[]>([]);

  // Modal Control States
  const [selectedRecordForDetail, setSelectedRecordForDetail] = useState<ArchiveRecord | null>(null);
  const [selectedRecordForLabel, setSelectedRecordForLabel] = useState<ArchiveRecord | null>(null);
  const [isArchiveModalOpen, setIsArchiveModalOpen] = useState(false);
  const [isScanModalOpen, setIsScanModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  // Filter Logic
  const filteredRecords = useMemo(() => {
    return records.filter(rec => {
      // Universal Search Query Matcher
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesQuery = 
          rec.id.toLowerCase().includes(q) ||
          rec.originalId.toLowerCase().includes(q) ||
          rec.title.toLowerCase().includes(q) ||
          (rec.receivingRef && rec.receivingRef.toLowerCase().includes(q)) ||
          (rec.trayId && rec.trayId.toLowerCase().includes(q)) ||
          (rec.packageId && rec.packageId.toLowerCase().includes(q)) ||
          (rec.loadId && rec.loadId.toLowerCase().includes(q)) ||
          (rec.etoLoadId && rec.etoLoadId.toLowerCase().includes(q)) ||
          (rec.plasmaLoadId && rec.plasmaLoadId.toLowerCase().includes(q)) ||
          (rec.biTestId && rec.biTestId.toLowerCase().includes(q)) ||
          (rec.biLot && rec.biLot.toLowerCase().includes(q)) ||
          (rec.ciTestId && rec.ciTestId.toLowerCase().includes(q)) ||
          (rec.ciLot && rec.ciLot.toLowerCase().includes(q)) ||
          (rec.dispatchId && rec.dispatchId.toLowerCase().includes(q)) ||
          (rec.reportId && rec.reportId.toLowerCase().includes(q)) ||
          (rec.equipmentId && rec.equipmentId.toLowerCase().includes(q)) ||
          (rec.employeeId && rec.employeeId.toLowerCase().includes(q));

        if (!matchesQuery) return false;
      }

      // Category
      if (selectedCategory !== 'ALL' && rec.category !== selectedCategory) {
        return false;
      }

      // Record Type
      if (recordTypeFilter !== 'ALL' && rec.recordType !== recordTypeFilter) {
        return false;
      }

      // Status
      if (statusFilter !== 'ALL' && rec.archiveStatus !== statusFilter) {
        return false;
      }

      // Retention
      if (retentionFilter !== 'ALL' && rec.retentionStatus !== retentionFilter) {
        return false;
      }

      // Access
      if (accessFilter !== 'ALL' && rec.accessLevel !== accessFilter) {
        return false;
      }

      return true;
    });
  }, [records, searchQuery, selectedCategory, recordTypeFilter, statusFilter, retentionFilter, accessFilter]);

  // Selection handlers
  const handleToggleSelectRecord = (id: string) => {
    setSelectedRecordIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleToggleSelectAll = () => {
    if (selectedRecordIds.length === filteredRecords.length) {
      setSelectedRecordIds([]);
    } else {
      setSelectedRecordIds(filteredRecords.map(r => r.id));
    }
  };

  // Actions
  const handleSaveNewArchive = (newRecordPartial: Partial<ArchiveRecord>) => {
    const nextNum = records.length + 185;
    const newRecord: ArchiveRecord = {
      id: `ARC-2026-000${nextNum}`,
      originalId: newRecordPartial.originalId || `ST-2026-0810-${nextNum}`,
      recordType: newRecordPartial.recordType || 'Steam Sterilization',
      title: newRecordPartial.title || 'Manually Archived Record',
      category: 'STERILIZATION RECORDS',
      sourceModule: 'Manual Input',
      createdDate: newRecordPartial.createdDate || new Date().toISOString().substring(0, 10),
      archivedDate: newRecordPartial.archivedDate || new Date().toISOString().substring(0, 10),
      archivedBy: user.employeeId,
      archivedByName: `${user.name} (${user.employeeId})`,
      originalStatus: 'RELEASED',
      archiveStatus: 'ARCHIVED',
      retentionStatus: 'ACTIVE',
      retentionCategory: newRecordPartial.retentionCategory || 'Sterilization Core Retention (10 Years)',
      retentionReviewDate: '2036-08-10',
      accessLevel: 'Standard',
      integrityVerified: true,
      hashSignature: `SHA256: ${Math.random().toString(36).substring(2)}`,
      hasQualityHold: false,
      summary: newRecordPartial.summary || 'Manually archived into permanent repository.',
      auditHistory: newRecordPartial.auditHistory || []
    };

    setRecords(prev => [newRecord, ...prev]);

    // Add Audit Entry
    const audit: ArchiveAuditEntry = {
      id: `AUD-${Date.now().toString().slice(-4)}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      userId: user.employeeId,
      operator: `${user.name} (${user.employeeId})`,
      action: 'MANUAL ARCHIVE CREATED',
      archiveId: newRecord.id,
      originalRecordId: newRecord.originalId,
      previousStatus: 'ACTIVE WORKFLOW',
      newStatus: 'ARCHIVED',
      reason: 'Manual user creation',
      authorization: `AUTH-${user.employeeId}`,
      reference: 'MANUAL-ARC-01'
    };
    setAuditEntries(prev => [audit, ...prev]);
  };

  const handleArchiveSelected = () => {
    if (selectedRecordIds.length === 0) return;
    setRecords(prev => prev.map(r => {
      if (selectedRecordIds.includes(r.id)) {
        return { ...r, archiveStatus: 'ARCHIVED' as const, integrityVerified: true };
      }
      return r;
    }));
    setSelectedRecordIds([]);
  };

  const handleReviewDecision = (itemId: string, decision: string, reviewerId: string, remarks: string) => {
    setRetentionItems(prev => prev.filter(i => i.id !== itemId));
    
    // Add Audit Log
    const audit: ArchiveAuditEntry = {
      id: `AUD-${Date.now().toString().slice(-4)}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      userId: reviewerId,
      operator: `Reviewer (${reviewerId})`,
      action: 'RETENTION REVIEW COMPLETED',
      archiveId: itemId,
      originalRecordId: 'N/A',
      previousStatus: 'REVIEW DUE',
      newStatus: decision,
      reason: remarks || 'Scheduled retention review decision',
      authorization: `AUTH-${reviewerId}`,
      reference: 'RETENTION-SOP-01'
    };
    setAuditEntries(prev => [audit, ...prev]);
  };

  const handleDisposalAction = (archiveId: string, action: 'APPROVE' | 'REJECT' | 'HOLD', reason: string) => {
    if (action === 'APPROVE') {
      setRecords(prev => prev.map(r => r.id === archiveId ? { ...r, archiveStatus: 'DISPOSED' as const } : r));
    } else if (action === 'HOLD') {
      setRecords(prev => prev.map(r => r.id === archiveId ? { ...r, hasQualityHold: true, archiveStatus: 'QUALITY HOLD' as const } : r));
    }

    const audit: ArchiveAuditEntry = {
      id: `AUD-${Date.now().toString().slice(-4)}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      userId: user.employeeId,
      operator: user.name,
      action: `DISPOSAL ${action}`,
      archiveId: archiveId,
      originalRecordId: 'ARC-RECORD',
      previousStatus: 'PENDING DISPOSAL REVIEW',
      newStatus: action === 'APPROVE' ? 'DISPOSED' : action === 'HOLD' ? 'QUALITY HOLD' : 'RETAINED',
      reason: reason || 'Disposal board decision',
      authorization: `AUTH-${user.employeeId}`,
      reference: 'DISPOSAL-SOP-2026'
    };
    setAuditEntries(prev => [audit, ...prev]);
  };

  const handleToggleQualityHold = (archiveId: string, reason: string, notes: string) => {
    setRecords(prev => prev.map(r => {
      if (r.id === archiveId) {
        const nextHold = !r.hasQualityHold;
        return {
          ...r,
          hasQualityHold: nextHold,
          archiveStatus: nextHold ? ('QUALITY HOLD' as const) : ('ARCHIVED' as const)
        };
      }
      return r;
    }));

    if (qualityHolds.some(h => h.archiveId === archiveId)) {
      setQualityHolds(prev => prev.filter(h => h.archiveId !== archiveId));
    } else {
      const newHold: QualityHoldItem = {
        id: `HOLD-${Date.now().toString().slice(-3)}`,
        archiveId: archiveId,
        recordType: 'Steam Sterilization',
        originalId: 'ST-2026-HOLD',
        reason: (reason as any) || 'Quality Investigation',
        placedBy: user.name,
        placedDate: new Date().toISOString().substring(0, 10),
        status: 'LEGAL / QUALITY HOLD',
        notes: notes || 'Hold engaged under QA authority'
      };
      setQualityHolds(prev => [newHold, ...prev]);
    }
  };

  const handleRequestRestore = (archiveId: string, requestedBy: string, reason: string) => {
    const newReq: RestoreRequest = {
      id: `RST-2026-00${restoreRequests.length + 1}`,
      archiveId: archiveId,
      originalId: records.find(r => r.id === archiveId)?.originalId || archiveId,
      recordType: records.find(r => r.id === archiveId)?.recordType || 'Steam Sterilization',
      requestedBy: requestedBy,
      requestedDate: new Date().toISOString().substring(0, 10),
      reason: reason,
      approvalStatus: 'PENDING'
    };
    setRestoreRequests(prev => [newReq, ...prev]);
  };

  const handleApproveRestore = (requestId: string, approvedBy: string) => {
    setRestoreRequests(prev => prev.map(r => {
      if (r.id === requestId) {
        return {
          ...r,
          approvalStatus: 'QA APPROVED' as const,
          approvedBy: approvedBy,
          approvalDate: new Date().toISOString().substring(0, 10),
          newCopyId: `${r.originalId}-RESTORED-COPY`
        };
      }
      return r;
    }));
  };

  const handleResetAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('ALL');
    setRecordTypeFilter('ALL');
    setStatusFilter('ALL');
    setDateFilter('ALL');
    setRetentionFilter('ALL');
    setAccessFilter('ALL');
  };

  return (
    <div className="space-y-5 pb-12">
      {/* Header & Quality Notice */}
      <ArchiveHeader user={user} onBackToDashboard={onBackToDashboard} />

      {/* Metrics Bar */}
      <ArchiveMetrics 
        onSelectTab={(tab) => setActiveTab(tab as any)} 
      />

      {/* Primary Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-bold">
        <button
          onClick={() => setActiveTab('records')}
          className={`px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
            activeTab === 'records'
              ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          All Archive Records ({records.length})
        </button>

        <button
          onClick={() => setActiveTab('sterilization')}
          className={`px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
            activeTab === 'sterilization'
              ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Sterilization History
        </button>

        <button
          onClick={() => setActiveTab('quality')}
          className={`px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
            activeTab === 'quality'
              ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          BI / CI Quality Archives
        </button>

        <button
          onClick={() => setActiveTab('reports')}
          className={`px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
            activeTab === 'reports'
              ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Reports Archive
        </button>

        <button
          onClick={() => setActiveTab('retention')}
          className={`px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
            activeTab === 'retention'
              ? 'bg-gradient-to-r from-amber-600 to-rose-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Retention & Disposal
        </button>

        <button
          onClick={() => setActiveTab('restore')}
          className={`px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
            activeTab === 'restore'
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Restore / Reopen
        </button>

        <button
          onClick={() => setActiveTab('access')}
          className={`px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
            activeTab === 'access'
              ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Access & Audit Logs
        </button>

        <button
          onClick={() => setActiveTab('alerts')}
          className={`px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
            activeTab === 'alerts'
              ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Alerts & Integrity
        </button>

        <button
          onClick={() => setActiveTab('analytics')}
          className={`px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
            activeTab === 'analytics'
              ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Simulated Analytics
        </button>
      </div>

      {/* Render Main Content per Active Tab */}
      {activeTab === 'records' && (
        <div className="space-y-4">
          {/* Categories Grid */}
          <ArchiveCategories 
            selectedCategory={selectedCategory} 
            onSelectCategory={(cat) => setSelectedCategory(cat)} 
          />

          {/* Quick Actions Bar */}
          <ArchiveQuickActions 
            onOpenArchiveModal={() => setIsArchiveModalOpen(true)}
            onArchiveSelected={handleArchiveSelected}
            onOpenRestoreModal={() => setActiveTab('restore')}
            onViewSelected={() => {
              if (filteredRecords.length > 0) setSelectedRecordForDetail(filteredRecords[0]);
            }}
            onFocusSearch={() => {}}
            onOpenScanModal={() => setIsScanModalOpen(true)}
            onGoToRetention={() => setActiveTab('retention')}
            onExportLog={() => setIsExportModalOpen(true)}
            onPrintRecord={() => {
              if (filteredRecords.length > 0) setSelectedRecordForLabel(filteredRecords[0]);
            }}
            selectedCount={selectedRecordIds.length}
          />

          {/* Universal Search & Advanced Filters */}
          <ArchiveSearchAndFilters 
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            recordTypeFilter={recordTypeFilter}
            onRecordTypeChange={setRecordTypeFilter}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            dateFilter={dateFilter}
            onDateFilterChange={setDateFilter}
            retentionFilter={retentionFilter}
            onRetentionFilterChange={setRetentionFilter}
            accessFilter={accessFilter}
            onAccessFilterChange={setAccessFilter}
            onOpenScanModal={() => setIsScanModalOpen(true)}
            onResetAllFilters={handleResetAllFilters}
          />

          {/* Records Table */}
          <ArchiveRecordTable 
            records={filteredRecords}
            selectedRecordIds={selectedRecordIds}
            onToggleSelectRecord={handleToggleSelectRecord}
            onToggleSelectAll={handleToggleSelectAll}
            onSelectRecordDetail={(rec) => setSelectedRecordForDetail(rec)}
            onPrintRecordLabel={(rec) => setSelectedRecordForLabel(rec)}
            onNavigateToTraceability={onNavigateToTraceability}
          />
        </div>
      )}

      {activeTab === 'sterilization' && (
        <SterilizationArchivesView 
          records={records}
          onSelectRecordDetail={(rec) => setSelectedRecordForDetail(rec)}
          onPrintRecordLabel={(rec) => setSelectedRecordForLabel(rec)}
        />
      )}

      {activeTab === 'quality' && (
        <QualityArchivesView 
          records={records}
          onSelectRecordDetail={(rec) => setSelectedRecordForDetail(rec)}
        />
      )}

      {activeTab === 'reports' && (
        <ReportsArchiveView 
          records={records}
          onSelectRecordDetail={(rec) => setSelectedRecordForDetail(rec)}
          onPrintRecordLabel={(rec) => setSelectedRecordForLabel(rec)}
          onExportRecord={() => setIsExportModalOpen(true)}
        />
      )}

      {activeTab === 'retention' && (
        <RetentionManagementView 
          retentionItems={retentionItems}
          qualityHolds={qualityHolds}
          records={records}
          onReviewDecision={handleReviewDecision}
          onDisposalAction={handleDisposalAction}
          onToggleQualityHold={handleToggleQualityHold}
        />
      )}

      {activeTab === 'restore' && (
        <RestoreReopenView 
          requests={restoreRequests}
          records={records}
          onRequestRestore={handleRequestRestore}
          onApproveRestore={handleApproveRestore}
        />
      )}

      {activeTab === 'access' && (
        <AccessControlAuditView 
          auditEntries={auditEntries}
        />
      )}

      {activeTab === 'alerts' && (
        <ArchiveAlertsIntegrityView 
          alerts={alerts}
        />
      )}

      {activeTab === 'analytics' && (
        <ArchiveAnalyticsView />
      )}

      {/* Modals */}
      <ArchiveRecordDetailModal 
        record={selectedRecordForDetail}
        onClose={() => setSelectedRecordForDetail(null)}
        onPrintLabel={(rec) => setSelectedRecordForLabel(rec)}
        onExportRecord={() => setIsExportModalOpen(true)}
        onNavigateToTraceability={onNavigateToTraceability}
      />

      <ArchiveRecordModal 
        isOpen={isArchiveModalOpen}
        onClose={() => setIsArchiveModalOpen(false)}
        onSaveArchive={handleSaveNewArchive}
        currentUserId={user.employeeId}
      />

      <ScanBarcodeModal 
        isOpen={isScanModalOpen}
        onClose={() => setIsScanModalOpen(false)}
        records={records}
        onFoundRecord={(found) => setSelectedRecordForDetail(found)}
      />

      <ArchiveLabelModal 
        record={selectedRecordForLabel}
        onClose={() => setSelectedRecordForLabel(null)}
      />

      <ExportModal 
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
      />
    </div>
  );
};
