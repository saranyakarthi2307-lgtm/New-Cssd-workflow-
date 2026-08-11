import React, { useState } from 'react';
import { User } from '../../types';
import { SettingsCategory, AdminUser, WorkflowStageConfig, EquipmentIntegrationConfig, DiagnosticItem, ChangeControlRecord, AuditLogEntry, SettingAlert } from './types';
import { 
  INITIAL_GENERAL_SETTINGS, 
  INITIAL_CSSD_CONFIG, 
  INITIAL_WORKFLOW_STAGES, 
  INITIAL_USERS, 
  INITIAL_ROLE_MATRIX, 
  INITIAL_EQUIPMENT_INTEGRATIONS, 
  INITIAL_DIAGNOSTICS, 
  INITIAL_CHANGE_CONTROL, 
  INITIAL_AUDIT_LOGS, 
  INITIAL_SETTINGS_ALERTS 
} from './settingsData';

import { SettingsHeader } from './SettingsHeader';
import { SettingsMetrics } from './SettingsMetrics';
import { SettingsQuickBar } from './SettingsQuickBar';
import { SettingsCategoryNav } from './SettingsCategoryNav';
import { SettingsAlertCenter } from './SettingsAlertCenter';

import { GeneralSettingsView } from './views/GeneralSettingsView';
import { WorkflowConfigView } from './views/WorkflowConfigView';
import { UserManagementView } from './views/UserManagementView';
import { SecurityAuthView } from './views/SecurityAuthView';
import { BarcodeTraceabilityView } from './views/BarcodeTraceabilityView';
import { SterilizationIndicatorsView } from './views/SterilizationIndicatorsView';
import { EquipmentInventoryView } from './views/EquipmentInventoryView';
import { ReportsArchiveAuditView } from './views/ReportsArchiveAuditView';

import { UserEditModal } from './modals/UserEditModal';
import { ConfirmActionModal } from './modals/ConfirmActionModal';
import { CreatorMark } from '../Common/CreatorMark';
import { CheckCircle2, ShieldCheck, Download, Activity, FileText } from 'lucide-react';

interface SettingsModuleProps {
  user: User;
  onBackToDashboard: () => void;
}

export const SettingsModule: React.FC<SettingsModuleProps> = ({
  user,
  onBackToDashboard
}) => {
  // State initialization
  const [activeCategory, setActiveCategory] = useState<SettingsCategory>('General Settings');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Core settings data state
  const [generalSettings, setGeneralSettings] = useState(INITIAL_GENERAL_SETTINGS);
  const [cssdConfig, setCssdConfig] = useState(INITIAL_CSSD_CONFIG);
  const [workflowStages, setWorkflowStages] = useState<WorkflowStageConfig[]>(INITIAL_WORKFLOW_STAGES);
  const [usersList, setUsersList] = useState<AdminUser[]>(INITIAL_USERS);
  const [roleMatrix, setRoleMatrix] = useState(INITIAL_ROLE_MATRIX);
  const [equipmentList, setEquipmentList] = useState<EquipmentIntegrationConfig[]>(INITIAL_EQUIPMENT_INTEGRATIONS);
  const [diagnosticsList, setDiagnosticsList] = useState<DiagnosticItem[]>(INITIAL_DIAGNOSTICS);
  const [changeLogs, setChangeLogs] = useState<ChangeControlRecord[]>(INITIAL_CHANGE_CONTROL);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(INITIAL_AUDIT_LOGS);
  const [alertsList, setAlertsList] = useState<SettingAlert[]>(INITIAL_SETTINGS_ALERTS);

  // Modal states
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<AdminUser | null>(null);

  const [confirmModalState, setConfirmModalState] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    confirmLabel: string;
    actionType: 'reset-demo' | 'clear-records' | 'restore-defaults' | null;
  }>({
    isOpen: false,
    title: '',
    message: '',
    confirmLabel: '',
    actionType: null
  });

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const addAuditEvent = (action: string, moduleName: string, details: string) => {
    const newEntry: AuditLogEntry = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      user: `${user.employeeId} (${user.name})`,
      action,
      module: moduleName,
      details,
      ipAddress: '10.20.4.104',
      severity: action.includes('CHANGE') || action.includes('RESET') ? 'WARNING' : 'INFO'
    };
    setAuditLogs(prev => [newEntry, ...prev]);
  };

  // Quick action handling
  const handleQuickAction = (actionId: string) => {
    switch (actionId) {
      case 'save-config':
        handleSaveConfiguration();
        break;
      case 'reset-changes':
        setGeneralSettings(INITIAL_GENERAL_SETTINGS);
        setCssdConfig(INITIAL_CSSD_CONFIG);
        triggerToast('Configuration changes reset to active draft state.');
        break;
      case 'user-management':
        setActiveCategory('User Management');
        break;
      case 'role-permissions':
        setActiveCategory('Roles & Permissions');
        break;
      case 'security-settings':
        setActiveCategory('Security');
        break;
      case 'notification-settings':
        setActiveCategory('Notifications');
        break;
      case 'barcode-settings':
        setActiveCategory('Barcode / QR');
        break;
      case 'workflow-settings':
        setActiveCategory('Workflow Configuration');
        break;
      case 'run-diagnostics':
        setActiveCategory('System Diagnostics');
        handleRunDiagnostics();
        break;
      case 'export-config':
        handleExportConfigJSON();
        break;
      case 'view-audit-log':
        setActiveCategory('Audit Log');
        break;
      case 'restore-defaults':
        setConfirmModalState({
          isOpen: true,
          title: 'Restore Default Configuration',
          message: 'Are you sure you want to restore all system configuration settings to factory defaults? Any unsaved local edits will be overwritten.',
          confirmLabel: 'Restore Factory Defaults',
          actionType: 'restore-defaults'
        });
        break;
      default:
        break;
    }
  };

  const handleSaveConfiguration = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      const chgId = `CHG-2026-${Math.floor(Math.random() * 9000 + 1000)}`;
      const newChg: ChangeControlRecord = {
        id: chgId,
        changedField: `${activeCategory} Parameters`,
        previousValue: 'Previous Active Draft',
        newValue: 'Updated Configuration Saved',
        reason: 'Routine System Administration Update',
        changedBy: `${user.employeeId} (${user.name})`,
        dateTime: new Date().toISOString().replace('T', ' ').substring(0, 16),
        status: 'APPROVED',
        approver: 'EMP-1002 (Sister Priya Raman)',
        auditRef: `AUD-${Math.floor(Math.random() * 900000 + 100000)}`
      };
      setChangeLogs(prev => [newChg, ...prev]);
      addAuditEvent('CONFIGURATION CHANGE', activeCategory, `Saved system settings for ${activeCategory}. Created record ${chgId}.`);
      triggerToast(`Configuration saved successfully! Created change record ${chgId}.`);
    }, 600);
  };

  const handleRunDiagnostics = () => {
    const updated = diagnosticsList.map(d => ({
      ...d,
      status: 'ONLINE' as const,
      latency: `${Math.floor(Math.random() * 15 + 5)} ms`,
      lastChecked: new Date().toLocaleTimeString('en-GB')
    }));
    setDiagnosticsList(updated);
    addAuditEvent('DIAGNOSTICS EXECUTED', 'System Diagnostics', 'Executed 9 health check sweeps across core application engines.');
    triggerToast('System Diagnostics sweep completed. All 9 services running healthy.');
  };

  const handleExportConfigJSON = () => {
    const payload = JSON.stringify({
      generalSettings,
      cssdConfig,
      workflowStages,
      roleMatrix,
      exportedAt: new Date().toISOString(),
      exportedBy: user.employeeId
    }, null, 2);

    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CSSD_Connect_Config_Backup_${new Date().toISOString().substring(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);

    addAuditEvent('EXPORT', 'Data Management', 'Exported system configuration payload to JSON file.');
    triggerToast('System configuration exported successfully as JSON file.');
  };

  const handleSaveUserModal = (userData: Partial<AdminUser>) => {
    if (editingUser) {
      setUsersList(prev => prev.map(u => u.id === editingUser.id ? { ...u, ...userData } as AdminUser : u));
      addAuditEvent('EDIT', 'User Management', `Updated user details for ${userData.employeeId}`);
      triggerToast(`User account ${userData.employeeId} updated successfully.`);
    } else {
      const newUser: AdminUser = {
        id: `usr-${Date.now()}`,
        employeeId: userData.employeeId || `EMP-${Math.floor(Math.random() * 9000 + 1000)}`,
        name: userData.name || 'New Personnel',
        role: userData.role || 'Sterilization Specialist',
        department: userData.department || 'CSSD',
        status: 'ACTIVE',
        lastLogin: 'Never',
        authorizationLevel: userData.authorizationLevel || 'Level 2 — Technician',
        email: userData.email,
        phone: userData.phone
      };
      setUsersList(prev => [newUser, ...prev]);
      addAuditEvent('CREATE', 'User Management', `Provisioned new user ${newUser.employeeId} (${newUser.name})`);
      triggerToast(`Provisioned new personnel user ${newUser.employeeId} successfully.`);
    }
  };

  const handleToggleUserStatus = (userId: string) => {
    setUsersList(prev => prev.map(u => {
      if (u.id === userId) {
        const nextStatus = u.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
        addAuditEvent('STATUS CHANGE', 'User Management', `Changed user ${u.employeeId} status to ${nextStatus}`);
        return { ...u, status: nextStatus };
      }
      return u;
    }));
    triggerToast('User status updated successfully.');
  };

  const handleConfirmModalAction = () => {
    if (confirmModalState.actionType === 'restore-defaults') {
      setGeneralSettings(INITIAL_GENERAL_SETTINGS);
      setCssdConfig(INITIAL_CSSD_CONFIG);
      setWorkflowStages(INITIAL_WORKFLOW_STAGES);
      addAuditEvent('RESTORE DEFAULTS', 'General Settings', 'Restored system configuration to default values.');
      triggerToast('Restored all settings to default values.');
    } else if (confirmModalState.actionType === 'reset-demo') {
      addAuditEvent('RESET', 'Data Management', 'Reset demo simulation dataset.');
      triggerToast('Demo data reset completed.');
    } else if (confirmModalState.actionType === 'clear-records') {
      addAuditEvent('CLEAR', 'Data Management', 'Cleared simulation records.');
      triggerToast('Cleared simulation records.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12 animate-fade-in">
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-slate-900 border border-cyan-500 text-cyan-300 px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-fade-in font-medium text-xs">
          <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. PAGE HEADER & SAFETY NOTICE */}
      <SettingsHeader user={user} onBackToDashboard={onBackToDashboard} />

      {/* 2. SETTINGS DASHBOARD METRICS */}
      <SettingsMetrics 
        activeUsersCount={usersList.filter(u => u.status === 'ACTIVE').length}
        pendingApprovalsCount={changeLogs.filter(c => c.status === 'PENDING').length + 2}
        securityAlertsCount={alertsList.filter(a => a.priority === 'HIGH').length}
        onQuickNavigate={(cat) => setActiveCategory(cat as SettingsCategory)}
      />

      {/* 3. UNIVERSAL SETTINGS SEARCH & QUICK ACTIONS BAR */}
      <SettingsQuickBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onClearSearch={() => setSearchQuery('')}
        onQuickAction={handleQuickAction}
        isSaving={isSaving}
      />

      {/* 4. ALERT CENTER */}
      {alertsList.length > 0 && (
        <SettingsAlertCenter
          alerts={alertsList}
          onActionClick={(alt) => {
            setActiveCategory(alt.relatedModule as any || 'Workflow Configuration');
            triggerToast(`Navigated to ${alt.relatedModule} to inspect alert.`);
          }}
          onDismissAlert={(altId) => {
            setAlertsList(prev => prev.filter(a => a.id !== altId));
            triggerToast('Alert dismissed.');
          }}
        />
      )}

      {/* 5. MAIN SETTINGS WORKSTATION LAYOUT (NAV + CONTENT) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Left Column: 20 Categories Sidebar Navigation */}
        <div className="lg:col-span-1">
          <SettingsCategoryNav
            activeCategory={activeCategory}
            onSelectCategory={(cat) => setActiveCategory(cat)}
          />
        </div>

        {/* Right Column: Active Category Content View */}
        <div className="lg:col-span-3 space-y-6">
          {activeCategory === 'General Settings' || activeCategory === 'CSSD Configuration' ? (
            <GeneralSettingsView
              generalSettings={generalSettings}
              cssdConfig={cssdConfig}
              onUpdateGeneralSettings={setGeneralSettings}
              onUpdateCssdConfig={setCssdConfig}
              onSave={handleSaveConfiguration}
              onReset={() => {
                setGeneralSettings(INITIAL_GENERAL_SETTINGS);
                setCssdConfig(INITIAL_CSSD_CONFIG);
                triggerToast('Reset form to active configuration.');
              }}
              onRestoreDefaults={() => handleQuickAction('restore-defaults')}
              isSaving={isSaving}
            />
          ) : activeCategory === 'Workflow Configuration' ? (
            <WorkflowConfigView
              workflowStages={workflowStages}
              onUpdateStage={(stageId, fields) => {
                setWorkflowStages(prev => prev.map(s => s.id === stageId ? { ...s, ...fields } : s));
              }}
              onSave={handleSaveConfiguration}
              onReset={() => {
                setWorkflowStages(INITIAL_WORKFLOW_STAGES);
                triggerToast('Reset workflow stages.');
              }}
            />
          ) : activeCategory === 'User Management' || activeCategory === 'Roles & Permissions' ? (
            <UserManagementView
              users={usersList}
              roleMatrix={roleMatrix}
              onOpenUserModal={(usr) => {
                setEditingUser(usr || null);
                setIsUserModalOpen(true);
              }}
              onToggleUserStatus={handleToggleUserStatus}
              onResetUserPassword={(uId) => {
                addAuditEvent('PASSWORD RESET', 'User Management', `Triggered password reset for user ID ${uId}`);
                triggerToast('Password reset token generated and sent to user email.');
              }}
              onViewAudit={(uId) => {
                setActiveCategory('Audit Log');
                triggerToast(`Filtered audit logs for user ID ${uId}`);
              }}
              onUpdateRoleMatrix={setRoleMatrix}
            />
          ) : activeCategory === 'Security' || activeCategory === 'Authentication' || activeCategory === 'Notifications' ? (
            <SecurityAuthView
              onSaveSecurity={handleSaveConfiguration}
            />
          ) : activeCategory === 'Barcode / QR' || activeCategory === 'Traceability' ? (
            <BarcodeTraceabilityView
              onSimulateScan={() => {
                addAuditEvent('SCAN SIMULATION', 'Barcode / QR', 'Executed 2D barcode scan simulation test.');
                triggerToast('Barcode Scan Simulation Successful! Entity: TRAY-OT-8042-2026 Verified.');
              }}
              onPrintLabel={(identifier) => {
                addAuditEvent('PRINT LABEL', 'Barcode / QR', `Generated label print job for ${identifier}`);
                triggerToast(`Label Print Spooled for ${identifier}. Sent to Terminal #04 printer.`);
              }}
            />
          ) : activeCategory === 'Sterilization Configuration' || activeCategory === 'BI / CI Configuration' ? (
            <SterilizationIndicatorsView />
          ) : activeCategory === 'Equipment Integration' || activeCategory === 'Inventory Configuration' ? (
            <EquipmentInventoryView
              equipmentList={equipmentList}
              onToggleEquipmentStatus={(eqId) => {
                setEquipmentList(prev => prev.map(e => {
                  if (e.id === eqId) {
                    const nextSt = e.status === 'CONNECTED — SIMULATION' ? 'MAINTENANCE' : 'CONNECTED — SIMULATION';
                    addAuditEvent('EQUIPMENT CHANGE', 'Equipment Integration', `Changed status for ${e.code} to ${nextSt}`);
                    return { ...e, status: nextSt };
                  }
                  return e;
                }));
                triggerToast('Equipment integration status updated.');
              }}
            />
          ) : (
            /* Reports, Archive, Audit Log, Data Management, System Diagnostics, About CSSD Connect */
            <ReportsArchiveAuditView
              diagnostics={diagnosticsList}
              changeLogs={changeLogs}
              auditLogs={auditLogs}
              onRunDiagnostics={handleRunDiagnostics}
              onExportDiagnostics={() => {
                addAuditEvent('EXPORT', 'System Diagnostics', 'Exported diagnostic health report.');
                triggerToast('Diagnostic report exported to CSV.');
              }}
              onResetDemoData={() => {
                setConfirmModalState({
                  isOpen: true,
                  title: 'Reset Demo Data',
                  message: 'This will reset all simulated operational records back to initial shift state. Continue?',
                  confirmLabel: 'Confirm Reset',
                  actionType: 'reset-demo'
                });
              }}
              onClearRecords={() => {
                setConfirmModalState({
                  isOpen: true,
                  title: 'Clear Simulation Records',
                  message: 'This action will clear all temporary test records generated during this session. Continue?',
                  confirmLabel: 'Clear Records',
                  actionType: 'clear-records'
                });
              }}
              onRestoreDataset={() => {
                setConfirmModalState({
                  isOpen: true,
                  title: 'Restore Demo Dataset',
                  message: 'Restore default hospital dataset containing 32 users, 18 workflow rules, and 5 equipment endpoints?',
                  confirmLabel: 'Restore Dataset',
                  actionType: 'reset-demo'
                });
              }}
              onExportConfigJSON={handleExportConfigJSON}
            />
          )}
        </div>
      </div>

      {/* Modals */}
      <UserEditModal
        isOpen={isUserModalOpen}
        onClose={() => setIsUserModalOpen(false)}
        user={editingUser}
        onSaveUser={handleSaveUserModal}
      />

      <ConfirmActionModal
        isOpen={confirmModalState.isOpen}
        onClose={() => setConfirmModalState(prev => ({ ...prev, isOpen: false }))}
        title={confirmModalState.title}
        message={confirmModalState.message}
        confirmLabel={confirmModalState.confirmLabel}
        onConfirm={handleConfirmModalAction}
      />

      {/* Creator Attribution & Footer */}
      <div className="pt-8 text-center space-y-2 border-t border-slate-800/80">
        <p className="text-xs text-slate-400 font-mono">
          CSSD Connect Platform • System Administration Workstation • DEMO / FRONTEND SIMULATION
        </p>
        <CreatorMark variant="footer" />
      </div>
    </div>
  );
};
