import React from 'react';
import { 
  Construction, 
  ArrowLeft, 
  Layers, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2, 
  QrCode, 
  Plus, 
  FileSpreadsheet
} from 'lucide-react';
import { NavModule } from '../../types';
import { CreatorMark } from '../Common/CreatorMark';

interface ModulePlaceholderProps {
  moduleName: NavModule;
  onBackToDashboard: () => void;
}

export const ModulePlaceholder: React.FC<ModulePlaceholderProps> = ({
  moduleName,
  onBackToDashboard,
}) => {
  const getModuleDetails = (name: NavModule) => {
    switch (name) {
      case 'Receiving':
        return {
          description: 'Contaminated surgical instrument tray intake, barcoding, and contaminated zone logging from OR and clinics.',
          features: ['Barcode / RFID Tray Intake', 'OR Return Verification', 'Gross Contamination Tagging', 'Biohazard Zone Tracking']
        };
      case 'Cleaning / Decontamination':
        return {
          description: 'Manual enzymatic pre-soak, ultrasonic cleaning, and automated washer-disinfector cycle assignment.',
          features: ['Enzymatic Dosing Monitor', 'Ultrasonic Cavitation Timer', 'Washer Disinfector Thermal Disinfection Logs', 'PPE Checklist']
        };
      case 'Inspection & Assembly':
        return {
          description: 'Magnified instrument inspection, functionality testing, and surgical tray assembly against master recipe lists.',
          features: ['Digital Recipe Recipe Cards', 'Instrument Missing Items Alert', 'Lumen Flushing Verification', 'Sharpness & Joint Inspection']
        };
      case 'Packaging':
        return {
          description: 'Sterilization pouch heat sealing, double-wrapping in barrier textiles, and Type 5 integrating indicator insertion.',
          features: ['Rotary Heat Sealer Temp Sync', 'Pouch Integrity Barcode Print', 'Chemical Indicator Verification', 'Double Wrap Expiration Calculator']
        };
      case 'Sterilization':
        return {
          description: 'Steam autoclave load building, biological indicator test pack placement, and real-time cycle parameter tracking.',
          features: ['Autoclave Chamber Load Builder', 'Steam Penetration Monitor', 'Cycle Hold Time Verification', 'Cooling Bay Timer']
        };
      case 'ETO Sterilization':
        return {
          description: 'Ethylene Oxide low-temperature gas sterilization for heat-sensitive scopes and delicate instruments.',
          features: ['Gas Humidity & Pressure Log', '24-Hour Aeration Chamber Timer', 'Gas Residual Safety Check', 'Specialty Scope Tracker']
        };
      case 'Storage':
        return {
          description: 'Sterile holding room inventory location management, shelf life tracking, and environmental monitoring.',
          features: ['Positive Pressure Room Monitor', 'HEPA Filter Air Exchange Log', 'FEFO (First Expired First Out)', 'Shelf Bin QR Mapping']
        };
      case 'Issue / Dispatch':
        return {
          description: 'Surgical case cart pick lists, emergency OR requisitions, and sterile pack handoff sign-offs.',
          features: ['OR Schedule Integration', 'Case Cart Picklist Verification', 'Stat OR Request Priority Dispatch', 'Custodian Digital Signature']
        };
      case 'Traceability':
        return {
          description: 'Full audit trail tracing surgical instruments from patient surgery back to specific autoclave cycle and operator.',
          features: ['Patient Medical Record (EHR) Link', 'Serial Number History', 'Recall Execution Protocol', 'Batch Load Breakdown']
        };
      case 'Inventory':
        return {
          description: 'Surgical instrument stock levels, replacement order triggers, and pouch/wrap consumable tracking.',
          features: ['Min/Max Par Level Alerts', 'Consumables Usage Forecast', 'Vendor Catalog Management', 'Damaged Instrument Scrap Log']
        };
      case 'Equipment':
        return {
          description: 'Preventive maintenance schedules, calibration logs, and equipment downtime logs for autoclaves & washers.',
          features: ['Biomedical Service Tickets', 'Calibration Records', 'PM Countdown Alert', 'Validation Run Certificates']
        };
      case 'Chemical Indicators':
        return {
          description: 'Type 1 through Type 6 chemical indicator batch testing, color change verification, and lot tracking.',
          features: ['Color Change Spectrometry Pass/Fail', 'Lot Expiry Monitoring', 'Class 5 Integrator Database', 'Daily Pass Rate Analytics']
        };
      case 'Biological Indicators':
        return {
          description: 'Rapid fluorometric reader incubator logs, spore vial lot controls, and 24-hr incubation result archives.',
          features: ['Auto Reader USB Sync', 'Negative Control Verification', 'Incubation Alarm Sentinel', 'AAMI Compliance Certificate']
        };
      case 'Staff':
        return {
          description: 'CSSD technician shift rosters, competency certifications, and decontamination PPE training records.',
          features: ['Shift Duty Assignment', 'IAHCSMM / CBSPD Certification Tracking', 'Station Rotation Log', 'Audit Competency Matrix']
        };
      case 'Reports':
        return {
          description: 'Comprehensive CSSD operational metrics, sterilization pass rates, OR turnaround times, and audit exports.',
          features: ['PDF/Excel Shift Reports', 'Turnaround Time Analytics', 'Sterilization Failure Pareto Chart', 'OR Satisfaction Score']
        };
      case 'Archive':
        return {
          description: 'Long-term digital archives for physical autoclave graph printouts, Bowie-Dick sheets, and BI test records.',
          features: ['10-Year Medical Legal Storage', 'Digital Document OCR Search', 'Regulatory Inspector Export', 'Tamper-Proof Audit Log']
        };
      case 'Settings':
        return {
          description: 'CSSD system parameters, printer setup, barcode scanner configuration, and user permissions.',
          features: ['Autoclave Parameter Thresholds', 'Zebra Barcode Printer Drivers', 'User Role & RBAC Rights', 'Hospital EHR API Link']
        };
      default:
        return {
          description: 'Advanced Central Sterile Supply Department workflow module.',
          features: ['Real-Time Data Processing', 'Traceability Protocol', 'Quality Standards', 'Audit Record Sync']
        };
    }
  };

  const details = getModuleDetails(moduleName);

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 space-y-6 animate-fade-in">
      {/* Top Return Navigation Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBackToDashboard}
          id="back-to-dashboard-btn"
          className="inline-flex items-center gap-2 py-2.5 px-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-cyan-300 text-xs font-semibold shadow-md transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Operations Dashboard</span>
        </button>

        <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
          CSSD Connect v2.4 • Active
        </span>
      </div>

      {/* Main Module Card */}
      <div className="relative overflow-hidden bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-teal-400 to-blue-600" />

        {/* Module Title Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>CSSD Module Standard</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
              {moduleName}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl leading-relaxed">
              {details.description}
            </p>
          </div>

          <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl shrink-0 text-center space-y-1">
            <div className="p-2 bg-cyan-500/10 text-cyan-400 rounded-xl inline-block mb-1">
              <Construction className="w-6 h-6 animate-pulse" />
            </div>
            <p className="text-[11px] font-bold text-slate-200 uppercase tracking-wider">Module Coming Next</p>
            <p className="text-[10px] text-slate-500 font-mono">Phase 2 Extension</p>
          </div>
        </div>

        {/* Planned Features Grid */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            Core Standard Features Planned for {moduleName}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {details.features.map((feature, idx) => (
              <div 
                key={idx}
                className="p-3.5 bg-slate-950/70 border border-slate-800/90 rounded-2xl text-xs text-slate-300 flex items-center gap-3"
              >
                <div className="w-5 h-5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center shrink-0 font-bold text-[10px]">
                  {idx + 1}
                </div>
                <span className="font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Simulated Quick Action Bar */}
        <div className="p-4 bg-slate-950/90 border border-slate-800 rounded-2xl space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-teal-400" />
              Interactive Workstation Preview
            </span>
            <span className="text-[10px] font-mono text-slate-500">Live Station Ready</span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button 
              type="button" 
              onClick={() => alert(`Barcode Scanner initiated for ${moduleName}`)}
              id="btn-scan-barcode"
              className="py-2 px-3.5 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 rounded-xl text-xs font-medium flex items-center gap-2 transition-all"
            >
              <QrCode className="w-3.5 h-3.5 text-cyan-400" />
              <span>Scan Barcode / QR</span>
            </button>

            <button 
              type="button" 
              onClick={() => alert(`New entry form launched for ${moduleName}`)}
              id="btn-new-entry"
              className="py-2 px-3.5 bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 border border-cyan-500/40 rounded-xl text-xs font-medium flex items-center gap-2 transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New {moduleName} Batch</span>
            </button>

            <button 
              type="button" 
              onClick={() => alert(`Generating audit report for ${moduleName}...`)}
              id="btn-export-report"
              className="py-2 px-3.5 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 rounded-xl text-xs font-medium flex items-center gap-2 transition-all"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-teal-400" />
              <span>Export Audit Log</span>
            </button>
          </div>
        </div>

        {/* Return Button */}
        <div className="pt-2 text-center">
          <button
            onClick={onBackToDashboard}
            id="bottom-back-dashboard-btn"
            className="py-3 px-6 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold text-xs rounded-2xl shadow-lg transition-all"
          >
            Return to Operations Dashboard Overview
          </button>
        </div>
      </div>

      <CreatorMark variant="footer" />
    </div>
  );
};
