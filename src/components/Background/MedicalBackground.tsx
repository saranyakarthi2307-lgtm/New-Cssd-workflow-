import React from 'react';
import { 
  ShieldCheck, 
  Activity, 
  Thermometer, 
  Disc3, 
  Flame, 
  Wind, 
  Sparkles,
  Layers,
  Cpu,
  CheckCircle2,
  Lock,
  Box,
  TrendingUp,
  FileText,
  UserCheck
} from 'lucide-react';
import { useCSSD } from '../../context/CSSDContext';
import { NavModule } from '../../types';
import { 
  MODULE_BACKGROUND_CONFIGS, 
  BackgroundModuleKey 
} from './workflowBackgrounds';
import { SteamTechnicianVisual } from './SteamTechnicianVisual';

interface MedicalBackgroundProps {
  activeModule?: NavModule | 'Login';
}

export const MedicalBackground: React.FC<MedicalBackgroundProps> = ({ 
  activeModule: propModule 
}) => {
  // Determine current active module from props or context fallback
  let currentKey: BackgroundModuleKey = propModule || 'Login';

  try {
    const cssdContext = useCSSD();
    if (cssdContext && cssdContext.activeModule) {
      currentKey = cssdContext.activeModule;
    }
  } catch (e) {
    // Graceful fallback if rendered outside CSSDProvider
  }

  const config = MODULE_BACKGROUND_CONFIGS[currentKey] || MODULE_BACKGROUND_CONFIGS['Dashboard'];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden select-none -z-10 bg-slate-950 transition-colors duration-700">
      {/* 1. Dynamic Environment Gradient Overlay */}
      <div className={`absolute inset-0 bg-gradient-to-br ${config.gradientOverlay} transition-all duration-1000 opacity-90`} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-900/40 via-slate-950/80 to-slate-950" />

      {/* 2. Sterile Mesh Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.035]" 
        style={{
          backgroundImage: `radial-gradient(#38bdf8 1px, transparent 1px), radial-gradient(#0284c7 1px, #0f172a 1px)`,
          backgroundSize: '36px 36px',
          backgroundPosition: '0 0, 18px 18px'
        }}
      />

      {/* 3. Dynamic Ambient Lighting & Depth Rays */}
      <div className={`absolute -top-28 left-1/2 -translate-x-1/2 w-[55rem] h-[32rem] ${config.glowColor} blur-3xl rounded-full transition-all duration-1000`} />
      <div className={`absolute top-1/3 -left-36 w-[30rem] h-[30rem] ${config.glowColor} rounded-full blur-3xl animate-pulse transition-all duration-1000`} style={{ animationDuration: '10s' }} />
      <div className="absolute bottom-10 -right-36 w-[34rem] h-[34rem] bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '12s' }} />

      {/* 4. Operating Theatre (OT) Surgical Field Overlay (if module relates to OT or Dispatch) */}
      {config.showOTContext && (
        <div className="absolute top-6 left-1/2 -translate-x-1/2 opacity-15 sm:opacity-20 text-cyan-300 mix-blend-screen pointer-events-none">
          <svg width="400" height="120" viewBox="0 0 400 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Dual Surgical Overhead Light Rings */}
            <circle cx="140" cy="40" r="32" stroke="currentColor" strokeWidth="2" strokeDasharray="6 3" />
            <circle cx="140" cy="40" r="18" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="260" cy="40" r="32" stroke="currentColor" strokeWidth="2" strokeDasharray="6 3" />
            <circle cx="260" cy="40" r="18" stroke="currentColor" strokeWidth="1.5" />
            {/* Surgical Cone Beam Rays */}
            <path d="M110 45 L50 110 H230 L170 45 Z" fill="currentColor" opacity="0.08" />
            <path d="M230 45 L170 110 H350 L290 45 Z" fill="currentColor" opacity="0.08" />
            <text x="200" y="112" textAnchor="middle" fill="currentColor" fontSize="9" fontFamily="monospace" letterSpacing="2">
              OPERATING_THEATRE_STERILE_FIELD_LINE
            </text>
          </svg>
        </div>
      )}

      {/* 5. MODULE SPECIFIC OPERATIONAL SILHOUETTE GRAPHICS */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Steam Sterilization / Autoclave Department CSSD Technician Visual (Page Specific) */}
        {currentKey === 'Sterilization' && (
          <div className="absolute top-16 sm:top-10 right-0 sm:right-6 md:right-12 lg:right-20 w-[200px] xs:w-[260px] sm:w-[380px] md:w-[480px] lg:w-[580px] opacity-10 sm:opacity-25 md:opacity-35 lg:opacity-40 transition-all duration-700 mix-blend-screen pointer-events-none filter backdrop-blur-[0.5px]">
            <SteamTechnicianVisual />
          </div>
        )}

        {/* ETO Sterilization Vault Silhouette */}
        {currentKey === 'ETO Sterilization' && (
          <div className="absolute top-12 right-8 sm:right-20 opacity-20 sm:opacity-25 text-amber-400 mix-blend-screen transition-all duration-700">
            <svg width="280" height="240" viewBox="0 0 280 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Rectangular ETO Vault Door */}
              <rect x="30" y="20" width="220" height="190" rx="16" stroke="currentColor" strokeWidth="3" />
              <rect x="45" y="35" width="190" height="160" rx="10" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 4" />
              {/* Heavy Locking Handles */}
              <rect x="15" y="90" width="18" height="50" rx="4" fill="currentColor" />
              <rect x="247" y="90" width="18" height="50" rx="4" fill="currentColor" />
              {/* Gas Aeration Duct & Sensor */}
              <circle cx="140" cy="115" r="40" stroke="currentColor" strokeWidth="2" />
              <path d="M120 115 H160 M140 95 V135" stroke="currentColor" strokeWidth="2" />
              <text x="140" y="225" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="monospace" letterSpacing="1.5">
                ETO_GAS_AERATION_VAULT_ACTIVE
              </text>
            </svg>
          </div>
        )}

        {/* Low-Temperature Plasma Sterilization Silhouette */}
        {currentKey === 'Plasma / Low-Temperature Sterilization' && (
          <div className="absolute top-12 right-8 sm:right-20 opacity-20 sm:opacity-25 text-purple-400 mix-blend-screen transition-all duration-700">
            <svg width="280" height="240" viewBox="0 0 280 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="40" y="30" width="200" height="180" rx="20" stroke="currentColor" strokeWidth="3" />
              <circle cx="140" cy="110" r="50" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
              {/* Plasma Discharge Waves */}
              <path d="M100 110 Q120 90 140 110 T180 110" stroke="currentColor" strokeWidth="2.5" fill="none" />
              <path d="M100 120 Q120 140 140 120 T180 120" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.6" />
              <rect x="70" y="175" width="100" height="20" rx="6" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>
        )}

        {/* Cleaning & Decontamination Washer Silhouette */}
        {currentKey === 'Cleaning / Decontamination' && (
          <div className="absolute top-12 right-8 sm:right-20 opacity-20 sm:opacity-25 text-emerald-400 mix-blend-screen transition-all duration-700">
            <svg width="280" height="240" viewBox="0 0 280 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="30" y="25" width="220" height="190" rx="16" stroke="currentColor" strokeWidth="3" />
              <rect x="50" y="45" width="180" height="120" rx="12" stroke="currentColor" strokeWidth="1.5" />
              {/* Rotating Spray Arms */}
              <line x1="140" y1="65" x2="140" y2="145" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="140" cy="105" r="8" fill="currentColor" />
              <path d="M70 105 C90 85 110 125 140 105 C170 85 190 125 210 105" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
              <text x="140" y="200" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="monospace">
                WASHER_DISINFECTOR_93°C
              </text>
            </svg>
          </div>
        )}

        {/* Packaging Workstation Silhouette */}
        {currentKey === 'Packaging' && (
          <div className="absolute top-12 right-8 sm:right-20 opacity-20 sm:opacity-25 text-indigo-400 mix-blend-screen transition-all duration-700">
            <svg width="280" height="240" viewBox="0 0 280 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="40" y="40" width="200" height="140" rx="10" stroke="currentColor" strokeWidth="2" strokeDasharray="8 4" />
              <line x1="40" y1="80" x2="240" y2="80" stroke="currentColor" strokeWidth="3" />
              {/* Impulse Sealer Bar */}
              <rect x="60" y="100" width="160" height="12" rx="4" fill="currentColor" opacity="0.3" stroke="currentColor" strokeWidth="1.5" />
              <path d="M90 60 L120 60 M160 60 L190 60" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
        )}

        {/* Inspection & Assembly Silhouette */}
        {currentKey === 'Inspection & Assembly' && (
          <div className="absolute top-12 right-8 sm:right-20 opacity-20 sm:opacity-25 text-teal-300 mix-blend-screen transition-all duration-700">
            <svg width="280" height="240" viewBox="0 0 280 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="140" cy="100" r="65" stroke="currentColor" strokeWidth="3" />
              <circle cx="140" cy="100" r="50" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
              {/* Surgical Scissors inside Magnifier Ring */}
              <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="115" cy="125" r="8" />
                <circle cx="165" cy="125" r="8" />
                <path d="M120 118 L155 70 M160 118 L125 70" />
              </g>
            </svg>
          </div>
        )}

        {/* Traceability Silhouette */}
        {currentKey === 'Traceability' && (
          <div className="absolute top-12 right-8 sm:right-20 opacity-20 sm:opacity-25 text-cyan-400 mix-blend-screen transition-all duration-700">
            <svg width="280" height="240" viewBox="0 0 280 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="50" y="40" width="180" height="160" rx="12" stroke="currentColor" strokeWidth="2" />
              {/* GS1 Matrix Grid Nodes */}
              <path d="M70 60 H210 M70 100 H210 M70 140 H210 M70 180 H210" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="50" y1="120" x2="230" y2="120" stroke="currentColor" strokeWidth="3" className="animate-pulse" />
            </svg>
          </div>
        )}

        {/* Universal Surgical Instruments (Bottom Left) */}
        <div className="absolute bottom-12 left-8 sm:left-16 opacity-15 sm:opacity-20 mix-blend-screen text-slate-300 transition-all duration-700">
          <svg width="260" height="160" viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="20" width="220" height="120" rx="14" stroke="currentColor" strokeWidth="2.5" />
            <path d="M40 20 V140 M70 20 V140 M100 20 V140 M130 20 V140 M160 20 V140 M190 20 V140 M220 20 V140" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
            <path d="M50 50 L120 50 M50 75 L120 75 M150 60 L210 60" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      {/* 6. Dynamic Atmospheric Telemetry Bar (Top Left & Top Right) */}
      <div className="absolute top-12 left-6 sm:left-12 flex items-center gap-2.5 font-mono text-[11px] tracking-wider transition-all duration-500 z-0">
        <Activity className={`w-4 h-4 animate-pulse ${config.primaryAccent}`} />
        <span className={`${config.primaryAccent} font-semibold uppercase tracking-widest`}>
          {config.title}
        </span>
      </div>

      <div className="absolute top-12 right-8 sm:right-16 hidden md:flex items-center gap-2 font-mono text-[11px] tracking-wider text-slate-400/80 z-0">
        <div className={`px-2.5 py-0.5 rounded-full border ${config.accentBorder} ${config.badgeBg} font-semibold text-[10px]`}>
          {config.telemetryCode}
        </div>
      </div>

      <div className="absolute bottom-10 left-12 hidden lg:flex items-center gap-2 font-mono text-[11px] tracking-wider text-slate-400/70 z-0">
        <Disc3 className="w-4 h-4 animate-spin text-cyan-400/60" style={{ animationDuration: '24s' }} />
        <span>STERILE_PROCESSING_ENVIRONMENT // ISO_13485</span>
      </div>

      <div className="absolute bottom-10 right-12 hidden lg:flex items-center gap-2 font-mono text-[11px] tracking-wider text-slate-400/70 z-0">
        <ShieldCheck className="w-4 h-4 text-emerald-400/60" />
        <span>CSSD_CONNECT_V2.4</span>
      </div>

      {/* Subtle Frame Edge Borders */}
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
      <div className="absolute left-0 right-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
    </div>
  );
};
