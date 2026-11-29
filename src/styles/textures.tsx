import React from "react";

/**
 * Deterministic reusable SVG textures, patterns, and subtle paper-wash filters.
 * ZERO Math.random(), ZERO repeating polka-dot artifacts, ZERO per-frame shimmer.
 */
export const SharedTextureDefs: React.FC = () => {
  return (
    <defs>
      {/* Subtle cold-press watercolor paper grain (fixed seed, fine non-tiling) */}
      <filter id="paperWashFilter" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.82"
          numOctaves={3}
          seed={42}
          result="noise"
        />
        <feColorMatrix
          type="matrix"
          values="0 0 0 0 0.56  0 0 0 0 0.52  0 0 0 0 0.46  0 0 0 0.06 0"
          in="noise"
          result="tintedNoise"
        />
        <feComposite in="tintedNoise" in2="SourceGraphic" operator="over" />
      </filter>

      {/* Organic non-tiling plaster/mud surface modulation filter */}
      <filter id="organicPlasterFilter" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.018 0.024"
          numOctaves={4}
          seed={17}
          result="wash"
        />
        <feColorMatrix
          type="matrix"
          values="0 0 0 0 0.28  0 0 0 0 0.27  0 0 0 0 0.25  0 0 0 0.14 0"
          in="wash"
          result="tinted"
        />
        <feComposite in="tinted" in2="SourceGraphic" operator="over" />
      </filter>

      {/* Soft atmospheric blur for mist and practical lamp halos */}
      <filter id="softMistBlur" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="22" />
      </filter>
      <filter id="lampGlowBlur" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="30" />
      </filter>
      <filter id="dropShadowSoft" x="-15%" y="-15%" width="130%" height="140%">
        <feDropShadow dx="0" dy="5" stdDeviation="6" floodColor="#11161C" floodOpacity="0.28" />
      </filter>

      {/* Hand-drawn weathered brick wall pattern (irregular tonal variation, mortar courses) */}
      <pattern id="brickWallTex" width="96" height="48" patternUnits="userSpaceOnUse">
        <path
          d="M0 16 H96 M0 32 H96 M0 48 H96 M32 0 V16 M64 0 V16 M16 16 V32 M48 16 V32 M80 16 V32 M32 32 V48 M64 32 V48"
          stroke="#2A1C16"
          strokeOpacity="0.28"
          strokeWidth="1.4"
        />
        <rect x="2" y="2" width="28" height="12" fill="#3B2118" fillOpacity="0.1" />
        <rect x="66" y="2" width="28" height="12" fill="#FFFFFF" fillOpacity="0.045" />
        <rect x="18" y="18" width="28" height="12" fill="#2A1913" fillOpacity="0.08" />
        <rect x="50" y="18" width="28" height="12" fill="#5A2F22" fillOpacity="0.09" />
        <rect x="34" y="34" width="28" height="12" fill="#23140F" fillOpacity="0.11" />
      </pattern>

      {/* Clean subtle plastered cement wall hairline texture (NO circles/dots!) */}
      <pattern id="plasterTex" width="240" height="180" patternUnits="userSpaceOnUse">
        <path
          d="M12 34 Q68 28 118 39 T228 32 M28 96 Q84 91 142 99 M64 148 Q128 142 198 152"
          stroke="#3A3F42"
          strokeOpacity="0.08"
          strokeWidth="1.2"
          fill="none"
        />
        <path
          d="M156 18 Q162 42 154 66 M44 108 Q50 132 46 164"
          stroke="#2C3033"
          strokeOpacity="0.07"
          strokeWidth="1"
          fill="none"
        />
      </pattern>

      {/* Hand-swept earthen courtyard texture (organic broom arcs, NO dots!) */}
      <pattern id="earthCourtyardTex" width="260" height="72" patternUnits="userSpaceOnUse">
        <path
          d="M0 16 Q65 9 130 17 T260 15 M0 40 Q72 34 145 42 T260 39 M0 62 Q68 57 138 64 T260 61"
          stroke="#2A221A"
          strokeOpacity="0.14"
          strokeWidth="1.3"
          fill="none"
        />
        <path
          d="M20 26 Q90 23 160 28 M110 51 Q175 47 235 53"
          stroke="#E5DCCB"
          strokeOpacity="0.06"
          strokeWidth="1.1"
          fill="none"
        />
      </pattern>

      {/* Corrugated tin roof ribs with subtle rust streaks */}
      <pattern id="tinRoofTex" width="22" height="90" patternUnits="userSpaceOnUse">
        <rect width="10" height="90" fill="#FFFFFF" fillOpacity="0.05" />
        <rect x="10" width="12" height="90" fill="#0E1419" fillOpacity="0.16" />
        <line x1="0" y1="0" x2="0" y2="90" stroke="#181E24" strokeOpacity="0.32" strokeWidth="1.1" />
        <path d="M5 14 Q9 38 6 70" stroke="#7E4A35" strokeOpacity="0.22" strokeWidth="3" fill="none" />
      </pattern>

      {/* Woven bamboo slat texture for old hut walls & chouki */}
      <pattern id="bambooWeaveTex" width="28" height="28" patternUnits="userSpaceOnUse">
        <path d="M0 7 H28 M0 21 H28" stroke="#362819" strokeOpacity="0.24" strokeWidth="1.3" />
        <path d="M7 0 V28 M21 0 V28" stroke="#4D3B26" strokeOpacity="0.22" strokeWidth="1.3" />
        <rect x="0" y="0" width="14" height="14" fill="#FFFFFF" fillOpacity="0.035" />
        <rect x="14" y="14" width="14" height="14" fill="#241A10" fillOpacity="0.075" />
      </pattern>

      {/* Hand-knitted blue wool sweater texture */}
      <pattern id="blueWoolKnitTex" width="14" height="12" patternUnits="userSpaceOnUse">
        <path
          d="M2 2 L7 8 L12 2 M2 8 L7 14 L12 8"
          stroke="#649BD4"
          strokeOpacity="0.48"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M2 3 L7 9 L12 3"
          stroke="#132F50"
          strokeOpacity="0.42"
          strokeWidth="1"
          fill="none"
          strokeLinecap="round"
        />
      </pattern>

      {/* Delicate cotton sari weave */}
      <pattern id="cottonWeaveTex" width="12" height="12" patternUnits="userSpaceOnUse">
        <line x1="0" y1="6" x2="12" y2="6" stroke="#36322D" strokeOpacity="0.05" strokeWidth="0.7" />
        <line x1="6" y1="0" x2="6" y2="12" stroke="#36322D" strokeOpacity="0.045" strokeWidth="0.7" />
      </pattern>
    </defs>
  );
};

/**
 * Full-frame subtle hand-painted watercolor paper overlay (deterministic, zero shimmer).
 */
export const PaperGrainOverlay: React.FC<{ opacity?: number }> = ({ opacity = 0.065 }) => {
  return (
    <g pointerEvents="none" opacity={opacity}>
      <rect x={0} y={0} width={1920} height={1080} fill="#E6DEC8" filter="url(#paperWashFilter)" />
    </g>
  );
};
