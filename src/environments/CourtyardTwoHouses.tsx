import React from "react";
import { MoodPreset, SCENE_PALETTES } from "../styles/palette";
import { BambooChouki, TubeWellProp, WallCalendar } from "../props/HeroProps";
import {
  AmbientLifeLayer,
  BananaPlant,
  BambooGrove,
  ClayKolshiCluster,
  ClotheslineProp,
  CoconutPalmRich,
  CourtyardChicken,
  CourtyardDog,
  FlyingBirdsFlock,
  ForegroundFoliageFrame,
  HaystackProp,
  MangoTreeRich,
} from "./BanglaWorldElements";

export type CourtyardTwoHousesProps = {
  mood?: MoodPreset;
  frame?: number;
  kamalLightOn?: boolean;
  raselLightOn?: boolean;
  kamalDoorOpen?: boolean;
  raselDoorOpen?: boolean;
  calendarCrossedUntil?: number;
  /** Optional foreground foliage parallax frame */
  showForegroundFrame?: boolean;
  children?: React.ReactNode;
};

/**
 * MASTER LOCKED GEOGRAPHY SET (Upgraded Feature-Film Rural Bangladeshi Homestead):
 * - Kamal's weathered brick house: LEFT (with moss base, tin eave overhang, banana plants, bamboo grove)
 * - Rasel's brick & plastered house: RIGHT (with verandah bamboo chouki, wall calendar, hanging gamcha clothesline)
 * - Shared 20-haat hand-swept earthen courtyard: CENTER (with pecking chickens/sleeping dog, clay kolshis, haystacks)
 * - Broken dhekighor: BACK-CENTER (rusted slanted tin roof, mud chula)
 * - Cast-iron No. 6 tube-well (কলের পাড়): MID-RIGHT near Rasel's verandah edge
 */
export const CourtyardTwoHouses: React.FC<CourtyardTwoHousesProps> = ({
  mood = "poush_fog_morning",
  frame = 0,
  kamalLightOn = false,
  raselLightOn = false,
  kamalDoorOpen = false,
  raselDoorOpen = false,
  calendarCrossedUntil = 30,
  showForegroundFrame = true,
  children,
}) => {
  const p = SCENE_PALETTES[mood];
  const isNight = mood === "winter_night";
  const isDawn = mood === "winter_dawn" || mood === "poush_fog_morning";
  const ambientMode = isNight ? "winter_night" : isDawn ? "winter_dawn" : mood === "memory_warm" ? "memory_warm" : "day_muted";

  return (
    <g>
      <defs>
        <linearGradient id={`sky_${mood}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.skyTop} />
          <stop offset="52%" stopColor={p.skyMid} />
          <stop offset="100%" stopColor={p.skyHorizon} />
        </linearGradient>
        <linearGradient id={`ground_${mood}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.groundFar} />
          <stop offset="100%" stopColor={p.groundNear} />
        </linearGradient>
        <radialGradient id="moonSkyGlow" cx="50%" cy="22%" r="36%">
          <stop offset="0%" stopColor="#A9C7E0" stopOpacity={isNight ? 0.28 : 0.2} />
          <stop offset="100%" stopColor="#0D1622" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* LAYER 1: ATMOSPHERIC SKY, MOON/SUN HALO & DISTANT VILLAGE RIDGE */}
      <rect x={0} y={0} width={1920} height={600} fill={`url(#sky_${mood})`} />
      {(isNight || isDawn) && <rect x={0} y={0} width={1920} height={580} fill="url(#moonSkyGlow)" />}
      {isNight && (
        <g opacity={0.82}>
          <circle cx={980} cy={142} r={24} fill="#E4EEF5" />
          <circle cx={980} cy={142} r={68} fill="#9DBBD4" fillOpacity="0.24" filter="url(#softMistBlur)" />
        </g>
      )}

      {/* Flying rural village birds */}
      <FlyingBirdsFlock frame={frame} y={isDawn ? 185 : 140} count={isNight ? 3 : 6} night={isNight} />

      {/* Far receding atmospheric village treelines (3 layered depth planes!) */}
      <path
        d="M0 545 Q240 440 520 492 T1060 462 T1580 486 T1920 465 L1920 600 L0 600 Z"
        fill={p.distantTrees}
        opacity={0.55}
      />
      <path
        d="M0 568 Q340 488 710 532 T1380 510 T1920 548 L1920 610 L0 610 Z"
        fill={p.distantTrees}
        opacity={0.82}
      />

      {/* Rich rural Bangladeshi background foliage: Bamboo groves, feathered Coconut palms, Mango trees & Haystack */}
      <BambooGrove x={465} y={592} scale={0.78} frame={frame} night={isNight} seed={1} />
      <BambooGrove x={1445} y={592} scale={0.82} frame={frame} night={isNight} seed={3} />
      <CoconutPalmRich x={575} y={596} scale={0.86} frame={frame} night={isNight} lean={-22} />
      <CoconutPalmRich x={645} y={598} scale={0.72} frame={frame} night={isNight} lean={16} />
      <CoconutPalmRich x={1265} y={596} scale={0.84} frame={frame} night={isNight} lean={24} />
      <CoconutPalmRich x={1345} y={598} scale={0.74} frame={frame} night={isNight} lean={-14} />
      <MangoTreeRich x={760} y={602} scale={0.62} frame={frame} night={isNight} />
      <HaystackProp x={1210} y={622} scale={0.72} night={isNight} />

      {/* Low bamboo homestead fence along far edge of 20-haat courtyard */}
      <g opacity={isNight ? 0.65 : 0.9}>
        <line x1={380} y1={604} x2={1540} y2={604} stroke={isNight ? "#24282E" : "#624E39"} strokeWidth="4.5" />
        <line x1={380} y1={624} x2={1540} y2={624} stroke={isNight ? "#1D2126" : "#564431"} strokeWidth="4" />
        {[440, 580, 720, 1210, 1350, 1490].map((fx) => (
          <rect key={fx} x={fx} y={588} width={9} height={54} fill={isNight ? "#212428" : "#4E3D2B"} />
        ))}
      </g>

      {/* LAYER 2: 20-HAAT HAND-SWEPT EARTHEN COURTYARD */}
      <rect x={0} y={585} width={1920} height={495} fill={`url(#ground_${mood})`} />
      <rect x={0} y={585} width={1920} height={495} fill="url(#earthCourtyardTex)" />

      {/* Subtle courtyard ground perspective lines & damp edge shading */}
      <path d="M405 645 L180 1080 M1515 645 L1740 1080" stroke="#181E24" strokeOpacity="0.16" strokeWidth="2.5" />

      {/* BACK-CENTER CORNER: Broken Dhekighor with slanted corroded tin roof & mud chula */}
      <g transform="translate(960, 560)">
        <ellipse cx={0} cy={88} rx={165} ry={22} fill="#0F141A" fillOpacity="0.34" />
        {/* Cracked mud back wall */}
        <rect x={-122} y={-2} width={244} height={90} fill={isNight ? "#212830" : "#5A554E"} stroke="#181D22" strokeWidth="2.4" />
        <rect x={-122} y={-2} width={244} height={90} fill="url(#plasterTex)" />
        {/* Dark open interior */}
        <rect x={-96} y={8} width={192} height={80} fill={isNight ? "#10161D" : "#34373B"} />
        {/* Wooden dheki & mud chula silhouette inside */}
        <polygon points="-45,68 78,44 80,54 -43,78" fill="#463526" />
        <ellipse cx={54} cy={78} rx={24} ry={10} fill="#4E4A45" stroke="#1E2023" strokeWidth="1.5" />
        {/* Bamboo support posts */}
        <rect x={-126} y={-8} width={11} height={98} fill="#463626" stroke="#181C20" strokeWidth="1.8" />
        <rect x={115} y={-12} width={11} height={102} fill="#463626" stroke="#181C20" strokeWidth="1.8" />
        {/* Slanted rusted corrugated tin roof */}
        <polygon points="-148,4 148,-16 138,-38 -138,-18" fill={isNight ? "#27323C" : "#5D6972"} stroke="#151B20" strokeWidth="2.4" />
        <polygon points="-148,4 148,-16 138,-38 -138,-18" fill="url(#tinRoofTex)" />
      </g>

      {/* Lush Banana Plants flanking the sides of both brick houses (authentic rural Bangladesh!) */}
      <BananaPlant x={445} y={718} scale={0.86} frame={frame} night={isNight} seed={1} />
      <BananaPlant x={1470} y={702} scale={0.78} frame={frame} night={isNight} seed={4} />

      {/* Billowing Clothesline strung from Rasel's back corner post */}
      <ClotheslineProp x1={1245} y1={598} x2={1445} y2={608} frame={frame} night={isNight} />

      {/* LAYER 3: LEFT HOUSE — KAMAL'S WEATHERED BRICK HOUSE */}
      <g>
        <polygon points="0,785 450,762 490,825 0,885" fill="#10151B" fillOpacity="0.28" />
        {/* Exposed brick side & front wall */}
        <polygon points="0,248 335,280 335,775 0,815" fill={p.brickWarm} stroke="#201916" strokeWidth="2.8" />
        <polygon points="0,248 335,280 335,775 0,815" fill="url(#brickWallTex)" />
        <polygon points="335,280 432,312 432,742 335,775" fill={p.brickShadow} stroke="#201916" strokeWidth="2.6" />
        <polygon points="335,280 432,312 432,742 335,775" fill="url(#brickWallTex)" />
        {/* Authentic monsoon moss damp patina along wall base */}
        <polygon points="0,665 335,645 432,630 432,742 335,775 0,815" fill="url(#mossWallBaseGrad)" />
        {/* Weathered corrugated tin roof overhang & cornice */}
        <polygon points="0,224 358,262 456,304 432,314 335,282 0,250" fill={isNight ? "#2B343D" : "#6D747A"} stroke="#1C2024" strokeWidth="2.4" />
        <polygon points="0,224 358,262 456,304 432,314 335,282 0,250" fill="url(#tinRoofTex)" />
        {/* Concrete plinth & verandah pillar */}
        <polygon points="0,795 335,758 432,728 432,748 335,782 0,822" fill="#8C8982" stroke="#222528" strokeWidth="2" />
        <rect x={316} y={295} width={22} height={465} fill="#A3A098" stroke="#23262A" strokeWidth="2" />
        {/* Kamal's wooden front door */}
        <rect x={54} y={452} width={118} height={310} fill={kamalDoorOpen ? "#171C22" : "#5A4030"} stroke="#1E1713" strokeWidth="2.8" />
        {!kamalDoorOpen && (
          <g>
            <rect x={54} y={452} width={118} height={310} fill="url(#woodGrainTex)" />
            <rect x={68} y={472} width={90} height={115} fill="none" stroke="#362419" strokeWidth="2" />
            <rect x={68} y={608} width={90} height={132} fill="none" stroke="#362419" strokeWidth="2" />
            <circle cx={152} cy={606} r={5.5} fill="#25282C" />
          </g>
        )}
        {/* Kamal's barred window with wooden shutters & optional warm tungsten interior light */}
        <rect x={208} y={478} width={94} height={106} fill={kamalLightOn ? "#F0BC63" : "#222932"} stroke="#1D1A18" strokeWidth="2.6" />
        {kamalLightOn && (
          <ellipse cx={255} cy={532} rx={95} ry={78} fill="#FFBE55" fillOpacity="0.28" filter="url(#lampGlowBlur)" />
        )}
        {[228, 250, 272, 290].map((bx) => (
          <line key={bx} x1={bx} y1={478} x2={bx} y2={584} stroke="#1B1F24" strokeWidth="3.2" />
        ))}
        {/* Open hinged wooden shutter leaves */}
        <rect x={188} y={478} width={20} height={106} fill="#5C4232" stroke="#1E1713" strokeWidth="2" />
        <rect x={302} y={478} width={18} height={106} fill="#5C4232" stroke="#1E1713" strokeWidth="2" />
      </g>

      {/* LAYER 4: RIGHT HOUSE — RASEL'S BRICK & PLASTERED HOUSE WITH VERANDAH */}
      <g>
        <polygon points="1920,785 1470,762 1430,825 1920,885" fill="#10151B" fillOpacity="0.28" />
        {/* Side exposed brick wall + plastered front verandah wall */}
        <polygon points="1488,312 1585,280 1585,775 1488,742" fill={p.brickShadow} stroke="#201916" strokeWidth="2.6" />
        <polygon points="1488,312 1585,280 1585,775 1488,742" fill="url(#brickWallTex)" />
        <polygon points="1585,280 1920,248 1920,815 1585,775" fill={p.plasterWall} stroke="#24272A" strokeWidth="2.8" />
        <polygon points="1585,280 1920,248 1920,815 1585,775" fill="url(#plasterTex)" />
        {/* Monsoon damp moss base */}
        <polygon points="1488,635 1585,648 1920,668 1920,815 1585,775 1488,742" fill="url(#mossWallBaseGrad)" />
        {/* Roof cornice & tin overhang */}
        <polygon points="1920,224 1562,262 1464,304 1488,314 1585,282 1920,250" fill={isNight ? "#2B343D" : "#70777D"} stroke="#1C2024" strokeWidth="2.4" />
        <polygon points="1920,224 1562,262 1464,304 1488,314 1585,282 1920,250" fill="url(#tinRoofTex)" />
        {/* Plinth & verandah pillars */}
        <polygon points="1920,795 1585,758 1488,728 1488,748 1585,782 1920,822" fill="#8C8982" stroke="#222528" strokeWidth="2" />
        <rect x={1580} y={295} width={22} height={465} fill="#A3A098" stroke="#23262A" strokeWidth="2" />
        <rect x={1868} y={266} width={24} height={515} fill="#9C9991" stroke="#23262A" strokeWidth="2" />
        {/* Rasel's front wooden door */}
        <rect x={1740} y={448} width={116} height={315} fill={raselDoorOpen ? "#171C22" : "#594031"} stroke="#1E1713" strokeWidth="2.8" />
        {!raselDoorOpen && <rect x={1740} y={448} width={116} height={315} fill="url(#woodGrainTex)" />}
        {/* Rasel's barred window with optional warm light */}
        <rect x={1616} y={474} width={96} height={106} fill={raselLightOn ? "#F0BC63" : "#222932"} stroke="#1D1A18" strokeWidth="2.6" />
        {raselLightOn && (
          <ellipse cx={1664} cy={528} rx={98} ry={82} fill="#FFBE55" fillOpacity="0.28" filter="url(#lampGlowBlur)" />
        )}
        {[1638, 1660, 1682, 1700].map((bx) => (
          <line key={bx} x1={bx} y1={474} x2={bx} y2={580} stroke="#1B1F24" strokeWidth="3.2" />
        ))}
        {/* Hero Wall Calendar hanging on verandah wall */}
        <WallCalendar x={1736} y={555} scale={0.44} crossedUntil={calendarCrossedUntil} />
        {/* Ma's Bamboo Chouki on verandah */}
        <BambooChouki x={1670} y={736} width={120} />
      </g>

      {/* Mid-right Cast-Iron Tube-Well (কলের পাড়) + Terracotta Kolshi Cluster */}
      <TubeWellProp x={1325} y={766} scale={0.96} />
      <ClayKolshiCluster x={1402} y={775} scale={0.72} night={isNight} />

      {/* Living Rural Courtyard Creatures (pecking chickens by day/dawn, sleeping dog by winter night) */}
      {isNight ? (
        <CourtyardDog x={450} y={795} scale={0.85} frame={frame} night={true} />
      ) : (
        <g>
          <CourtyardChicken x={560} y={778} scale={0.82} frame={frame} facing="right" color="#965635" seed={1} />
          <CourtyardChicken x={640} y={802} scale={0.74} frame={frame} facing="left" color="#D6C7B2" seed={4} />
        </g>
      )}

      {/* LAYER 5: MIDGROUND CHARACTERS */}
      {children}

      {/* LAYER 6: ATMOSPHERIC LIGHTING, DRIFTING FOG, FIREFLIES & FOREGROUND FOLIAGE PARALLAX */}
      <AmbientLifeLayer frame={frame} mode={ambientMode} />
      {showForegroundFrame && <ForegroundFoliageFrame frame={frame} night={isNight} side="both" />}
      <rect x={0} y={0} width={1920} height={1080} fill={p.ambientCoolOverlay} fillOpacity={p.ambientCoolOpacity} pointerEvents="none" />
    </g>
  );
};
