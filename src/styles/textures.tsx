import React from "react";

/**
 * Deterministic reusable SVG textures, patterns, and subtle paper-wash filters.
 * Zero Math.random(), zero per-frame flickering — all patterns anchor in object/world space.
 */
export const SharedTextureDefs: React.FC = () => {
  return (
    <defs>
      {/* Subtle cold-press watercolor paper grain (fixed seed) */}
      <filter id="paperWashFilter" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.65"
          numOctaves={3}
          seed={42}
          result="noise"
        />
        <feColorMatrix
          type="matrix"
          values="0 0 0 0 0.55  0 0 0 0 0.53  0 0 0 0 0.49  0 0 0 0.075 0"
          in="noise"
          result="tintedNoise"
        />
        <feComposite in="tintedNoise" in2="SourceGraphic" operator="over" />
      </filter>

      {/* Soft atmospheric blur for distant mist and practical lamp halos */}
      <filter id="softMistBlur" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="16" />
      </filter>
      <filter id="lampGlowBlur" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="24" />
      </filter>
      <filter id="dropShadowSoft" x="-15%" y="-15%" width="130%" height="140%">
        <feDropShadow dx="0" dy="5" stdDeviation="6" floodColor="#11161C" floodOpacity="0.28" />
      </filter>

      {/* Hand-drawn weathered brick wall pattern */}
      <pattern id="brickWallTex" width="64" height="32" patternUnits="userSpaceOnUse">
        <rect width="64" height="32" fill="none" />
        <path
          d="M0 16 H64 M0 32 H64 M32 0 V16 M16 16 V32 M48 16 V32"
          stroke="#2A1D18"
          strokeOpacity="0.26"
          strokeWidth="1.4"
        />
        <rect x="2" y="2" width="28" height="12" fill="#3C231A" fillOpacity="0.08" />
        <rect x="18" y="18" width="28" height="12" fill="#FFFFFF" fillOpacity="0.04" />
        <rect x="50" y="18" width="12" height="12" fill="#2A1A14" fillOpacity="0.1" />
      </pattern>

      {/* Plastered cement wall subtle age cracks & damp patina */}
      <pattern id="plasterTex" width="120" height="120" patternUnits="userSpaceOnUse">
        <rect width="120" height="120" fill="none" />
        <path
          d="M14 28 Q35 24 52 34 M78 65 Q92 78 88 102 M20 90 Q40 84 62 94"
          stroke="#3A3F42"
          strokeOpacity="0.12"
          strokeWidth="1.1"
          fill="none"
        />
        <circle cx="38" cy="56" r="18" fill="#3B4240" fillOpacity="0.04" />
        <circle cx="96" cy="24" r="14" fill="#FFFFFF" fillOpacity="0.035" />
      </pattern>

      {/* Earthen courtyard swept mud texture */}
      <pattern id="earthCourtyardTex" width="140" height="56" patternUnits="userSpaceOnUse">
        <path
          d="M4 14 Q36 10 72 15 T136 13 M12 34 Q52 30 96 36 T138 33 M0 49 Q45 46 88 51 T140 48"
          stroke="#2E261E"
          strokeOpacity="0.15"
          strokeWidth="1.3"
          fill="none"
        />
        <ellipse cx="42" cy="24" rx="14" ry="3.5" fill="#29211A" fillOpacity="0.08" />
        <ellipse cx="108" cy="42" rx="18" ry="4" fill="#FFFFFF" fillOpacity="0.04" />
      </pattern>

      {/* Corrugated tin roof ribs with subtle rust variation */}
      <pattern id="tinRoofTex" width="22" height="80" patternUnits="userSpaceOnUse">
        <rect width="11" height="80" fill="#FFFFFF" fillOpacity="0.05" />
        <rect x="11" width="11" height="80" fill="#0E1419" fillOpacity="0.14" />
        <line x1="0" y1="0" x2="0" y2="80" stroke="#1A2026" strokeOpacity="0.28" strokeWidth="1.1" />
        <path d="M5 18 Q9 34 6 58" stroke="#7E4A35" strokeOpacity="0.22" strokeWidth="3" fill="none" />
      </pattern>

      {/* Bamboo weave texture for chouki & old hut walls */}
      <pattern id="bambooWeaveTex" width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M0 6 H24 M0 18 H24" stroke="#3B2E1E" strokeOpacity="0.25" strokeWidth="1.4" />
        <path d="M6 0 V24 M18 0 V24" stroke="#53422B" strokeOpacity="0.22" strokeWidth="1.4" />
        <rect x="0" y="0" width="12" height="12" fill="#FFFFFF" fillOpacity="0.04" />
        <rect x="12" y="12" width="12" height="12" fill="#2A1F14" fillOpacity="0.08" />
      </pattern>

      {/* Hand-knitted blue wool sweater texture */}
      <pattern id="blueWoolKnitTex" width="14" height="12" patternUnits="userSpaceOnUse">
        <path
          d="M2 2 L7 8 L12 2 M2 8 L7 14 L12 8"
          stroke="#5A92CC"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M2 3 L7 9 L12 3"
          stroke="#153254"
          strokeOpacity="0.42"
          strokeWidth="1"
          fill="none"
          strokeLinecap="round"
        />
      </pattern>

      {/* Fine cotton sari weave */}
      <pattern id="cottonWeaveTex" width="10" height="10" patternUnits="userSpaceOnUse">
        <line x1="0" y1="5" x2="10" y2="5" stroke="#36322D" strokeOpacity="0.06" strokeWidth="0.8" />
        <line x1="5" y1="0" x2="5" y2="10" stroke="#36322D" strokeOpacity="0.05" strokeWidth="0.8" />
      </pattern>
    </defs>
  );
};

/**
 * Full-frame subtle hand-painted paper overlay (deterministic, zero shimmer).
 */
export const PaperGrainOverlay: React.FC<{ opacity?: number }> = ({ opacity = 0.08 }) => {
  return (
    <g pointerEvents="none" opacity={opacity}>
      <rect x={0} y={0} width={1920} height={1080} fill="#E6DEC8" filter="url(#paperWashFilter)" />
    </g>
  );
};
