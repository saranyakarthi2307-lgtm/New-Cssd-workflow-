import React, { useState } from 'react';
import { 
  Users, 
  UserCheck, 
  UserPlus, 
  ShieldAlert, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Clock, 
  Search, 
  Filter, 
  Calendar, 
  Award, 
  FileText, 
  QrCode, 
  Building2, 
  ArrowLeft, 
  ShieldCheck, 
  Briefcase, 
  Key, 
  Activity, 
  ChevronRight, 
  Download, 
  Printer, 
  RefreshCw, 
  BookOpen, 
  ClipboardCheck, 
  Lock, 
  UserX, 
  Layers, 
  Eye, 
  Plus, 
  Edit3,
  X
} from 'lucide-react';
import { User } from '../../types';
import { CreatorMark } from '../Common/CreatorMark';

interface StaffModuleProps {
  user: User;
  onBackToDashboard: () => void;
  onNavigateToTraceability?: (referenceId?: string) => void;
}

export type StaffTab = 
  | 'directory' 
  | 'attendance' 
  | 'shifts' 
  | 'training' 
  | 'competency' 
  | 'authorization' 
  | 'alerts' 
  | 'audit' 
  | 'analytics';

export interface StaffMember {
  id: string;
  employeeId: string;
  name: string;
  role: string;
  department: string;
  shift: 'Morning (06:00 - 14:00)' | 'Evening (14:00 - 22:00)' | 'Night (22:00 - 06:00)';
  status: 'ACTIVE' | 'ON DUTY' | 'OFF DUTY' | 'ON LEAVE' | 'TRAINING' | 'RESTRICTED' | 'SUSPENDED' | 'INACTIVE';
  competencyStatus: 'CURRENT' | 'DUE SOON' | 'EXPIRED' | 'REASSESSMENT REQUIRED' | 'PENDING ASSESSMENT';
  authorizationStatus: 'AUTHORIZED' | 'RESTRICTED' | 'EXPIRING SOON' | 'EXPIRED' | 'QA AUTHORIZED';
  trainingStatus: 'CURRENT' | 'DUE SOON' | 'OVERDUE' | 'PENDING';
  joinDate: string;
  supervisor: string;
  contact: string;
  accessLevel: string;
  lastCheckIn?: string;
  lastCheckOut?: string;
  station: string;
  barcode: string;
  activities: { timestamp: string; action: string; referenceId: string; module: string }[];
  authorizations: { name: string; status: 'AUTHORIZED' | 'RESTRICTED' | 'EXPIRING SOON' | 'EXPIRED'; expiryDate: string }[];
}

export const StaffModule: React.FC<StaffModuleProps> = ({
  user,
  onBackToDashboard,
  onNavigateToTraceability
}) => {
  const [activeTab, setActiveTab] = useState<StaffTab>('directory');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDepartment, setFilterDepartment] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [filterCompetency, setFilterCompetency] = useState<string>('All');
  const [filterAuthorization, setFilterAuthorization] = useState<string>('All');

  // Selected staff profile drawer/modal
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);

  // Modals state
  const [showAddStaffModal, setShowAddStaffModal] = useState(false);
  const [showAttendanceModal, setShowAttendanceModal] = useState(false);
  const [showTrainingModal, setShowTrainingModal] = useState(false);
  const [showCompetencyModal, setShowCompetencyModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showHandoverModal, setShowHandoverModal] = useState(false);
  const [showScanModal, setShowScanModal] = useState(false);

  // Form states for modals
  const [newStaffForm, setNewStaffForm] = useState({
    employeeId: `EMP-${Math.floor(1000 + Math.random() * 9000)}`,
    name: '',
    role: 'Sterilization Technician',
    department: 'Sterilization',
    shift: 'Morning (06:00 - 14:00)' as StaffMember['shift'],
    supervisor: 'CSSD Supervisor EMP-9001',
    accessLevel: 'Sterilization Operations'
  });

  const [attendanceForm, setAttendanceForm] = useState({
    employeeId: 'EMP-8042',
    action: 'CHECK_IN' as 'CHECK_IN' | 'CHECK_OUT',
    department: 'Sterilization',
    notes: 'Standard shift check-in verified at station Terminal #04'
  });

  const [trainingForm, setTrainingForm] = useState({
    employeeId: 'EMP-8042',
    category: 'Steam Sterilization & Quality Assurance',
    trainer: 'Lead Educator EMP-9001',
    completionDate: '2026-08-10',
    expiryDate: '2027-08-10',
    certRef: 'CERT-2026-8802'
  });

  const [competencyForm, setCompetencyForm] = useState({
    employeeId: 'EMP-8042',
    category: 'Steam Sterilizer Operation & Load Verification',
    assessor: 'QA Auditor EMP-9011',
    score: '98%',
    status: 'COMPETENT' as 'COMPETENT' | 'REQUIRES SUPERVISION' | 'REASSESSMENT REQUIRED' | 'EXPIRED',
    nextReviewDate: '2027-02-10'
  });

  const [authForm, setAuthForm] = useState({
    employeeId: 'EMP-8042',
    processName: 'Steam Autoclave & PCD Clearance',
    grantedBy: 'QA Supervisor EMP-9001',
    expiryDate: '2027-08-10',
    status: 'AUTHORIZED' as 'AUTHORIZED' | 'RESTRICTED' | 'EXPIRING SOON' | 'EXPIRED'
  });

  const [handoverForm, setHandoverForm] = useState({
    outgoingSupervisor: 'CSSD Supervisor EMP-9001',
    incomingSupervisor: 'Evening Lead EMP-9015',
    pendingLoads: 'Load ST-2026-0809-004 in cooling cycle',
    equipmentIssues: 'Washer WD-01 daily descaling completed',
    quarantineItems: '1 package on hold in Storage Cabinet B',
    biAlerts: 'BI Lot #2026-B82 active, all morning tests PASS',
    remarks: 'All workstations sanitized and prepped for Evening shift.'
  });

  // Initial 32 Realistic Simulated Staff Records
  const [staffList, setStaffList] = useState<StaffMember[]>([
    {
      id: 'staff-1',
      employeeId: 'EMP-8042',
      name: 'Sterilization Specialist',
      role: 'Sterilization Technician',
      department: 'Sterilization',
      shift: 'Morning (06:00 - 14:00)',
      status: 'ON DUTY',
      competencyStatus: 'CURRENT',
      authorizationStatus: 'AUTHORIZED',
      trainingStatus: 'CURRENT',
      joinDate: '2024-06-01',
      supervisor: 'CSSD Supervisor EMP-9001',
      contact: 'Ext 8042 (Restricted)',
      accessLevel: 'Sterilization Operations',
      lastCheckIn: '05:54 AM',
      station: 'Terminal #04',
      barcode: 'EMP-BC-8042',
      activities: [
        { timestamp: '05:54 AM', action: 'ATTENDANCE CHECK-IN', referenceId: 'ATT-2026-0810-01', module: 'Staff' },
        { timestamp: '08:10 AM', action: 'EQUIPMENT VERIFICATION', referenceId: 'AUT-01', module: 'Equipment' },
        { timestamp: '10:18 AM', action: 'BI TEST STARTED', referenceId: 'BI-TEST-2026-0810-0012', module: 'Biological Indicators' },
        { timestamp: '12:15 PM', action: 'PACKAGING VERIFICATION', referenceId: 'PKG-2026-5158', module: 'Packaging' }
      ],
      authorizations: [
        { name: 'Steam Sterilizer Operation', status: 'AUTHORIZED', expiryDate: '2027-06-01' },
        { name: 'Heat Sealer Validation', status: 'AUTHORIZED', expiryDate: '2027-05-15' },
        { name: 'BI Reader Interpretation', status: 'AUTHORIZED', expiryDate: '2027-04-10' },
        { name: 'ETO Sterilization Workflow', status: 'RESTRICTED', expiryDate: 'N/A' }
      ]
    },
    {
      id: 'staff-2',
      employeeId: 'EMP-3029',
      name: 'Decontamination Specialist',
      role: 'Decontamination Technician',
      department: 'Cleaning / Decontamination',
      shift: 'Morning (06:00 - 14:00)',
      status: 'ON DUTY',
      competencyStatus: 'CURRENT',
      authorizationStatus: 'AUTHORIZED',
      trainingStatus: 'CURRENT',
      joinDate: '2023-11-15',
      supervisor: 'CSSD Supervisor EMP-9001',
      contact: 'Ext 3029 (Restricted)',
      accessLevel: 'Decon Station Level 2',
      lastCheckIn: '05:58 AM',
      station: 'Decon Basin #02',
      barcode: 'EMP-BC-3029',
      activities: [
        { timestamp: '05:58 AM', action: 'ATTENDANCE CHECK-IN', referenceId: 'ATT-2026-0810-02', module: 'Staff' },
        { timestamp: '07:30 AM', action: 'WASHER DISINFECTOR START', referenceId: 'WD-02', module: 'Decontamination' }
      ],
      authorizations: [
        { name: 'Washer Disinfector WD-02', status: 'AUTHORIZED', expiryDate: '2027-01-20' },
        { name: 'Ultrasonic Cleaner Protocol', status: 'AUTHORIZED', expiryDate: '2026-11-30' }
      ]
    },
    {
      id: 'staff-3',
      employeeId: 'EMP-9011',
      name: 'Quality Officer',
      role: 'QA Officer',
      department: 'Quality Assurance',
      shift: 'Morning (06:00 - 14:00)',
      status: 'ON DUTY',
      competencyStatus: 'CURRENT',
      authorizationStatus: 'QA AUTHORIZED',
      trainingStatus: 'CURRENT',
      joinDate: '2022-03-10',
      supervisor: 'CSSD Manager EMP-9000',
      contact: 'Ext 9011 (Restricted)',
      accessLevel: 'QA Release Authority',
      lastCheckIn: '06:02 AM',
      station: 'QA Lab Station #01',
      barcode: 'EMP-BC-9011',
      activities: [
        { timestamp: '06:02 AM', action: 'ATTENDANCE CHECK-IN', referenceId: 'ATT-2026-0810-03', module: 'Staff' },
        { timestamp: '11:40 AM', action: 'QA REVIEW & RELEASE', referenceId: 'REL-2026-0809-004', module: 'Traceability' }
      ],
      authorizations: [
        { name: 'Sterilization Load Release Authority', status: 'AUTHORIZED', expiryDate: '2027-09-01' },
        { name: 'Quarantine Lift Override', status: 'AUTHORIZED', expiryDate: '2027-09-01' }
      ]
    },
    {
      id: 'staff-4',
      employeeId: 'EMP-2025',
      name: 'Packaging Technician',
      role: 'Packaging Technician',
      department: 'Packaging',
      shift: 'Evening (14:00 - 22:00)',
      status: 'OFF DUTY',
      competencyStatus: 'DUE SOON',
      authorizationStatus: 'AUTHORIZED',
      trainingStatus: 'DUE SOON',
      joinDate: '2024-01-10',
      supervisor: 'CSSD Supervisor EMP-9001',
      contact: 'Ext 2025 (Restricted)',
      accessLevel: 'Assembly & Sealing Station',
      station: 'Packing Bench #03',
      barcode: 'EMP-BC-2025',
      activities: [
        { timestamp: 'Yesterday', action: 'TRAY WRAPPING', referenceId: 'PKG-2026-5150', module: 'Packaging' }
      ],
      authorizations: [
        { name: 'Heat Sealer Operation', status: 'EXPIRING SOON', expiryDate: '2026-08-18' }
      ]
    },
    {
      id: 'staff-5',
      employeeId: 'EMP-2041',
      name: 'Inspection Tech',
      role: 'Inspection / Assembly Technician',
      department: 'Inspection & Assembly',
      shift: 'Morning (06:00 - 14:00)',
      status: 'RESTRICTED',
      competencyStatus: 'REASSESSMENT REQUIRED',
      authorizationStatus: 'RESTRICTED',
      trainingStatus: 'OVERDUE',
      joinDate: '2025-02-01',
      supervisor: 'CSSD Supervisor EMP-9001',
      contact: 'Ext 2041 (Restricted)',
      accessLevel: 'Under Supervision',
      station: 'Magnification Bench #01',
      barcode: 'EMP-BC-2041',
      activities: [],
      authorizations: [
        { name: 'Microscope Inspection', status: 'RESTRICTED', expiryDate: '2026-07-30' }
      ]
    },
    {
      id: 'staff-6',
      employeeId: 'EMP-1002',
      name: 'Receiving Specialist',
      role: 'Receiving Technician',
      department: 'Receiving',
      shift: 'Morning (06:00 - 14:00)',
      status: 'ON DUTY',
      competencyStatus: 'CURRENT',
      authorizationStatus: 'AUTHORIZED',
      trainingStatus: 'CURRENT',
      joinDate: '2023-08-12',
      supervisor: 'CSSD Supervisor EMP-9001',
      contact: 'Ext 1002 (Restricted)',
      accessLevel: 'Soiled Intake Bay',
      lastCheckIn: '06:00 AM',
      station: 'Intake Bay #01',
      barcode: 'EMP-BC-1002',
      activities: [
        { timestamp: '06:10 AM', action: 'DECONTAMINATION INTAKE', referenceId: 'RCV-2026-9041', module: 'Receiving' }
      ],
      authorizations: [
        { name: 'Soiled Instrument Intake', status: 'AUTHORIZED', expiryDate: '2027-03-15' }
      ]
    },
    {
      id: 'staff-7',
      employeeId: 'EMP-4008',
      name: 'ETO Specialist',
      role: 'ETO Authorized Personnel',
      department: 'ETO',
      shift: 'Morning (06:00 - 14:00)',
      status: 'ON DUTY',
      competencyStatus: 'CURRENT',
      authorizationStatus: 'AUTHORIZED',
      trainingStatus: 'CURRENT',
      joinDate: '2021-05-18',
      supervisor: 'CSSD Supervisor EMP-9001',
      contact: 'Ext 4008 (Restricted)',
      accessLevel: 'Hazmat / ETO Bay Sealed',
      lastCheckIn: '06:12 AM',
      station: 'ETO Control Station',
      barcode: 'EMP-BC-4008',
      activities: [
        { timestamp: '07:00 AM', action: 'ETO AERATION VERIFICATION', referenceId: 'ETO-2026-0809-01', module: 'ETO Sterilization' }
      ],
      authorizations: [
        { name: 'Ethylene Oxide Safety & Abatement', status: 'AUTHORIZED', expiryDate: '2027-05-01' }
      ]
    },
    {
      id: 'staff-8',
      employeeId: 'EMP-5012',
      name: 'Plasma Tech',
      role: 'Low-Temperature Sterilization Personnel',
      department: 'Plasma / Low-Temperature',
      shift: 'Morning (06:00 - 14:00)',
      status: 'ON DUTY',
      competencyStatus: 'CURRENT',
      authorizationStatus: 'AUTHORIZED',
      trainingStatus: 'CURRENT',
      joinDate: '2023-04-10',
      supervisor: 'CSSD Supervisor EMP-9001',
      contact: 'Ext 5012 (Restricted)',
      accessLevel: 'Vaporized H2O2 Station',
      lastCheckIn: '06:05 AM',
      station: 'Plasma Unit #01',
      barcode: 'EMP-BC-5012',
      activities: [
        { timestamp: '08:45 AM', action: 'H2O2 CASSETTE LOAD', referenceId: 'PL-2026-0810-001', module: 'Plasma Sterilization' }
      ],
      authorizations: [
        { name: 'Hydrogen Peroxide Sterrad Cycle', status: 'AUTHORIZED', expiryDate: '2027-04-01' }
      ]
    },
    {
      id: 'staff-9',
      employeeId: 'EMP-6005',
      name: 'Storage & Dispatch Specialist',
      role: 'Dispatch Specialist',
      department: 'Issue / Dispatch',
      shift: 'Morning (06:00 - 14:00)',
      status: 'ON DUTY',
      competencyStatus: 'CURRENT',
      authorizationStatus: 'AUTHORIZED',
      trainingStatus: 'CURRENT',
      joinDate: '2022-09-01',
      supervisor: 'CSSD Supervisor EMP-9001',
      contact: 'Ext 6005 (Restricted)',
      accessLevel: 'Sterile Store & OR Pass-thru',
      lastCheckIn: '06:00 AM',
      station: 'Dispatch Window #01',
      barcode: 'EMP-BC-6005',
      activities: [
        { timestamp: '09:15 AM', action: 'OR DISPATCH RELEASE', referenceId: 'DSP-2026-0810-001', module: 'Dispatch' }
      ],
      authorizations: [
        { name: 'Sterile Store Inventory Issuance', status: 'AUTHORIZED', expiryDate: '2027-08-01' }
      ]
    },
    {
      id: 'staff-10',
      employeeId: 'EMP-9001',
      name: 'CSSD Shift Supervisor',
      role: 'CSSD Supervisor',
      department: 'Supervision',
      shift: 'Morning (06:00 - 14:00)',
      status: 'ON DUTY',
      competencyStatus: 'CURRENT',
      authorizationStatus: 'QA AUTHORIZED',
      trainingStatus: 'CURRENT',
      joinDate: '2020-01-15',
      supervisor: 'CSSD Manager EMP-9000',
      contact: 'Ext 9001 (Restricted)',
      accessLevel: 'Full Operational Control',
      lastCheckIn: '05:45 AM',
      station: 'Supervisor Desk Terminal #01',
      barcode: 'EMP-BC-9001',
      activities: [
        { timestamp: '05:45 AM', action: 'SHIFT PROTOCOL SIGN-OFF', referenceId: 'SHF-2026-0810-AM', module: 'Staff' }
      ],
      authorizations: [
        { name: 'Supervisor Override & Authorization', status: 'AUTHORIZED', expiryDate: '2028-01-01' }
      ]
    },
    // Populate remaining to represent 32 staff total
    ...Array.from({ length: 22 }, (_, i) => {
      const idNum = 7000 + i;
      const empId = `EMP-${idNum}`;
      const roles = ['Decontamination Technician', 'Packaging Technician', 'Sterilization Technician', 'Receiving Technician', 'CSSD Administrative Personnel'];
      const depts = ['Cleaning / Decontamination', 'Packaging', 'Sterilization', 'Receiving', 'Administration'];
      const shifts: StaffMember['shift'][] = ['Morning (06:00 - 14:00)', 'Evening (14:00 - 22:00)', 'Night (22:00 - 06:00)'];
      const statuses: StaffMember['status'][] = ['ON DUTY', 'OFF DUTY', 'ON LEAVE', 'ACTIVE', 'OFF DUTY'];
      
      const role = roles[i % roles.length];
      const dept = depts[i % depts.length];
      const shift = shifts[i % shifts.length];
      const status = statuses[i % statuses.length];

      return {
        id: `staff-extra-${i}`,
        employeeId: empId,
        name: `CSSD Operator ${i + 11}`,
        role: role,
        department: dept,
        shift: shift,
        status: status,
        competencyStatus: (i % 7 === 0 ? 'DUE SOON' : i % 11 === 0 ? 'EXPIRED' : 'CURRENT') as StaffMember['competencyStatus'],
        authorizationStatus: (i % 9 === 0 ? 'EXPIRING SOON' : 'AUTHORIZED') as StaffMember['authorizationStatus'],
        trainingStatus: (i % 6 === 0 ? 'DUE SOON' : 'CURRENT') as StaffMember['trainingStatus'],
        joinDate: '2024-03-15',
        supervisor: 'CSSD Supervisor EMP-9001',
        contact: `Ext ${idNum} (Restricted)`,
        accessLevel: `${dept} Standard Access`,
        station: `Station #${(i % 6) + 1}`,
        barcode: `EMP-BC-${idNum}`,
        activities: [],
        authorizations: [
          { name: `${dept} Basic Operations`, status: 'AUTHORIZED', expiryDate: '2027-03-15' }
        ]
      };
    })
  ]);

  // Audit Logs
  const [auditLogs, setAuditLogs] = useState([
    { timestamp: '05:45 AM', user: 'EMP-9001', action: 'SHIFT PROTOCOL AUTHORIZATION', details: 'Morning shift personnel roster verified and operational.' },
    { timestamp: '05:54 AM', user: 'EMP-8042', action: 'ATTENDANCE CHECK-IN', details: 'Sterilization Specialist logged into Terminal #04' },
    { timestamp: '05:58 AM', user: 'EMP-3029', action: 'ATTENDANCE CHECK-IN', details: 'Decontamination Tech logged into Basin #02' },
    { timestamp: '06:02 AM', user: 'EMP-9011', action: 'ATTENDANCE CHECK-IN', details: 'QA Officer authenticated at Lab Station #01' },
    { timestamp: '08:30 AM', user: 'EMP-9001', action: 'TRAINING RECORDED', details: 'EMP-8042 completed Steam Sterilization Refresh (CERT-2026-8802)' },
    { timestamp: '09:15 AM', user: 'EMP-9011', action: 'COMPETENCY VERIFIED', details: 'EMP-3029 passed Washer Disinfector Operation Review (Score 100%)' }
  ]);

  // Handover Logs
  const [handoverLogs, setHandoverLogs] = useState([
    {
      id: 'HO-2026-0809-NIGHT',
      timestamp: '2026-08-10 05:45 AM',
      outgoingSupervisor: 'Night Supervisor EMP-9008',
      incomingSupervisor: 'CSSD Supervisor EMP-9001',
      shift: 'Night → Morning',
      pendingLoads: 'Sterilizer AUT-02 finished night cycle. Biological indicator incubations reading PASS.',
      equipmentIssues: 'Washer WD-01 enzymatic feed refilled.',
      quarantineItems: 'Zero active holds.',
      status: 'HANDOVER COMPLETED'
    }
  ]);

  // Handlers for Add Staff
  const handleAddStaffSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStaffForm.name.trim()) return;

    const newMember: StaffMember = {
      id: `staff-${Date.now()}`,
      employeeId: newStaffForm.employeeId,
      name: newStaffForm.name,
      role: newStaffForm.role,
      department: newStaffForm.department,
      shift: newStaffForm.shift,
      status: 'ACTIVE',
      competencyStatus: 'CURRENT',
      authorizationStatus: 'AUTHORIZED',
      trainingStatus: 'CURRENT',
      joinDate: new Date().toISOString().split('T')[0],
      supervisor: newStaffForm.supervisor,
      contact: 'Restricted Contact',
      accessLevel: newStaffForm.accessLevel,
      station: 'Station #01',
      barcode: `EMP-BC-${newStaffForm.employeeId}`,
      activities: [],
      authorizations: [
        { name: `${newStaffForm.department} Standard Operations`, status: 'AUTHORIZED', expiryDate: '2027-08-10' }
      ]
    };

    setStaffList([newMember, ...staffList]);
    setAuditLogs([
      { timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), user: user.employeeId, action: 'NEW STAFF RECORD CREATED', details: `Added ${newMember.name} (${newMember.employeeId}) in ${newMember.department}` },
      ...auditLogs
    ]);
    setShowAddStaffModal(false);
    setNewStaffForm({
      employeeId: `EMP-${Math.floor(1000 + Math.random() * 9000)}`,
      name: '',
      role: 'Sterilization Technician',
      department: 'Sterilization',
      shift: 'Morning (06:00 - 14:00)',
      supervisor: 'CSSD Supervisor EMP-9001',
      accessLevel: 'Sterilization Operations'
    });
  };

  // Handlers for Attendance
  const handleAttendanceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setStaffList(prev => prev.map(s => {
      if (s.employeeId === attendanceForm.employeeId) {
        return {
          ...s,
          status: attendanceForm.action === 'CHECK_IN' ? 'ON DUTY' : 'OFF DUTY',
          lastCheckIn: attendanceForm.action === 'CHECK_IN' ? timeNow : s.lastCheckIn,
          lastCheckOut: attendanceForm.action === 'CHECK_OUT' ? timeNow : s.lastCheckOut
        };
      }
      return s;
    }));

    setAuditLogs([
      { timestamp: timeNow, user: attendanceForm.employeeId, action: `ATTENDANCE ${attendanceForm.action}`, details: attendanceForm.notes },
      ...auditLogs
    ]);
    setShowAttendanceModal(false);
  };

  // Handlers for Training
  const handleTrainingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setStaffList(prev => prev.map(s => {
      if (s.employeeId === trainingForm.employeeId) {
        return { ...s, trainingStatus: 'CURRENT' };
      }
      return s;
    }));
    setAuditLogs([
      { timestamp: timeNow, user: user.employeeId, action: 'TRAINING RECORDED', details: `${trainingForm.category} for ${trainingForm.employeeId} (Ref: ${trainingForm.certRef})` },
      ...auditLogs
    ]);
    setShowTrainingModal(false);
  };

  // Handlers for Competency
  const handleCompetencySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setStaffList(prev => prev.map(s => {
      if (s.employeeId === competencyForm.employeeId) {
        return { ...s, competencyStatus: competencyForm.status === 'COMPETENT' ? 'CURRENT' : 'REASSESSMENT REQUIRED' };
      }
      return s;
    }));
    setAuditLogs([
      { timestamp: timeNow, user: user.employeeId, action: 'COMPETENCY EVALUATED', details: `${competencyForm.category} - Score: ${competencyForm.score} for ${competencyForm.employeeId}` },
      ...auditLogs
    ]);
    setShowCompetencyModal(false);
  };

  // Handlers for Authorization
  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setStaffList(prev => prev.map(s => {
      if (s.employeeId === authForm.employeeId) {
        return { ...s, authorizationStatus: authForm.status };
      }
      return s;
    }));
    setAuditLogs([
      { timestamp: timeNow, user: user.employeeId, action: 'AUTHORIZATION UPDATED', details: `${authForm.processName} granted to ${authForm.employeeId}` },
      ...auditLogs
    ]);
    setShowAuthModal(false);
  };

  // Handlers for Handover
  const handleHandoverSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newLog = {
      id: `HO-${Date.now()}`,
      timestamp: `${new Date().toISOString().split('T')[0]} ${timeNow}`,
      outgoingSupervisor: handoverForm.outgoingSupervisor,
      incomingSupervisor: handoverForm.incomingSupervisor,
      shift: 'Morning → Evening',
      pendingLoads: handoverForm.pendingLoads,
      equipmentIssues: handoverForm.equipmentIssues,
      quarantineItems: handoverForm.quarantineItems,
      status: 'HANDOVER COMPLETED'
    };
    setHandoverLogs([newLog, ...handoverLogs]);
    setAuditLogs([
      { timestamp: timeNow, user: user.employeeId, action: 'SHIFT HANDOVER COMPLETED', details: `From ${handoverForm.outgoingSupervisor} to ${handoverForm.incomingSupervisor}` },
      ...auditLogs
    ]);
    setShowHandoverModal(false);
  };

  // Filtering Staff
  const filteredStaff = staffList.filter(staff => {
    const matchesSearch = 
      searchQuery === '' ||
      staff.employeeId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      staff.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      staff.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      staff.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      staff.shift.toLowerCase().includes(searchQuery.toLowerCase()) ||
      staff.barcode.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDept = filterDepartment === 'All' || staff.department.toLowerCase() === filterDepartment.toLowerCase();
    const matchesStatus = filterStatus === 'All' || staff.status.toUpperCase() === filterStatus.toUpperCase();
    const matchesComp = filterCompetency === 'All' || staff.competencyStatus.toUpperCase() === filterCompetency.toUpperCase();
    const matchesAuth = filterAuthorization === 'All' || staff.authorizationStatus.toUpperCase() === filterAuthorization.toUpperCase();

    return matchesSearch && matchesDept && matchesStatus && matchesComp && matchesAuth;
  });

  // Role permissions RBAC map template
  const rbacModules = [
    'Dashboard', 'Receiving', 'Decontamination', 'Inspection & Assembly', 
    'Packaging', 'Sterilization', 'ETO Sterilization', 'Plasma / Low-Temp', 
    'Storage', 'Issue / Dispatch', 'Traceability', 'Inventory', 
    'Equipment', 'Chemical Indicators', 'Biological Indicators', 'Staff', 
    'Reports', 'Archive', 'Settings'
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-fade-in">
      
      {/* 1. WORKSTATION PAGE HEADER */}
      <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-3xl shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-teal-400 to-blue-600" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5 flex-wrap">
              <button
                type="button"
                onClick={onBackToDashboard}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold shadow-sm transition-all cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-cyan-400" />
                <span>Dashboard</span>
              </button>

              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-semibold">
                <Users className="w-3.5 h-3.5 text-cyan-400" /> CSSD ADMINISTRATION
              </span>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
                DEMO / FRONTEND SIMULATION
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
              CSSD STAFF & <span className="text-cyan-400">COMPETENCY MANAGEMENT</span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
              Personnel Records, Attendance, Shift Assignment, Training, Competency, Authorization & Workforce Traceability
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-cyan-400">
                <Building2 className="w-4 h-4 text-cyan-400" />
                <span>CSSD PERSONNEL MANAGEMENT WORKSTATION</span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono">
                Terminal: <strong className="text-slate-200">Terminal #04</strong> • Shift: <strong className="text-emerald-400">Morning (06:00 - 14:00)</strong>
              </p>
            </div>

            <div className="h-8 w-px bg-slate-800 hidden sm:block" />

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 flex items-center justify-center font-bold text-sm font-mono">
                EMP
              </div>
              <div>
                <p className="text-xs font-bold text-slate-200">Sterilization Specialist (EMP-8042)</p>
                <p className="text-[11px] text-slate-400 font-mono">ID: EMP-8042 • Sterilization Technician</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. SAFETY & QUALITY NOTICE */}
      <div className="bg-slate-900/90 border border-cyan-500/30 p-4 rounded-2xl flex items-start gap-3 shadow-lg">
        <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs text-slate-300">
          <p className="font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-2">
            <span>STAFF & COMPETENCY QUALITY NOTICE</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-normal">
              FRONTEND SIMULATION DATA
            </span>
          </p>
          <p className="text-slate-300 leading-relaxed text-[11px]">
            All personnel records, attendance entries, training records, competency assessments and authorization statuses shown in this module are simulated frontend data.
          </p>
          <p className="text-slate-400 leading-relaxed text-[11px]">
            Actual staff authorization, competency assessment, training certification, occupational requirements, access privileges and assignment decisions must follow hospital policy, approved CSSD SOPs, HR requirements and applicable regulatory requirements. Do not use simulated competency status as evidence of actual employee qualification.
          </p>
        </div>
      </div>

      {/* 3. DASHBOARD METRICS — 8 COMPACT METRIC CARDS */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
        <div className="p-3.5 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-slate-400 font-mono uppercase block font-medium">Total Staff</span>
          <span className="text-2xl font-extrabold font-mono text-cyan-300 block">32</span>
          <span className="text-[10px] text-slate-500 font-mono">CSSD Personnel</span>
        </div>

        <div className="p-3.5 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-slate-400 font-mono uppercase block font-medium">Present Today</span>
          <span className="text-2xl font-extrabold font-mono text-emerald-400 block">24</span>
          <span className="text-[10px] text-slate-500 font-mono">Current Shift</span>
        </div>

        <div className="p-3.5 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-slate-400 font-mono uppercase block font-medium">On Duty</span>
          <span className="text-2xl font-extrabold font-mono text-slate-100 block">18</span>
          <span className="text-[10px] text-slate-500 font-mono">Active Personnel</span>
        </div>

        <div className="p-3.5 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-slate-400 font-mono uppercase block font-medium">On Leave</span>
          <span className="text-2xl font-extrabold font-mono text-blue-400 block">3</span>
          <span className="text-[10px] text-slate-500 font-mono">Approved Leave</span>
        </div>

        <div className="p-3.5 bg-amber-500/10 border border-amber-500/30 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-amber-400 font-mono uppercase block font-bold">Training Due</span>
          <span className="text-2xl font-extrabold font-mono text-amber-300 block">5</span>
          <span className="text-[10px] text-amber-400/80 font-mono">Action Required</span>
        </div>

        <div className="p-3.5 bg-purple-500/10 border border-purple-500/30 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-purple-400 font-mono uppercase block font-bold">Competency Due</span>
          <span className="text-2xl font-extrabold font-mono text-purple-300 block">4</span>
          <span className="text-[10px] text-purple-400/80 font-mono">Review Required</span>
        </div>

        <div className="p-3.5 bg-indigo-500/10 border border-indigo-500/30 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-indigo-400 font-mono uppercase block font-bold">Auth Expiring</span>
          <span className="text-2xl font-extrabold font-mono text-indigo-300 block">2</span>
          <span className="text-[10px] text-indigo-400/80 font-mono">Within 30 Days</span>
        </div>

        <div className="p-3.5 bg-rose-500/10 border border-rose-500/30 rounded-2xl space-y-1 shadow-lg">
          <span className="text-[10px] text-rose-400 font-mono uppercase block font-bold">Inactive/Susp</span>
          <span className="text-2xl font-extrabold font-mono text-rose-300 block">1</span>
          <span className="text-[10px] text-rose-400/80 font-mono">Restricted Access</span>
        </div>
      </div>

      {/* 4. WORKSTATION WORKFLOW TABS */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-800 scrollbar-thin">
        {[
          { id: 'directory', label: 'Staff Directory', icon: Users },
          { id: 'attendance', label: 'Attendance', icon: Clock },
          { id: 'shifts', label: 'Shifts & Handover', icon: Calendar },
          { id: 'training', label: 'Training & Education', icon: BookOpen },
          { id: 'competency', label: 'Competency Center', icon: Award },
          { id: 'authorization', label: 'Authorizations & RBAC', icon: Key },
          { id: 'alerts', label: 'Quality Alerts', icon: ShieldAlert },
          { id: 'audit', label: 'Traceability & Audit Log', icon: FileText },
          { id: 'analytics', label: 'Workforce Analytics', icon: Activity }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as StaffTab)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                isActive 
                  ? 'bg-cyan-500 text-slate-950 font-extrabold shadow-lg shadow-cyan-500/20' 
                  : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 5. QUICK ACTIONS TOOLBAR */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-lg flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-300 font-mono">
          <Briefcase className="w-4 h-4 text-cyan-400" />
          <span>QUICK ACTIONS</span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setShowAddStaffModal(true)}
            className="px-3.5 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md transition-all cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>+ Add Staff Member</span>
          </button>

          <button
            type="button"
            onClick={() => setShowAttendanceModal(true)}
            className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
            <span>Record Attendance</span>
          </button>

          <button
            type="button"
            onClick={() => setShowHandoverModal(true)}
            className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5 text-cyan-400" />
            <span>Shift Handover</span>
          </button>

          <button
            type="button"
            onClick={() => setShowTrainingModal(true)}
            className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-amber-400" />
            <span>Record Training</span>
          </button>

          <button
            type="button"
            onClick={() => setShowCompetencyModal(true)}
            className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Award className="w-3.5 h-3.5 text-purple-400" />
            <span>Record Competency</span>
          </button>

          <button
            type="button"
            onClick={() => setShowAuthModal(true)}
            className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Key className="w-3.5 h-3.5 text-emerald-400" />
            <span>Grant Authorization</span>
          </button>

          <button
            type="button"
            onClick={() => setShowScanModal(true)}
            className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <QrCode className="w-3.5 h-3.5 text-cyan-400" />
            <span>Scan Staff ID / QR</span>
          </button>

          <button
            type="button"
            onClick={() => alert('Exporting CSSD Staff Report (Simulated PDF/CSV)')}
            className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-slate-400" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* 6. UNIVERSAL STAFF SEARCH & FILTERS */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl space-y-3 shadow-lg">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-300 font-mono">
          <Search className="w-4 h-4 text-cyan-400" />
          <span>UNIVERSAL STAFF SEARCH & ADVANCED FILTERS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search bar */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Employee ID, Name, Role, Department..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-200 text-xs"
              >
                Clear
              </button>
            )}
          </div>

          {/* Department Filter */}
          <div className="md:col-span-2">
            <select
              value={filterDepartment}
              onChange={(e) => setFilterDepartment(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-cyan-500 font-mono"
            >
              <option value="All">Dept: All</option>
              <option value="Receiving">Receiving</option>
              <option value="Cleaning / Decontamination">Decontamination</option>
              <option value="Inspection & Assembly">Inspection & Assembly</option>
              <option value="Packaging">Packaging</option>
              <option value="Sterilization">Sterilization</option>
              <option value="ETO">ETO</option>
              <option value="Plasma / Low-Temperature">Plasma / Low-Temp</option>
              <option value="Quality Assurance">Quality Assurance</option>
              <option value="Supervision">Supervision</option>
              <option value="Issue / Dispatch">Issue / Dispatch</option>
              <option value="Administration">Administration</option>
            </select>
          </div>

          {/* Status Filter */}
          <div className="md:col-span-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-cyan-500 font-mono"
            >
              <option value="All">Status: All</option>
              <option value="ON DUTY">ON DUTY</option>
              <option value="OFF DUTY">OFF DUTY</option>
              <option value="ACTIVE">ACTIVE</option>
              <option value="ON LEAVE">ON LEAVE</option>
              <option value="TRAINING">TRAINING</option>
              <option value="RESTRICTED">RESTRICTED</option>
            </select>
          </div>

          {/* Competency Filter */}
          <div className="md:col-span-3">
            <select
              value={filterCompetency}
              onChange={(e) => setFilterCompetency(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-cyan-500 font-mono"
            >
              <option value="All">Competency: All</option>
              <option value="CURRENT">CURRENT</option>
              <option value="DUE SOON">DUE SOON</option>
              <option value="EXPIRED">EXPIRED</option>
              <option value="REASSESSMENT REQUIRED">REASSESSMENT REQUIRED</option>
            </select>
          </div>
        </div>
      </div>

      {/* 7. TAB CONTENT SECTIONS */}

      {/* TAB 1: DIRECTORY */}
      {activeTab === 'directory' && (
        <div className="space-y-4">
          
          {/* Department Role Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {[
              { role: 'RECEIVING', title: 'Receiving Technicians', count: 3 },
              { role: 'DECONTAMINATION', title: 'Decon Technicians', count: 5 },
              { role: 'INSPECTION & ASSEMBLY', title: 'Assembly Technicians', count: 4 },
              { role: 'PACKAGING', title: 'Packaging Technicians', count: 4 },
              { role: 'STERILIZATION', title: 'Sterilizer Technicians', count: 5 },
              { role: 'ETO', title: 'ETO Authorized', count: 2 },
              { role: 'PLASMA / LOW-TEMP', title: 'Low-Temp Personnel', count: 2 },
              { role: 'QUALITY ASSURANCE', title: 'QA Officers', count: 3 },
              { role: 'SUPERVISION', title: 'CSSD Supervisors', count: 2 },
              { role: 'ADMINISTRATION', title: 'CSSD Admin Personnel', count: 2 }
            ].map((deptCard, idx) => (
              <div 
                key={idx}
                onClick={() => setFilterDepartment(deptCard.role === 'DECONTAMINATION' ? 'Cleaning / Decontamination' : deptCard.role === 'PLASMA / LOW-TEMP' ? 'Plasma / Low-Temperature' : deptCard.role)}
                className="p-3 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/40 rounded-2xl cursor-pointer transition-all space-y-1 shadow-md"
              >
                <div className="flex items-center justify-between text-[10px] font-mono text-cyan-400 font-bold uppercase">
                  <span>{deptCard.role}</span>
                  <span className="px-1.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">{deptCard.count}</span>
                </div>
                <p className="text-xs font-semibold text-slate-200">{deptCard.title}</p>
              </div>
            ))}
          </div>

          {/* Directory Table */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-200 font-mono uppercase flex items-center gap-2">
                <Users className="w-4 h-4 text-cyan-400" />
                <span>STAFF PERSONNEL DIRECTORY ({filteredStaff.length} RECORDS)</span>
              </h3>
              <span className="text-[11px] text-slate-400 font-mono">Showing filtered personnel</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950/80 text-[10px] font-mono text-slate-400 uppercase">
                    <th className="p-3.5">Employee ID / Name</th>
                    <th className="p-3.5">Role / Department</th>
                    <th className="p-3.5">Shift</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5">Competency</th>
                    <th className="p-3.5">Authorization</th>
                    <th className="p-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-xs font-mono">
                  {filteredStaff.map((staff) => (
                    <tr key={staff.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="p-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700 text-cyan-300 flex items-center justify-center font-bold text-xs">
                            {staff.employeeId.replace('EMP-', '')}
                          </div>
                          <div>
                            <p className="font-bold text-slate-100">{staff.name}</p>
                            <p className="text-[11px] text-cyan-400">{staff.employeeId}</p>
                          </div>
                        </div>
                      </td>

                      <td className="p-3.5">
                        <p className="text-slate-200 font-semibold">{staff.role}</p>
                        <p className="text-[10px] text-slate-400">{staff.department}</p>
                      </td>

                      <td className="p-3.5">
                        <span className="text-slate-300 text-[11px]">{staff.shift}</span>
                      </td>

                      <td className="p-3.5">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          staff.status === 'ON DUTY' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                          staff.status === 'RESTRICTED' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30' :
                          staff.status === 'OFF DUTY' ? 'bg-slate-800 text-slate-400' :
                          'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                        }`}>
                          {staff.status}
                        </span>
                      </td>

                      <td className="p-3.5">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          staff.competencyStatus === 'CURRENT' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                          staff.competencyStatus === 'DUE SOON' ? 'bg-amber-500/10 text-amber-300 border border-amber-500/30' :
                          'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                        }`}>
                          {staff.competencyStatus}
                        </span>
                      </td>

                      <td className="p-3.5">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          staff.authorizationStatus === 'AUTHORIZED' || staff.authorizationStatus === 'QA AUTHORIZED' ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30' :
                          staff.authorizationStatus === 'EXPIRING SOON' ? 'bg-amber-500/10 text-amber-300 border border-amber-500/30' :
                          'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                        }`}>
                          {staff.authorizationStatus}
                        </span>
                      </td>

                      <td className="p-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedStaff(staff)}
                          className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 rounded-xl text-[11px] font-bold transition-all cursor-pointer"
                        >
                          VIEW PROFILE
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

      {/* TAB 2: ATTENDANCE */}
      {activeTab === 'attendance' && (
        <div className="space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-lg flex items-center justify-between">
            <div className="space-y-1">
              <h3 className="text-xs font-bold text-slate-200 font-mono uppercase flex items-center gap-2">
                <Clock className="w-4 h-4 text-cyan-400" />
                <span>STAFF ATTENDANCE CENTER</span>
              </h3>
              <p className="text-[11px] text-slate-400 font-mono">Shift Check-In, Check-Out, Station Authentication & Verification</p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono font-bold">
              DEMO / SIMULATED ATTENDANCE
            </span>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950/80 text-[10px] font-mono text-slate-400 uppercase">
                    <th className="p-3.5">Employee</th>
                    <th className="p-3.5">Department</th>
                    <th className="p-3.5">Shift</th>
                    <th className="p-3.5">Check-In</th>
                    <th className="p-3.5">Check-Out</th>
                    <th className="p-3.5">Station</th>
                    <th className="p-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-xs font-mono">
                  {staffList.slice(0, 10).map((staff) => (
                    <tr key={staff.id} className="hover:bg-slate-800/40">
                      <td className="p-3.5">
                        <p className="font-bold text-slate-200">{staff.name}</p>
                        <p className="text-[10px] text-cyan-400">{staff.employeeId}</p>
                      </td>
                      <td className="p-3.5 text-slate-300">{staff.department}</td>
                      <td className="p-3.5 text-slate-400 text-[11px]">{staff.shift}</td>
                      <td className="p-3.5 text-emerald-400 font-bold">{staff.lastCheckIn || '06:00 AM'}</td>
                      <td className="p-3.5 text-slate-500">{staff.lastCheckOut || 'Pending'}</td>
                      <td className="p-3.5 text-slate-300">{staff.station}</td>
                      <td className="p-3.5">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                          PRESENT
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SHIFTS & HANDOVER */}
      {activeTab === 'shifts' && (
        <div className="space-y-6">
          {/* Shift Schedule Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { shift: 'Morning (06:00 - 14:00)', lead: 'CSSD Supervisor EMP-9001', staffCount: 18, coverage: 'ADEQUATE', active: true },
              { shift: 'Evening (14:00 - 22:00)', lead: 'Evening Lead EMP-9015', staffCount: 10, coverage: 'ADEQUATE', active: false },
              { shift: 'Night (22:00 - 06:00)', lead: 'Night Supervisor EMP-9008', staffCount: 4, coverage: 'MINIMAL STANDBY', active: false }
            ].map((s, idx) => (
              <div key={idx} className={`p-4 rounded-2xl border space-y-3 shadow-lg ${s.active ? 'bg-slate-900 border-cyan-500/40' : 'bg-slate-900/80 border-slate-800'}`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-slate-200 font-mono">{s.shift}</span>
                  {s.active && <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-[10px] font-mono font-bold">CURRENT</span>}
                </div>
                <div className="space-y-1 text-xs">
                  <p className="text-slate-400">Supervisor: <strong className="text-slate-200">{s.lead}</strong></p>
                  <p className="text-slate-400">Assigned Personnel: <strong className="text-cyan-300">{s.staffCount} Staff</strong></p>
                  <p className="text-slate-400">Coverage: <strong className="text-emerald-400">{s.coverage}</strong></p>
                </div>
              </div>
            ))}
          </div>

          {/* Handover Log */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-3 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-200 font-mono uppercase flex items-center gap-2">
                <Calendar className="w-4 h-4 text-cyan-400" />
                <span>SHIFT HANDOVER LOG</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowHandoverModal(true)}
                className="px-3 py-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-xl text-xs font-bold transition-all cursor-pointer"
              >
                + New Shift Handover
              </button>
            </div>

            <div className="space-y-3">
              {handoverLogs.map((log) => (
                <div key={log.id} className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-2 text-xs">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 border-b border-slate-800/80 pb-2">
                    <span className="text-cyan-400 font-bold">{log.id} • {log.shift}</span>
                    <span>{log.timestamp}</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-slate-300">
                    <p><strong className="text-slate-400">Outgoing Lead:</strong> {log.outgoingSupervisor}</p>
                    <p><strong className="text-slate-400">Incoming Lead:</strong> {log.incomingSupervisor}</p>
                    <p className="md:col-span-2"><strong className="text-slate-400">Pending Loads:</strong> {log.pendingLoads}</p>
                    <p className="md:col-span-2"><strong className="text-slate-400">Equipment & BI Status:</strong> {log.biAlerts}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: TRAINING & EDUCATION */}
      {activeTab === 'training' && (
        <div className="space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-lg flex items-center justify-between">
            <div className="space-y-1">
              <h3 className="text-xs font-bold text-slate-200 font-mono uppercase flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-amber-400" />
                <span>STAFF TRAINING & EDUCATION RECORDS</span>
              </h3>
              <p className="text-[11px] text-slate-400 font-mono">Mandatory Annual Refresher, SOP Safety & Quality Certifications</p>
            </div>
            <button
              type="button"
              onClick={() => setShowTrainingModal(true)}
              className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              + Record Training
            </button>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
            <div className="p-4 border-b border-slate-800 font-mono text-xs font-bold text-slate-300">
              TRAINING MODULES & COMPLIANCE STATUS
            </div>
            <div className="divide-y divide-slate-800/60 font-mono text-xs">
              {[
                { title: 'Steam Sterilization & Quality Assurance', code: 'TRN-STM-01', completion: '94%', count: '30/32 Completed' },
                { title: 'Ethylene Oxide (ETO) Hazmat Safety', code: 'TRN-ETO-02', completion: '100%', count: '2/2 Authorized Completed' },
                { title: 'Biological Indicator Rapid Reader Interpretation', code: 'TRN-BI-03', completion: '88%', count: '28/32 Completed' },
                { title: 'Washer Disinfector Daily Testing & Chemical Dosage', code: 'TRN-WSH-04', completion: '91%', count: '29/32 Completed' }
              ].map((m, idx) => (
                <div key={idx} className="p-4 flex items-center justify-between hover:bg-slate-800/40">
                  <div>
                    <p className="font-bold text-slate-100">{m.title}</p>
                    <p className="text-[10px] text-cyan-400">{m.code} • {m.count}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-emerald-400 font-extrabold">{m.completion}</span>
                    <p className="text-[10px] text-slate-500">Compliance Rate</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: COMPETENCY CENTER */}
      {activeTab === 'competency' && (
        <div className="space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-lg flex items-center justify-between">
            <div className="space-y-1">
              <h3 className="text-xs font-bold text-slate-200 font-mono uppercase flex items-center gap-2">
                <Award className="w-4 h-4 text-purple-400" />
                <span>COMPETENCY ASSESSMENT CENTER</span>
              </h3>
              <p className="text-[11px] text-slate-400 font-mono">Task Evaluation, Practical Observation & Competency Scoring</p>
            </div>
            <button
              type="button"
              onClick={() => setShowCompetencyModal(true)}
              className="px-3 py-1.5 bg-purple-500 hover:bg-purple-400 text-slate-950 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              + Record Assessment
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-3">
              <h4 className="text-xs font-bold text-cyan-400 font-mono uppercase">Competency Evaluation Categories</h4>
              <ul className="space-y-2 text-xs font-mono text-slate-300">
                <li className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
                  <span>Receiving & Intake Verification</span>
                  <span className="text-emerald-400 font-bold">100% Passed</span>
                </li>
                <li className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
                  <span>Manual Cleaning & Ultrasonic Operation</span>
                  <span className="text-emerald-400 font-bold">96% Passed</span>
                </li>
                <li className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
                  <span>Autoclave Cycle Selection & PCD Placement</span>
                  <span className="text-emerald-400 font-bold">98% Passed</span>
                </li>
                <li className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
                  <span>Biological Indicator Incubation & Controls</span>
                  <span className="text-amber-300 font-bold">90% Passed</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-3">
              <h4 className="text-xs font-bold text-purple-400 font-mono uppercase">Reassessment Due Queue (4 Personnel)</h4>
              <div className="space-y-2 text-xs font-mono">
                {staffList.filter(s => s.competencyStatus !== 'CURRENT').map((s) => (
                  <div key={s.id} className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
                    <div>
                      <p className="font-bold text-slate-200">{s.name}</p>
                      <p className="text-[10px] text-slate-400">{s.employeeId} • {s.department}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/30 text-[10px] font-bold">
                      {s.competencyStatus}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: AUTHORIZATIONS & RBAC */}
      {activeTab === 'authorization' && (
        <div className="space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-lg flex items-center justify-between">
            <div className="space-y-1">
              <h3 className="text-xs font-bold text-slate-200 font-mono uppercase flex items-center gap-2">
                <Key className="w-4 h-4 text-emerald-400" />
                <span>ROLE-BASED ACCESS CONTROL (RBAC) & OPERATIONAL AUTHORIZATION MATRIX</span>
              </h3>
              <p className="text-[11px] text-slate-400 font-mono">Equipment Operation Privilege, QA Release Authority & Module Access</p>
            </div>
            <button
              type="button"
              onClick={() => setShowAuthModal(true)}
              className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              + Grant Authorization
            </button>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-3 overflow-x-auto">
            <h4 className="text-xs font-bold text-slate-300 font-mono uppercase">Module Permissions Matrix (Simulated RBAC)</h4>
            <table className="w-full text-left border-collapse text-xs font-mono">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/80 text-[10px] text-slate-400 uppercase">
                  <th className="p-2.5">CSSD Module</th>
                  <th className="p-2.5">Technician</th>
                  <th className="p-2.5">Decon Specialist</th>
                  <th className="p-2.5">QA Officer</th>
                  <th className="p-2.5">Supervisor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {rbacModules.slice(0, 10).map((mod, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/40">
                    <td className="p-2.5 font-bold text-slate-200">{mod}</td>
                    <td className="p-2.5 text-emerald-400">OPERATE</td>
                    <td className="p-2.5 text-slate-300">VIEW</td>
                    <td className="p-2.5 text-cyan-300">APPROVE</td>
                    <td className="p-2.5 text-cyan-400">FULL CONTROL</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 7: QUALITY ALERTS */}
      {activeTab === 'alerts' && (
        <div className="space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-lg">
            <h3 className="text-xs font-bold text-rose-400 font-mono uppercase flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              <span>STAFF QUALITY ALERTS & ACCESS RESTRICTIONS</span>
            </h3>
          </div>

          <div className="space-y-3">
            {[
              { type: 'COMPETENCY DUE SOON', emp: 'EMP-2025', title: 'Packaging Competency Review Due', date: 'Review Due: 2026-08-18', level: 'AMBER' },
              { type: 'TRAINING DUE SOON', emp: 'EMP-3029', title: 'ETO Safety Refresher Due', date: 'Review Due: 2026-08-25', level: 'AMBER' },
              { type: 'AUTHORIZATION EXPIRING', emp: 'EMP-8042', title: 'Steam Sterilizer Authorization', date: 'Review Due: 2026-08-30', level: 'AMBER' },
              { type: 'OVERDUE COMPETENCY / RESTRICTED', emp: 'EMP-2041', title: 'Instrument Inspection Reassessment Required', date: 'Status: REASSESSMENT REQUIRED', level: 'ROSE' }
            ].map((alert, idx) => (
              <div key={idx} className={`p-4 rounded-2xl border space-y-1 font-mono text-xs ${alert.level === 'ROSE' ? 'bg-rose-500/10 border-rose-500/30 text-rose-300' : 'bg-amber-500/10 border-amber-500/30 text-amber-300'}`}>
                <div className="flex items-center justify-between font-bold">
                  <span>{alert.type} • {alert.emp}</span>
                  <span className="text-[10px]">{alert.date}</span>
                </div>
                <p className="text-slate-200">{alert.title}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 8: AUDIT TRAIL */}
      {activeTab === 'audit' && (
        <div className="space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-lg">
            <h3 className="text-xs font-bold text-slate-200 font-mono uppercase flex items-center gap-2">
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>STAFF ACTIVITY AUDIT LOG & WORKFORCE TRACEABILITY</span>
            </h3>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-xl font-mono text-xs">
            <div className="divide-y divide-slate-800/60">
              {auditLogs.map((log, idx) => (
                <div key={idx} className="p-3.5 hover:bg-slate-800/40 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <p className="font-bold text-slate-200">{log.action}</p>
                    <p className="text-slate-400 text-[11px]">{log.details}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-cyan-400 font-bold">{log.user}</span>
                    <p className="text-[10px] text-slate-500">{log.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 9: ANALYTICS */}
      {activeTab === 'analytics' && (
        <div className="space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-lg flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-200 font-mono uppercase flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-400" />
              <span>WORKFORCE QUALITY & SHIFT COVERAGE ANALYTICS</span>
            </h3>
            <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-[10px] font-mono font-bold">
              DEMO / SIMULATED ANALYTICS
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-3 font-mono text-xs">
              <h4 className="font-bold text-cyan-400">Shift Coverage Rates</h4>
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                    <span>Morning Shift (18 Staff)</span>
                    <span className="text-emerald-400 font-bold">100% Optimal</span>
                  </div>
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full w-full" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                    <span>Evening Shift (10 Staff)</span>
                    <span className="text-emerald-400 font-bold">95% Optimal</span>
                  </div>
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                    <div className="bg-cyan-500 h-full w-[95%]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-3 font-mono text-xs">
              <h4 className="font-bold text-purple-400">Competency & Training Completion</h4>
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                    <span>Training Completion Rate</span>
                    <span className="text-cyan-300 font-bold">92%</span>
                  </div>
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                    <div className="bg-cyan-400 h-full w-[92%]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                    <span>Active Competency Rate</span>
                    <span className="text-purple-300 font-bold">88%</span>
                  </div>
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                    <div className="bg-purple-500 h-full w-[88%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 1: ADD STAFF MEMBER */}
      {showAddStaffModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-100 font-mono uppercase flex items-center gap-2">
                <UserPlus className="w-4 h-4 text-cyan-400" />
                <span>REGISTER NEW CSSD STAFF MEMBER</span>
              </h3>
              <button onClick={() => setShowAddStaffModal(false)} className="text-slate-400 hover:text-slate-200">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddStaffSubmit} className="space-y-3 text-xs font-mono">
              <div>
                <label className="block text-slate-400 mb-1">Employee ID (Generated)</label>
                <input
                  type="text"
                  value={newStaffForm.employeeId}
                  readOnly
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-cyan-400 font-bold"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={newStaffForm.name}
                  onChange={(e) => setNewStaffForm({ ...newStaffForm, name: e.target.value })}
                  placeholder="e.g. John Doe"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">Department</label>
                  <select
                    value={newStaffForm.department}
                    onChange={(e) => setNewStaffForm({ ...newStaffForm, department: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
                  >
                    <option value="Sterilization">Sterilization</option>
                    <option value="Cleaning / Decontamination">Decontamination</option>
                    <option value="Inspection & Assembly">Inspection & Assembly</option>
                    <option value="Packaging">Packaging</option>
                    <option value="Receiving">Receiving</option>
                    <option value="Quality Assurance">Quality Assurance</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1">Role</label>
                  <select
                    value={newStaffForm.role}
                    onChange={(e) => setNewStaffForm({ ...newStaffForm, role: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
                  >
                    <option value="Sterilization Technician">Sterilization Technician</option>
                    <option value="Decontamination Specialist">Decontamination Specialist</option>
                    <option value="Packaging Technician">Packaging Technician</option>
                    <option value="QA Officer">QA Officer</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddStaffModal(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-xl font-bold"
                >
                  Save Staff Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: RECORD ATTENDANCE */}
      {showAttendanceModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-100 font-mono uppercase flex items-center gap-2">
                <Clock className="w-4 h-4 text-cyan-400" />
                <span>RECORD SHIFT ATTENDANCE</span>
              </h3>
              <button onClick={() => setShowAttendanceModal(false)} className="text-slate-400 hover:text-slate-200">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAttendanceSubmit} className="space-y-3 text-xs font-mono">
              <div>
                <label className="block text-slate-400 mb-1">Select Employee</label>
                <select
                  value={attendanceForm.employeeId}
                  onChange={(e) => setAttendanceForm({ ...attendanceForm, employeeId: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
                >
                  {staffList.map(s => (
                    <option key={s.id} value={s.employeeId}>{s.employeeId} - {s.name} ({s.department})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Action</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setAttendanceForm({ ...attendanceForm, action: 'CHECK_IN' })}
                    className={`p-2.5 rounded-xl border text-center font-bold ${attendanceForm.action === 'CHECK_IN' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'bg-slate-950 border-slate-800 text-slate-400'}`}
                  >
                    CHECK IN
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttendanceForm({ ...attendanceForm, action: 'CHECK_OUT' })}
                    className={`p-2.5 rounded-xl border text-center font-bold ${attendanceForm.action === 'CHECK_OUT' ? 'bg-rose-500/20 border-rose-500 text-rose-400' : 'bg-slate-950 border-slate-800 text-slate-400'}`}
                  >
                    CHECK OUT
                  </button>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAttendanceModal(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-xl font-bold"
                >
                  Confirm Attendance
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: HANDOVER */}
      {showHandoverModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-100 font-mono uppercase flex items-center gap-2">
                <Calendar className="w-4 h-4 text-cyan-400" />
                <span>SHIFT HANDOVER LOG ENTRY</span>
              </h3>
              <button onClick={() => setShowHandoverModal(false)} className="text-slate-400 hover:text-slate-200">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleHandoverSubmit} className="space-y-3 text-xs font-mono">
              <div>
                <label className="block text-slate-400 mb-1">Pending Sterilization Loads</label>
                <input
                  type="text"
                  value={handoverForm.pendingLoads}
                  onChange={(e) => setHandoverForm({ ...handoverForm, pendingLoads: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Equipment / Maintenance Status</label>
                <input
                  type="text"
                  value={handoverForm.equipmentIssues}
                  onChange={(e) => setHandoverForm({ ...handoverForm, equipmentIssues: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">BI / Quality Alerts</label>
                <input
                  type="text"
                  value={handoverForm.biAlerts}
                  onChange={(e) => setHandoverForm({ ...handoverForm, biAlerts: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowHandoverModal(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-xl font-bold"
                >
                  Complete Handover
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: RECORD TRAINING */}
      {showTrainingModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-100 font-mono uppercase flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-amber-400" />
                <span>RECORD TRAINING CERTIFICATION</span>
              </h3>
              <button onClick={() => setShowTrainingModal(false)} className="text-slate-400 hover:text-slate-200">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleTrainingSubmit} className="space-y-3 text-xs font-mono">
              <div>
                <label className="block text-slate-400 mb-1">Employee</label>
                <select
                  value={trainingForm.employeeId}
                  onChange={(e) => setTrainingForm({ ...trainingForm, employeeId: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
                >
                  {staffList.map(s => (
                    <option key={s.id} value={s.employeeId}>{s.employeeId} - {s.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Training Course Name</label>
                <input
                  type="text"
                  value={trainingForm.category}
                  onChange={(e) => setTrainingForm({ ...trainingForm, category: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowTrainingModal(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl font-bold"
                >
                  Save Training Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 5: RECORD COMPETENCY */}
      {showCompetencyModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-100 font-mono uppercase flex items-center gap-2">
                <Award className="w-4 h-4 text-purple-400" />
                <span>RECORD COMPETENCY ASSESSMENT</span>
              </h3>
              <button onClick={() => setShowCompetencyModal(false)} className="text-slate-400 hover:text-slate-200">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCompetencySubmit} className="space-y-3 text-xs font-mono">
              <div>
                <label className="block text-slate-400 mb-1">Employee</label>
                <select
                  value={competencyForm.employeeId}
                  onChange={(e) => setCompetencyForm({ ...competencyForm, employeeId: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
                >
                  {staffList.map(s => (
                    <option key={s.id} value={s.employeeId}>{s.employeeId} - {s.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Assessment Score</label>
                <input
                  type="text"
                  value={competencyForm.score}
                  onChange={(e) => setCompetencyForm({ ...competencyForm, score: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Competency Decision</label>
                <select
                  value={competencyForm.status}
                  onChange={(e) => setCompetencyForm({ ...competencyForm, status: e.target.value as any })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
                >
                  <option value="COMPETENT">COMPETENT</option>
                  <option value="REQUIRES SUPERVISION">REQUIRES SUPERVISION</option>
                  <option value="REASSESSMENT REQUIRED">REASSESSMENT REQUIRED</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowCompetencyModal(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-purple-500 hover:bg-purple-400 text-slate-950 rounded-xl font-bold"
                >
                  Save Competency Result
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 6: GRANT AUTHORIZATION */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-100 font-mono uppercase flex items-center gap-2">
                <Key className="w-4 h-4 text-emerald-400" />
                <span>GRANT OPERATIONAL AUTHORIZATION</span>
              </h3>
              <button onClick={() => setShowAuthModal(false)} className="text-slate-400 hover:text-slate-200">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-3 text-xs font-mono">
              <div>
                <label className="block text-slate-400 mb-1">Employee</label>
                <select
                  value={authForm.employeeId}
                  onChange={(e) => setAuthForm({ ...authForm, employeeId: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
                >
                  {staffList.map(s => (
                    <option key={s.id} value={s.employeeId}>{s.employeeId} - {s.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Authorized Operation / Process</label>
                <input
                  type="text"
                  value={authForm.processName}
                  onChange={(e) => setAuthForm({ ...authForm, processName: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAuthModal(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-bold"
                >
                  Grant Authorization
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 7: SCAN ID / QR SIMULATION */}
      {showScanModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-sm w-full p-6 text-center space-y-4 shadow-2xl font-mono">
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center mx-auto">
              <QrCode className="w-8 h-8 animate-pulse" />
            </div>

            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-100 uppercase">SCAN SIMULATION</h3>
              <p className="text-xs text-slate-400">Position Employee ID Badge or QR under optical scanner</p>
            </div>

            <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-left text-xs text-slate-300 space-y-1">
              <p className="text-[10px] text-cyan-400">Simulated Scan Result:</p>
              <p className="font-bold text-slate-100">EMP-8042 • Sterilization Specialist</p>
              <p className="text-[10px] text-emerald-400">Status: ON DUTY (Terminal #04)</p>
            </div>

            <button
              onClick={() => setShowScanModal(false)}
              className="w-full py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-xs"
            >
              Close Scanner
            </button>
          </div>
        </div>
      )}

      {/* MODAL / DRAWER: SELECTED STAFF PROFILE */}
      {selectedStaff && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-end p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full h-full max-h-[90vh] overflow-y-auto p-6 space-y-6 shadow-2xl relative font-mono text-xs">
            
            <button 
              onClick={() => setSelectedStaff(null)} 
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-200"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Profile Header */}
            <div className="flex items-center gap-4 border-b border-slate-800 pb-4">
              <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 flex items-center justify-center text-xl font-bold">
                {selectedStaff.employeeId.replace('EMP-', '')}
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-cyan-400 font-bold uppercase">{selectedStaff.employeeId}</span>
                <h2 className="text-lg font-extrabold text-slate-100">{selectedStaff.name}</h2>
                <p className="text-slate-400 text-xs">{selectedStaff.role} • {selectedStaff.department}</p>
              </div>
            </div>

            {/* Profile Details */}
            <div className="grid grid-cols-2 gap-3 bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <div>
                <span className="text-[10px] text-slate-500 uppercase block">Shift</span>
                <span className="text-slate-200 font-bold">{selectedStaff.shift}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase block">Status</span>
                <span className="text-emerald-400 font-bold">{selectedStaff.status}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase block">Supervisor</span>
                <span className="text-slate-300">{selectedStaff.supervisor}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase block">Station</span>
                <span className="text-cyan-300">{selectedStaff.station}</span>
              </div>
            </div>

            {/* Authorizations */}
            <div className="space-y-2">
              <h4 className="font-bold text-slate-300 uppercase text-xs">Granted Operational Authorizations</h4>
              <div className="space-y-2">
                {selectedStaff.authorizations.map((auth, idx) => (
                  <div key={idx} className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
                    <span>{auth.name}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      auth.status === 'AUTHORIZED' ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30' : 'bg-rose-500/10 text-rose-300 border border-rose-500/30'
                    }`}>
                      {auth.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity History */}
            <div className="space-y-2">
              <h4 className="font-bold text-slate-300 uppercase text-xs">Recent Activity Traceability</h4>
              <div className="space-y-2">
                {selectedStaff.activities.length > 0 ? (
                  selectedStaff.activities.map((act, idx) => (
                    <div key={idx} className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
                      <div>
                        <p className="font-bold text-slate-200">{act.action}</p>
                        <p className="text-[10px] text-cyan-400">{act.module} • {act.referenceId}</p>
                      </div>
                      <span className="text-[10px] text-slate-500">{act.timestamp}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-slate-500 italic text-xs">No recent workstation activity recorded for current shift.</p>
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedStaff(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-bold"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER CREATOR MARK */}
      <div className="pt-6 text-center border-t border-slate-800/80">
        <CreatorMark variant="footer" />
      </div>

    </div>
  );
};
