import {
  AdminUser,
  RolePermissionMatrixItem,
  WorkflowStageConfig,
  EquipmentIntegrationConfig,
  DiagnosticItem,
  ChangeControlRecord,
  AuditLogEntry,
  SettingAlert
} from './types';

export const INITIAL_GENERAL_SETTINGS = {
  appName: 'CSSD Connect',
  organization: 'Demo Hospital / CSSD',
  department: 'Central Sterile Services Department',
  timeZone: 'Asia / Kolkata',
  dateFormat: 'DD/MM/YYYY',
  timeFormat: '24 Hour',
  language: 'English',
  secondaryLanguage: 'Tamil',
  sessionTimeout: '30 Minutes',
  autoSave: true,
  demoMode: true,
  showSimulationNotices: true,
};

export const INITIAL_CSSD_CONFIG = {
  departmentName: 'Central Sterile Services Department (CSSD)',
  morningShift: '06:00 - 14:00',
  eveningShift: '14:00 - 22:00',
  nightShift: '22:00 - 06:00',
  departmentCode: 'CSSD',
  facilityCode: 'DEMO-CSSD-01',
  processes: {
    steam: true,
    eto: true,
    plasma: true,
    other: true,
  },
  allowSopOverrides: true,
};

export const INITIAL_WORKFLOW_STAGES: WorkflowStageConfig[] = [
  { id: 'wf-1', stageName: 'Receiving', mandatoryFields: true, requiredVerification: true, approvalRequirement: false, exceptionHandling: true, holdWorkflow: true, qaReleaseRequirement: false, auditEventGeneration: true, isCritical: false },
  { id: 'wf-2', stageName: 'Cleaning / Decontamination', mandatoryFields: true, requiredVerification: true, approvalRequirement: true, exceptionHandling: true, holdWorkflow: true, qaReleaseRequirement: false, auditEventGeneration: true, isCritical: true },
  { id: 'wf-3', stageName: 'Inspection & Assembly', mandatoryFields: true, requiredVerification: true, approvalRequirement: false, exceptionHandling: true, holdWorkflow: true, qaReleaseRequirement: false, auditEventGeneration: true, isCritical: true },
  { id: 'wf-4', stageName: 'Packaging', mandatoryFields: true, requiredVerification: true, approvalRequirement: false, exceptionHandling: true, holdWorkflow: true, qaReleaseRequirement: false, auditEventGeneration: true, isCritical: false },
  { id: 'wf-5', stageName: 'Sterilization', mandatoryFields: true, requiredVerification: true, approvalRequirement: true, exceptionHandling: true, holdWorkflow: true, qaReleaseRequirement: true, auditEventGeneration: true, isCritical: true },
  { id: 'wf-6', stageName: 'Release / QA', mandatoryFields: true, requiredVerification: true, approvalRequirement: true, exceptionHandling: true, holdWorkflow: true, qaReleaseRequirement: true, auditEventGeneration: true, isCritical: true },
  { id: 'wf-7', stageName: 'Storage', mandatoryFields: true, requiredVerification: false, approvalRequirement: false, exceptionHandling: true, holdWorkflow: true, qaReleaseRequirement: false, auditEventGeneration: true, isCritical: false },
  { id: 'wf-8', stageName: 'Issue / Dispatch', mandatoryFields: true, requiredVerification: true, approvalRequirement: false, exceptionHandling: true, holdWorkflow: true, qaReleaseRequirement: true, auditEventGeneration: true, isCritical: true },
  { id: 'wf-9', stageName: 'Traceability', mandatoryFields: true, requiredVerification: true, approvalRequirement: false, exceptionHandling: true, holdWorkflow: false, qaReleaseRequirement: false, auditEventGeneration: true, isCritical: true },
];

export const INITIAL_USERS: AdminUser[] = [
  { id: 'usr-1', employeeId: 'EMP-8042', name: 'Dr. Rajesh Kumar', role: 'Sterilization Specialist', department: 'CSSD', status: 'ACTIVE', lastLogin: '2026-08-10 05:01 AM', authorizationLevel: 'Level 3 — Specialist', email: 'rajesh.k@demohospital.org', phone: '+91 98765 43210' },
  { id: 'usr-2', employeeId: 'EMP-9011', name: 'Anitha Sundaram', role: 'Quality Officer', department: 'CSSD QA', status: 'ACTIVE', lastLogin: '2026-08-10 04:45 AM', authorizationLevel: 'Level 4 — Auditor', email: 'anitha.s@demohospital.org', phone: '+91 98765 43211' },
  { id: 'usr-3', employeeId: 'EMP-3029', name: 'Karthik Subramanian', role: 'Decontamination Technician', department: 'CSSD', status: 'ACTIVE', lastLogin: '2026-08-10 03:12 AM', authorizationLevel: 'Level 2 — Technician', email: 'karthik.s@demohospital.org', phone: '+91 98765 43212' },
  { id: 'usr-4', employeeId: 'EMP-1002', name: 'Sister Priya Raman', role: 'CSSD Manager', department: 'CSSD Admin', status: 'ACTIVE', lastLogin: '2026-08-09 09:30 PM', authorizationLevel: 'Level 5 — Administrator', email: 'priya.r@demohospital.org', phone: '+91 98765 43213' },
  { id: 'usr-5', employeeId: 'EMP-4018', name: 'Manoj Kumar', role: 'Packaging Technician', department: 'CSSD', status: 'ACTIVE', lastLogin: '2026-08-10 02:20 AM', authorizationLevel: 'Level 2 — Technician', email: 'manoj.k@demohospital.org', phone: '+91 98765 43214' },
  { id: 'usr-6', employeeId: 'EMP-5501', name: 'Suresh Babu', role: 'Inventory Officer', department: 'CSSD Supply', status: 'ACTIVE', lastLogin: '2026-08-09 06:15 PM', authorizationLevel: 'Level 3 — Specialist', email: 'suresh.b@demohospital.org', phone: '+91 98765 43215' },
  { id: 'usr-7', employeeId: 'EMP-7712', name: 'Deepa Venkatesh', role: 'CSSD Technician', department: 'CSSD', status: 'ACTIVE', lastLogin: '2026-08-08 11:10 AM', authorizationLevel: 'Level 2 — Technician', email: 'deepa.v@demohospital.org', phone: '+91 98765 43216' },
  { id: 'usr-8', employeeId: 'EMP-0099', name: 'Rohan Sharma', role: 'CSSD Administrator', department: 'IT / CSSD', status: 'ACTIVE', lastLogin: '2026-08-10 04:55 AM', authorizationLevel: 'Level 5 — SysAdmin', email: 'rohan.s@demohospital.org', phone: '+91 98765 43217' },
  { id: 'usr-9', employeeId: 'EMP-2204', name: 'Meenakshi N.', role: 'Auditor', department: 'Clinical Quality', status: 'INACTIVE', lastLogin: '2026-07-22 02:00 PM', authorizationLevel: 'Level 4 — Auditor', email: 'meenakshi.n@demohospital.org', phone: '+91 98765 43218' },
  { id: 'usr-10', employeeId: 'EMP-6110', name: 'Vijay Anand', role: 'Decontamination Technician', department: 'CSSD', status: 'INACTIVE', lastLogin: '2026-07-15 10:00 AM', authorizationLevel: 'Level 2 — Technician', email: 'vijay.a@demohospital.org', phone: '+91 98765 43219' },
  { id: 'usr-11', employeeId: 'EMP-9901', name: 'Ganesh Moorthy', role: 'CSSD Technician', department: 'CSSD', status: 'LOCKED', lastLogin: '2026-08-05 08:20 AM', authorizationLevel: 'Level 1 — Read Only', email: 'ganesh.m@demohospital.org', phone: '+91 98765 43220' },
  { id: 'usr-12', employeeId: 'EMP-1209', name: 'Nandhini Devi', role: 'Quality Officer', department: 'CSSD QA', status: 'PENDING', lastLogin: 'Never', authorizationLevel: 'Level 3 — Pending Approval', email: 'nandhini.d@demohospital.org', phone: '+91 98765 43221' },
];

export const INITIAL_ROLE_MATRIX: RolePermissionMatrixItem[] = [
  { module: 'Dashboard', view: true, create: true, edit: true, approve: true, exportPerm: true, admin: true },
  { module: 'Receiving', view: true, create: true, edit: true, approve: false, exportPerm: true, admin: false },
  { module: 'Cleaning / Decontamination', view: true, create: true, edit: true, approve: true, exportPerm: true, admin: false },
  { module: 'Inspection & Assembly', view: true, create: true, edit: true, approve: false, exportPerm: true, admin: false },
  { module: 'Packaging', view: true, create: true, edit: true, approve: false, exportPerm: true, admin: false },
  { module: 'Sterilization', view: true, create: true, edit: true, approve: true, exportPerm: true, admin: false },
  { module: 'ETO Sterilization', view: true, create: true, edit: true, approve: true, exportPerm: true, admin: false },
  { module: 'Plasma / Low-Temperature', view: true, create: true, edit: true, approve: true, exportPerm: true, admin: false },
  { module: 'Storage', view: true, create: true, edit: true, approve: false, exportPerm: true, admin: false },
  { module: 'Issue / Dispatch', view: true, create: true, edit: true, approve: true, exportPerm: true, admin: false },
  { module: 'Traceability', view: true, create: true, edit: true, approve: true, exportPerm: true, admin: false },
  { module: 'Inventory', view: true, create: true, edit: true, approve: true, exportPerm: true, admin: false },
  { module: 'Equipment', view: true, create: true, edit: true, approve: true, exportPerm: true, admin: false },
  { module: 'Chemical Indicators', view: true, create: true, edit: true, approve: true, exportPerm: true, admin: false },
  { module: 'Biological Indicators', view: true, create: true, edit: true, approve: true, exportPerm: true, admin: false },
  { module: 'Staff', view: true, create: false, edit: false, approve: false, exportPerm: true, admin: false },
  { module: 'Reports', view: true, create: true, edit: false, approve: true, exportPerm: true, admin: false },
  { module: 'Archive', view: true, create: false, edit: false, approve: true, exportPerm: true, admin: false },
  { module: 'Settings', view: true, create: true, edit: true, approve: true, exportPerm: true, admin: true },
];

export const INITIAL_EQUIPMENT_INTEGRATIONS: EquipmentIntegrationConfig[] = [
  { id: 'eq-1', code: 'AUT-01', name: 'Steam Sterilizer Unit #1 (Getinge)', type: 'Steam Autoclave', status: 'CONNECTED — SIMULATION', ipAddress: '192.168.10.101', lastTelemetry: 'Just now (134°C, 2.1 bar)', protocol: 'HL7 / Modbus TCP' },
  { id: 'eq-2', code: 'ETO-01', name: 'ETO Sterilizer Chamber #1 (3M Steri-Vac)', type: 'ETO Sterilizer', status: 'CONNECTED — SIMULATION', ipAddress: '192.168.10.105', lastTelemetry: '2 mins ago (55°C, 37% RH)', protocol: 'Serial / Ethernet' },
  { id: 'eq-3', code: 'PL-01', name: 'Hydrogen Peroxide Low-Temp Sterilizer (Vapro)', type: 'Plasma Sterilizer', status: 'CONNECTED — SIMULATION', ipAddress: '192.168.10.108', lastTelemetry: '1 min ago (Vacuum cycle)', protocol: 'TCP/IP Gateway' },
  { id: 'eq-4', code: 'WD-01', name: 'Steelco Washer Disinfector #1', type: 'Washer Disinfector', status: 'CONNECTED — SIMULATION', ipAddress: '192.168.10.112', lastTelemetry: 'Just now (Thermal 93°C)', protocol: 'OPC UA' },
  { id: 'eq-5', code: 'BI-02', name: '3M Attest Auto-reader incubator #2', type: 'BI Reader / Incubator', status: 'CONNECTED — SIMULATION', ipAddress: '192.168.10.120', lastTelemetry: '30s ago (60°C Incubation)', protocol: 'USB Serial Proxy' },
];

export const INITIAL_DIAGNOSTICS: DiagnosticItem[] = [
  { id: 'diag-1', name: 'Application Core Engine', status: 'ONLINE', latency: '12 ms', details: 'Vite React Runtime active on port 3000', lastChecked: '05:03:00' },
  { id: 'diag-2', name: 'State / Local DB Storage', status: 'ONLINE', latency: '4 ms', details: 'Client state synchronized & verified', lastChecked: '05:03:00' },
  { id: 'diag-3', name: 'Authentication Service', status: 'SIMULATED', latency: '18 ms', details: 'Simulated MFA and Role Authorization', lastChecked: '05:03:00' },
  { id: 'diag-4', name: 'Audit Trail Service', status: 'ONLINE', latency: '8 ms', details: 'Logging all configuration and workflow actions', lastChecked: '05:03:00' },
  { id: 'diag-5', name: 'Barcode / QR Engine', status: 'SIMULATED', latency: '15 ms', details: 'GS1-128 and 2D Matrix simulation ready', lastChecked: '05:03:00' },
  { id: 'diag-6', name: 'Notification Service', status: 'SIMULATED', latency: '22 ms', details: 'In-App, Email, and Hospital routing simulated', lastChecked: '05:03:00' },
  { id: 'diag-7', name: 'Reporting Engine', status: 'ONLINE', latency: '14 ms', details: 'PDF / CSV / Excel export generator active', lastChecked: '05:03:00' },
  { id: 'diag-8', name: 'Traceability Linkage Engine', status: 'ONLINE', latency: '9 ms', details: 'Lifecycle graph linkage 100% connected', lastChecked: '05:03:00' },
  { id: 'diag-9', name: 'Equipment Integration Gateway', status: 'SIMULATED', latency: '35 ms', details: '5 Telemetry endpoints connected in simulation mode', lastChecked: '05:03:00' },
];

export const INITIAL_CHANGE_CONTROL: ChangeControlRecord[] = [
  {
    id: 'CHG-2026-0810-004',
    changedField: 'BI Result Workflow Approval',
    previousValue: 'Manual QA Review Optional',
    newValue: 'QA Review Mandatory for Release',
    reason: 'Workflow configuration update for mandatory compliance',
    changedBy: 'EMP-9011 (Anitha Sundaram - Quality Officer)',
    dateTime: '2026-08-10 04:30 AM',
    status: 'APPROVED',
    approver: 'EMP-1002 (Sister Priya Raman)',
    auditRef: 'AUD-804911'
  },
  {
    id: 'CHG-2026-0809-002',
    changedField: 'Session Timeout Duration',
    previousValue: '60 Minutes',
    newValue: '30 Minutes',
    reason: 'Hospital IT Security Policy compliance hardening',
    changedBy: 'EMP-0099 (Rohan Sharma - SysAdmin)',
    dateTime: '2026-08-09 08:15 PM',
    status: 'APPROVED',
    approver: 'EMP-1002 (Sister Priya Raman)',
    auditRef: 'AUD-804820'
  },
  {
    id: 'CHG-2026-0808-001',
    changedField: 'Secondary Language Support',
    previousValue: 'Disabled',
    newValue: 'Tamil Enabled',
    reason: 'Regional CSSD staff language accessibility',
    changedBy: 'EMP-1002 (Sister Priya Raman)',
    dateTime: '2026-08-08 11:00 AM',
    status: 'APPROVED',
    approver: 'EMP-0099 (Rohan Sharma)',
    auditRef: 'AUD-804705'
  }
];

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  { id: 'aud-101', timestamp: '2026-08-10 05:01 AM', user: 'EMP-8042 (Specialist)', action: 'LOGIN', module: 'Authentication', details: 'User logged into Station Terminal #04', ipAddress: '10.20.4.104', severity: 'INFO' },
  { id: 'aud-102', timestamp: '2026-08-10 04:45 AM', user: 'EMP-9011 (Quality)', action: 'APPROVAL', module: 'Biological Indicators', details: 'Approved Steam BI Lot #ATT-2026-90', ipAddress: '10.20.4.112', severity: 'INFO' },
  { id: 'aud-103', timestamp: '2026-08-10 04:30 AM', user: 'EMP-9011 (Quality)', action: 'CONFIGURATION CHANGE', module: 'Workflow Configuration', details: 'Updated BI QA Release rule from Optional to Mandatory', ipAddress: '10.20.4.112', severity: 'WARNING' },
  { id: 'aud-104', timestamp: '2026-08-10 03:15 AM', user: 'EMP-3029 (Decon)', action: 'EDIT', module: 'Cleaning / Decontamination', details: 'Updated Washer WD-01 cycle temperature parameters', ipAddress: '10.20.4.108', severity: 'INFO' },
  { id: 'aud-105', timestamp: '2026-08-10 02:20 AM', user: 'EMP-4018 (Packaging)', action: 'HOLD', module: 'Packaging', details: 'Placed Tray TRAY-ORTH-201 on Hold — Wet pack suspicion', ipAddress: '10.20.4.115', severity: 'WARNING' },
];

export const INITIAL_SETTINGS_ALERTS: SettingAlert[] = [
  { id: 'alt-1', priority: 'HIGH', title: 'Pending Configuration Approval', timestamp: '10 mins ago', relatedModule: 'Workflow Configuration', actionText: 'Review Change', details: 'Change CHG-2026-0810-005 requires dual-signoff from CSSD Manager' },
  { id: 'alt-2', priority: 'MEDIUM', title: 'User Authorization Expiring', timestamp: '1 hour ago', relatedModule: 'User Management', actionText: 'Extend Access', details: 'Employee EMP-7712 annual competency sign-off due in 5 days' },
  { id: 'alt-3', priority: 'HIGH', title: 'Security Review Due', timestamp: '08:00 AM', relatedModule: 'Security', actionText: 'Start Review', details: 'Bi-annual hospital IT security audit scheduled for August 2026' },
  { id: 'alt-4', priority: 'MEDIUM', title: 'Workflow Configuration Changed', timestamp: '2 hours ago', relatedModule: 'Workflow Configuration', actionText: 'View Audit', details: 'Mandatory BI QA release rule activated by Quality Officer' },
  { id: 'alt-5', priority: 'LOW', title: 'Equipment Integration Offline Alert', timestamp: '3 hours ago', relatedModule: 'Equipment Integration', actionText: 'Check Gateway', details: 'Washer WD-02 heartbeat ping delayed by 12 seconds (Reconnected)' },
  { id: 'alt-6', priority: 'LOW', title: 'Backup Verification Due', timestamp: '1 day ago', relatedModule: 'Data Management', actionText: 'Verify Backup', details: 'Simulated database archive snapshot schedule due for verification' },
];
