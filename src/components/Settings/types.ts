export type SettingsCategory =
  | 'General Settings'
  | 'CSSD Configuration'
  | 'Workflow Configuration'
  | 'User Management'
  | 'Roles & Permissions'
  | 'Security'
  | 'Authentication'
  | 'Notifications'
  | 'Barcode / QR'
  | 'Traceability'
  | 'Sterilization Configuration'
  | 'BI / CI Configuration'
  | 'Equipment Integration'
  | 'Inventory Configuration'
  | 'Reports & Export'
  | 'Archive & Retention'
  | 'Audit Log'
  | 'Data Management'
  | 'System Diagnostics'
  | 'About CSSD Connect';

export interface AdminUser {
  id: string;
  employeeId: string;
  name: string;
  role: string;
  department: string;
  status: 'ACTIVE' | 'INACTIVE' | 'LOCKED' | 'PENDING';
  lastLogin: string;
  authorizationLevel: string;
  email?: string;
  phone?: string;
}

export interface RolePermissionMatrixItem {
  module: string;
  view: boolean;
  create: boolean;
  edit: boolean;
  approve: boolean;
  exportPerm: boolean;
  admin: boolean;
}

export interface WorkflowStageConfig {
  id: string;
  stageName: string;
  mandatoryFields: boolean;
  requiredVerification: boolean;
  approvalRequirement: boolean;
  exceptionHandling: boolean;
  holdWorkflow: boolean;
  qaReleaseRequirement: boolean;
  auditEventGeneration: boolean;
  isCritical: boolean;
}

export interface EquipmentIntegrationConfig {
  id: string;
  code: string;
  name: string;
  type: string;
  status: 'CONNECTED — SIMULATION' | 'MAINTENANCE' | 'NOT CONNECTED';
  ipAddress: string;
  lastTelemetry: string;
  protocol: string;
}

export interface DiagnosticItem {
  id: string;
  name: string;
  status: 'ONLINE' | 'SIMULATED' | 'NOT CONNECTED' | 'WARNING' | 'ERROR';
  latency: string;
  details: string;
  lastChecked: string;
}

export interface ChangeControlRecord {
  id: string;
  changedField: string;
  previousValue: string;
  newValue: string;
  reason: string;
  changedBy: string;
  dateTime: string;
  status: 'APPROVED' | 'PENDING' | 'REJECTED';
  approver: string;
  auditRef: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  module: string;
  details: string;
  ipAddress: string;
  severity: 'INFO' | 'WARNING' | 'CRITICAL';
}

export interface SettingAlert {
  id: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  title: string;
  timestamp: string;
  relatedModule: string;
  actionText: string;
  details: string;
}
