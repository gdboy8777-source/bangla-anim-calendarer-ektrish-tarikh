import React from "react";
import { MoodPreset, SCENE_PALETTES } from "../styles/palette";
import { ClothBundle, TubeWellProp } from "../props/HeroProps";

export type TubeWellCloseUpSetProps = {
  mood?: MoodPreset;
  frame?: number;
  waterFlow?: boolean;
  showBundle?: boolean;
  bundleFuller?: boolean;
  children?: React.ReactNode;
};

/**
 * Dedicated Intimate Medium-Close-Up Set: Village Tube-Well (কলের পাড়)
 * Used for clean motivated cuts in S04_05 (drinking cold water) and S06_02 (washing hands/sniffing sari).
 * Eliminates any spatial teleportation from wide courtyard shots.
 */
export const TubeWellCloseUpSet: React.FC<TubeWellCloseUpSetProps> = ({
  mood = "day_muted",
  frame = 0,
  waterFlow = true,
  showBundle = true,
  bundleFuller = false,
  children,
}) => {
  const p = SCENE_PALETTES[mood];
  const ripple = Math.sin(frame * 0.25) * 4;

  return (
    <g>
      <defs>
        <linearGradient id={`twSky_${mood}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.skyTop} />
          <stop offset="100%" stopColor={p.skyHorizon} />
        </linearGradient>
      </defs>

      {/* Soft distant courtyard & wall backdrop */}
      <rect x={0} y={0} width={1920} height={600} fill={`url(#twSky_${mood})`} />
      {/* Background village foliage */}
      <path
        d="M0 540 Q320 430 680 480 T1460 440 L1920 490 L1920 620 L0 620 Z"
        fill={p.distantTrees}
        opacity={0.72}
      />
      {/* Corner of Rasel's brick/plaster wall softly in right background */}
      <rect x={1420} y={120} width={500} height={620} fill={p.plasterShadow} stroke={p.inkLine} strokeWidth="2.5" />
      <rect x={1420} y={120} width={500} height={620} fill="url(#plasterTex)" />

      {/* Ground earthen courtyard around cement tube-well pad */}
      <rect x={0} y={590} width={1920} height={490} fill={p.groundNear} />
      <rect x={0} y={590} width={1920} height={490} fill="url(#earthCourtyardTex)" />

      {/* Wet drainage channel & damp dark cement concrete platform (কলের পাড়) */}
      <polygon
        points="260,860 480,715 1480,715 1680,860 1680,940 260,940"
        fill="#82898C"
        stroke={p.inkLine}
        strokeWidth="3"
      />
      <polygon
        points="260,860 480,715 1480,715 1680,860"
        fill="url(#plasterTex)"
      />
      {/* Damp dark water puddle around drain */}
      <ellipse cx={910} cy={835} rx={210 + ripple} ry={34} fill="#506068" fillOpacity="0.48" />
      <ellipse cx={910} cy={835} rx={120 - ripple * 0.5} ry={18} fill="#7B939E" fillOpacity="0.35" />

      {/* Large heroic Bangladeshi No. 6 cast-iron tube-well */}
      <TubeWellProp x={1150} y={810} scale={2.55} waterFlow={waterFlow} />

      {/* Water splash droplets when running */}
      {waterFlow && (
        <g stroke="#DCEEF6" strokeWidth="3" strokeOpacity="0.82" fill="none">
          <ellipse cx={1068} cy={828} rx={26 + ripple} ry={6} />
          <ellipse cx={1068} cy={828} rx={44 + ripple * 1.4} ry={10} strokeOpacity="0.45" />
        </g>
      )}

      {/* Ma's cloth bundle resting safely on dry cement edge */}
      {showBundle && <ClothBundle x={545} y={842} scale={1.32} fuller={bundleFuller} />}

      {/* Midground character slot */}
      {children}

      {/* Cohesive ambient atmosphere */}
      <rect
        x={0}
        y={0}
        width={1920}
        height={1080}
        fill={p.ambientCoolOverlay}
        fillOpacity={p.ambientCoolOpacity}
        pointerEvents="none"
      />
    </g>
  );
};
