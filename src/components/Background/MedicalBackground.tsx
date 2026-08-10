import React from 'react';
import { ShieldCheck, Activity, Thermometer, Disc3, Flame, Wind, Sparkles } from 'lucide-react';

export const MedicalBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden select-none -z-10 bg-slate-950">
      {/* Deep medical color gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-950/50 via-slate-950 to-slate-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-cyan-950/60 via-slate-950/90 to-transparent" />

      {/* Subtle sterile mesh grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.04]" 
        style={{
          backgroundImage: `radial-gradient(#38bdf8 1px, transparent 1px), radial-gradient(#0284c7 1px, #0f172a 1px)`,
          backgroundSize: '36px 36px',
          backgroundPosition: '0 0, 18px 18px'
        }}
      />

      {/* Atmospheric lighting & depth rays */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[50rem] h-[30rem] bg-gradient-to-b from-cyan-500/10 via-blue-600/5 to-transparent blur-3xl rounded-full" />
      <div className="absolute top-1/4 -left-32 w-[28rem] h-[28rem] bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '9s' }} />
      <div className="absolute bottom-10 -right-32 w-[32rem] h-[32rem] bg-blue-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '11s' }} />

      {/* ========================================================================= */}
      {/* REALISTIC CSSD INSTRUMENTS & STERILIZATION EQUIPMENT BACKGROUND SILHOUETTES */}
      {/* ========================================================================= */}

      {/* Top Left: Stainless Steel Surgical Scissors & Artery Forceps */}
      <div className="absolute top-8 left-6 sm:left-12 opacity-15 sm:opacity-20 mix-blend-screen text-cyan-300 blur-[0.4px]">
        <svg width="220" height="220" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Surgical Scissors */}
          <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="40" cy="160" r="14" strokeWidth="2.5" />
            <circle cx="85" cy="160" r="14" strokeWidth="2.5" />
            <path d="M48 148 L100 40 M77 148 L115 55" />
            <line x1="85" y1="92" x2="85" y2="92" strokeWidth="6" strokeLinecap="round" />
            <path d="M100 40 Q110 20 125 15" strokeWidth="3" />
            <path d="M115 55 Q125 35 130 25" strokeWidth="3" />
          </g>
          {/* Artery Forceps / Hemostat Clamps */}
          <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.8" transform="rotate(35 110 110)">
            <circle cx="110" cy="170" r="12" />
            <circle cx="150" cy="170" r="12" />
            <path d="M118 160 L140 70 M142 160 L145 80" />
            <path d="M140 70 C145 50 150 30 152 20" strokeWidth="2.5" />
            <path d="M145 80 C150 60 155 40 158 30" strokeWidth="2.5" />
            {/* Locking ratchet serrations */}
            <line x1="128" y1="135" x2="136" y2="135" strokeWidth="2" />
          </g>
        </svg>
      </div>

      {/* Top Right: Autoclave Chamber Door & Digital Telemetry Panel */}
      <div className="absolute top-10 right-6 sm:right-16 opacity-15 sm:opacity-25 mix-blend-screen text-blue-300 blur-[0.3px]">
        <svg width="260" height="220" viewBox="0 0 260 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Round Steam Autoclave Hatch */}
          <circle cx="130" cy="110" r="85" stroke="currentColor" strokeWidth="3" strokeDasharray="8 6" />
          <circle cx="130" cy="110" r="70" stroke="currentColor" strokeWidth="2" />
          <circle cx="130" cy="110" r="50" stroke="currentColor" strokeWidth="1.5" />
          {/* Heavy Locking Pins around door */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const x = 130 + 78 * Math.cos(rad);
            const y = 110 + 78 * Math.sin(rad);
            return <circle key={i} cx={x} cy={y} r="5" fill="currentColor" />;
          })}
          {/* Pressure Gauge Hand */}
          <line x1="130" y1="110" x2="155" y2="85" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="130" cy="110" r="4" fill="currentColor" />
        </svg>
      </div>

      {/* Bottom Left: Stainless Steel Instrument Mesh Tray with Clamps & Scalpel Handles */}
      <div className="absolute bottom-12 left-8 sm:left-20 opacity-15 sm:opacity-20 mix-blend-screen text-teal-300 blur-[0.4px]">
        <svg width="280" height="180" viewBox="0 0 280 180" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Surgical Instrument DIN Tray Outer Rim */}
          <rect x="20" y="30" width="240" height="120" rx="16" stroke="currentColor" strokeWidth="3" />
          {/* Perforated Mesh Grid Inside Tray */}
          <path d="M40 30 V150 M70 30 V150 M100 30 V150 M130 30 V150 M160 30 V150 M190 30 V150 M220 30 V150" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
          <path d="M20 50 H260 M20 80 H260 M20 110 H260 M20 130 H260" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
          {/* Retractors & Towel Clamps lying in tray */}
          <path d="M50 60 C80 60 110 50 140 60 L145 90 C110 80 80 90 50 90 Z" fill="currentColor" opacity="0.15" stroke="currentColor" strokeWidth="1.5" />
          <path d="M160 70 L230 70 M160 85 L230 85" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>

      {/* Bottom Right: Biological Indicator Vial & Heat Seal Sterilization Pouch Outline */}
      <div className="absolute bottom-10 right-10 sm:right-24 opacity-15 sm:opacity-20 mix-blend-screen text-cyan-300 blur-[0.3px]">
        <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Sterilization Pouch Indicator Chevron */}
          <rect x="30" y="20" width="140" height="160" rx="8" stroke="currentColor" strokeWidth="2" strokeDasharray="6 3" />
          <path d="M30 45 H170" stroke="currentColor" strokeWidth="2" />
          {/* Chemical Indicator Color Change Arrow */}
          <path d="M60 32 L100 32 L110 32" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          {/* Biological Indicator Spore Ampoule */}
          <rect x="85" y="65" width="30" height="90" rx="15" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="100" cy="120" r="8" fill="currentColor" opacity="0.4" />
          <path d="M85 85 H115" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>

      {/* Floating subtle medical & CSSD icons & telemetry in backdrop */}
      <div className="absolute top-12 left-12 text-cyan-400/20 flex items-center gap-2 font-mono text-[11px] tracking-wider">
        <Activity className="w-4 h-4 animate-pulse text-cyan-400/40" />
        <span>CSSD_STERILE_PROCESSING_ZONE // ACTIVE</span>
      </div>

      <div className="absolute top-12 right-16 text-blue-400/20 hidden md:flex items-center gap-2 font-mono text-[11px] tracking-wider">
        <Thermometer className="w-4 h-4" />
        <span>HIGH_VAC_STEAM: 134.0°C (3.15 BAR)</span>
      </div>

      <div className="absolute bottom-14 left-16 text-cyan-400/20 hidden md:flex items-center gap-2 font-mono text-[11px] tracking-wider">
        <Disc3 className="w-4 h-4 animate-spin" style={{ animationDuration: '22s' }} />
        <span>STERILE_TRACEABILITY_PROTOCOL_V2.4</span>
      </div>

      <div className="absolute bottom-12 right-12 text-slate-400/20 hidden lg:flex items-center gap-2 font-mono text-[11px] tracking-wider">
        <ShieldCheck className="w-4 h-4 text-emerald-400/30" />
        <span>ISO_13485_HOSPITAL_STANDARDS</span>
      </div>

      {/* Subtle light framing lines */}
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
      <div className="absolute left-0 right-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
    </div>
  );
};
