import React from "react";
import { MoodPreset, SCENE_PALETTES } from "../styles/palette";
import {
  AluminumMug,
  BambooChouki,
  ClothBundle,
  DentedTinPlate,
  RustyHorlicksJar,
  WallCalendar,
} from "../props/HeroProps";

export type VerandahSetProps = {
  mood?: MoodPreset;
  frame?: number;
  calendarCrossedUntil?: number;
  bundleFuller?: boolean;
  showBundleOnFloor?: boolean;
  children?: React.ReactNode;
};

/**
 * Key Environment 2: Rasel's Open Verandah Corner
 * Features wall calendar (ডিসেম্বর / পৌষ), barred window, concrete verandah pillar,
 * bamboo chouki with Ma's 4 locked possessions neatly arranged underneath, and foggy courtyard outside.
 */
export const VerandahSet: React.FC<VerandahSetProps> = ({
  mood = "day_muted",
  frame = 0,
  calendarCrossedUntil = 15,
  bundleFuller = false,
  showBundleOnFloor = true,
  children,
}) => {
  const p = SCENE_PALETTES[mood];
  const flutter = Math.sin(frame * 0.08) * 1.4;
  const fogDrift = Math.sin(frame * 0.015) * 26;

  return (
    <g>
      {/* Exterior courtyard visible beyond left verandah opening */}
      <defs>
        <linearGradient id={`verSky_${mood}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.skyTop} />
          <stop offset="100%" stopColor={p.skyHorizon} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={560} height={820} fill={`url(#verSky_${mood})`} />
      {/* Distant silhouette of Kamal's brick house across the 20-haat courtyard */}
      <rect x={0} y={320} width={220} height={410} fill={p.brickShadow} fillOpacity="0.65" />
      <rect x={0} y={705} width={560} height={190} fill={p.groundFar} />
      <ellipse
        cx={220 + fogDrift}
        cy={680}
        rx={340}
        ry={85}
        fill={p.fogColor}
        fillOpacity={p.fogOpacity * 0.75}
        filter="url(#softMistBlur)"
      />

      {/* Verandah interior back wall (weathered cement plaster) */}
      <rect x={470} y={0} width={1450} height={830} fill={p.plasterBase} stroke={p.inkLine} strokeWidth="2.5" />
      <rect x={470} y={0} width={1450} height={830} fill="url(#plasterTex)" />
      {/* Lower wall damp/wear dado band */}
      <rect x={470} y={640} width={1450} height={190} fill={p.plasterShadow} fillOpacity="0.45" />
      <line x1={470} y1={640} x2={1920} y2={640} stroke={p.inkLine} strokeOpacity="0.25" strokeWidth="2" />

      {/* Ceiling overhang beam */}
      <polygon points="0,0 1920,0 1920,108 470,108 0,76" fill={p.plasterShadow} stroke={p.inkLine} strokeWidth="2.5" />

      {/* Verandah concrete floor */}
      <polygon points="0,890 470,825 1920,825 1920,1080 0,1080" fill="#8D8D86" stroke={p.inkLine} strokeWidth="2.5" />
      <polygon points="0,890 470,825 1920,825 1920,1080 0,1080" fill="url(#plasterTex)" />
      {/* Step edge drop to courtyard */}
      <polygon points="0,890 470,825 470,875 0,945" fill="#6F706B" stroke={p.inkLine} strokeWidth="2.2" />

      {/* Left verandah structural pillar */}
      <rect x={392} y={76} width={78} height={764} fill={p.plasterBase} stroke={p.inkLine} strokeWidth="2.8" />
      <rect x={392} y={76} width={22} height={764} fill={p.plasterShadow} fillOpacity="0.55" />

      {/* Iron-barred dining room window (back wall right-center) */}
      <g transform="translate(1250, 215)">
        <rect x={0} y={0} width={340} height={310} fill="#1E2429" stroke={p.inkLine} strokeWidth="3.2" />
        {/* Warm dim indoor curtain/interior */}
        <rect x={14} y={14} width={312} height={282} fill="#2A2F33" />
        <path d="M14 14 L110 14 Q92 150 116 296 L14 296 Z" fill="#5D4841" fillOpacity="0.72" />
        {/* Wooden window frame & iron grille */}
        {[72, 136, 200, 264].map((bx) => (
          <line key={bx} x1={bx} y1={0} x2={bx} y2={310} stroke="#1B1918" strokeWidth="5.5" />
        ))}
        <line x1={0} y1={155} x2={340} y2={155} stroke="#1B1918" strokeWidth="6" />
        <rect x={-16} y={306} width={372} height={18} rx={2} fill={p.plasterShadow} stroke={p.inkLine} strokeWidth="2.2" />
      </g>

      {/* HERO WALL CALENDAR hanging cleanly in left-mid wall space */}
      <WallCalendar
        x={760}
        y={360}
        scale={1.45}
        crossedUntil={calendarCrossedUntil}
        flutterDeg={flutter}
      />

      {/* Ma's bamboo chouki placed beneath barred window */}
      <BambooChouki x={1275} y={788} width={450} scale={1.15} />

      {/* Ma's 4 locked possessions neatly stored beneath/beside chouki */}
      <DentedTinPlate x={1095} y={874} scale={1.15} />
      <AluminumMug x={1182} y={862} scale={1.15} />
      <RustyHorlicksJar x={1256} y={856} scale={1.15} />
      {showBundleOnFloor && (
        <ClothBundle x={1360} y={856} scale={1.08} fuller={bundleFuller} />
      )}

      {/* MIDGROUND CHARACTERS SLOT */}
      {children}

      {/* Soft daylight / cold ambient directional light from left opening */}
      <polygon
        points="0,76 470,108 1180,1080 0,1080"
        fill={p.keyLightColor}
        fillOpacity={p.keyLightOpacity * 0.65}
        pointerEvents="none"
      />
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
