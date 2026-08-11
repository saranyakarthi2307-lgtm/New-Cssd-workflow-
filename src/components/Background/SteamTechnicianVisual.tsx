import React from 'react';

export const SteamTechnicianVisual: React.FC = () => {
  return (
    <div className="relative w-full h-full max-w-[620px] max-h-[620px] mx-auto opacity-90 sm:opacity-95 transition-all duration-700 pointer-events-none select-none">
      <svg 
        viewBox="0 0 600 600" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_20px_50px_rgba(2,132,199,0.25)]"
      >
        <defs>
          {/* Metallic Stainless Steel Gradients */}
          <linearGradient id="metal-base" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="25%" stopColor="#cbd5e1" />
            <stop offset="50%" stopColor="#64748b" />
            <stop offset="75%" stopColor="#e2e8f0" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>

          <linearGradient id="metal-dark" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="50%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          {/* Touchscreen Screen Glow */}
          <linearGradient id="screen-glow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#0369a1" />
          </linearGradient>

          {/* Navy Scrub Suit Gradient */}
          <linearGradient id="scrub-blue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="50%" stopColor="#172554" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          {/* Nitrile Glove Cyan/Blue */}
          <linearGradient id="glove-blue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>

          {/* Skin Tone Warm South Asian */}
          <linearGradient id="skin-tone" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#c68a53" />
            <stop offset="50%" stopColor="#b27743" />
            <stop offset="100%" stopColor="#925c31" />
          </linearGradient>

          {/* Soft Depth Blur for Background Machine Elements */}
          <filter id="light-depth-blur" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="1.5" />
          </filter>
        </defs>

        {/* 1. BACKGROUND ENVIRONMENT: CSSD STERILIZATION BAY */}
        <g id="autoclave-environment" filter="url(#light-depth-blur)">
          {/* Tile Wall Grid */}
          <rect x="0" y="0" width="600" height="600" fill="#0f172a" opacity="0.6" />
          <path d="M0 100 H600 M0 200 H600 M0 300 H600 M0 400 H600" stroke="#1e293b" strokeWidth="1" strokeDasharray="12 6" />
          <path d="M100 0 V600 M200 0 V600 M300 0 V600 M400 0 V600 M500 0 V600" stroke="#1e293b" strokeWidth="1" strokeDasharray="12 6" />

          {/* Signboard Top Right: STEAM STERILIZATION CSSD */}
          <rect x="380" y="30" width="200" height="55" rx="4" fill="#1e3a8a" stroke="#3b82f6" strokeWidth="1.5" />
          <circle cx="410" cy="57" r="16" fill="#1d4ed8" />
          {/* Steam Wavy Lines Icon */}
          <path d="M403 62 C403 56 407 56 407 52 C407 48 403 48 403 44" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M410 62 C410 56 414 56 414 52 C414 48 410 48 410 44" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M417 62 C417 56 421 56 421 52 C421 48 417 48 417 44" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" fill="none" />
          <text x="435" y="52" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="sans-serif">STEAM</text>
          <text x="435" y="66" fill="#93c5fd" fontSize="10" fontWeight="600" fontFamily="sans-serif">STERILIZATION</text>
          <text x="525" y="66" fill="#60a5fa" fontSize="9" fontFamily="monospace">CSSD</text>

          {/* Background Racks (Right) */}
          <rect x="470" y="110" width="120" height="380" fill="url(#metal-dark)" stroke="#475569" strokeWidth="2" />
          <line x1="470" y1="180" x2="590" y2="180" stroke="#94a3b8" strokeWidth="2" />
          <line x1="470" y1="260" x2="590" y2="260" stroke="#94a3b8" strokeWidth="2" />
          <line x1="470" y1="340" x2="590" y2="340" stroke="#94a3b8" strokeWidth="2" />
          <line x1="470" y1="420" x2="590" y2="420" stroke="#94a3b8" strokeWidth="2" />
          
          {/* Wire Baskets on Racks */}
          <rect x="485" y="145" width="90" height="30" rx="3" fill="#1e293b" stroke="#0284c7" strokeWidth="1" />
          <rect x="485" y="225" width="90" height="30" rx="3" fill="#1e293b" stroke="#0284c7" strokeWidth="1" />
          <rect x="485" y="305" width="90" height="30" rx="3" fill="#1e293b" stroke="#0284c7" strokeWidth="1" />
        </g>

        {/* 2. LEFT SIDE: STEAM AUTOCLAVE MACHINE (GETINGE STS-V PRO) */}
        <g id="getinge-autoclave">
          {/* Main Metallic Body Frame */}
          <rect x="0" y="20" width="180" height="560" fill="url(#metal-base)" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="10" y="30" width="160" height="540" fill="url(#metal-dark)" />

          {/* Machine Name Banner: STEAM AUTOCLAVE STS-V PRO */}
          <rect x="15" y="40" width="150" height="40" fill="#0f172a" stroke="#38bdf8" strokeWidth="1" />
          <text x="25" y="58" fill="#f8fafc" fontSize="10" fontWeight="bold" fontFamily="sans-serif">STEAM AUTOCLAVE</text>
          <text x="25" y="72" fill="#38bdf8" fontSize="9" fontWeight="600" fontFamily="monospace">STS-V PRO</text>

          {/* Getinge Brand Header */}
          <text x="25" y="105" fill="#e2e8f0" fontSize="11" fontWeight="800" letterSpacing="1" fontFamily="sans-serif">GETINGE ✽</text>

          {/* Touchscreen Digital Display Unit */}
          <rect x="20" y="120" width="125" height="150" rx="6" fill="#0284c7" stroke="#38bdf8" strokeWidth="2" />
          <rect x="25" y="125" width="115" height="140" rx="4" fill="url(#screen-glow)" />

          {/* Screen Display Content: Cycle Complete Green Check */}
          <circle cx="82" cy="170" r="22" fill="#16a34a" stroke="#4ade80" strokeWidth="2" />
          <path d="M72 170 L79 177 L93 162" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <text x="82" y="208" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold" fontFamily="sans-serif">Cycle</text>
          <text x="82" y="222" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold" fontFamily="sans-serif">Complete</text>
          <rect x="35" y="235" width="94" height="18" rx="9" fill="#0f172a" opacity="0.6" />
          <text x="82" y="247" textAnchor="middle" fill="#38bdf8" fontSize="8" fontFamily="monospace">Standard Cycle</text>

          {/* Emergency Stop & Control Switches */}
          <circle cx="155" cy="150" r="10" fill="#dc2626" stroke="#fca5a5" strokeWidth="2" />
          <circle cx="155" cy="180" r="8" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.5" />
          <circle cx="155" cy="205" r="8" fill="#16a34a" stroke="#86efac" strokeWidth="1.5" />

          {/* Autoclave Round Door Chamber Lock */}
          <circle cx="85" cy="380" r="65" fill="url(#metal-base)" stroke="#0f172a" strokeWidth="4" />
          <circle cx="85" cy="380" r="52" fill="#1e293b" stroke="#64748b" strokeWidth="3" />
          <circle cx="85" cy="380" r="40" fill="#0284c7" opacity="0.2" />
          {/* Radial Door Locking Teeth */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line 
              key={deg}
              x1={85 + 54 * Math.cos((deg * Math.PI) / 180)}
              y1={380 + 54 * Math.sin((deg * Math.PI) / 180)}
              x2={85 + 63 * Math.cos((deg * Math.PI) / 180)}
              y2={380 + 63 * Math.sin((deg * Math.PI) / 180)}
              stroke="#e2e8f0"
              strokeWidth="3"
            />
          ))}
        </g>

        {/* 3. CENTER / RIGHT: CSSD TECHNICIAN HALF-BODY PORTRAIT */}
        <g id="cssd-technician-person">
          {/* Head & Hair */}
          {/* Hair Shadow */}
          <path d="M260 130 C260 80 300 50 350 50 C400 50 430 80 430 130 C430 150 420 170 420 170 C410 120 380 70 345 70 C310 70 280 110 260 130 Z" fill="#090d16" />
          
          {/* Face Base */}
          <path d="M280 130 C280 90 310 75 350 75 C390 75 420 90 420 130 C420 185 400 230 350 235 C300 230 280 185 280 130 Z" fill="url(#skin-tone)" />
          
          {/* Ears */}
          <circle cx="276" cy="145" r="10" fill="#b27743" />
          <circle cx="424" cy="145" r="10" fill="#b27743" />

          {/* Forehead Red Tilak Mark */}
          <ellipse cx="350" cy="98" rx="3.5" ry="5" fill="#dc2626" />
          <circle cx="350" cy="106" r="2" fill="#f59e0b" />

          {/* Eyebrows */}
          <path d="M305 120 Q325 112 340 120" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M360 120 Q375 112 395 120" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" fill="none" />

          {/* Eyes */}
          <ellipse cx="322" cy="132" rx="9" ry="6" fill="#ffffff" />
          <circle cx="323" cy="132" r="4.5" fill="#1e1005" />
          <circle cx="324" cy="131" r="1.5" fill="#ffffff" />

          <ellipse cx="378" cy="132" rx="9" ry="6" fill="#ffffff" />
          <circle cx="377" cy="132" r="4.5" fill="#1e1005" />
          <circle cx="378" cy="131" r="1.5" fill="#ffffff" />

          {/* Nose */}
          <path d="M350 128 L346 155 Q350 162 355 158" stroke="#834d28" strokeWidth="2.5" fill="none" strokeLinecap="round" />

          {/* Mustache & Beard */}
          <path d="M320 170 Q350 162 380 170 C388 182 382 195 350 195 C318 195 312 182 320 170 Z" fill="#0a0a0f" />
          <path d="M310 178 C300 200 320 230 350 234 C380 230 400 200 390 178 C380 205 360 215 350 215 C340 215 320 205 310 178 Z" fill="#0d0d12" />

          {/* Neck */}
          <rect x="325" y="220" width="50" height="40" fill="#a06636" />

          {/* Navy Blue Scrub Top (Half-Body Torso) */}
          <path d="M220 260 Q350 240 480 260 L510 520 C510 560 480 600 350 600 C220 600 190 560 190 520 Z" fill="url(#scrub-blue)" stroke="#1e3a8a" strokeWidth="2" />

          {/* V-Neck Scrub Collar */}
          <path d="M310 260 L350 315 L390 260" stroke="#3b82f6" strokeWidth="3" fill="none" strokeLinejoin="round" />
          <path d="M318 260 L350 305 L382 260" fill="#a06636" />

          {/* Left Chest Pocket with Printed Title */}
          <rect x="390" y="340" width="70" height="65" rx="4" fill="#172554" stroke="#1d4ed8" strokeWidth="1" />
          <text x="425" y="360" textAnchor="middle" fill="#ffffff" fontSize="7" fontWeight="bold" letterSpacing="0.5" fontFamily="sans-serif">CSSD TECHNICIAN</text>

          {/* Lanyard Strap around Neck */}
          <path d="M320 260 L345 380 M380 260 L355 380" stroke="#1d4ed8" strokeWidth="5" strokeLinecap="round" />
          <path d="M320 260 L345 380 M380 260 L355 380" stroke="#60a5fa" strokeWidth="1.5" strokeDasharray="3 3" />

          {/* ID Card Badge Hanging at Chest */}
          <rect x="330" y="380" width="40" height="55" rx="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <rect x="335" y="385" width="30" height="20" fill="#0284c7" />
          <circle cx="350" cy="393" r="5" fill="#f8fafc" />
          <rect x="335" y="410" width="30" height="3" fill="#0f172a" />
          <rect x="335" y="416" width="22" height="2" fill="#64748b" />
          <rect x="335" y="421" width="26" height="2" fill="#64748b" />

          {/* Arms with Blue Nitrile Gloves */}
          {/* Left Arm */}
          <path d="M210 320 L240 460 L275 470" stroke="#172554" strokeWidth="42" strokeLinecap="round" strokeLinejoin="round" />
          {/* Right Arm */}
          <path d="M490 320 L460 460 L425 470" stroke="#172554" strokeWidth="42" strokeLinecap="round" strokeLinejoin="round" />

          {/* Nitrile Glove Hands */}
          <path d="M245 450 C230 460 230 490 265 500 C280 500 290 480 280 460 Z" fill="url(#glove-blue)" />
          <path d="M455 450 C470 460 470 490 435 500 C420 500 410 480 420 460 Z" fill="url(#glove-blue)" />
        </g>

        {/* 4. HELD INSTRUMENT TRAY (STAINLESS STEEL WIRE MESH BASKET) */}
        <g id="instrument-tray">
          {/* Wire Mesh Basket Frame */}
          <rect x="220" y="480" width="260" height="90" rx="8" fill="#1e293b" fillOpacity="0.7" stroke="url(#metal-base)" strokeWidth="3" />
          
          {/* Mesh Grid Lines */}
          <path d="M230 480 V570 M250 480 V570 M270 480 V570 M290 480 V570 M310 480 V570 M330 480 V570 M350 480 V570 M370 480 V570 M390 480 V570 M410 480 V570 M430 480 V570 M450 480 V570 M470 480 V570" stroke="#cbd5e1" strokeWidth="0.8" opacity="0.4" />
          <path d="M220 500 H480 M220 520 H480 M220 540 H480 M220 560 H480" stroke="#cbd5e1" strokeWidth="0.8" opacity="0.4" />

          {/* Surgical Instruments Inside Tray (Scissors, Hemostats, Forceps) */}
          {/* Scissors 1 */}
          <g stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" opacity="0.9">
            <circle cx="250" cy="510" r="5" fill="none" />
            <circle cx="250" cy="525" r="5" fill="none" />
            <line x1="255" y1="512" x2="310" y2="535" />
            <line x1="255" y1="523" x2="310" y2="500" />
          </g>

          {/* Hemostats / Clamps 2 */}
          <g stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" opacity="0.95">
            <circle cx="440" cy="510" r="5" fill="none" />
            <circle cx="440" cy="525" r="5" fill="none" />
            <line x1="435" y1="512" x2="380" y2="535" />
            <line x1="435" y1="523" x2="380" y2="500" />
          </g>

          {/* Forceps 3 */}
          <path d="M320 545 L410 540 M320 552 L410 540" stroke="#f8fafc" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
        </g>
      </svg>
    </div>
  );
};
