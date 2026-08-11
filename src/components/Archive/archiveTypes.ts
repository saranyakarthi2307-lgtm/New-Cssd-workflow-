import { User } from '../../types';

export type ArchiveRecordType = 
  | 'Steam Sterilization'
  | 'ETO Sterilization'
  | 'Plasma / Low-Temperature'
  | 'Chemical Indicator'
  | 'Biological Indicator'
  | 'Traceability Chain'
  | 'Receiving Record'
  | 'Decontamination Record'
  | 'Packaging Record'
  | 'Storage Record'
  | 'Dispatch Record'
  | 'Inventory History'
  | 'Equipment Record'
  | 'Staff & Audit'
  | 'Report Record';

export type ArchiveStatus = 
  | 'PENDING ARCHIVE'
  | 'ARCHIVING'
  | 'ARCHIVED'
  | 'VERIFIED'
  | 'READ ONLY'
  | 'RETENTION ACTIVE'
  | 'REVIEW DUE'
  | 'QUALITY HOLD'
  | 'LEGAL HOLD'
  | 'RESTORE REQUESTED'
  | 'RESTORED COPY CREATED'
  | 'RETENTION COMPLETE'
  | 'PENDING DISPOSAL REVIEW'
  | 'DISPOSED';

export type AccessLevel = 'Standard' | 'Restricted' | 'QA Only' | 'Administrator Only';

export interface TraceabilityStep {
  stage: string;
  referenceId: string;
  timestamp: string;
  operator: string;
  details: string;
  status: 'Completed' | 'Verified' | 'Archived' | 'Released';
}

export interface ArchiveRecord {
  id: string; // e.g. ARC-2026-000184
  originalId: string; // e.g. ST-2026-0809-004
  recordType: ArchiveRecordType;
  title: string;
  category: string;
  sourceModule: string;
  
  // Specific reference identifiers for search
  receivingRef?: string;
  trayId?: string;
  packageId?: string;
  loadId?: string;
  etoLoadId?: string;
  plasmaLoadId?: string;
  biTestId?: string;
  biLot?: string;
  ciTestId?: string;
  ciLot?: string;
  dispatchId?: string;
  reportId?: string;
  equipmentId?: string;
  employeeId?: string;
  department?: string;

  // Dates & Operators
  createdDate: string;
  archivedDate: string;
  archivedBy: string; // e.g. EMP-8042
  archivedByName: string;
  
  // Statuses
  originalStatus: string; // e.g. RELEASED, PASSED
  archiveStatus: ArchiveStatus;
  retentionStatus: 'ACTIVE' | 'REVIEW DUE' | 'COMPLETE' | 'EXPIRED' | 'HOLD';
  retentionCategory: string;
  retentionReviewDate: string;
  
  // Security & Integrity
  accessLevel: AccessLevel;
  integrityVerified: boolean;
  hashSignature: string;
  hasQualityHold: boolean;
  holdReason?: string;
  holdTimestamp?: string;
  holdBy?: string;
  
  // Summary & Details
  summary: string;
  packageCount?: number;
  parameters?: Record<string, string>;
  
  // Full Traceability Links
  traceabilityChain?: TraceabilityStep[];
  
  // Audit Events
  auditHistory: {
    timestamp: string;
    operator: string;
    action: string;
    details: string;
    hash?: string;
  }[];
}

export interface RetentionReviewItem {
  id: string;
  archiveId: string;
  recordType: ArchiveRecordType;
  title: string;
  archivedDate: string;
  currentStatus: ArchiveStatus;
  reviewDueDate: string;
  department: string;
  owner: string;
  accessLevel: AccessLevel;
  recommendation: string;
}

export interface QualityHoldItem {
  id: string;
  archiveId: string;
  recordType: ArchiveRecordType;
  originalId: string;
  reason: 'Quality Investigation' | 'CAPA' | 'Non-Conformity' | 'Sterilization Failure Investigation' | 'Positive BI' | 'Failed CI' | 'Equipment Investigation' | 'Regulatory Review' | 'Internal Audit';
  placedBy: string;
  placedDate: string;
  status: 'LEGAL / QUALITY HOLD';
  investigationRef?: string;
  notes: string;
}

export interface RestoreRequest {
  id: string;
  archiveId: string;
  originalId: string;
  recordType: ArchiveRecordType;
  requestedBy: string;
  requestedDate: string;
  reason: string;
  approvalStatus: 'PENDING' | 'QA APPROVED' | 'ADMIN APPROVED' | 'REJECTED';
  approvedBy?: string;
  approvalDate?: string;
  newCopyId?: string;
}

export interface ArchiveAlert {
  id: string;
  type: 'RETENTION REVIEW DUE' | 'RECORD HOLD ACTIVE' | 'DISPOSAL REVIEW REQUIRED' | 'ARCHIVE INTEGRITY CHECK REQUIRED' | 'UNAUTHORIZED ACCESS ATTEMPT' | 'RESTORE REQUEST PENDING' | 'MISSING SOURCE RECORD' | 'BROKEN TRACEABILITY LINK';
  priority: 'HIGH' | 'MEDIUM' | 'LOW' | 'CRITICAL';
  timestamp: string;
  archiveId: string;
  relatedRecord: string;
  message: string;
  actionRequired: string;
}

export interface ArchiveAuditEntry {
  id: string;
  timestamp: string;
  userId: string;
  operator: string;
  action: string;
  archiveId: string;
  originalRecordId: string;
  previousStatus: string;
  newStatus: string;
  reason: string;
  authorization: string;
  reference: string;
}
