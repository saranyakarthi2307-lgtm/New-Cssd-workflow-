import { 
  ReportItem, 
  SavedReportConfig, 
  AuditLogEntry, 
  ExceptionLogEntry, 
  QuarantineRecord, 
  ReportAlert 
} from './types';

export const INITIAL_REPORTS_LIBRARY: ReportItem[] = [
  {
    id: 'RPT-2026-0810-001',
    name: 'Daily CSSD Sterilization & Operations Summary',
    category: 'Operations',
    subcategory: 'Sterilization',
    dateRange: '08/10/2026 - Today',
    generatedBy: 'EMP-8042 (Specialist)',
    generatedDate: '08/10/2026 06:30 AM',
    status: 'READY',
    summary: 'Comprehensive record of 126 loads processed across Steam, ETO, and Plasma units with 121 PASS cycles.',
    recordCount: 126,
    department: 'All',
    process: 'All'
  },
  {
    id: 'RPT-2026-0810-002',
    name: 'BI Quality Assurance & Incubation Monitoring Report',
    category: 'Quality',
    subcategory: 'Biological Indicators',
    dateRange: '08/01/2026 - 08/10/2026',
    generatedBy: 'QA-9011 (QA Auditor)',
    generatedDate: '08/10/2026 07:15 AM',
    status: 'READY',
    summary: '148 BI tests recorded with 141 confirmed negative (PASS), 0 positive, 2 indeterminate, and 1 active quarantine.',
    recordCount: 148,
    department: 'Quality',
    process: 'Steam'
  },
  {
    id: 'RPT-2026-0810-003',
    name: 'Equipment Maintenance & Calibration Telemetry Report',
    category: 'Assets',
    subcategory: 'Equipment',
    dateRange: '08/01/2026 - 08/10/2026',
    generatedBy: 'EMP-8042 (Specialist)',
    generatedDate: '08/10/2026 08:00 AM',
    status: 'READY',
    summary: 'Telemetric analysis across 12 CSSD units showing 8 operational, 2 maintenance due, and 1 calibration due.',
    recordCount: 86,
    department: 'CSSD Main',
    equipmentId: 'AUT-01'
  },
  {
    id: 'RPT-2026-0809-004',
    name: 'Chemical Indicator Verification & Pass Rate Analysis',
    category: 'Quality',
    subcategory: 'Chemical Indicators',
    dateRange: '08/01/2026 - 08/09/2026',
    generatedBy: 'QA-9011 (QA Auditor)',
    generatedDate: '08/09/2026 05:45 PM',
    status: 'EXPORTED',
    summary: '312 CI tests logged. 294 PASS, 8 FAIL, 10 Pending review across Type 1, 4, 5, and 6 indicators.',
    recordCount: 312,
    department: 'All',
    process: 'Steam'
  },
  {
    id: 'RPT-2026-0808-005',
    name: 'CSSD Inventory FEFO & Stock Expiry Report',
    category: 'Assets',
    subcategory: 'Inventory',
    dateRange: '08/08/2026',
    generatedBy: 'EMP-8042 (Specialist)',
    generatedDate: '08/08/2026 02:00 PM',
    status: 'PRINTED',
    summary: '1,842 total SKUs audited. 8 low stock alerts triggered, 12 sets expiring within 30 days, 4 in quarantine.',
    recordCount: 1842,
    department: 'Sterile Storage'
  },
  {
    id: 'RPT-2026-0807-006',
    name: 'Full Lifecycle Traceability Audit Report',
    category: 'Traceability',
    subcategory: 'Lifecycle',
    dateRange: '07/10/2026 - 08/07/2026',
    generatedBy: 'EMP-8042 (Specialist)',
    generatedDate: '08/07/2026 11:30 AM',
    status: 'READY',
    summary: '98% complete lifecycle chain audit with 1,240 package dispatches tracked from receiving to dispatch.',
    recordCount: 1240,
    department: 'Operating Theatre'
  },
  {
    id: 'RPT-2026-0805-007',
    name: 'Staff Competency & Shift Coverage Audit',
    category: 'Administration',
    subcategory: 'Staff',
    dateRange: '08/01/2026 - 08/05/2026',
    generatedBy: 'EMP-8042 (Specialist)',
    generatedDate: '08/05/2026 09:10 AM',
    status: 'ARCHIVED',
    summary: 'Workforce evaluation across 32 technicians. 92% training completion rate, 5 training renewals due.',
    recordCount: 32,
    department: 'Administration'
  }
];

export const SAVED_REPORT_TEMPLATES: SavedReportConfig[] = [
  {
    id: 'SAVED-001',
    title: 'Daily CSSD Operations',
    category: 'Operations',
    description: 'Daily summary of receiving, cleaning, packaging, sterilization, and dispatch activities.',
    frequency: 'Daily',
    lastRun: '08/10/2026 06:00 AM',
    createdByName: 'EMP-8042',
    filtersSummary: 'All Departments • All Processes • Last 24 Hours'
  },
  {
    id: 'SAVED-002',
    title: 'Weekly Sterilization Summary',
    category: 'Operations',
    description: 'Weekly breakdown of steam, ETO, and plasma load pass rates, cycle durations, and exceptions.',
    frequency: 'Weekly',
    lastRun: '08/04/2026 08:00 AM',
    createdByName: 'QA-9011',
    filtersSummary: 'Sterilization Department • Steam/ETO/Plasma • Last 7 Days'
  },
  {
    id: 'SAVED-003',
    title: 'Monthly QA Summary',
    category: 'Quality',
    description: 'Monthly quality review covering QA releases, holds, non-conformities, and open CAPA items.',
    frequency: 'Monthly',
    lastRun: '08/01/2026 09:00 AM',
    createdByName: 'QA-9011',
    filtersSummary: 'Quality Department • All Exception Types • Last 30 Days'
  },
  {
    id: 'SAVED-004',
    title: 'BI Monitoring Report',
    category: 'Quality',
    description: 'Detailed log of all biological indicator incubations, reader results, lot numbers, and controls.',
    frequency: 'Daily',
    lastRun: '08/10/2026 07:00 AM',
    createdByName: 'EMP-8042',
    filtersSummary: 'Quality Department • BI Tests • Active Lots'
  },
  {
    id: 'SAVED-005',
    title: 'CI Monitoring Report',
    category: 'Quality',
    description: 'Chemical indicator verification logs across Types 1, 4, 5, and 6 with failure root causes.',
    frequency: 'Daily',
    lastRun: '08/10/2026 06:30 AM',
    createdByName: 'EMP-8042',
    filtersSummary: 'Quality Department • CI Types 1-6 • Active Shifts'
  },
  {
    id: 'SAVED-006',
    title: 'Equipment Maintenance',
    category: 'Assets',
    description: 'Autoclave, washer-disinfector, sealer, and ETO telemetry, Bowie-Dick tests, and service schedules.',
    frequency: 'Weekly',
    lastRun: '08/08/2026 10:00 AM',
    createdByName: 'EMP-8042',
    filtersSummary: 'Assets Department • All 12 Equipment Units'
  },
  {
    id: 'SAVED-007',
    title: 'Inventory Stock Report',
    category: 'Assets',
    description: 'Current stock levels, sterile set availability, low stock items, and upcoming expiration alerts.',
    frequency: 'On Demand',
    lastRun: '08/09/2026 04:15 PM',
    createdByName: 'EMP-8042',
    filtersSummary: 'Sterile Storage • All 1,842 SKUs'
  },
  {
    id: 'SAVED-008',
    title: 'Staff Competency Report',
    category: 'Administration',
    description: 'Technician authorization levels, shift coverage, ISO compliance certifications, and training dates.',
    frequency: 'Monthly',
    lastRun: '08/01/2026 11:00 AM',
    createdByName: 'EMP-8042',
    filtersSummary: 'Administration • 32 Staff Members'
  },
  {
    id: 'SAVED-009',
    title: 'Traceability Audit',
    category: 'Traceability',
    description: 'Chain of custody verification connecting tray IDs, load batch numbers, operator IDs, and dispatch logs.',
    frequency: 'Weekly',
    lastRun: '08/07/2026 01:30 PM',
    createdByName: 'QA-9011',
    filtersSummary: 'Traceability • Full 8-Stage Lifecycle'
  },
  {
    id: 'SAVED-010',
    title: 'Quarantine Report',
    category: 'Quality',
    description: 'Active quarantine holds, package integrity breaches, positive BI holds, and release decisions.',
    frequency: 'On Demand',
    lastRun: '08/10/2026 08:20 AM',
    createdByName: 'QA-9011',
    filtersSummary: 'Quarantine Zone • Active Holds (4)'
  }
];

export const MOCK_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'AUD-901',
    timestamp: '10:18 AM',
    userId: 'EMP-8042',
    operator: 'EMP-8042 (Sterilization Specialist)',
    module: 'Biological Indicators',
    action: 'BI TEST STARTED',
    reference: 'BI-TEST-2026-0810-0012',
    previousStatus: 'PENDING INCUBATION',
    newStatus: 'IN INCUBATION',
    reason: 'Standard 24-hr rapid BI incubation initiated for Autoclave 01.',
    qaAuthentication: 'QA-9011 VERIFIED'
  },
  {
    id: 'AUD-902',
    timestamp: '10:20 AM',
    userId: 'EMP-8042',
    operator: 'EMP-8042 (Sterilization Specialist)',
    module: 'Chemical Indicators',
    action: 'CI TEST VERIFIED',
    reference: 'CI-2026-0810-001',
    previousStatus: 'AWAITING READ',
    newStatus: 'PASS',
    reason: 'Type 5 Integrator passed color transition criteria in Load ST-2026-0810-002.',
    qaAuthentication: 'AUTO-APPROVED'
  },
  {
    id: 'AUD-903',
    timestamp: '11:40 AM',
    userId: 'QA-9011',
    operator: 'QA-9011 (QA Supervisor)',
    module: 'Quality Assurance',
    action: 'QA REVIEW',
    reference: 'ST-2026-0809-004',
    previousStatus: 'HOLD',
    newStatus: 'RELEASED',
    reason: 'Secondary BI confirmation verified negative. Load released for dispatch.',
    qaAuthentication: 'QA-9011 BIOMETRIC PASS'
  },
  {
    id: 'AUD-904',
    timestamp: '11:55 AM',
    userId: 'EMP-8042',
    operator: 'EMP-8042 (Sterilization Specialist)',
    module: 'Reports',
    action: 'REPORT GENERATED',
    reference: 'RPT-2026-0810-001',
    previousStatus: 'DRAFT',
    newStatus: 'READY',
    reason: 'Generated Daily CSSD Sterilization & Operations Summary.',
    qaAuthentication: 'SYSTEM LOGGED'
  },
  {
    id: 'AUD-905',
    timestamp: '12:10 PM',
    userId: 'EMP-8042',
    operator: 'EMP-8042 (Sterilization Specialist)',
    module: 'Equipment',
    action: 'MAINTENANCE FLAGGED',
    reference: 'AUT-02',
    previousStatus: 'Operational',
    newStatus: 'Maintenance Due',
    reason: 'Scheduled 500-cycle gasket inspection threshold reached.',
    qaAuthentication: 'SYSTEM TELEMETRY'
  }
];

export const MOCK_EXCEPTION_LOGS: ExceptionLogEntry[] = [
  {
    id: 'EXC-101',
    reference: 'EXC-2026-0810-01',
    date: '08/10/2026 09:15 AM',
    category: 'CI Failure',
    severity: 'MAJOR',
    department: 'Operating Theatre',
    owner: 'EMP-8042',
    status: 'INVESTIGATING',
    capaId: 'CAPA-2026-042',
    notes: 'Type 4 indicator failed to completely turn black in back corner of Load ST-2026-0810-001.'
  },
  {
    id: 'EXC-102',
    reference: 'EXC-2026-0809-04',
    date: '08/09/2026 03:40 PM',
    category: 'Wet Pack',
    severity: 'MAJOR',
    department: 'Orthopaedics',
    owner: 'Tech DEC-3029',
    status: 'CAPA PENDING',
    capaId: 'CAPA-2026-039',
    notes: 'Moisture droplets detected inside container PKG-2026-5158 post-autoclave cooling.'
  },
  {
    id: 'EXC-103',
    reference: 'EXC-2026-0808-02',
    date: '08/08/2026 11:20 AM',
    category: 'Package Integrity',
    severity: 'CRITICAL',
    department: 'Emergency',
    owner: 'QA-9011',
    status: 'RESOLVED',
    capaId: 'CAPA-2026-035',
    notes: 'Pouch seal width fell below 6mm on Sealer HS-01. Recalibrated sealer and repacked items.'
  },
  {
    id: 'EXC-104',
    reference: 'EXC-2026-0807-08',
    date: '08/07/2026 04:00 PM',
    category: 'Equipment Breakdown',
    severity: 'CRITICAL',
    department: 'Sterilization',
    owner: 'Maint-Tech 44',
    status: 'RESOLVED',
    notes: 'ETO-01 vacuum pump failure during aeration cycle. Load safely transferred following purge.'
  }
];

export const MOCK_QUARANTINE_RECORDS: QuarantineRecord[] = [
  {
    id: 'QRN-001',
    reference: 'QRN-2026-0810-A',
    loadId: 'ST-2026-0810-001',
    packageId: 'PKG-2026-9041',
    reason: 'CI-related',
    created: '08/10/2026 09:20 AM',
    owner: 'QA-9011',
    currentStatus: 'UNDER QA REVIEW',
    qaAction: 'Awaiting secondary chemical indicator re-evaluation and chamber temperature map review.'
  },
  {
    id: 'QRN-002',
    reference: 'QRN-2026-0809-B',
    loadId: 'ST-2026-0809-004',
    packageId: 'PKG-2026-5158',
    reason: 'Package Integrity',
    created: '08/09/2026 04:00 PM',
    owner: 'EMP-8042',
    currentStatus: 'RE-STERILIZE',
    qaAction: 'Wet pack confirmed. Container sent to Assembly for repackaging and re-autoclaving.'
  },
  {
    id: 'QRN-003',
    reference: 'QRN-2026-0809-C',
    loadId: 'ETO-2026-0809-001',
    packageId: 'PKG-ETO-1022',
    reason: 'BI-related',
    created: '08/09/2026 01:15 PM',
    owner: 'QA-9011',
    currentStatus: 'QUARANTINED',
    qaAction: 'Rapid BI reader indeterminate at 12hr check. Aeration extended pending 24hr final read.'
  },
  {
    id: 'QRN-004',
    reference: 'QRN-2026-0808-D',
    loadId: 'PLS-2026-0808-002',
    packageId: 'PKG-PLS-4001',
    reason: 'Equipment / Process',
    created: '08/08/2026 10:45 AM',
    owner: 'QA-9011',
    currentStatus: 'QUARANTINED',
    qaAction: 'Plasma generator voltage dip flagged during sterilize phase. Engineering review required.'
  }
];

export const MOCK_REPORT_ALERTS: ReportAlert[] = [
  {
    id: 'ALT-801',
    title: 'QA REPORT READY',
    priority: 'INFO',
    timestamp: '11:40 AM',
    reportId: 'RPT-2026-0810-002',
    relatedModule: 'Biological Indicators',
    actionRequired: 'Review BI batch incubation results for Load ST-2026-0809-004.',
    status: 'NEW'
  },
  {
    id: 'ALT-802',
    title: 'BI REPORT REQUIRES REVIEW',
    priority: 'HIGH',
    timestamp: '11:15 AM',
    reportId: 'RPT-2026-0810-002',
    relatedModule: 'Biological Indicators',
    actionRequired: 'Indeterminate BI result logged for ETO Chamber 01. Verify control vial.',
    status: 'NEW'
  },
  {
    id: 'ALT-803',
    title: 'CI FAILURE REPORT UPDATED',
    priority: 'CRITICAL',
    timestamp: '10:20 AM',
    reportId: 'RPT-2026-0809-004',
    relatedModule: 'Chemical Indicators',
    actionRequired: 'Type 4 Failure logged in Load ST-2026-0810-001. Load quarantined.',
    status: 'ACKNOWLEDGED'
  },
  {
    id: 'ALT-804',
    title: 'EQUIPMENT MAINTENANCE REPORT UPDATED',
    priority: 'MEDIUM',
    timestamp: '09:00 AM',
    reportId: 'RPT-2026-0810-003',
    relatedModule: 'Equipment',
    actionRequired: 'Autoclave AUT-02 reached maintenance threshold. Schedule door gasket replacement.',
    status: 'ACKNOWLEDGED'
  },
  {
    id: 'ALT-805',
    title: 'INVENTORY LOW STOCK REPORT UPDATED',
    priority: 'MEDIUM',
    timestamp: '08:30 AM',
    reportId: 'RPT-2026-0808-005',
    relatedModule: 'Inventory',
    actionRequired: 'Type 5 Integrator strips low stock (14 remaining). Reorder required.',
    status: 'NEW'
  },
  {
    id: 'ALT-806',
    title: 'TRACEABILITY EXCEPTION DETECTED',
    priority: 'CRITICAL',
    timestamp: '08:00 AM',
    reportId: 'RPT-2026-0807-006',
    relatedModule: 'Traceability',
    actionRequired: 'Incomplete lifecycle chain identified for Package PKG-2026-9041.',
    status: 'ACKNOWLEDGED'
  },
  {
    id: 'ALT-807',
    title: 'STAFF COMPETENCY REPORT UPDATED',
    priority: 'INFO',
    timestamp: '07:30 AM',
    reportId: 'RPT-2026-0805-007',
    relatedModule: 'Staff',
    actionRequired: '5 technician certifications expiring within 14 days.',
    status: 'NEW'
  },
  {
    id: 'ALT-808',
    title: 'QUARANTINE REPORT UPDATED',
    priority: 'HIGH',
    timestamp: '07:00 AM',
    reportId: 'RPT-2026-0810-010',
    relatedModule: 'Quality',
    actionRequired: '4 items currently held in Quarantine Zone #2.',
    status: 'ACKNOWLEDGED'
  }
];
