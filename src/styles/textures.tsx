import React from "react";

/**
 * Rich Painterly Cinema SVG Textures, Patterns, Lighting & Color Grading Filters.
 * 100% deterministic (ZERO random calls, ZERO per-frame shimmer, pure-2D).
 */
export const SharedTextureDefs: React.FC = () => {
  return (
    <defs>
      {/* Subtle cold-press watercolor paper grain */}
      <filter id="paperWashFilter" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves={3} seed={42} result="noise" />
        <feColorMatrix
          type="matrix"
          values="0 0 0 0 0.56  0 0 0 0 0.52  0 0 0 0 0.46  0 0 0 0.065 0"
          in="noise"
          result="tintedNoise"
        />
        <feComposite in="tintedNoise" in2="SourceGraphic" operator="over" />
      </filter>

      {/* Organic wall/mud surface patina */}
      <filter id="organicPlasterFilter" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.018 0.024" numOctaves={4} seed={17} result="wash" />
        <feColorMatrix
          type="matrix"
          values="0 0 0 0 0.28  0 0 0 0 0.27  0 0 0 0 0.25  0 0 0 0.14 0"
          in="wash"
          result="tinted"
        />
        <feComposite in="tinted" in2="SourceGraphic" operator="over" />
      </filter>

      {/* Atmospheric & Cinema Lens Filters */}
      <filter id="softMistBlur" x="-25%" y="-25%" width="150%" height="150%">
        <feGaussianBlur stdDeviation="20" />
      </filter>
      <filter id="lampGlowBlur" x="-45%" y="-45%" width="190%" height="190%">
        <feGaussianBlur stdDeviation="28" />
      </filter>
      <filter id="fgDepthBlur" x="-15%" y="-15%" width="130%" height="130%">
        <feGaussianBlur stdDeviation="4.2" />
      </filter>
      <filter id="bgDepthBlur" x="-10%" y="-10%" width="120%" height="120%">
        <feGaussianBlur stdDeviation="2.4" />
      </filter>
      <filter id="dropShadowSoft" x="-18%" y="-18%" width="136%" height="145%">
        <feDropShadow dx="0" dy="5" stdDeviation="6" floodColor="#0F141A" floodOpacity="0.32" />
      </filter>

      {/* Rich weathered Bangladeshi brick masonry pattern */}
      <pattern id="brickWallTex" width="96" height="48" patternUnits="userSpaceOnUse">
        <path
          d="M0 16 H96 M0 32 H96 M0 48 H96 M32 0 V16 M64 0 V16 M16 16 V32 M48 16 V32 M80 16 V32 M32 32 V48 M64 32 V48"
          stroke="#2A1A14"
          strokeOpacity="0.34"
          strokeWidth="1.6"
        />
        <rect x="2" y="2" width="28" height="12" fill="#462419" fillOpacity="0.18" />
        <rect x="34" y="2" width="28" height="12" fill="#A65E46" fillOpacity="0.11" />
        <rect x="66" y="2" width="28" height="12" fill="#FFFFFF" fillOpacity="0.06" />
        <rect x="18" y="18" width="28" height="12" fill="#2A1711" fillOpacity="0.16" />
        <rect x="50" y="18" width="28" height="12" fill="#6D3828" fillOpacity="0.14" />
        <rect x="34" y="34" width="28" height="12" fill="#23120D" fillOpacity="0.18" />
        <rect x="66" y="34" width="28" height="12" fill="#8C4C38" fillOpacity="0.11" />
      </pattern>

      {/* Damp monsoon moss gradient for lower Bangladeshi brick/plaster walls */}
      <linearGradient id="mossWallBaseGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3B4730" stopOpacity="0" />
        <stop offset="55%" stopColor="#37422D" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#20281A" stopOpacity="0.62" />
      </linearGradient>

      {/* Layered weathered plaster cement wall texture */}
      <pattern id="plasterTex" width="240" height="180" patternUnits="userSpaceOnUse">
        <path
          d="M12 34 Q68 28 118 39 T228 32 M28 96 Q84 91 142 99 M64 148 Q128 142 198 152"
          stroke="#3A3F42"
          strokeOpacity="0.11"
          strokeWidth="1.3"
          fill="none"
        />
        <path
          d="M156 18 Q162 42 154 66 M44 108 Q50 132 46 164"
          stroke="#2C3033"
          strokeOpacity="0.09"
          strokeWidth="1.1"
          fill="none"
        />
        <ellipse cx="90" cy="68" rx="44" ry="22" fill="#2C2F2C" fillOpacity="0.045" />
        <ellipse cx="192" cy="128" rx="38" ry="18" fill="#FFFFFF" fillOpacity="0.035" />
      </pattern>

      {/* Rich hand-swept rural earthen courtyard soil texture */}
      <pattern id="earthCourtyardTex" width="260" height="72" patternUnits="userSpaceOnUse">
        <path
          d="M0 16 Q65 9 130 17 T260 15 M0 40 Q72 34 145 42 T260 39 M0 62 Q68 57 138 64 T260 61"
          stroke="#2A2118"
          strokeOpacity="0.17"
          strokeWidth="1.4"
          fill="none"
        />
        <path
          d="M20 26 Q90 23 160 28 M110 51 Q175 47 235 53"
          stroke="#E5DCCB"
          strokeOpacity="0.08"
          strokeWidth="1.2"
          fill="none"
        />
        <ellipse cx="62" cy="30" rx="28" ry="6" fill="#3B2E22" fillOpacity="0.08" />
        <ellipse cx="195" cy="54" rx="34" ry="7" fill="#524232" fillOpacity="0.07" />
      </pattern>

      {/* Weathered corrugated galvanized tin roof/wall ribs with rust streaks */}
      <pattern id="tinRoofTex" width="22" height="100" patternUnits="userSpaceOnUse">
        <rect width="10" height="100" fill="#FFFFFF" fillOpacity="0.08" />
        <rect x="10" width="12" height="100" fill="#0B1116" fillOpacity="0.24" />
        <line x1="0" y1="0" x2="0" y2="100" stroke="#181E24" strokeOpacity="0.4" strokeWidth="1.2" />
        <path d="M5 10 Q10 42 5 78" stroke="#854930" strokeOpacity="0.32" strokeWidth="3.2" fill="none" />
        <path d="M16 48 Q18 72 15 94" stroke="#6B3A26" strokeOpacity="0.26" strokeWidth="2.4" fill="none" />
      </pattern>

      {/* Layered rural Bangladeshi straw thatch roof texture */}
      <pattern id="thatchRoofTex" width="44" height="36" patternUnits="userSpaceOnUse">
        <path
          d="M4 0 L2 36 M11 0 L13 36 M19 0 L17 36 M27 0 L29 36 M35 0 L33 36 M42 0 L43 36"
          stroke="#2A1F14"
          strokeOpacity="0.32"
          strokeWidth="1.6"
        />
        <path
          d="M7 0 L8 36 M23 0 L21 36 M38 0 L39 36"
          stroke="#C5AA76"
          strokeOpacity="0.16"
          strokeWidth="1.2"
        />
        <line x1="0" y1="18" x2="44" y2="18" stroke="#24190F" strokeOpacity="0.22" strokeWidth="1.8" />
      </pattern>

      {/* Woven bamboo slat mat / hut wall pattern */}
      <pattern id="bambooWeaveTex" width="28" height="28" patternUnits="userSpaceOnUse">
        <path d="M0 7 H28 M0 21 H28" stroke="#362617" strokeOpacity="0.3" strokeWidth="1.4" />
        <path d="M7 0 V28 M21 0 V28" stroke="#523C24" strokeOpacity="0.26" strokeWidth="1.4" />
        <rect x="0" y="0" width="14" height="14" fill="#FFFFFF" fillOpacity="0.045" />
        <rect x="14" y="14" width="14" height="14" fill="#000000" fillOpacity="0.055" />
      </pattern>

      {/* Warm weathered timber wood grain */}
      <pattern id="woodGrainTex" width="120" height="40" patternUnits="userSpaceOnUse">
        <path
          d="M0 8 Q40 4 80 10 T120 8 M0 22 Q45 27 90 20 T120 23 M0 35 Q35 31 75 36 T120 34"
          stroke="#1E130B"
          strokeOpacity="0.22"
          strokeWidth="1.3"
          fill="none"
        />
        <path d="M12 15 Q52 12 96 16" stroke="#D8B388" strokeOpacity="0.08" strokeWidth="1" fill="none" />
      </pattern>

      {/* Detailed diamond scale mesh for Bangladeshi Rohu / Katla fish */}
      <pattern id="fishScaleTex" width="12" height="10" patternUnits="userSpaceOnUse">
        <path d="M0 5 Q6 0 12 5 M0 10 Q6 5 12 10" stroke="#2B3D47" strokeOpacity="0.38" strokeWidth="1" fill="none" />
        <path d="M-6 0 Q0 5 6 0 M6 0 Q12 5 18 0" stroke="#EEF6FA" strokeOpacity="0.3" strokeWidth="0.9" fill="none" />
      </pattern>

      {/* Authentic Bangladeshi Checkered Lungi / Gamcha Textile Patterns */}
      <pattern id="lungiCheckTex" width="18" height="18" patternUnits="userSpaceOnUse">
        <rect width="18" height="18" fill="#3E5869" />
        <path d="M0 6 H18 M0 12 H18 M6 0 V18 M12 0 V18" stroke="#243642" strokeWidth="2" />
        <path d="M3 0 V18 M0 3 H18" stroke="#85A2B4" strokeOpacity="0.32" strokeWidth="1" />
      </pattern>
      <pattern id="gamchaCheckTex" width="16" height="16" patternUnits="userSpaceOnUse">
        <rect width="16" height="16" fill="#C44536" />
        <rect x="0" y="0" width="8" height="8" fill="#F0E6D2" fillOpacity="0.55" />
        <rect x="8" y="8" width="8" height="8" fill="#2A6F4E" fillOpacity="0.45" />
        <path d="M0 8 H16 M8 0 V16" stroke="#7A2219" strokeWidth="1.2" />
      </pattern>

      {/* Wool cable-knit stitch texture for Blue Wool Sweater */}
      <pattern id="woolKnitTex" width="14" height="12" patternUnits="userSpaceOnUse">
        <path
          d="M2 2 L7 8 L12 2 M2 8 L7 14 L12 8"
          stroke="#193A5E"
          strokeOpacity="0.5"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M4 1 L7 5 L10 1" stroke="#6FA1D1" strokeOpacity="0.32" strokeWidth="1.1" fill="none" />
      </pattern>

      {/* Soft cinematic vignette overlay gradient */}
      <radialGradient id="cinemaVignetteGrad" cx="50%" cy="48%" r="68%">
        <stop offset="56%" stopColor="#090D12" stopOpacity="0" />
        <stop offset="100%" stopColor="#080B10" stopOpacity="0.42" />
      </radialGradient>

      {/* Warm golden nostalgic memory vignette */}
      <radialGradient id="warmMemoryVignette" cx="50%" cy="48%" r="68%">
        <stop offset="52%" stopColor="#422914" stopOpacity="0" />
        <stop offset="100%" stopColor="#1D1107" stopOpacity="0.44" />
      </radialGradient>
    </defs>
  );
};

/**
 * Subtle organic filmic paper-grain & vignette pass (never flat, never muddy).
 */
export const PaperGrainOverlay: React.FC<{ opacity?: number; warm?: boolean }> = ({
  opacity = 0.06,
  warm = false,
}) => (
  <g pointerEvents="none">
    <rect
      x={0}
      y={0}
      width={1920}
      height={1080}
      fill="#7C7266"
      opacity={opacity}
      filter="url(#paperWashFilter)"
    />
    <rect
      x={0}
      y={0}
      width={1920}
      height={1080}
      fill={warm ? "url(#warmMemoryVignette)" : "url(#cinemaVignetteGrad)"}
    />
  </g>
);
