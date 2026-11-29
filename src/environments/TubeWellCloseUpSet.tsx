import React from "react";
import { MoodPreset, SCENE_PALETTES } from "../styles/palette";
import { AluminumMug, ClothBundle, DentedTinPlate, TubeWellProp } from "../props/HeroProps";
import {
  AmbientLifeLayer,
  BananaPlant,
  BambooGrove,
  ClayKolshiCluster,
  ForegroundFoliageFrame,
} from "./BanglaWorldElements";

export type TubeWellCloseUpSetProps = {
  mood?: MoodPreset;
  frame?: number;
  pumping?: boolean;
  waterFlowing?: boolean;
  waterFlow?: boolean;
  showPlateOnPad?: boolean;
  showBundle?: boolean;
  bundleFuller?: boolean;
  children?: React.ReactNode;
};

/**
 * Key Environment 5: Tube-Well Close-Up (কলের পাড়) — Upgraded Rural Detail
 * Wet moss-stained concrete drainage pad, cast-iron No. 6 pump, animated splashing water droplets & ripples,
 * terracotta water kolshi, steel bucket, banana plants & bamboo grove behind low brick homestead wall.
 */
export const TubeWellCloseUpSet: React.FC<TubeWellCloseUpSetProps> = ({
  mood = "winter_dawn",
  frame = 0,
  pumping = false,
  waterFlowing = false,
  waterFlow = false,
  showPlateOnPad = true,
  showBundle = false,
  bundleFuller = false,
  children,
}) => {
  const isFlowing = waterFlowing || waterFlow;
  const p = SCENE_PALETTES[mood];
  const isNight = mood === "winter_night";
  const handleAngle = pumping ? Math.sin(frame * 0.28) * 18 : 0;
  const ripple1 = 1 + ((frame * 0.06) % 1) * 0.65;
  const ripple2 = 1 + (((frame * 0.06) + 0.5) % 1) * 0.65;

  return (
    <g>
      <defs>
        <linearGradient id={`twSky_${mood}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.skyTop} />
          <stop offset="100%" stopColor={p.skyHorizon} />
        </linearGradient>
      </defs>

      {/* Atmospheric misty sky & lush rural Bangladeshi trees */}
      <rect x={0} y={0} width={1920} height={630} fill={`url(#twSky_${mood})`} />
      <BambooGrove x={1220} y={645} scale={1.08} frame={frame} night={isNight} seed={2} />
      <BambooGrove x={1650} y={655} scale={1.15} frame={frame} night={isNight} seed={5} />
      <BananaPlant x={1440} y={715} scale={1.08} frame={frame} night={isNight} seed={1} />

      {/* Background exposed brick corner of Rasel's house left with monsoon moss patina */}
      <rect x={0} y={85} width={630} height={635} fill={p.brickWarm} stroke="#231A16" strokeWidth="3" />
      <rect x={0} y={85} width={630} height={635} fill="url(#brickWallTex)" />
      <rect x={0} y={540} width={630} height={180} fill="url(#mossWallBaseGrad)" />
      <polygon points="0,68 660,104 660,130 0,94" fill={isNight ? "#2B343D" : "#6D747A"} stroke="#1C2024" strokeWidth="2.4" />
      <polygon points="0,68 660,104 660,130 0,94" fill="url(#tinRoofTex)" />

      {/* Earthen village yard */}
      <rect x={0} y={625} width={1920} height={455} fill={p.groundNear} />
      <rect x={0} y={625} width={1920} height={455} fill="url(#earthCourtyardTex)" />

      {/* Wet moss-edged concrete tube-well pad (কলের পাড়) */}
      <polygon points="315,795 1610,795 1785,1038 145,1038" fill="#818688" stroke="#252A2E" strokeWidth="3" />
      <polygon points="315,795 1610,795 1785,1038 145,1038" fill="url(#plasterTex)" />
      {/* Green monsoon damp moss ring along pad edge */}
      <ellipse cx={640} cy={918} rx={210} ry={46} fill="#364E32" fillOpacity="0.24" />
      {/* Shimmering wet puddle catching winter sky */}
      <ellipse cx={825} cy={912} rx={260} ry={46} fill="#506C7D" fillOpacity="0.46" />
      {isFlowing && (
        <g>
          <ellipse cx={832} cy={912} rx={48 * ripple1} ry={12 * ripple1} fill="none" stroke="#E2F4FC" strokeOpacity={0.65 * (1.65 - ripple1)} strokeWidth="2.4" />
          <ellipse cx={832} cy={912} rx={48 * ripple2} ry={12 * ripple2} fill="none" stroke="#E2F4FC" strokeOpacity={0.65 * (1.65 - ripple2)} strokeWidth="2" />
        </g>
      )}

      {/* Terracotta kolshis & dented galvanized bucket sitting beside the pad */}
      <ClayKolshiCluster x={485} y={845} scale={1.15} night={isNight} />
      <g transform="translate(1320, 845)">
        <ellipse cx={0} cy={46} rx={36} ry={10} fill="#161C22" fillOpacity="0.32" />
        <polygon points="-32,-26 32,-26 24,44 -24,44" fill="#8C979E" stroke="#222A30" strokeWidth="2.4" />
        <ellipse cx={0} cy={-26} rx={32} ry={8} fill="#6E7C85" stroke="#222A30" strokeWidth="2" />
        <path d="M-32 -24 C-32 -56, 32 -56, 32 -24" fill="none" stroke="#2C353C" strokeWidth="2.6" />
      </g>

      {/* HERO Cast-iron No. 6 Tube-Well */}
      <TubeWellProp x={985} y={875} scale={2.12} handleAngle={handleAngle} waterFlowing={isFlowing} />

      {/* Ma's dented tin plate, aluminum mug & optional bundle resting on wet concrete pad */}
      {showPlateOnPad && (
        <g>
          <DentedTinPlate x={770} y={912} scale={1.4} />
          <AluminumMug x={655} y={900} scale={1.26} />
        </g>
      )}
      {showBundle && <ClothBundle x={600} y={915} scale={1.08} fuller={bundleFuller} />}

      {/* MIDGROUND CHARACTERS */}
      {children}

      {/* Atmospheric fog/mist & soft foreground banana leaves */}
      <AmbientLifeLayer frame={frame} mode={isNight ? "winter_night" : "winter_dawn"} />
      <ForegroundFoliageFrame frame={frame} night={isNight} side="right" />
      <rect x={0} y={0} width={1920} height={1080} fill={p.ambientCoolOverlay} fillOpacity={p.ambientCoolOpacity * 0.78} pointerEvents="none" />
    </g>
  );
};
