import React, { useState, useMemo } from 'react';
import { 
  BarChart3, 
  FileText, 
  Search, 
  Filter, 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Clock, 
  Printer, 
  Download, 
  RefreshCw, 
  ShieldCheck, 
  Activity, 
  Layers, 
  Building2, 
  Users, 
  Package, 
  Wrench, 
  Flame, 
  Microscope, 
  Sparkles, 
  Database, 
  ArrowLeft, 
  Eye, 
  Plus, 
  Archive, 
  Sliders, 
  QrCode, 
  Info, 
  ShieldAlert, 
  Lock, 
  ChevronRight, 
  Share2, 
  HelpCircle,
  TrendingUp,
  FileCheck,
  Zap,
  Check
} from 'lucide-react';
import { User } from '../../types';
import { 
  ReportModuleTab, 
  ReportCategory, 
  ReportItem, 
  SavedReportConfig, 
  AuditLogEntry, 
  ExceptionLogEntry, 
  QuarantineRecord, 
  ReportAlert,
  ReportStatus
} from './types';
import { 
  INITIAL_REPORTS_LIBRARY, 
  SAVED_REPORT_TEMPLATES, 
  MOCK_AUDIT_LOGS, 
  MOCK_EXCEPTION_LOGS, 
  MOCK_QUARANTINE_RECORDS, 
  MOCK_REPORT_ALERTS 
} from './mockData';
import { 
  QualityNoticeBanner, 
  AnalyticsDisclaimer, 
  MetricCard, 
  SimpleBarChart, 
  SimpleLineTrend, 
  SimpleDonutChart, 
  PrintPreviewModal, 
  ReportExportModal 
} from './ReportComponents';
import { CreatorMark } from '../Common/CreatorMark';

interface ReportsModuleProps {
  user: User;
  onBackToDashboard: () => void;
  onNavigateToTraceability: (referenceId?: string) => void;
}

export const ReportsModule: React.FC<ReportsModuleProps> = ({
  user,
  onBackToDashboard,
  onNavigateToTraceability
}) => {
  const [activeTab, setActiveTab] = useState<ReportModuleTab>('overview');
  const [selectedCategory, setSelectedCategory] = useState<ReportCategory | 'ALL'>('ALL');
  
  // Search & Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [dateRangeFilter, setDateRangeFilter] = useState('30 Days');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [processFilter, setProcessFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [operatorFilter, setOperatorFilter] = useState('All Staff');
  const [equipmentFilter, setEquipmentFilter] = useState('All Equipment');

  // Interactive Report Builder State
  const [builderReportType, setBuilderReportType] = useState('Sterilization Operations Summary');
  const [builderDateFrom, setBuilderDateFrom] = useState('2026-08-01');
  const [builderDateTo, setBuilderDateTo] = useState('2026-08-10');
  const [builderDepartment, setBuilderDepartment] = useState('Operating Theatre');
  const [builderProcess, setBuilderProcess] = useState('Steam');
  const [builderEquipment, setBuilderEquipment] = useState('AUT-01 (Autoclave #1)');
  const [builderOperator, setBuilderOperator] = useState('EMP-8042 (Specialist)');
  const [builderStatus, setBuilderStatus] = useState('PASS');
  const [includeAuditTrail, setIncludeAuditTrail] = useState(true);
  const [includeTraceability, setIncludeTraceability] = useState(true);
  const [includeExceptions, setIncludeExceptions] = useState(true);
  const [includeQA, setIncludeQA] = useState(true);
  const [includeCharts, setIncludeCharts] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedReportPreview, setGeneratedReportPreview] = useState<ReportItem | null>(null);

  // Modals State
  const [printModalReport, setPrintModalReport] = useState<ReportItem | null>(null);
  const [exportModalReport, setExportModalReport] = useState<ReportItem | null>(null);

  // Reports Collection State
  const [reportsLibrary, setReportsLibrary] = useState<ReportItem[]>(INITIAL_REPORTS_LIBRARY);
  const [alertsList, setAlertsList] = useState<ReportAlert[]>(MOCK_REPORT_ALERTS);

  // Filtered Library calculation
  const filteredReports = useMemo(() => {
    return reportsLibrary.filter(rpt => {
      const matchesSearch = searchQuery === '' || 
        rpt.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rpt.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rpt.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rpt.generatedBy.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === 'ALL' || rpt.category === selectedCategory;
      const matchesStatus = statusFilter === 'All' || rpt.status === statusFilter;
      const matchesDepartment = departmentFilter === 'All' || rpt.department === 'All' || rpt.department === departmentFilter;
      const matchesProcess = processFilter === 'All' || rpt.process === 'All' || rpt.process === processFilter;

      return matchesSearch && matchesCategory && matchesStatus && matchesDepartment && matchesProcess;
    });
  }, [reportsLibrary, searchQuery, selectedCategory, statusFilter, departmentFilter, processFilter]);

  // Handle Quick Builder Generation
  const handleGenerateReport = (customType?: string) => {
    setIsGenerating(true);
    setTimeout(() => {
      const newReport: ReportItem = {
        id: `RPT-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        name: customType || builderReportType,
        category: (selectedCategory === 'ALL' ? 'Operations' : selectedCategory) as ReportCategory,
        subcategory: builderProcess,
        dateRange: `${builderDateFrom} - ${builderDateTo}`,
        generatedBy: `${user.employeeId} (${user.name})`,
        generatedDate: new Date().toLocaleString(),
        status: 'READY',
        summary: `Custom report generated for ${builderDepartment} covering ${builderProcess} process. Includes audit trail, traceability, exceptions, and QA verification logs.`,
        recordCount: Math.floor(45 + Math.random() * 120),
        department: builderDepartment,
        process: builderProcess
      };

      setReportsLibrary(prev => [newReport, ...prev]);
      setGeneratedReportPreview(newReport);
      setIsGenerating(false);
      setActiveTab('builder');
    }, 900);
  };

  // Helper for Search Clear
  const handleClearSearch = () => {
    setSearchQuery('');
    setDateRangeFilter('30 Days');
    setDepartmentFilter('All');
    setProcessFilter('All');
    setStatusFilter('All');
    setOperatorFilter('All Staff');
    setEquipmentFilter('All Equipment');
  };

  return (
    <div className="space-y-6 pb-12 font-sans text-slate-100">
      {/* 1. TOP MODULE NAVIGATION BAR */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-xl backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToDashboard}
            className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl transition-colors border border-slate-700/60 flex items-center justify-center shadow-sm"
            title="Back to Dashboard"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black tracking-tight text-white uppercase">
                CSSD REPORTS & ANALYTICS
              </h1>
              <span className="px-2.5 py-0.5 text-[10px] font-extrabold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 rounded-full tracking-wider uppercase">
                DEMO / FRONTEND SIMULATION
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Operational Reporting, Sterilization Monitoring, Quality Analytics, Traceability Reports, Inventory, Equipment & Workforce Insights
            </p>
          </div>
        </div>

        {/* WORKSTATION / TERMINAL INFO */}
        <div className="flex items-center gap-3 text-xs font-mono bg-slate-950/80 p-2.5 rounded-xl border border-slate-800/80">
          <div className="flex items-center gap-2 px-2.5 py-1 bg-slate-900 rounded-lg border border-slate-800 text-cyan-400">
            <Building2 className="w-4 h-4 text-cyan-400" />
            <span>Terminal #04</span>
          </div>
          <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 bg-slate-900 rounded-lg border border-slate-800 text-slate-300">
            <Clock className="w-4 h-4 text-amber-400" />
            <span>Morning (06:00 - 14:00)</span>
          </div>
          <div className="flex items-center gap-2 px-2.5 py-1 bg-slate-900 rounded-lg border border-slate-800 text-emerald-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>EMP-8042 • Specialist</span>
          </div>
        </div>
      </div>

      {/* 2. MANDATORY REPORTING QUALITY NOTICE BANNER */}
      <QualityNoticeBanner />

      {/* 3. REPORTING DASHBOARD METRICS CARDS (11 Cards) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <MetricCard
          title="Total Processing Events"
          value="1,842"
          subtitle="Demo Records"
          icon={<Database className="w-4 h-4 text-cyan-400" />}
          trend="+12%"
          trendPositive={true}
          color="cyan"
          onClick={() => setActiveTab('overview')}
        />
        <MetricCard
          title="Sterilization Loads"
          value="126"
          subtitle="This Month"
          icon={<Flame className="w-4 h-4 text-amber-400" />}
          trend="98.2% Pass"
          trendPositive={true}
          color="amber"
          onClick={() => setActiveTab('sterilization')}
        />
        <MetricCard
          title="Successful Cycles"
          value="121"
          subtitle="Simulated"
          icon={<CheckCircle2 className="w-4 h-4 text-emerald-400" />}
          color="emerald"
          onClick={() => setActiveTab('sterilization')}
        />
        <MetricCard
          title="Loads on Hold"
          value="3"
          subtitle="QA Review"
          icon={<AlertTriangle className="w-4 h-4 text-amber-400" />}
          color="amber"
          onClick={() => setActiveTab('quarantine')}
        />
        <MetricCard
          title="Failed / Exception"
          value="2"
          subtitle="Investigation"
          icon={<XCircle className="w-4 h-4 text-rose-400" />}
          color="rose"
          onClick={() => setActiveTab('exceptions')}
        />
        <MetricCard
          title="Packages Dispatched"
          value="1,240"
          subtitle="Simulated"
          icon={<Package className="w-4 h-4 text-purple-400" />}
          color="purple"
          onClick={() => setActiveTab('operations')}
        />
        <MetricCard
          title="BI Tests Recorded"
          value="148"
          subtitle="Recorded"
          icon={<Microscope className="w-4 h-4 text-cyan-400" />}
          color="cyan"
          onClick={() => setActiveTab('indicators')}
        />
        <MetricCard
          title="CI Tests Recorded"
          value="312"
          subtitle="Recorded"
          icon={<FileCheck className="w-4 h-4 text-blue-400" />}
          color="blue"
          onClick={() => setActiveTab('indicators')}
        />
        <MetricCard
          title="Equipment Events"
          value="86"
          subtitle="Maint / Verif"
          icon={<Wrench className="w-4 h-4 text-amber-400" />}
          color="amber"
          onClick={() => setActiveTab('equipment')}
        />
        <MetricCard
          title="Inventory Movements"
          value="524"
          subtitle="Stock Transactions"
          icon={<Layers className="w-4 h-4 text-emerald-400" />}
          color="emerald"
          onClick={() => setActiveTab('inventory')}
        />
        <MetricCard
          title="Staff Activity Events"
          value="1,108"
          subtitle="Audit Events"
          icon={<Users className="w-4 h-4 text-purple-400" />}
          color="purple"
          onClick={() => setActiveTab('staff')}
        />
      </div>

      {/* 4. QUICK REPORT ACTIONS BAR */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl shadow-lg">
        <div className="flex items-center justify-between mb-3">
          <span className="text-slate-300 font-bold text-xs uppercase tracking-wider flex items-center gap-2">
            <Zap className="w-4 h-4 text-cyan-400" />
            Quick Report Generator Actions
          </span>
          <AnalyticsDisclaimer label="SIMULATED GENERATOR" />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => handleGenerateReport('Custom On-Demand CSSD Report')}
            className="px-3.5 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-md transition"
          >
            <Plus className="w-4 h-4" />
            + Generate Report
          </button>
          
          <button
            onClick={() => { setActiveTab('sterilization'); handleGenerateReport('Sterilization Operations Report'); }}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-medium transition"
          >
            Sterilization Report
          </button>
          
          <button
            onClick={() => { setActiveTab('indicators'); handleGenerateReport('Biological Indicators Report'); }}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-medium transition"
          >
            BI Report
          </button>

          <button
            onClick={() => { setActiveTab('indicators'); handleGenerateReport('Chemical Indicators Report'); }}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-medium transition"
          >
            CI Report
          </button>

          <button
            onClick={() => { setActiveTab('traceability'); handleGenerateReport('Full Traceability Lifecycle Report'); }}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-medium transition"
          >
            Traceability Report
          </button>

          <button
            onClick={() => { setActiveTab('inventory'); handleGenerateReport('Inventory & FEFO Stock Report'); }}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-medium transition"
          >
            Inventory Report
          </button>

          <button
            onClick={() => { setActiveTab('equipment'); handleGenerateReport('Equipment Telemetry & Maintenance Report'); }}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-medium transition"
          >
            Equipment Report
          </button>

          <button
            onClick={() => { setActiveTab('staff'); handleGenerateReport('Staff Competency & Coverage Report'); }}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-medium transition"
          >
            Staff Report
          </button>

          <button
            onClick={() => { setActiveTab('quality'); handleGenerateReport('Quality Management & QA Review Report'); }}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-medium transition"
          >
            Quality Report
          </button>

          <button
            onClick={() => { setActiveTab('audit'); handleGenerateReport('System Audit Trail Report'); }}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-medium transition"
          >
            Audit Report
          </button>

          <button
            onClick={() => setExportModalReport(reportsLibrary[0])}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-500/30 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ml-auto"
          >
            <Download className="w-3.5 h-3.5" />
            Export Dashboard
          </button>

          <button
            onClick={() => setPrintModalReport(reportsLibrary[0])}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition"
          >
            <Printer className="w-3.5 h-3.5" />
            Print Report
          </button>
        </div>
      </div>

      {/* 5. UNIVERSAL REPORT SEARCH & ADVANCED FILTERS */}
      <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl space-y-4 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Search className="w-5 h-5 text-cyan-400" />
            <h3 className="text-slate-100 font-bold text-sm uppercase tracking-wider">
              UNIVERSAL REPORT SEARCH & FILTER ENGINE
            </h3>
          </div>
          <div className="text-[11px] text-slate-400 font-mono">
            Searchable Keys: <span className="text-slate-300">Report ID • Load ID • Package ID • Tray ID • Receiving Ref • Dispatch ID • BI Test ID • BI Lot • CI Test ID • Equipment ID • Employee ID</span>
          </div>
        </div>

        {/* Search Input Line */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Report ID, Load ID, Package ID, Tray ID, BI Lot, Equipment ID..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono transition"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-slate-200"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => handleGenerateReport()}
              className="px-4 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition shrink-0"
            >
              <Search className="w-4 h-4" />
              Search
            </button>
            <button
              onClick={handleClearSearch}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium transition shrink-0"
            >
              Clear
            </button>
            <button
              onClick={() => {
                const simulatedBarcodes = ['BC-804921', 'RPT-2026-0810-001', 'ST-2026-0810-001', 'BI-TEST-2026-0810-0012'];
                const randomBC = simulatedBarcodes[Math.floor(Math.random() * simulatedBarcodes.length)];
                setSearchQuery(randomBC);
              }}
              className="px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-500/30 rounded-xl text-xs font-mono flex items-center gap-1.5 transition shrink-0"
            >
              <QrCode className="w-4 h-4" />
              Scan Barcode / QR
            </button>
          </div>
        </div>

        {/* Filter Dropdowns Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 pt-2">
          <div>
            <label className="text-[10px] text-slate-400 uppercase font-mono mb-1 block">Date Range</label>
            <select
              value={dateRangeFilter}
              onChange={(e) => setDateRangeFilter(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-cyan-500 font-mono"
            >
              <option>Today</option>
              <option>Yesterday</option>
              <option>7 Days</option>
              <option>30 Days</option>
              <option>90 Days</option>
              <option>This Year</option>
              <option>Custom</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] text-slate-400 uppercase font-mono mb-1 block">Department</label>
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-cyan-500 font-mono"
            >
              <option value="All">All Departments</option>
              <option value="Emergency">Emergency</option>
              <option value="Operating Theatre">Operating Theatre</option>
              <option value="ICU">ICU</option>
              <option value="Ward">Ward</option>
              <option value="Cardiology">Cardiology</option>
              <option value="Orthopedics">Orthopedics</option>
              <option value="Neurosurgery">Neurosurgery</option>
              <option value="Endoscopy">Endoscopy</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] text-slate-400 uppercase font-mono mb-1 block">Process</label>
            <select
              value={processFilter}
              onChange={(e) => setProcessFilter(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-cyan-500 font-mono"
            >
              <option value="All">All Processes</option>
              <option value="Steam">Steam Autoclave</option>
              <option value="ETO">ETO Gas</option>
              <option value="Plasma">Plasma / Low-Temp</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] text-slate-400 uppercase font-mono mb-1 block">Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-cyan-500 font-mono"
            >
              <option value="All">All Statuses</option>
              <option value="READY">READY</option>
              <option value="PASS">PASS</option>
              <option value="FAIL">FAIL</option>
              <option value="HOLD">HOLD</option>
              <option value="QUARANTINE">QUARANTINE</option>
              <option value="RELEASED">RELEASED</option>
              <option value="PENDING">PENDING</option>
              <option value="INVESTIGATION">INVESTIGATION</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] text-slate-400 uppercase font-mono mb-1 block">Operator</label>
            <select
              value={operatorFilter}
              onChange={(e) => setOperatorFilter(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-cyan-500 font-mono"
            >
              <option value="All Staff">All Staff</option>
              <option value="EMP-8042">EMP-8042 (Specialist)</option>
              <option value="QA-9011">QA-9011 (Auditor)</option>
              <option value="Tech DEC-3029">Tech DEC-3029</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] text-slate-400 uppercase font-mono mb-1 block">Equipment</label>
            <select
              value={equipmentFilter}
              onChange={(e) => setEquipmentFilter(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-cyan-500 font-mono"
            >
              <option value="All Equipment">All Equipment</option>
              <option value="AUT-01">AUT-01 (Autoclave #1)</option>
              <option value="AUT-02">AUT-02 (Autoclave #2)</option>
              <option value="WD-01">WD-01 (Washer-Disinfector)</option>
              <option value="ETO-01">ETO-01 (ETO Chamber)</option>
              <option value="HS-01">HS-01 (Heat Sealer)</option>
            </select>
          </div>
        </div>
      </div>

      {/* 6. PRIMARY WORKSTATION NAVIGATION TABS */}
      <div className="flex items-center gap-1.5 overflow-x-auto p-1.5 bg-slate-900 border border-slate-800 rounded-xl no-scrollbar text-xs font-semibold">
        {[
          { id: 'overview', label: 'Dashboard & Metrics', icon: BarChart3 },
          { id: 'operations', label: 'Operations & Workflow', icon: Activity },
          { id: 'sterilization', label: 'Sterilization Analytics', icon: Flame },
          { id: 'indicators', label: 'BI & CI Analytics', icon: Microscope },
          { id: 'equipment', label: 'Equipment Telemetry', icon: Wrench },
          { id: 'inventory', label: 'Inventory & FEFO', icon: Layers },
          { id: 'quality', label: 'Quality & CAPA', icon: ShieldCheck },
          { id: 'quarantine', label: 'Quarantine & Hold', icon: Lock },
          { id: 'staff', label: 'Workforce Insights', icon: Users },
          { id: 'traceability', label: 'Traceability Lifecycle', icon: Share2 },
          { id: 'library', label: 'Report Library', icon: FileText },
          { id: 'saved', label: 'Saved Reports', icon: Archive },
          { id: 'builder', label: 'Report Builder', icon: Sliders },
          { id: 'audit', label: 'Audit Trail', icon: FileCheck },
          { id: 'exceptions', label: 'Exceptions & Non-Conformity', icon: AlertTriangle },
          { id: 'alerts', label: 'Alert Center', icon: ShieldAlert },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as ReportModuleTab)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg whitespace-nowrap transition-all ${
                isActive 
                  ? 'bg-cyan-600 text-white shadow-md font-bold' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 7. TAB CONTENT SECTIONS */}

      {/* TAB: DASHBOARD & METRICS OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* CATEGORIES SELECTION GRID */}
          <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl">
            <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-2">
              <h3 className="text-slate-200 font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                REPORT CATEGORIES & MODULE COVERAGE
              </h3>
              <div className="flex items-center gap-2 text-xs font-mono">
                <button
                  onClick={() => setSelectedCategory('ALL')}
                  className={`px-2.5 py-1 rounded-lg ${selectedCategory === 'ALL' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  All Categories
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {[
                { 
                  cat: 'Operations', 
                  title: 'OPERATIONS REPORTS', 
                  color: 'cyan', 
                  subtext: 'Receiving • Decontamination • Inspection & Assembly • Packaging • Sterilization • ETO • Plasma • Storage • Dispatch' 
                },
                { 
                  cat: 'Quality', 
                  title: 'QUALITY REPORTS', 
                  color: 'emerald', 
                  subtext: 'Chemical Indicators • Biological Indicators • Non-Conformities • Quarantine • QA Release • Exceptions • CAPA' 
                },
                { 
                  cat: 'Assets', 
                  title: 'ASSET REPORTS', 
                  color: 'amber', 
                  subtext: 'Inventory • Equipment • Maintenance • Calibration • Service / Breakdown' 
                },
                { 
                  cat: 'Administration', 
                  title: 'ADMINISTRATION REPORTS', 
                  color: 'purple', 
                  subtext: 'Staff • Attendance • Training • Competency • Authorization • Shift Handover' 
                },
                { 
                  cat: 'Traceability', 
                  title: 'TRACEABILITY REPORTS', 
                  color: 'blue', 
                  subtext: 'Tray History • Package History • Sterilization Load History • Dispatch History • Complete Lifecycle' 
                },
              ].map((c) => (
                <div
                  key={c.cat}
                  onClick={() => {
                    setSelectedCategory(c.cat as ReportCategory);
                    setActiveTab('library');
                  }}
                  className={`p-4 rounded-xl border transition-all cursor-pointer bg-slate-950/80 hover:bg-slate-900 ${
                    selectedCategory === c.cat 
                      ? 'border-cyan-400 bg-cyan-950/20 ring-1 ring-cyan-400' 
                      : 'border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <h4 className="text-cyan-400 font-extrabold text-xs uppercase tracking-wider mb-2">{c.title}</h4>
                  <p className="text-slate-400 text-[11px] leading-relaxed line-clamp-3">{c.subtext}</p>
                  <div className="mt-3 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                    <span>Explore Module</span>
                    <ChevronRight className="w-3.5 h-3.5 text-cyan-400" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* DASHBOARD CHARTS ROW 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <SimpleLineTrend
              title="Daily CSSD Processing Volume (Last 7 Days)"
              data={[
                { x: 'Mon', y1: 142, y2: 135 },
                { x: 'Tue', y1: 168, y2: 160 },
                { x: 'Wed', y1: 184, y2: 180 },
                { x: 'Thu', y1: 175, y2: 172 },
                { x: 'Fri', y1: 195, y2: 190 },
                { x: 'Sat', y1: 110, y2: 108 },
                { x: 'Sun', y1: 95, y2: 92 },
              ]}
              series1Label="Received Items"
              series2Label="Sterilized Sets"
            />

            <SimpleDonutChart
              title="Sterilization Loads by Process"
              centerLabel="Total Loads"
              centerValue={126}
              data={[
                { label: 'Steam Autoclave', value: 98, color: '#06b6d4' },
                { label: 'ETO Gas', value: 18, color: '#f59e0b' },
                { label: 'Plasma / Low-Temp', value: 10, color: '#10b981' }
              ]}
            />

            <SimpleBarChart
              title="BI & CI Quality Pass vs Hold Trend"
              data={[
                { label: 'Steam BI', value: 112, color: 'bg-cyan-500' },
                { label: 'ETO BI', value: 26, color: 'bg-amber-500' },
                { label: 'Plasma BI', value: 10, color: 'bg-emerald-500' },
                { label: 'CI Type 5', value: 180, color: 'bg-blue-500' },
                { label: 'CI Failures', value: 8, color: 'bg-rose-500' },
              ]}
            />
          </div>

          {/* DASHBOARD CHARTS ROW 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <SimpleBarChart
              title="Equipment Telemetry & Capacity Utilization (%)"
              data={[
                { label: 'AUT-01', value: 78, color: 'bg-cyan-500' },
                { label: 'AUT-02', value: 62, color: 'bg-cyan-600' },
                { label: 'WD-01', value: 71, color: 'bg-emerald-500' },
                { label: 'ETO-01', value: 35, color: 'bg-amber-500' },
                { label: 'HS-01', value: 48, color: 'bg-purple-500' },
              ]}
            />

            <SimpleDonutChart
              title="CSSD Active Inventory Breakdown"
              centerLabel="Active SKUs"
              centerValue="1,842"
              data={[
                { label: 'Sterile Sets', value: 1240, color: '#06b6d4' },
                { label: 'Instrument Sets', value: 386, color: '#3b82f6' },
                { label: 'Consumables', value: 216, color: '#10b981' }
              ]}
            />
          </div>
        </div>
      )}

      {/* TAB: OPERATIONS & WORKFLOW ANALYTICS */}
      {(activeTab === 'operations' || activeTab === 'overview') && activeTab !== 'overview' && (
        <div className="space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-slate-100 font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                <Activity className="w-5 h-5 text-cyan-400" />
                CSSD WORKFLOW THROUGHPUT ANALYTICS
              </h3>
              <AnalyticsDisclaimer label="DEMO WORKFLOW TELEMETRY" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-3 text-center">
              {[
                { stage: 'Receiving', count: 42, color: 'text-cyan-400' },
                { stage: 'Decontamination', count: 18, color: 'text-blue-400' },
                { stage: 'Assembly', count: 26, color: 'text-indigo-400' },
                { stage: 'Packaging', count: 14, color: 'text-purple-400' },
                { stage: 'Sterilization', count: '6 Active', color: 'text-amber-400' },
                { stage: 'ETO', count: '2 Active', color: 'text-orange-400' },
                { stage: 'Plasma', count: '3 Active', color: 'text-emerald-400' },
                { stage: 'Storage', count: '1,240', color: 'text-teal-400' },
                { stage: 'Dispatch', count: 31, color: 'text-rose-400' },
              ].map((s, idx) => (
                <div key={idx} className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-mono">{s.stage}</span>
                  <div className={`text-lg font-bold font-mono mt-1 ${s.color}`}>{s.count}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
              <SimpleBarChart
                title="Stage Throughput Volume (Items / Sets)"
                data={[
                  { label: 'Receiving', value: 42, color: 'bg-cyan-500' },
                  { label: 'Decon', value: 18, color: 'bg-blue-500' },
                  { label: 'Assembly', value: 26, color: 'bg-indigo-500' },
                  { label: 'Packaging', value: 14, color: 'bg-purple-500' },
                  { label: 'Sterilization', value: 6, color: 'bg-amber-500' },
                  { label: 'Storage', value: 85, color: 'bg-teal-500' },
                  { label: 'Dispatch', value: 31, color: 'bg-rose-500' },
                ]}
              />

              <SimpleLineTrend
                title="Average Workflow Queue Residence Time (Minutes)"
                data={[
                  { x: 'Decon', y1: 22 },
                  { x: 'Wash', y1: 45 },
                  { x: 'Assemble', y1: 18 },
                  { x: 'Pack', y1: 12 },
                  { x: 'Sterilize', y1: 65 },
                  { x: 'Cool', y1: 30 },
                  { x: 'Dispatch', y1: 15 },
                ]}
                series1Label="Residence Time (min)"
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB: STERILIZATION ANALYTICS */}
      {activeTab === 'sterilization' && (
        <div className="space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-slate-100 font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                <Flame className="w-5 h-5 text-amber-400" />
                STERILIZATION OPERATIONS ANALYTICS
              </h3>
              <AnalyticsDisclaimer label="DEMO STERILIZATION DATA" />
            </div>

            {/* STERILIZATION PROCESS SUMMARY STATS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-950 p-4 rounded-xl border border-cyan-500/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-cyan-400 font-bold text-xs uppercase">Steam Autoclave Loads</span>
                  <span className="text-cyan-300 font-mono font-bold text-lg">98</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono pt-2 border-t border-slate-800">
                  <div>
                    <span className="text-emerald-400 font-bold">95</span>
                    <span className="block text-[10px] text-slate-400">PASS</span>
                  </div>
                  <div>
                    <span className="text-amber-400 font-bold">2</span>
                    <span className="block text-[10px] text-slate-400">HOLD</span>
                  </div>
                  <div>
                    <span className="text-rose-400 font-bold">1</span>
                    <span className="block text-[10px] text-slate-400">INVEST</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-amber-500/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-amber-400 font-bold text-xs uppercase">ETO Gas Loads</span>
                  <span className="text-amber-300 font-mono font-bold text-lg">18</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-center text-xs font-mono pt-2 border-t border-slate-800">
                  <div>
                    <span className="text-emerald-400 font-bold">17</span>
                    <span className="block text-[10px] text-slate-400">PASS</span>
                  </div>
                  <div>
                    <span className="text-amber-400 font-bold">1</span>
                    <span className="block text-[10px] text-slate-400">PENDING</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-emerald-500/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-emerald-400 font-bold text-xs uppercase">Plasma / Low-Temp Loads</span>
                  <span className="text-emerald-300 font-mono font-bold text-lg">10</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-center text-xs font-mono pt-2 border-t border-slate-800">
                  <div>
                    <span className="text-emerald-400 font-bold">9</span>
                    <span className="block text-[10px] text-slate-400">PASS</span>
                  </div>
                  <div>
                    <span className="text-amber-400 font-bold">1</span>
                    <span className="block text-[10px] text-slate-400">PENDING</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
              <SimpleDonutChart
                title="Sterilization Loads by Process"
                centerLabel="Total Loads"
                centerValue={126}
                data={[
                  { label: 'Steam Autoclave', value: 98, color: '#06b6d4' },
                  { label: 'ETO Gas', value: 18, color: '#f59e0b' },
                  { label: 'Plasma / Low-Temp', value: 10, color: '#10b981' }
                ]}
              />

              <SimpleLineTrend
                title="Daily Sterilization Load Trend"
                data={[
                  { x: 'Day 1', y1: 18, y2: 2 },
                  { x: 'Day 2', y1: 22, y2: 3 },
                  { x: 'Day 3', y1: 19, y2: 1 },
                  { x: 'Day 4', y1: 24, y2: 4 },
                  { x: 'Day 5', y1: 21, y2: 2 },
                ]}
                series1Label="Steam Loads"
                series2Label="ETO/Plasma"
              />

              <SimpleBarChart
                title="Monthly Load Volume Breakdown"
                data={[
                  { label: 'Week 1', value: 32, color: 'bg-cyan-500' },
                  { label: 'Week 2', value: 28, color: 'bg-cyan-600' },
                  { label: 'Week 3', value: 35, color: 'bg-amber-500' },
                  { label: 'Week 4', value: 31, color: 'bg-emerald-500' },
                ]}
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB: CHEMICAL & BIOLOGICAL INDICATOR ANALYTICS */}
      {activeTab === 'indicators' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* CI ANALYTICS */}
            <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-slate-100 font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                  <FileCheck className="w-5 h-5 text-blue-400" />
                  CHEMICAL INDICATOR ANALYTICS
                </h3>
                <AnalyticsDisclaimer label="DEMO CI DATA" />
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center">
                <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                  <span className="text-[9px] text-slate-400 uppercase">CI Tests</span>
                  <div className="text-base font-bold font-mono text-blue-400">312</div>
                </div>
                <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                  <span className="text-[9px] text-slate-400 uppercase">PASS</span>
                  <div className="text-base font-bold font-mono text-emerald-400">294</div>
                </div>
                <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                  <span className="text-[9px] text-slate-400 uppercase">FAIL</span>
                  <div className="text-base font-bold font-mono text-rose-400">8</div>
                </div>
                <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                  <span className="text-[9px] text-slate-400 uppercase">Pending</span>
                  <div className="text-base font-bold font-mono text-amber-400">10</div>
                </div>
                <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                  <span className="text-[9px] text-slate-400 uppercase">Expiring Soon</span>
                  <div className="text-base font-bold font-mono text-amber-300">2 Lots</div>
                </div>
                <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                  <span className="text-[9px] text-slate-400 uppercase">Expired</span>
                  <div className="text-base font-bold font-mono text-rose-400">1 Lot</div>
                </div>
              </div>

              <SimpleBarChart
                title="CI Tests by Indicator Type"
                data={[
                  { label: 'Type 1', value: 120, color: 'bg-blue-500' },
                  { label: 'Type 4', value: 85, color: 'bg-cyan-500' },
                  { label: 'Type 5', value: 92, color: 'bg-emerald-500' },
                  { label: 'Type 6', value: 15, color: 'bg-purple-500' },
                ]}
              />
            </div>

            {/* BI ANALYTICS */}
            <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-slate-100 font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                  <Microscope className="w-5 h-5 text-cyan-400" />
                  BIOLOGICAL INDICATOR ANALYTICS
                </h3>
                <AnalyticsDisclaimer label="DEMO BI DATA" />
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-7 gap-1.5 text-center">
                <div className="bg-slate-950 p-2 rounded-lg border border-slate-800">
                  <span className="text-[9px] text-slate-400 uppercase">BI Tests</span>
                  <div className="text-sm font-bold font-mono text-cyan-400">148</div>
                </div>
                <div className="bg-slate-950 p-2 rounded-lg border border-slate-800">
                  <span className="text-[9px] text-slate-400 uppercase">PASS</span>
                  <div className="text-sm font-bold font-mono text-emerald-400">141</div>
                </div>
                <div className="bg-slate-950 p-2 rounded-lg border border-slate-800">
                  <span className="text-[9px] text-slate-400 uppercase">Positive</span>
                  <div className="text-sm font-bold font-mono text-rose-400">0</div>
                </div>
                <div className="bg-slate-950 p-2 rounded-lg border border-slate-800">
                  <span className="text-[9px] text-slate-400 uppercase">Indeterminate</span>
                  <div className="text-sm font-bold font-mono text-amber-400">2</div>
                </div>
                <div className="bg-slate-950 p-2 rounded-lg border border-slate-800">
                  <span className="text-[9px] text-slate-400 uppercase">Quarantine</span>
                  <div className="text-sm font-bold font-mono text-amber-500">1</div>
                </div>
                <div className="bg-slate-950 p-2 rounded-lg border border-slate-800">
                  <span className="text-[9px] text-slate-400 uppercase">Awaiting Read</span>
                  <div className="text-sm font-bold font-mono text-blue-400">4</div>
                </div>
                <div className="bg-slate-950 p-2 rounded-lg border border-slate-800">
                  <span className="text-[9px] text-slate-400 uppercase">Expiring</span>
                  <div className="text-sm font-bold font-mono text-amber-300">2 Lots</div>
                </div>
              </div>

              <SimpleDonutChart
                title="BI Tests by Sterilization Process"
                centerLabel="Total BI"
                centerValue={148}
                data={[
                  { label: 'Steam (24-hr Rapid)', value: 112, color: '#06b6d4' },
                  { label: 'ETO (48-hr Gas)', value: 26, color: '#f59e0b' },
                  { label: 'Plasma (Low-Temp)', value: 10, color: '#10b981' }
                ]}
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB: EQUIPMENT TELEMETRY ANALYTICS */}
      {activeTab === 'equipment' && (
        <div className="space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-slate-100 font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                <Wrench className="w-5 h-5 text-amber-400" />
                EQUIPMENT PERFORMANCE & TELEMETRY OVERVIEW
              </h3>
              <AnalyticsDisclaimer label="DEMO TELEMETRY" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 text-center">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">Total Equipment</span>
                <div className="text-lg font-bold font-mono text-slate-100">12</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">Operational</span>
                <div className="text-lg font-bold font-mono text-emerald-400">8</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">In Use</span>
                <div className="text-lg font-bold font-mono text-cyan-400">5</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">Ready</span>
                <div className="text-lg font-bold font-mono text-blue-400">3</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">Maintenance Due</span>
                <div className="text-lg font-bold font-mono text-amber-400">2</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">Calibration Due</span>
                <div className="text-lg font-bold font-mono text-amber-300">1</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">Breakdown / Out</span>
                <div className="text-lg font-bold font-mono text-rose-400">1</div>
              </div>
            </div>

            {/* UTILIZATION CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 pt-2">
              {[
                { code: 'AUT-01', name: 'Steam Autoclave #1', util: '78%', status: 'Operational' },
                { code: 'AUT-02', name: 'Steam Autoclave #2', util: '62%', status: 'Maintenance Due' },
                { code: 'WD-01', name: 'Washer Disinfector', util: '71%', status: 'Operational' },
                { code: 'ETO-01', name: 'ETO Gas Chamber', util: '35%', status: 'Operational' },
                { code: 'HS-01', name: 'Rotary Heat Sealer', util: '48%', status: 'Calibration Due' },
              ].map((eq) => (
                <div key={eq.code} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-cyan-400 text-xs">{eq.code}</span>
                    <span className="text-[10px] text-slate-400 font-mono">{eq.status}</span>
                  </div>
                  <div className="text-xl font-bold font-mono text-slate-100">{eq.util}</div>
                  <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-cyan-500 h-full rounded-full" style={{ width: eq.util }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB: INVENTORY ANALYTICS */}
      {activeTab === 'inventory' && (
        <div className="space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-slate-100 font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                <Layers className="w-5 h-5 text-emerald-400" />
                CSSD INVENTORY & FEFO PRIORITY ANALYTICS
              </h3>
              <AnalyticsDisclaimer label="DEMO INVENTORY DATA" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-7 gap-3 text-center">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">Total SKUs</span>
                <div className="text-lg font-bold font-mono text-slate-100">1,842</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">Sterile Sets</span>
                <div className="text-lg font-bold font-mono text-cyan-400">1,240</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">Instrument Sets</span>
                <div className="text-lg font-bold font-mono text-blue-400">386</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">Consumables</span>
                <div className="text-lg font-bold font-mono text-emerald-400">216</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">Low Stock</span>
                <div className="text-lg font-bold font-mono text-amber-400">8</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">Expiring Soon</span>
                <div className="text-lg font-bold font-mono text-amber-300">12</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">Quarantine</span>
                <div className="text-lg font-bold font-mono text-rose-400">4</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
              <SimpleDonutChart
                title="Inventory Allocation by Category"
                centerLabel="Total SKUs"
                centerValue="1,842"
                data={[
                  { label: 'Sterile Surgical Sets', value: 1240, color: '#06b6d4' },
                  { label: 'Instrument Trays', value: 386, color: '#3b82f6' },
                  { label: 'Chemical / BI Consumables', value: 216, color: '#10b981' }
                ]}
              />

              <SimpleBarChart
                title="FEFO Expiry Priority Tracking (Days Remaining)"
                data={[
                  { label: '< 7 Days', value: 3, color: 'bg-rose-500' },
                  { label: '< 14 Days', value: 9, color: 'bg-amber-500' },
                  { label: '< 30 Days', value: 24, color: 'bg-yellow-500' },
                  { label: '< 90 Days', value: 180, color: 'bg-emerald-500' },
                ]}
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB: WORKFORCE ANALYTICS */}
      {activeTab === 'staff' && (
        <div className="space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-slate-100 font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                <Users className="w-5 h-5 text-purple-400" />
                CSSD WORKFORCE & SHIFT COVERAGE ANALYTICS
              </h3>
              <AnalyticsDisclaimer label="DEMO WORKFORCE DATA" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-6 gap-3 text-center">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">Total Staff</span>
                <div className="text-lg font-bold font-mono text-purple-400">32</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">Present Today</span>
                <div className="text-lg font-bold font-mono text-emerald-400">24</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">On Duty</span>
                <div className="text-lg font-bold font-mono text-cyan-400">18</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">Training Due</span>
                <div className="text-lg font-bold font-mono text-amber-400">5</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">Competency Due</span>
                <div className="text-lg font-bold font-mono text-amber-300">4</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">Auth Expiring</span>
                <div className="text-lg font-bold font-mono text-rose-400">2</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
              <SimpleBarChart
                title="Shift Roster Coverage Compliance (%)"
                data={[
                  { label: 'Morning (06-14)', value: 100, color: 'bg-emerald-500' },
                  { label: 'Evening (14-22)', value: 95, color: 'bg-cyan-500' },
                  { label: 'Night (22-06)', value: 92, color: 'bg-blue-500' },
                ]}
              />

              <SimpleBarChart
                title="Training & Competency Currency (%)"
                data={[
                  { label: 'Training Completed', value: 92, color: 'bg-purple-500' },
                  { label: 'Competency Current', value: 88, color: 'bg-emerald-500' },
                  { label: 'ISO 13485 Certified', value: 96, color: 'bg-cyan-500' },
                ]}
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB: TRACEABILITY LIFECYCLE ANALYTICS */}
      {activeTab === 'traceability' && (
        <div className="space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-slate-100 font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                <Share2 className="w-5 h-5 text-cyan-400" />
                FULL LIFECYCLE TRACEABILITY REPORTING
              </h3>
              <AnalyticsDisclaimer label="DEMO TRACEABILITY DATA" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-6 gap-3 text-center">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">Complete Chains</span>
                <div className="text-lg font-bold font-mono text-emerald-400">98%</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">Incomplete Chains</span>
                <div className="text-lg font-bold font-mono text-amber-400">2%</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">Exceptions</span>
                <div className="text-lg font-bold font-mono text-rose-400">4</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">Package Breaches</span>
                <div className="text-lg font-bold font-mono text-rose-400">1</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">Wet Pack Events</span>
                <div className="text-lg font-bold font-mono text-amber-400">1</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">Quarantine Events</span>
                <div className="text-lg font-bold font-mono text-amber-500">2</div>
              </div>
            </div>

            {/* 8-STAGE LIFECYCLE FLOW */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
              <h4 className="text-xs font-bold text-slate-300 uppercase">8-Stage Full Chain-of-Custody Flow</h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 text-center text-xs font-mono">
                {[
                  '1. Receiving',
                  '2. Decontamination',
                  '3. Assembly',
                  '4. Packaging',
                  '5. Sterilization',
                  '6. QA Release',
                  '7. Storage',
                  '8. Dispatch'
                ].map((st, idx) => (
                  <div key={idx} className="p-2 bg-slate-900 rounded-lg border border-cyan-500/30 text-cyan-300">
                    {st}
                  </div>
                ))}
              </div>
            </div>

            {/* CROSS MODULE LIFECYCLE LINK SAMPLE */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-300 uppercase">Active Traceability Chain Example</h4>
                <span className="text-[10px] text-slate-400 font-mono">Click any ID to navigate to Traceability</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <button onClick={() => onNavigateToTraceability('RCV-2026-9038')} className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-300 rounded">
                  RCV-2026-9038
                </button>
                <ChevronRight className="w-4 h-4 text-slate-600" />
                <button onClick={() => onNavigateToTraceability('TRAY-ER-502')} className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-blue-300 rounded">
                  TRAY-ER-502
                </button>
                <ChevronRight className="w-4 h-4 text-slate-600" />
                <button onClick={() => onNavigateToTraceability('PKG-2026-5158')} className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-purple-300 rounded">
                  PKG-2026-5158
                </button>
                <ChevronRight className="w-4 h-4 text-slate-600" />
                <button onClick={() => onNavigateToTraceability('ST-2026-0809-004')} className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-amber-300 rounded">
                  ST-2026-0809-004
                </button>
                <ChevronRight className="w-4 h-4 text-slate-600" />
                <button onClick={() => onNavigateToTraceability('CI-2026-0810-001')} className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-indigo-300 rounded">
                  CI-2026-0810-001
                </button>
                <ChevronRight className="w-4 h-4 text-slate-600" />
                <button onClick={() => onNavigateToTraceability('BI-TEST-2026-0810-0012')} className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-emerald-300 rounded">
                  BI-TEST-2026-0810-0012
                </button>
                <ChevronRight className="w-4 h-4 text-slate-600" />
                <button onClick={() => onNavigateToTraceability('DSP-2026-0810-001')} className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-rose-300 rounded">
                  DSP-2026-0810-001
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB: REPORT LIBRARY */}
      {activeTab === 'library' && (
        <div className="space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-cyan-400" />
                <h3 className="text-slate-100 font-bold text-sm uppercase tracking-wider">
                  REPORT LIBRARY & ARCHIVE ({filteredReports.length} Reports)
                </h3>
              </div>
              <AnalyticsDisclaimer label="SIMULATED ARCHIVE" />
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-800">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-950 text-slate-400 font-mono text-[11px] border-b border-slate-800 uppercase">
                  <tr>
                    <th className="p-3">Report ID</th>
                    <th className="p-3">Report Name</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Date Range</th>
                    <th className="p-3">Generated By</th>
                    <th className="p-3">Generated Date</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 font-mono text-xs">
                  {filteredReports.map((rpt) => (
                    <tr key={rpt.id} className="hover:bg-slate-800/50 transition">
                      <td className="p-3 text-cyan-400 font-bold">{rpt.id}</td>
                      <td className="p-3 text-slate-200 font-sans font-semibold max-w-[220px] truncate">
                        {rpt.name}
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 bg-slate-800 border border-slate-700 text-slate-300 rounded text-[10px]">
                          {rpt.category}
                        </span>
                      </td>
                      <td className="p-3 text-slate-400">{rpt.dateRange}</td>
                      <td className="p-3 text-slate-300">{rpt.generatedBy}</td>
                      <td className="p-3 text-slate-400">{rpt.generatedDate}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          rpt.status === 'READY' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                          rpt.status === 'EXPORTED' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' :
                          rpt.status === 'PRINTED' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                          'bg-slate-800 text-slate-400 border border-slate-700'
                        }`}>
                          {rpt.status}
                        </span>
                      </td>
                      <td className="p-3 text-right space-x-1 shrink-0">
                        <button 
                          onClick={() => setPrintModalReport(rpt)}
                          className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-300 rounded text-[11px] font-sans"
                        >
                          View
                        </button>
                        <button 
                          onClick={() => setExportModalReport(rpt)}
                          className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-emerald-300 rounded text-[11px] font-sans"
                        >
                          Export
                        </button>
                        <button 
                          onClick={() => setPrintModalReport(rpt)}
                          className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-amber-300 rounded text-[11px] font-sans"
                        >
                          Print
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB: SAVED REPORTS */}
      {activeTab === 'saved' && (
        <div className="space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Archive className="w-5 h-5 text-amber-400" />
                <h3 className="text-slate-100 font-bold text-sm uppercase tracking-wider">
                  SAVED REPORT CONFIGURATIONS & SCHEDULES
                </h3>
              </div>
              <AnalyticsDisclaimer label="SIMULATED SAVED RECONFIGS" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SAVED_REPORT_TEMPLATES.map((tmpl) => (
                <div key={tmpl.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200 text-sm">{tmpl.title}</span>
                    <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 text-[10px] font-mono rounded">
                      {tmpl.frequency}
                    </span>
                  </div>
                  <p className="text-slate-400 text-xs">{tmpl.description}</p>
                  <div className="text-[11px] text-slate-500 font-mono pt-2 border-t border-slate-800/80 flex items-center justify-between">
                    <span>Filters: {tmpl.filtersSummary}</span>
                    <button 
                      onClick={() => handleGenerateReport(tmpl.title)}
                      className="px-2.5 py-1 bg-cyan-600 hover:bg-cyan-500 text-white rounded text-xs font-bold font-sans"
                    >
                      Run Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB: REPORT BUILDER */}
      {activeTab === 'builder' && (
        <div className="space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Sliders className="w-5 h-5 text-cyan-400" />
                <h3 className="text-slate-100 font-bold text-sm uppercase tracking-wider">
                  CUSTOM DATE RANGE REPORT BUILDER
                </h3>
              </div>
              <AnalyticsDisclaimer label="SIMULATED BUILDER" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs font-mono">
              <div>
                <label className="text-slate-400 uppercase block mb-1">Report Type</label>
                <select
                  value={builderReportType}
                  onChange={(e) => setBuilderReportType(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-slate-200 p-2.5 rounded-lg"
                >
                  <option>Sterilization Operations Summary</option>
                  <option>Biological Indicator Quality Log</option>
                  <option>Chemical Indicator Pass Audit</option>
                  <option>Equipment Telemetry & Maintenance</option>
                  <option>Inventory Stock & FEFO Expiry</option>
                  <option>Staff Competency & Shift Roster</option>
                  <option>Full Lifecycle Traceability Audit</option>
                </select>
              </div>

              <div>
                <label className="text-slate-400 uppercase block mb-1">Date From</label>
                <input
                  type="date"
                  value={builderDateFrom}
                  onChange={(e) => setBuilderDateFrom(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-slate-200 p-2.5 rounded-lg"
                />
              </div>

              <div>
                <label className="text-slate-400 uppercase block mb-1">Date To</label>
                <input
                  type="date"
                  value={builderDateTo}
                  onChange={(e) => setBuilderDateTo(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-slate-200 p-2.5 rounded-lg"
                />
              </div>

              <div>
                <label className="text-slate-400 uppercase block mb-1">Department</label>
                <select
                  value={builderDepartment}
                  onChange={(e) => setBuilderDepartment(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-slate-200 p-2.5 rounded-lg"
                >
                  <option>Operating Theatre</option>
                  <option>Emergency</option>
                  <option>ICU</option>
                  <option>Orthopedics</option>
                  <option>All Departments</option>
                </select>
              </div>
            </div>

            {/* CHECKBOXES */}
            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-slate-300">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={includeAuditTrail} onChange={(e) => setIncludeAuditTrail(e.target.checked)} className="rounded accent-cyan-500" />
                <span>Include Audit Trail</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={includeTraceability} onChange={(e) => setIncludeTraceability(e.target.checked)} className="rounded accent-cyan-500" />
                <span>Include Traceability</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={includeExceptions} onChange={(e) => setIncludeExceptions(e.target.checked)} className="rounded accent-cyan-500" />
                <span>Include Exceptions</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={includeQA} onChange={(e) => setIncludeQA(e.target.checked)} className="rounded accent-cyan-500" />
                <span>Include QA Verification</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={includeCharts} onChange={(e) => setIncludeCharts(e.target.checked)} className="rounded accent-cyan-500" />
                <span>Include Charts</span>
              </label>
            </div>

            <button
              onClick={() => handleGenerateReport()}
              disabled={isGenerating}
              className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition"
            >
              <Sparkles className="w-4 h-4" />
              {isGenerating ? 'GENERATING REPORT...' : 'GENERATE REPORT'}
            </button>
          </div>

          {/* REPORT PREVIEW CARD IF GENERATED */}
          {generatedReportPreview && (
            <div className="bg-slate-900 border border-cyan-500/40 p-6 rounded-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h4 className="text-cyan-400 font-bold text-sm uppercase">REPORT PREVIEW — {generatedReportPreview.id}</h4>
                <div className="flex items-center gap-2">
                  <button onClick={() => setPrintModalReport(generatedReportPreview)} className="px-3 py-1.5 bg-slate-800 text-cyan-300 rounded text-xs">Print</button>
                  <button onClick={() => setExportModalReport(generatedReportPreview)} className="px-3 py-1.5 bg-slate-800 text-emerald-300 rounded text-xs">Export</button>
                </div>
              </div>
              <p className="text-slate-300 text-xs leading-relaxed">{generatedReportPreview.summary}</p>
            </div>
          )}
        </div>
      )}

      {/* TAB: AUDIT REPORT */}
      {activeTab === 'audit' && (
        <div className="space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-slate-100 font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-emerald-400" />
                CSSD SYSTEM AUDIT TRAIL REPORT
              </h3>
              <AnalyticsDisclaimer label="DEMO AUDIT LOGS" />
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-800">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-950 text-slate-400 font-mono text-[11px] border-b border-slate-800 uppercase">
                  <tr>
                    <th className="p-3">Timestamp</th>
                    <th className="p-3">Operator</th>
                    <th className="p-3">Module</th>
                    <th className="p-3">Action</th>
                    <th className="p-3">Reference</th>
                    <th className="p-3">Status Change</th>
                    <th className="p-3">QA Authentication</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 font-mono text-xs">
                  {MOCK_AUDIT_LOGS.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-800/50">
                      <td className="p-3 text-slate-400">{log.timestamp}</td>
                      <td className="p-3 text-slate-200">{log.operator}</td>
                      <td className="p-3 text-cyan-400">{log.module}</td>
                      <td className="p-3 font-bold text-emerald-400">{log.action}</td>
                      <td className="p-3 text-cyan-300">{log.reference}</td>
                      <td className="p-3 text-slate-300">
                        {log.previousStatus} → <span className="text-emerald-400 font-bold">{log.newStatus}</span>
                      </td>
                      <td className="p-3 text-amber-300">{log.qaAuthentication}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB: EXCEPTIONS REPORT */}
      {activeTab === 'exceptions' && (
        <div className="space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-slate-100 font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-rose-400" />
                EXCEPTION & NON-CONFORMITY REPORT
              </h3>
              <AnalyticsDisclaimer label="DEMO EXCEPTIONS" />
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-800">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-950 text-slate-400 font-mono text-[11px] border-b border-slate-800 uppercase">
                  <tr>
                    <th className="p-3">Reference</th>
                    <th className="p-3">Date</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Severity</th>
                    <th className="p-3">Department</th>
                    <th className="p-3">Owner</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 font-mono text-xs">
                  {MOCK_EXCEPTION_LOGS.map((exc) => (
                    <tr key={exc.id} className="hover:bg-slate-800/50">
                      <td className="p-3 text-rose-400 font-bold">{exc.reference}</td>
                      <td className="p-3 text-slate-400">{exc.date}</td>
                      <td className="p-3 text-slate-200">{exc.category}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          exc.severity === 'CRITICAL' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        }`}>
                          {exc.severity}
                        </span>
                      </td>
                      <td className="p-3 text-slate-300">{exc.department}</td>
                      <td className="p-3 text-slate-400">{exc.owner}</td>
                      <td className="p-3 text-emerald-400 font-bold">{exc.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB: QUARANTINE REPORT */}
      {activeTab === 'quarantine' && (
        <div className="space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-slate-100 font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                <Lock className="w-5 h-5 text-amber-400" />
                QUARANTINE & HOLD REPORT (4 Active Holds)
              </h3>
              <AnalyticsDisclaimer label="DEMO QUARANTINE DATA" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MOCK_QUARANTINE_RECORDS.map((q) => (
                <div key={q.id} className="bg-slate-950 p-4 rounded-xl border border-amber-500/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-amber-400 text-sm">{q.reference}</span>
                    <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 text-[10px] font-mono rounded">
                      {q.reason}
                    </span>
                  </div>
                  <div className="text-xs font-mono text-slate-300 space-y-1">
                    <div>Load: <span className="text-cyan-300">{q.loadId}</span> • Package: <span className="text-purple-300">{q.packageId}</span></div>
                    <div>Created: {q.created} • Owner: {q.owner}</div>
                    <div className="text-amber-300 pt-1 font-sans">{q.qaAction}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB: REPORT ALERTS */}
      {activeTab === 'alerts' && (
        <div className="space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-slate-100 font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-rose-400" />
                REPORTING ALERT CENTER ({alertsList.length} Active Alerts)
              </h3>
              <AnalyticsDisclaimer label="DEMO ALERTS" />
            </div>

            <div className="space-y-3">
              {alertsList.map((alt) => (
                <div key={alt.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                        alt.priority === 'CRITICAL' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' :
                        alt.priority === 'HIGH' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                        'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                      }`}>
                        {alt.priority}
                      </span>
                      <h4 className="text-slate-200 font-bold text-xs uppercase">{alt.title}</h4>
                      <span className="text-slate-500 text-[10px] font-mono">{alt.timestamp}</span>
                    </div>
                    <p className="text-slate-400 text-xs">{alt.actionRequired}</p>
                    <span className="text-[10px] font-mono text-cyan-400">Report: {alt.reportId} • Module: {alt.relatedModule}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 8. PRINT & EXPORT MODALS */}
      {printModalReport && (
        <PrintPreviewModal
          report={printModalReport}
          onClose={() => setPrintModalReport(null)}
          onPrint={() => {
            window.print();
            setPrintModalReport(null);
          }}
        />
      )}

      {exportModalReport && (
        <ReportExportModal
          report={exportModalReport}
          onClose={() => setExportModalReport(null)}
        />
      )}

      {/* FOOTER DISCLAIMER & ATTRIBUTION MARK */}
      <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-xs font-mono">
        <div>
          CSSD Connect Platform • Reports & Analytics Workstation Terminal #04
        </div>
        <CreatorMark />
      </div>
    </div>
  );
};
