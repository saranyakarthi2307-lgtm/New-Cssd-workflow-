import React, { useState } from 'react';
import { 
  CheckCircle2, 
  UserCheck, 
  ArrowLeft
} from 'lucide-react';
import { User, NavModule, ReceivedItem } from '../../types';
import { SidebarNav } from '../Navigation/SidebarNav';
import { OverviewMetrics } from '../Dashboard/OverviewMetrics';
import { EquipmentStatusGrid } from '../Dashboard/EquipmentStatusGrid';
import { QualityCompliancePanel } from '../Dashboard/QualityCompliancePanel';
import { AlertsPanel } from '../Dashboard/AlertsPanel';
import { ModulePlaceholder } from '../Dashboard/ModulePlaceholder';
import { ReceivingModule } from '../Receiving/ReceivingModule';
import { DecontaminationModule } from '../Decontamination/DecontaminationModule';
import { InspectionAssemblyModule } from '../InspectionAssembly/InspectionAssemblyModule';
import { PackagingModule } from '../Packaging/PackagingModule';
import { SterilizationModule } from '../Sterilization/SterilizationModule';
import { ETOSterilizationModule } from '../ETOSterilization/ETOSterilizationModule';
import { StorageModule } from '../Storage/StorageModule';
import { DispatchModule } from '../Dispatch/DispatchModule';
import { TraceabilityModule } from '../Traceability/TraceabilityModule';
import { InventoryModule } from '../Inventory/InventoryModule';
import { EquipmentModule } from '../Equipment/EquipmentModule';
import { CreatorMark } from '../Common/CreatorMark';

interface MainShellProps {
  user: User;
  onLogout: () => void;
  isMobileNavOpen?: boolean;
  onCloseMobileNav?: () => void;
}

export const MainShell: React.FC<MainShellProps> = ({ 
  user, 
  onLogout,
  isMobileNavOpen = false,
  onCloseMobileNav
}) => {
  const [activeModule, setActiveModule] = useState<NavModule>('Dashboard');

  // Shared Queue state between Receiving and Decontamination
  const [receivingQueue, setReceivingQueue] = useState<ReceivedItem[]>([
    {
      id: 'rcv-1',
      referenceId: 'RCV-2026-9041',
      department: 'Operating Theatre (OT)',
      trayName: 'Major Surgical Set',
      quantity: 2,
      priority: 'STAT',
      receivedFrom: 'Nurse Sarah (OT OR-02)',
      receivedBy: user.name,
      timestamp: '11:42 AM',
      trayId: 'TRAY-OT-804',
      barcode: 'BC-804921',
      conditions: ['Intact', 'Grossly Soiled'],
      remarks: 'Returned immediately post-op from OR 02.',
      status: 'Received - Queued for Decon'
    },
    {
      id: 'rcv-2',
      referenceId: 'RCV-2026-9040',
      department: 'Orthopaedics',
      trayName: 'Orthopedic Power Tool Set',
      quantity: 1,
      priority: 'Urgent',
      receivedFrom: 'Tech James (Ortho)',
      receivedBy: 'Tech DEC-3029',
      timestamp: '11:15 AM',
      trayId: 'TRAY-ORTH-201',
      barcode: 'BC-201884',
      conditions: ['Intact'],
      remarks: 'Power saws detached and verified.',
      status: 'In Decontamination'
    },
    {
      id: 'rcv-3',
      referenceId: 'RCV-2026-9039',
      department: 'ICU',
      trayName: 'Central Line Set',
      quantity: 3,
      priority: 'Routine',
      receivedFrom: 'Nurse Paul (ICU Bed 04)',
      receivedBy: 'Tech DEC-3029',
      timestamp: '10:50 AM',
      trayId: 'TRAY-ICU-105',
      barcode: 'BC-105772',
      conditions: ['Sharps Present', 'Grossly Soiled'],
      remarks: 'Sharps safely disposed into biohazard sharps bin prior to wash.',
      status: 'Received - Queued for Decon'
    },
    {
      id: 'rcv-4',
      referenceId: 'RCV-2026-9038',
      department: 'Emergency',
      trayName: 'Trauma Requisition Set',
      quantity: 1,
      priority: 'STAT',
      receivedFrom: 'ER Courier Mark',
      receivedBy: user.name,
      timestamp: '10:10 AM',
      trayId: 'TRAY-ER-502',
      barcode: 'BC-502110',
      conditions: ['Wet'],
      remarks: 'Pre-treated with enzymatic spray at ER decon station.',
      status: 'Ready for Packaging',
      deconDetails: {
        deconRefId: 'DEC-2026-8801',
        method: 'Washer Disinfector',
        washerId: 'WD-02 (Steelco Thermal)',
        operator: 'Tech DEC-3029',
        startTime: '10:15 AM',
        completionTime: '10:55 AM',
        safetyChecksPassed: true,
        deconStatus: 'Cleaning Complete'
      },
      inspectionDetails: {
        inspectionRefId: 'INS-2026-7712',
        inspectedBy: 'Tech INS-502',
        inspectionTime: '11:15 AM',
        checklistPassed: true,
        missingInstruments: [],
        damagedInstruments: [],
        assemblyVerified: true,
        verifiedCount: 9,
        expectedCount: 9,
        decision: 'PASS — READY FOR PACKAGING',
        notes: 'All trauma instruments inspected under magnification. Joint lock tension verified.'
      }
    }
  ]);

  const handleModuleSelect = (mod: NavModule) => {
    setActiveModule(mod);
    if (onCloseMobileNav) {
      onCloseMobileNav();
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-slate-950 relative">
      {/* Sidebar Navigation */}
      <SidebarNav 
        activeModule={activeModule}
        onSelectModule={handleModuleSelect}
        isOpenMobile={isMobileNavOpen}
        onCloseMobile={onCloseMobileNav}
      />

      {/* Main Workspace Area */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6">
        {activeModule === 'Dashboard' ? (
          <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
            {/* Session Active Welcome Banner */}
            <div className="relative overflow-hidden bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl">
              <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-teal-400 to-blue-600" />

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Shift Authenticated
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
                      <UserCheck className="w-3 h-3 text-cyan-400" /> ID: {user.employeeId}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
                    CSSD Operations Command <span className="text-cyan-400">Dashboard</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-400">
                    Shift: <strong className="text-slate-200">{user.shift}</strong> • Station: <strong className="text-cyan-300">{user.stationId}</strong>
                  </p>
                </div>

                <div className="flex items-center gap-3 self-start md:self-auto">
                  <button
                    type="button"
                    onClick={onLogout}
                    id="dashboard-logout-btn"
                    className="py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-2xl text-xs font-semibold flex items-center gap-2 shadow-md transition-all cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4 text-cyan-400" />
                    <span>Return to Login</span>
                  </button>
                </div>
              </div>
            </div>

            {/* 1. Today's Workflow & Queue Overview Metrics */}
            <OverviewMetrics onSelectModule={handleModuleSelect} />

            {/* 2. Equipment Operations Status (Autoclaves, ETO, Washers) */}
            <EquipmentStatusGrid onSelectModule={handleModuleSelect} />

            {/* 3. Quality & Compliance Section (Bowie-Dick, BI incubations, CI Class 5/6) */}
            <QualityCompliancePanel onSelectModule={handleModuleSelect} />

            {/* 4. Active Alerts & Pending Shift Actions */}
            <AlertsPanel onSelectModule={handleModuleSelect} />

            {/* Creator Mark Footer */}
            <div className="pt-6 text-center">
              <CreatorMark variant="footer" />
            </div>
          </div>
        ) : activeModule === 'Receiving' ? (
          <ReceivingModule
            user={user}
            onBackToDashboard={() => setActiveModule('Dashboard')}
            receivingQueue={receivingQueue}
            onUpdateQueue={setReceivingQueue}
            onNavigateToDecon={() => setActiveModule('Cleaning / Decontamination')}
          />
        ) : activeModule === 'Cleaning / Decontamination' ? (
          <DecontaminationModule
            user={user}
            onBackToDashboard={() => setActiveModule('Dashboard')}
            receivingQueue={receivingQueue}
            onUpdateQueue={setReceivingQueue}
          />
        ) : activeModule === 'Inspection & Assembly' ? (
          <InspectionAssemblyModule
            user={user}
            onBackToDashboard={() => setActiveModule('Dashboard')}
            receivingQueue={receivingQueue}
            onUpdateQueue={setReceivingQueue}
          />
        ) : activeModule === 'Packaging' ? (
          <PackagingModule
            user={user}
            onBackToDashboard={() => setActiveModule('Dashboard')}
            receivingQueue={receivingQueue}
            onUpdateQueue={setReceivingQueue}
          />
        ) : activeModule === 'Sterilization' ? (
          <SterilizationModule
            user={user}
            onBackToDashboard={() => setActiveModule('Dashboard')}
            receivingQueue={receivingQueue}
            onUpdateQueue={setReceivingQueue}
          />
        ) : activeModule === 'ETO Sterilization' ? (
          <ETOSterilizationModule
            user={user}
            onBackToDashboard={() => setActiveModule('Dashboard')}
            receivingQueue={receivingQueue}
            onUpdateQueue={setReceivingQueue}
          />
        ) : activeModule === 'Storage' ? (
          <StorageModule
            user={user}
            onBackToDashboard={() => setActiveModule('Dashboard')}
            receivingQueue={receivingQueue}
            onUpdateQueue={setReceivingQueue}
          />
        ) : activeModule === 'Issue / Dispatch' ? (
          <DispatchModule
            user={user}
            onBackToDashboard={() => setActiveModule('Dashboard')}
            receivingQueue={receivingQueue}
            onUpdateQueue={setReceivingQueue}
          />
        ) : activeModule === 'Traceability' ? (
          <TraceabilityModule
            user={user}
            onBackToDashboard={() => setActiveModule('Dashboard')}
            receivingQueue={receivingQueue}
          />
        ) : activeModule === 'Inventory' ? (
          <InventoryModule
            user={user}
            onBackToDashboard={() => setActiveModule('Dashboard')}
            onNavigateToTraceability={() => setActiveModule('Traceability')}
          />
        ) : activeModule === 'Equipment' ? (
          <EquipmentModule
            user={user}
            onBackToDashboard={() => setActiveModule('Dashboard')}
            onNavigateToTraceability={() => setActiveModule('Traceability')}
          />
        ) : (
          /* When clicking any of the other 14 modules */
          <ModulePlaceholder 
            moduleName={activeModule}
            onBackToDashboard={() => setActiveModule('Dashboard')}
          />
        )}
      </main>
    </div>
  );
};
