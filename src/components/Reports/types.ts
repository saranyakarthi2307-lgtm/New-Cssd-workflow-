import { User } from '../../types';

export type ReportModuleTab = 
  | 'overview' 
  | 'operations' 
  | 'sterilization' 
  | 'indicators' 
  | 'equipment' 
  | 'inventory' 
  | 'quality' 
  | 'quarantine' 
  | 'staff' 
  | 'traceability' 
  | 'library' 
  | 'saved' 
  | 'builder' 
  | 'audit' 
  | 'exceptions' 
  | 'alerts' 
  | 'export';

export type ReportCategory = 'Operations' | 'Quality' | 'Assets' | 'Administration' | 'Traceability';

export type ReportStatus = 
  | 'DRAFT' 
  | 'GENERATING' 
  | 'READY' 
  | 'VIEWED' 
  | 'EXPORTED' 
  | 'PRINTED' 
  | 'ARCHIVED' 
  | 'ERROR' 
  | 'DATA NOT AVAILABLE';

export interface ReportItem {
  id: string;
  name: string;
  category: ReportCategory;
  subcategory: string;
  dateRange: string;
  generatedBy: string;
  generatedDate: string;
  status: ReportStatus;
  summary: string;
  recordCount: number;
  department?: string;
  process?: string;
  equipmentId?: string;
  operatorId?: string;
}

export interface SavedReportConfig {
  id: string;
  title: string;
  category: ReportCategory;
  description: string;
  frequency: 'Daily' | 'Weekly' | 'Monthly' | 'On Demand';
  lastRun: string;
  createdByName: string;
  filtersSummary: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  userId: string;
  operator: string;
  module: string;
  action: string;
  reference: string;
  previousStatus: string;
  newStatus: string;
  reason: string;
  qaAuthentication: string;
}

export interface ExceptionLogEntry {
  id: string;
  reference: string;
  date: string;
  category: 'BI Positive' | 'BI Indeterminate' | 'CI Failure' | 'Wet Pack' | 'Package Integrity' | 'Equipment Breakdown' | 'Documentation Error' | 'Traceability Gap' | 'Transport Compromise';
  severity: 'CRITICAL' | 'MAJOR' | 'MINOR';
  department: string;
  owner: string;
  status: 'OPEN' | 'INVESTIGATING' | 'CAPA PENDING' | 'RESOLVED';
  capaId?: string;
  notes: string;
}

export interface QuarantineRecord {
  id: string;
  reference: string;
  loadId: string;
  packageId: string;
  reason: 'BI-related' | 'CI-related' | 'Package Integrity' | 'Equipment / Process';
  created: string;
  owner: string;
  currentStatus: 'QUARANTINED' | 'UNDER QA REVIEW' | 'RE-STERILIZE' | 'RELEASED';
  qaAction: string;
}

export interface ReportAlert {
  id: string;
  title: string;
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'INFO';
  timestamp: string;
  reportId: string;
  relatedModule: string;
  actionRequired: string;
  status: 'NEW' | 'ACKNOWLEDGED' | 'RESOLVED';
}
