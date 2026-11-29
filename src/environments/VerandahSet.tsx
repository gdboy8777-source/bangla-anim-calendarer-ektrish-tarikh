import React from "react";
import { MoodPreset, SCENE_PALETTES } from "../styles/palette";
import { AluminumMug, BambooChouki, ClothBundle, DentedTinPlate, RustyHorlicksJar, WallCalendar } from "../props/HeroProps";
import { AmbientLifeLayer, BananaPlant, ClayKolshiCluster } from "./BanglaWorldElements";

export type VerandahSetProps = {
  mood?: MoodPreset;
  frame?: number;
  calendarCrossedUntil?: number;
  calendarMonth?: string;
  allThirtyOne?: boolean;
  bundleFuller?: boolean;
  showBundleOnFloor?: boolean;
  children?: React.ReactNode;
};

/**
 * Key Environment 2: Rasel's Plastered Verandah & Hero Wall Calendar (Upgraded Rich Rural Detail)
 * Weathered plaster with exposed brick patches, monsoon damp base, barred wooden window revealing banana leaves
 * & courtyard outside, hanging Bengali gamcha on peg, clay water kolshi, woven bamboo chouki & 4 locked Ma props.
 */
export const VerandahSet: React.FC<VerandahSetProps> = ({
  mood = "day_muted",
  frame = 0,
  calendarCrossedUntil = 10,
  calendarMonth = "ডিসেম্বর • পৌষ",
  allThirtyOne = false,
  bundleFuller = false,
  showBundleOnFloor = true,
  children,
}) => {
  const p = SCENE_PALETTES[mood];
  const isNight = mood === "winter_night";
  const isWarm = mood === "memory_warm";
  const gamchaSway = Math.sin(frame * 0.05) * 4;

  return (
    <g>
      <defs>
        <linearGradient id={`verSky_${mood}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.skyTop} />
          <stop offset="100%" stopColor={p.skyHorizon} />
        </linearGradient>
      </defs>

      {/* Far-left open courtyard glimpse showing Kamal's brick wall & swaying banana plant */}
      <rect x={0} y={0} width={400} height={1080} fill={`url(#verSky_${mood})`} />
      <rect x={0} y={715} width={400} height={365} fill={p.groundNear} />
      <rect x={0} y={715} width={400} height={365} fill="url(#earthCourtyardTex)" />
      <rect x={0} y={390} width={175} height={340} fill={p.brickWarm} stroke="#241B17" strokeWidth="2.5" />
      <rect x={0} y={390} width={175} height={340} fill="url(#brickWallTex)" />
      <BananaPlant x={285} y={735} scale={0.78} frame={frame} night={isNight} seed={2} />

      {/* Main plastered verandah back wall */}
      <rect x={360} y={0} width={1560} height={830} fill={p.plasterWall} stroke="#25282C" strokeWidth="3" />
      <rect x={360} y={0} width={1560} height={830} fill="url(#plasterTex)" />
      {/* Exposed weathered brick patch peeking through old village plaster */}
      <path d="M1610 190 L1725 180 L1740 265 L1625 278 Z" fill={p.brickWarm} opacity={0.48} />
      <path d="M1610 190 L1725 180 L1740 265 L1625 278 Z" fill="url(#brickWallTex)" opacity={0.65} />

      {/* Lower cement dado band + authentic monsoon damp moss stain */}
      <rect x={360} y={608} width={1560} height={222} fill="#1B2126" fillOpacity="0.16" />
      <rect x={360} y={660} width={1560} height={170} fill="url(#mossWallBaseGrad)" opacity={0.68} />

      {/* Structural verandah ceiling beam & left corner concrete pillar */}
      <rect x={355} y={0} width={1565} height={58} fill="#464A4D" stroke="#222528" strokeWidth="2.5" />
      <rect x={350} y={0} width={92} height={855} fill="#A7A59E" stroke="#25282A" strokeWidth="2.8" />
      <rect x={350} y={0} width={92} height={855} fill="url(#plasterTex)" />

      {/* Hanging checkered Bengali gamcha on wall peg near pillar */}
      <g transform="translate(495, 290)">
        <circle cx={0} cy={0} r={5} fill="#2B2520" />
        <path
          d={`M0 2 L-22 24 L${-26 + gamchaSway} 152 L${24 + gamchaSway} 150 L20 24 Z`}
          fill="url(#gamchaCheckTex)"
          stroke="#2A1B17"
          strokeWidth="1.8"
          opacity={isNight ? 0.65 : 0.9}
        />
      </g>

      {/* Iron-barred wooden window right with hinged shutter & interior warm/dark depth */}
      <g transform="translate(1310, 178)">
        <rect x={0} y={0} width={400} height={312} fill={isNight ? "#151D27" : "#28323D"} stroke="#221A15" strokeWidth="4" />
        {isWarm && <rect x={0} y={0} width={400} height={312} fill="#E6A954" fillOpacity="0.22" />}
        {/* Wooden window frame & iron security grille bars */}
        {[80, 160, 240, 320].map((bx) => (
          <line key={bx} x1={bx} y1={0} x2={bx} y2={312} stroke="#1B2128" strokeWidth="6" />
        ))}
        <line x1={0} y1={156} x2={400} y2={156} stroke="#1B2128" strokeWidth="6" />
        {/* Open wooden shutter leaf on right */}
        <rect x={400} y={0} width={72} height={312} fill="#664B35" stroke="#221912" strokeWidth="3" />
        <rect x={400} y={0} width={72} height={312} fill="url(#woodGrainTex)" />
        {/* Cement windowsill ledge */}
        <rect x={-18} y={308} width={436} height={18} rx={3} fill="#9D9B93" stroke="#26292D" strokeWidth="2.4" />
      </g>

      {/* HERO WALL CALENDAR (Month synced to story chronology!) */}
      <WallCalendar
        x={760}
        y={360}
        scale={1.45}
        crossedUntil={calendarCrossedUntil}
        monthLabel={calendarMonth}
        allThirtyOne={allThirtyOne}
      />

      {/* Smooth cement verandah floor */}
      <polygon points="0,855 350,830 1920,830 1920,1080 0,1080" fill="#8C8F90" stroke="#25292C" strokeWidth="2.8" />
      <polygon points="0,855 350,830 1920,830 1920,1080 0,1080" fill="url(#plasterTex)" />
      {/* Diagonal dappled sunlight / moonlight shaft falling from courtyard left */}
      <polygon
        points="0,320 442,360 1180,1080 0,1080"
        fill={isWarm ? "#FFD68A" : isNight ? "#7DA4C8" : "#F0ECE2"}
        fillOpacity={isWarm ? 0.16 : isNight ? 0.1 : 0.12}
        pointerEvents="none"
      />

      {/* Clay water pitcher tucked against far right verandah corner */}
      <ClayKolshiCluster x={1780} y={845} scale={1.08} night={isNight} />

      {/* Ma's weathered bamboo chouki (বাঁশের চৌকি) */}
      <BambooChouki x={1320} y={815} width={520} />

      {/* Locked 4 Ma Props neatly resting beneath/beside her bamboo chouki */}
      <DentedTinPlate x={1125} y={886} scale={1.08} />
      <AluminumMug x={1232} y={872} scale={1.08} />
      <RustyHorlicksJar x={1312} y={872} scale={1.05} />
      {showBundleOnFloor && <ClothBundle x={1448} y={862} scale={1.15} fuller={bundleFuller} />}

      {/* MIDGROUND CHARACTERS */}
      {children}

      {/* Atmospheric life & color grade (v6: soft shaded cinema vignette preventing daylight flashbangs!) */}
      <AmbientLifeLayer frame={frame} mode={isNight ? "winter_night" : isWarm ? "memory_warm" : "day_muted"} />
      <rect x={0} y={0} width={1920} height={1080} fill={p.ambientCoolOverlay} fillOpacity={p.ambientCoolOpacity * 0.85} pointerEvents="none" />
      <rect x={0} y={0} width={1920} height={1080} fill="#181B20" fillOpacity={isNight ? 0.08 : 0.14} pointerEvents="none" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#cinemaVignette)" opacity={0.62} pointerEvents="none" />
    </g>
  );
};
