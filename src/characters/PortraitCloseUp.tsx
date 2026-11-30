import React from "react";
import { ExpressiveEyes, Expression, EyeStyle, getJawDropForMouth, MouthShape, PhoneticMouth } from "./MouthAndFace";
import { HERO_COLORS } from "../styles/palette";
import { SharedTextureDefs, PaperGrainOverlay } from "../styles/textures";
import { CameraRig, ParallaxLayer } from "../camera/CameraRig";
import { isBlinkingAtFrame } from "../timeline/lipsync";

export type PortraitCharacter =
  | "ma_elderly"
  | "ma_young"
  | "ma_mid"
  | "rasel"
  | "rasel_sweater"
  | "rasel_present"
  | "kamal"
  | "kamal_present"
  | "runa"
  | "boro_bhabi"
  | "nati"
  | "child_boy"
  | "imam"
  | "shopkeeper"
  | "clerk";

export type PortraitMood =
  | "winter_night"
  | "winter_dawn"
  | "poush_fog_morning"
  | "day_muted"
  | "memory_warm"
  | "dining_warm"
  | "monsoon_grey";

export type PortraitLocation =
  | "verandah"
  | "courtyard"
  | "funeral_courtyard"
  | "dhekighor"
  | "dining"
  | "old_hut"
  | "registry"
  | "market"
  | "cloth_shop"
  | "road"
  | "bedroom"
  | "office";

export type PortraitCameraStyle =
  | "intimate_drift"
  | "slow_push"
  | "slow_pull"
  | "pan_across"
  | "dutch_tense"
  | "handheld_raw";

export type PortraitCloseUpProps = {
  character: PortraitCharacter;
  /** Direction character is looking/turned toward ("left" or "right") — NEVER blankly staring at lens! */
  facing: "left" | "right";
  expression?: Expression;
  mouthShape?: MouthShape;
  blink?: boolean;
  frame?: number;
  mood?: PortraitMood;
  /** Real story location for rich depth-of-field architectural & botanical backdrop */
  location?: PortraitLocation;
  /** Optional blurred foreground Over-The-Shoulder silhouette side */
  otsSide?: "none" | "left" | "right";
  otsColor?: string;
  /** Character-named anatomically sculpted OTS foreground silhouette */
  otsForeground?: "none" | "ma" | "runa" | "rasel" | "kamal" | "boro_bhabi" | "nati" | "imam";
  /** Subtle handheld breathing amplitude (0..1) */
  handheld?: number;
  /** Optional glistening tear drop animation */
  tears?: boolean;
  /** Optional subtle cold winter breath vapor puff + subtle winter shiver */
  coldBreath?: boolean;
  /** Optional blue cold lips + winter salt cheeks ("ঠোঁট নীল হইয়া গেছে") */
  coldBlueLips?: boolean;
  /** Optional camera movement grammar for visual variety */
  cameraStyle?: PortraitCameraStyle;
  /** Optional foreground prop peek with anatomical hand grip */
  propHint?:
    | "none"
    | "blue_sweater"
    | "sweater"
    | "letter"
    | "paper"
    | "inhaler"
    | "din_bars"
    | "bundle"
    | "pen"
    | "torch"
    | "rice_glass"
    | "anchal_sniff"
    | "hand_gesture_angry"
    | "hand_gesture_plead"
    | "hand_wipe_tear";
};

/**
 * Rich, location-specific depth-of-field background for close-ups & two-shots (v5 Upgraded).
 * Supports multi-layer parallax drift and authentic Bangladeshi architectural/botanical cues.
 */
export const PortraitLocationBackdrop: React.FC<{
  location: PortraitLocation;
  mood: PortraitMood;
  facing: "left" | "right";
  frame: number;
  panX?: number;
}> = ({ location, mood, facing, frame, panX = 0 }) => {
  const isNight = mood === "winter_night";
  const isWarm = mood === "memory_warm" || mood === "dining_warm";
  const isDawn = mood === "winter_dawn" || mood === "poush_fog_morning";
  const isMonsoon = mood === "monsoon_grey";
  const sway = Math.sin(frame * 0.03) * 14;
  const openSideLeft = facing === "left";

  const skyTop = isNight
    ? "#0B131E"
    : isMonsoon
      ? "#4A565E"
      : isWarm
        ? "#4A311C"
        : isDawn
          ? "#5E6E7C"
          : "#7D8B92";
  const skyBot = isNight
    ? "#1E2E40"
    : isMonsoon
      ? "#8B969C"
      : isWarm
        ? "#946A40"
        : isDawn
          ? "#B4C1C8"
          : "#C2BEB2";
  const wallBase = isNight
    ? "#2B343E"
    : isMonsoon
      ? "#8E9390"
      : isWarm
        ? "#A58A68"
        : isDawn
          ? "#9CA3A6"
          : "#BDB7AA";
  const brickBase = isNight ? "#3A2823" : isWarm ? "#7A4C37" : "#754C3C";
  const foliage = isNight ? "#13231E" : isWarm ? "#394E2C" : "#354B33";
  const windowGlow = isNight ? "#E6A852" : isWarm ? "#FFD485" : "#C4D3DC";

  return (
    <g>
      <defs>
        <linearGradient id={`pBgGrad_${location}_${mood}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="100%" stopColor={skyBot} />
        </linearGradient>
      </defs>
      <rect x={-120} y={-80} width={2160} height={1240} fill={`url(#pBgGrad_${location}_${mood})`} />

      {/* Depth-of-field architectural & natural environment layer with subtle parallax */}
      <ParallaxLayer depth={-0.35} panX={panX}>
        <g filter="url(#bgDepthBlur)">
          {location === "verandah" && (
            <g>
              <rect x={-80} y={-40} width={2080} height={1160} fill={wallBase} />
              <rect x={-80} y={-40} width={2080} height={1160} fill="url(#plasterTex)" opacity={0.65} />
              <rect x={-80} y={670} width={2080} height={450} fill={isNight ? "#1E252D" : "#8E8B82"} opacity={0.55} />
              <rect x={openSideLeft ? -80 : 1420} y={-40} width={580} height={1160} fill={skyBot} />
              <rect x={openSideLeft ? -80 : 1620} y={240} width={380} height={880} fill={brickBase} opacity={0.85} />
              <path
                d={
                  openSideLeft
                    ? `M40 720 Q${220 + sway} 420 460 460 Q${290 + sway} 580 180 780 Z`
                    : `M1880 720 Q${1700 + sway} 420 1460 460 Q${1630 + sway} 580 1740 780 Z`
                }
                fill={foliage}
                opacity={0.78}
              />
              <rect x={openSideLeft ? 485 : 1385} y={-40} width={52} height={1160} fill={isNight ? "#22282F" : "#7D766B"} />
              <g transform={`translate(${openSideLeft ? 610 : 1090}, 190)`} opacity={0.82}>
                <rect x={0} y={0} width={220} height={290} rx={6} fill="#EAE4D6" />
                <rect x={0} y={0} width={220} height={58} fill="#8C2B2D" />
                {[88, 134, 180, 226].map((ry) => (
                  <line key={ry} x1={22} y1={ry} x2={198} y2={ry} stroke="#A89F92" strokeWidth="6" />
                ))}
              </g>
              <g transform={`translate(${openSideLeft ? 1320 : 210}, 170)`} opacity={0.75}>
                <rect x={0} y={0} width={360} height={340} fill={isNight ? "#15202D" : "#32404B"} stroke="#3C2D20" strokeWidth="14" />
                {[90, 180, 270].map((bx) => (
                  <line key={bx} x1={bx} y1={0} x2={bx} y2={340} stroke="#1B2127" strokeWidth="8" />
                ))}
              </g>
            </g>
          )}

          {(location === "courtyard" || location === "funeral_courtyard") && (
            <g>
              <path d="M-80 640 Q480 560 960 610 Q1440 550 2000 630 L2000 1120 L-80 1120 Z" fill={isNight ? "#14202C" : "#566658"} opacity={0.75} />
              <rect x={openSideLeft ? 1320 : -80} y={120} width={680} height={1000} fill={brickBase} />
              <rect x={openSideLeft ? 1320 : -80} y={120} width={680} height={1000} fill="url(#brickWallTex)" opacity={0.75} />
              <rect x={openSideLeft ? 1460 : 160} y={310} width={250} height={270} fill={windowGlow} opacity={isNight ? 0.85 : 0.45} />
              <rect x={openSideLeft ? 340 : 1020} y={590} width={440} height={240} fill={isNight ? "#151D26" : "#4D555B"} />
              <polygon
                points={openSideLeft ? "300,590 820,570 810,618 310,630" : "980,590 1500,570 1490,618 990,630"}
                fill={isNight ? "#222E3A" : "#5D6973"}
              />
              {[220, 460, 1460, 1720].map((px, i) => (
                <g key={px} transform={`translate(${px}, 220)`} opacity={0.62}>
                  <path d={`M0 620 Q${18 + sway * 0.4} 320 ${-10 + sway * 0.6} 0`} stroke={foliage} strokeWidth="22" fill="none" />
                  <ellipse
                    cx={-10 + sway * 0.6}
                    cy={10}
                    rx={125}
                    ry={42}
                    fill={foliage}
                    transform={`rotate(${i % 2 === 0 ? -18 : 22}, ${-10 + sway * 0.6}, 10)`}
                  />
                </g>
              ))}
              {location === "funeral_courtyard" && (
                /* Soft bokeh silhouettes of solemn grieving villagers standing in dawn fog behind speaker */
                <g opacity={0.55}>
                  {[160, 310, 470, 1430, 1590, 1740].map((vx, i) => (
                    <g key={vx} transform={`translate(${vx}, ${760 + (i % 2) * 28})`}>
                      <ellipse cx={0} cy={-165} rx={36} ry={42} fill="#36404A" />
                      <path d="M-56 180 C-54 10, -40 -115, 0 -118 C40 -115, 54 10, 56 180 Z" fill={i % 2 === 0 ? "#48525C" : "#5C5852"} />
                    </g>
                  ))}
                  {/* Dawn fog band */}
                  <ellipse cx={960} cy={880} rx={1120} ry={220} fill="#CFD9DF" opacity={0.42} />
                </g>
              )}
              <circle cx={openSideLeft ? 320 : 1600} cy={220} r={74} fill={isNight ? "#D2E2F2" : "#FFF1D4"} opacity={isNight ? 0.35 : 0.42} />
            </g>
          )}

          {location === "dhekighor" && (
            <g>
              <rect x={-80} y={-40} width={2080} height={1160} fill={isNight ? "#1E262E" : "#6A6D6F"} />
              <rect x={-80} y={-40} width={2080} height={1160} fill="url(#tinRoofTex)" opacity={0.75} />
              <rect x={280} y={-40} width={58} height={1160} fill="#3B2B1E" opacity={0.85} />
              <rect x={1560} y={-40} width={58} height={1160} fill="#3B2B1E" opacity={0.85} />
              <polygon points="180,0 740,0 1380,1080 620,1080" fill={isNight ? "#8BB4D6" : "#E5EEF4"} opacity={isNight ? 0.14 : 0.24} />
              <path d="M1260 660 L1980 560 L1980 650 L1260 740 Z" fill="#5D412A" opacity={0.75} />
            </g>
          )}

          {location === "dining" && (
            <g>
              <defs>
                <radialGradient id={`dinLamp_${facing}`} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFF0BC" stopOpacity={0.72} />
                  <stop offset="35%" stopColor="#FFC05A" stopOpacity={0.38} />
                  <stop offset="100%" stopColor="#FFC05A" stopOpacity={0} />
                </radialGradient>
              </defs>
              <rect x={-80} y={-40} width={2080} height={1160} fill={isNight ? "#1D2632" : "#B4A080"} />
              <rect x={-80} y={-40} width={2080} height={1160} fill="url(#plasterTex)" opacity={0.55} />
              <circle cx={openSideLeft ? 380 : 1540} cy={200} r={340} fill={`url(#dinLamp_${facing})`} />
              <g transform={`translate(${openSideLeft ? 120 : 1380}, 240)`}>
                <rect x={0} y={0} width={420} height={380} fill={isNight ? "#C89048" : "#141E2B"} opacity={isNight ? 0.34 : 0.85} stroke="#2E2016" strokeWidth="14" />
                {[105, 210, 315].map((bx) => (
                  <line key={bx} x1={bx} y1={0} x2={bx} y2={380} stroke="#14181E" strokeWidth="10" />
                ))}
              </g>
              <rect x={openSideLeft ? 1280 : 160} y={320} width={440} height={24} fill="#523926" />
              {[40, 140, 240, 340].map((dx, i) => (
                <rect key={dx} x={(openSideLeft ? 1280 : 160) + dx} y={240} width={66} height={80} rx={8} fill={i % 2 === 0 ? "#8E969B" : "#7A4C32"} />
              ))}
            </g>
          )}

          {location === "old_hut" && (
            <g>
              <defs>
                <radialGradient id={`hutLamp_${facing}`} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFE49C" stopOpacity={0.62} />
                  <stop offset="32%" stopColor="#EB9E3E" stopOpacity={0.32} />
                  <stop offset="70%" stopColor="#8F5526" stopOpacity={0.12} />
                  <stop offset="100%" stopColor="#5C381C" stopOpacity={0} />
                </radialGradient>
              </defs>
              <rect x={-80} y={-40} width={2080} height={1160} fill="#6B4F37" />
              <rect x={-80} y={-40} width={2080} height={1160} fill="url(#bambooWeaveTex)" opacity={0.82} />
              <rect x={-80} y={-40} width={2080} height={160} fill="#3B291B" />
              <rect x={openSideLeft ? 240 : 1580} y={-40} width={62} height={1160} fill="#423020" />
              {/* Soft atmospheric kerosene lamp halo — ZERO bullseye archery target! */}
              <circle
                cx={openSideLeft ? 360 : 1560}
                cy={640}
                r={420 + Math.sin(frame * 0.21) * 18}
                fill={`url(#hutLamp_${facing})`}
              />
            </g>
          )}

          {location === "registry" && (
            <g>
              <rect x={-80} y={-40} width={2080} height={1160} fill="#A7A89A" />
              <rect x={-80} y={-40} width={2080} height={1160} fill="url(#plasterTex)" opacity={0.6} />
              <g transform={`translate(${openSideLeft ? 120 : 1320}, 140)`}>
                <rect x={0} y={0} width={480} height={740} fill="#5C4430" />
                {[60, 210, 360, 510].map((sy, r) => (
                  <g key={sy}>
                    <rect x={24} y={sy} width={432} height={125} fill="#3E2E20" />
                    {[36, 128, 224, 320].map((fx, c) => (
                      <rect key={fx} x={fx} y={sy + 20} width={76} height={105} fill={(r + c) % 2 === 0 ? "#8E7E62" : "#5B6F5F"} />
                    ))}
                  </g>
                ))}
              </g>
            </g>
          )}

          {(location === "market" || location === "cloth_shop") && (
            <g>
              <defs>
                <radialGradient id="shopWarmBulb" cx="50%" cy="22%" r="55%">
                  <stop offset="0%" stopColor="#FFE1A3" stopOpacity={0.42} />
                  <stop offset="100%" stopColor="#3B2C1F" stopOpacity={0} />
                </radialGradient>
              </defs>
              <rect x={-80} y={-40} width={2080} height={1160} fill="#3D3127" />
              <rect x={-80} y={-40} width={2080} height={1160} fill="url(#woodGrainTex)" opacity={0.35} />
              {/* Wooden shop rafters & muted draped winter fabrics (NO bright pastel Lego blocks!) */}
              {[180, 420, 660].map((sy, r) => (
                <g key={sy}>
                  <rect x={-80} y={sy} width={2080} height={22} fill="#2A1F16" />
                  {[90, 320, 560, 1240, 1480, 1710].map((sx, c) => (
                    <g key={sx} opacity={0.78}>
                      <path
                        d={`M${sx} ${sy} L${sx + 185} ${sy} L${sx + 178} ${sy - 96} Q${sx + 92} ${sy - 114} ${sx + 8} ${sy - 94} Z`}
                        fill={["#5E3A36", "#2B4666", "#6D5B42", "#3B4F43", "#5C4739", "#4B4354"][(r * 3 + c) % 6]}
                      />
                      <line x1={sx + 18} y1={sy - 32} x2={sx + 168} y2={sy - 32} stroke="#1B1510" strokeOpacity={0.35} strokeWidth="6" />
                      <line x1={sx + 18} y1={sy - 64} x2={sx + 168} y2={sy - 64} stroke="#1B1510" strokeOpacity={0.3} strokeWidth="5" />
                    </g>
                  ))}
                </g>
              ))}
              {/* Hanging winter wool shawls & sweaters softly swaying */}
              {location === "cloth_shop" && (
                <g opacity={0.74}>
                  <path d={`M230 20 L380 20 L398 ${280 + sway * 0.4} Q305 ${298 + sway * 0.3} 214 ${275 + sway * 0.4} Z`} fill="#244C75" />
                  <path d={`M1510 20 L1665 20 L1680 ${270 - sway * 0.4} Q1585 ${288 - sway * 0.3} 1495 ${266 - sway * 0.4} Z`} fill="#633238" />
                </g>
              )}
              <rect x={-80} y={-40} width={2080} height={1160} fill="url(#shopWarmBulb)" />
            </g>
          )}

          {(location === "road" || location === "bedroom" || location === "office") && (
            <g>
              {location === "road" ? (
                <g>
                  <path d="M-80 720 Q480 650 960 695 Q1440 640 2000 715 L2000 1120 L-80 1120 Z" fill={isNight ? "#121C26" : "#56636C"} />
                  {[180, 420, 1480, 1740].map((tx) => (
                    <path
                      key={tx}
                      d={`M${tx} 1120 Q${tx + 24 + sway * 0.4} 580 ${tx - 16 + sway * 0.7} 160`}
                      stroke={foliage}
                      strokeWidth="26"
                      fill="none"
                      opacity={0.68}
                    />
                  ))}
                  <circle cx={openSideLeft ? 340 : 1580} cy={230} r={76} fill="#D5E4F2" opacity={0.32} />
                  <ellipse cx={960} cy={880} rx={1100} ry={220} fill="#B8C8D4" opacity={isNight ? 0.16 : 0.34} />
                </g>
              ) : (
                <g>
                  <rect x={-80} y={-40} width={2080} height={1160} fill={wallBase} />
                  <rect x={-80} y={-40} width={2080} height={1160} fill="url(#plasterTex)" opacity={0.55} />
                  <g transform={`translate(${openSideLeft ? 160 : 1340}, 160)`}>
                    <rect x={0} y={0} width={420} height={380} fill={isDawn ? "#C6D3DC" : "#22303E"} stroke="#3A2D22" strokeWidth="14" />
                    {[140, 280].map((bx) => (
                      <line key={bx} x1={bx} y1={0} x2={bx} y2={380} stroke="#1B2127" strokeWidth="8" />
                    ))}
                  </g>
                  <rect x={openSideLeft ? 1320 : 180} y={640} width={420} height={440} fill="#5C4430" opacity={0.78} />
                </g>
              )}
            </g>
          )}
        </g>
      </ParallaxLayer>

      {/* Atmospheric cinematic vignette + gentle winter mist */}
      <rect x={-80} y={-40} width={2080} height={1160} fill={isNight ? "#08101A" : "#1D1B18"} opacity={isNight ? 0.24 : 0.08} />
    </g>
  );
};

/**
 * Distinct Character Model Sheet Specification (v5 — ZERO same-face clones!)
 * Each of the 11 cast members has unique skull geometry, cheek contour, chin shape,
 * neck thickness, shoulder breadth, nose bridge, eye style, hair silhouette, and costume!
 */
type CharacterModelSpec = {
  skin: string;
  skinShadow: string;
  hairColor: string;
  lipColor: string;
  outfitMain: string;
  outfitShadow: string;
  outfitAccent: string;
  isFemale: boolean;
  isElderly: boolean;
  isToddler: boolean;
  isBoy7: boolean;
  toothless: boolean;
  eyeStyle: EyeStyle;
  /** Shoulder curve & matched rim light curve (NEVER floats in midair!) */
  shoulderPath: string;
  rimPath: string;
  /** Neck geometry */
  neckPath: string;
  neckStroke: string;
  neckShadowPath: string;
  /** Head translate Y relative to bust origin */
  headY: number;
  headScale: number;
  /** Distinct face contour builder accepting jawDrop (0..10.5px) for real jaw articulation! */
  facePath: (jawDrop: number) => string;
  /** Distinct nose bridge */
  nosePath: string;
  /** Eye placement & scale */
  eyeLeftX: number;
  eyeRightX: number;
  eyeY: number;
  eyeScale: number;
  /** Mouth placement & scale */
  mouthX: number;
  mouthY: number;
  mouthScale: number;
};

function getCharacterSpec(character: PortraitCharacter): CharacterModelSpec {
  // 1. 4-YEAR-OLD GRANDSON (NATI) — GENUINE TODDLER SKULL & ANATOMY (v6 Rebuild: Fixes #049!)
  // Big round cranium (48% forehead), eyes BELOW head midline (eyeY=+12), huge glossy round eyes (4.05x),
  // tiny upturned button nose (6px), puffed chubby rosy cheeks, short soft chin, hidden 24px toddler neck!
  if (character === "nati") {
    return {
      skin: "#D6A887",
      skinShadow: "#AE7F60",
      hairColor: "#1B1614",
      lipColor: "#94544C",
      outfitMain: "#C98A54",
      outfitShadow: "#9E6739",
      outfitAccent: "#EFE6D5",
      isFemale: false,
      isElderly: false,
      isToddler: true,
      isBoy7: false,
      toothless: false,
      eyeStyle: "child_big",
      shoulderPath:
        "M-162 450 L-156 268 C-152 214, -124 186, -84 172 L-30 156 L32 156 L88 174 C128 188, 154 216, 160 270 L166 450 Z",
      rimPath: "M-148 408 L-144 268 C-140 220, -116 196, -80 182",
      neckPath: "M-22 162 L-20 124 L24 124 L26 162 C10 172, -8 172, -22 162 Z",
      neckStroke: "M-22 162 L-20 126 M24 126 L26 162",
      neckShadowPath: "M-20 132 C-4 146, 12 146, 24 132 L24 122 L-20 122 Z",
      headY: 16,
      headScale: 1.04,
      facePath: (j) =>
        `M-104 -18 C-110 -98, -56 -140, 8 -138 C76 -136, 114 -86, 110 -12 C118 20, 114 54, 92 78 C70 98, 40 ${100 + j * 0.55}, 8 ${100 + j * 0.55} C-46 ${100 + j * 0.4}, -98 76, -104 28 Z`,
      nosePath: "M30 22 Q38 27 30 32",
      eyeLeftX: -20,
      eyeRightX: 60,
      eyeY: 10,
      eyeScale: 3.95,
      mouthX: 26,
      mouthY: 62,
      mouthScale: 2.55,
    };
  }

  // 2. 7-YEAR-OLD BOY (Child Rasel flashback) — GENUINE 7-YEAR-OLD ANATOMY (v6 Rebuild: Fixes #050!)
  if (character === "child_boy") {
    return {
      skin: "#CE9E7C",
      skinShadow: "#A27455",
      hairColor: "#1D1715",
      lipColor: "#824B44",
      outfitMain: "#C9B48E",
      outfitShadow: "#A28E6A",
      outfitAccent: "#6B5A42",
      isFemale: false,
      isElderly: false,
      isToddler: false,
      isBoy7: true,
      toothless: false,
      eyeStyle: "child_big",
      shoulderPath:
        "M-190 450 L-184 256 C-178 198, -144 166, -98 150 L-32 132 L36 132 L102 152 C148 168, 180 200, 186 258 L192 450 Z",
      rimPath: "M-174 408 L-170 258 C-164 206, -134 176, -92 160",
      neckPath: "M-26 138 L-24 94 L28 94 L30 138 C12 150, -10 150, -26 138 Z",
      neckStroke: "M-26 138 L-24 96 M28 96 L30 138",
      neckShadowPath: "M-24 104 C-6 122, 14 122, 28 104 L28 92 L-24 92 Z",
      headY: -14,
      headScale: 1.0,
      facePath: (j) =>
        `M-98 -18 C-102 -96, -54 -134, 10 -132 C78 -130, 110 -80, 106 -8 C110 24, 104 58, 86 84 C66 106, 38 ${110 + j * 0.65}, 8 ${110 + j * 0.65} C-44 ${110 + j * 0.45}, -92 80, -98 30 Z`,
      nosePath: "M34 10 C40 19, 42 25, 34 29",
      eyeLeftX: -18,
      eyeRightX: 62,
      eyeY: 2,
      eyeScale: 3.55,
      mouthX: 28,
      mouthY: 64,
      mouthScale: 2.75,
    };
  }

  // 3. ELDERLY MA — frail stooped shoulders, gaunt sunken cheeks, narrow aged nose, soft cataract eyes, toothless!
  if (character === "ma_elderly") {
    return {
      skin: "#BA9177",
      skinShadow: "#895F47",
      hairColor: "#C9C7C0",
      lipColor: "#78524A",
      outfitMain: HERO_COLORS.maSariBase,
      outfitShadow: HERO_COLORS.maSariShadow,
      outfitAccent: HERO_COLORS.maSariBorder,
      isFemale: true,
      isElderly: true,
      isToddler: false,
      isBoy7: false,
      toothless: true,
      eyeStyle: "droopy_elderly",
      shoulderPath:
        "M-242 450 L-224 276 C-214 210, -172 162, -110 136 L-36 106 L38 106 L116 140 C176 168, 214 218, 224 282 L244 450 Z",
      rimPath: "M-224 408 L-208 276 C-198 218, -162 174, -104 148",
      neckPath: "M-32 112 L-29 12 L33 12 L38 112 C18 128, -14 128, -32 112 Z",
      neckStroke: "M-32 112 L-29 16 M33 16 L38 112",
      neckShadowPath: "M-29 28 C-6 60, 20 60, 35 30 L33 10 L-29 10 Z",
      headY: -94,
      headScale: 0.96,
      facePath: (j) =>
        `M-84 -28 C-90 -104, -44 -140, 14 -136 C78 -132, 104 -82, 98 -14 C94 12, 92 26, 82 58 C68 98, 42 ${130 + j}, 10 ${132 + j} C-32 ${132 + j * 0.6}, -72 96, -84 36 Z`,
      nosePath: "M40 -22 C52 2, 60 22, 52 33 C44 38, 30 34, 24 28",
      eyeLeftX: -12,
      eyeRightX: 62,
      eyeY: -18,
      eyeScale: 2.75,
      mouthX: 30,
      mouthY: 74,
      mouthScale: 3.05,
    };
  }

  // 4. RUNA (Rasel's wife) — sharp angular cheekbones, pointed heart chin, sharp winged kajal eyes, maroon sari
  if (character === "runa") {
    return {
      skin: "#CFA284",
      skinShadow: "#9B6F54",
      hairColor: "#171211",
      lipColor: "#86383E",
      outfitMain: HERO_COLORS.runaSari,
      outfitShadow: "#5B242E",
      outfitAccent: "#C9A15A",
      isFemale: true,
      isElderly: false,
      isToddler: false,
      isBoy7: false,
      toothless: false,
      eyeStyle: "sharp",
      shoulderPath:
        "M-266 450 L-252 250 C-244 188, -200 148, -126 124 L-40 94 L46 94 L134 128 C206 154, 246 196, 254 256 L268 450 Z",
      rimPath: "M-246 405 L-234 252 C-226 198, -188 160, -118 136",
      neckPath: "M-34 100 L-31 -6 L37 -6 L40 100 C20 116, -16 116, -34 100 Z",
      neckStroke: "M-34 100 L-31 -2 M37 -2 L40 100",
      neckShadowPath: "M-31 18 C-6 52, 22 52, 38 20 L37 -8 L-31 -8 Z",
      headY: -108,
      headScale: 0.98,
      facePath: (j) =>
        `M-88 -30 C-92 -102, -46 -138, 18 -134 C82 -130, 108 -78, 100 -14 C96 14, 92 38, 78 72 C62 108, 38 ${134 + j}, 18 ${136 + j} C-22 ${132 + j * 0.6}, -76 92, -88 34 Z`,
      nosePath: "M40 -22 C52 0, 60 16, 54 24 C47 29, 36 27, 30 22",
      eyeLeftX: -14,
      eyeRightX: 66,
      eyeY: -18,
      eyeScale: 2.95,
      mouthX: 34,
      mouthY: 72,
      mouthScale: 3.1,
    };
  }

  // 5. BORO BHABI (Kamal's wife) — DISTINCT wide fuller cheeks, rounder chin, heavier jaw & shoulders, olive sari
  if (character === "boro_bhabi") {
    return {
      skin: "#C29475",
      skinShadow: "#91654B",
      hairColor: "#1E1917",
      lipColor: "#75433D",
      outfitMain: HERO_COLORS.boroBhabiSari,
      outfitShadow: "#3F4938",
      outfitAccent: "#A69E76",
      isFemale: true,
      isElderly: false,
      isToddler: false,
      isBoy7: false,
      toothless: false,
      eyeStyle: "heavy_lid",
      shoulderPath:
        "M-314 450 L-298 242 C-290 176, -236 138, -148 114 L-48 86 L56 86 L160 118 C246 144, 294 184, 302 248 L316 450 Z",
      rimPath: "M-292 405 L-278 244 C-270 186, -222 150, -140 126",
      neckPath: "M-48 98 L-44 -4 L50 -4 L54 98 C26 118, -24 118, -48 98 Z",
      neckStroke: "M-48 98 L-44 0 M50 0 L54 98",
      neckShadowPath: "M-44 22 C-12 58, 30 58, 52 24 L50 -6 L-44 -6 Z",
      headY: -102,
      headScale: 1.03,
      facePath: (j) =>
        `M-106 -22 C-110 -96, -56 -136, 16 -134 C90 -132, 122 -78, 118 -8 C124 28, 122 60, 104 88 C84 120, 52 ${140 + j}, 10 ${142 + j} C-52 ${144 + j * 0.6}, -104 104, -106 38 Z`,
      nosePath: "M36 -14 C46 6, 52 22, 46 31 C39 36, 26 34, 20 28",
      eyeLeftX: -16,
      eyeRightX: 68,
      eyeY: -18,
      eyeScale: 2.85,
      mouthX: 34,
      mouthY: 74,
      mouthScale: 3.2,
    };
  }

  // 6. KAMAL (Elder brother) — broad square blocky rural shoulders, heavy square jaw, thick mustache
  if (character === "kamal" || character === "kamal_present") {
    const isPresent = character === "kamal_present";
    return {
      skin: "#BC8B69",
      skinShadow: "#8A5D41",
      hairColor: isPresent ? "#3D3A37" : "#1A1614",
      lipColor: "#6B3F38",
      outfitMain: isPresent ? "#8E8A80" : "#C8BFA8",
      outfitShadow: isPresent ? "#6B675E" : "#9E957F",
      outfitAccent: "#4B463C",
      isFemale: false,
      isElderly: false,
      isToddler: false,
      isBoy7: false,
      toothless: false,
      eyeStyle: "heavy_lid",
      shoulderPath:
        "M-344 450 L-332 224 C-324 156, -264 122, -168 104 L-54 80 L60 80 L176 108 C272 128, 326 164, 334 232 L346 450 Z",
      rimPath: "M-320 404 L-310 226 C-302 168, -248 134, -160 116",
      neckPath: "M-56 98 L-52 -8 L58 -8 L62 98 C28 118, -28 118, -56 98 Z",
      neckStroke: "M-56 98 L-52 -4 M58 -4 L62 98",
      neckShadowPath: "M-52 20 C-14 58, 36 58, 60 22 L58 -10 L-52 -10 Z",
      headY: -108,
      headScale: 1.05,
      facePath: (j) =>
        `M-104 -26 C-108 -104, -56 -144, 18 -140 C94 -136, 124 -80, 118 -10 C120 26, 122 58, 112 88 C98 118, 66 ${136 + j}, 16 ${138 + j} C-48 ${140 + j * 0.6}, -100 108, -104 42 Z`,
      nosePath: "M42 -16 C56 6, 66 24, 57 34 C48 40, 32 37, 25 31",
      eyeLeftX: -14,
      eyeRightX: 70,
      eyeY: -20,
      eyeScale: 2.9,
      mouthX: 36,
      mouthY: 76,
      mouthScale: 3.25,
    };
  }

  // 7. IMAM SAHEB — dignified lean elder, authentic embroidered tupi, full layered natural silver beard
  if (character === "imam") {
    return {
      skin: "#B98F73",
      skinShadow: "#8A6249",
      hairColor: "#D6D4CD",
      lipColor: "#754C44",
      outfitMain: "#E9E6DD",
      outfitShadow: "#C2BEB4",
      outfitAccent: "#7E786A",
      isFemale: false,
      isElderly: true,
      isToddler: false,
      isBoy7: false,
      toothless: false,
      eyeStyle: "droopy_elderly",
      shoulderPath:
        "M-282 450 L-268 250 C-260 186, -214 146, -134 122 L-42 90 L50 90 L146 126 C224 152, 264 192, 272 256 L284 450 Z",
      rimPath: "M-260 405 L-248 252 C-240 196, -198 158, -126 134",
      neckPath: "M-42 98 L-38 -6 L44 -6 L48 98 C22 116, -20 116, -42 98 Z",
      neckStroke: "M-42 98 L-38 -2 M44 -2 L48 98",
      neckShadowPath: "M-38 20 C-8 54, 28 54, 46 22 L44 -8 L-38 -8 Z",
      headY: -108,
      headScale: 1.0,
      facePath: (j) =>
        `M-90 -28 C-94 -102, -46 -138, 16 -136 C82 -132, 108 -80, 104 -14 C102 18, 104 44, 94 74 C78 112, 46 ${140 + j}, 12 ${142 + j} C-38 ${142 + j * 0.6}, -84 100, -90 38 Z`,
      nosePath: "M42 -20 C56 6, 62 24, 52 34 C44 38, 30 35, 25 28",
      eyeLeftX: -14,
      eyeRightX: 66,
      eyeY: -20,
      eyeScale: 2.8,
      mouthX: 34,
      mouthY: 70,
      mouthScale: 3.05,
    };
  }

  // 8. SHOPKEEPER / TRADER — distinct sun-tanned weathered angular rural face, stubble, gamcha (NOT a Rasel clone!)
  if (character === "shopkeeper") {
    return {
      skin: "#A67554",
      skinShadow: "#784E34",
      hairColor: "#24201D",
      lipColor: "#653A33",
      outfitMain: "#5E6E5A",
      outfitShadow: "#435040",
      outfitAccent: "#9E3B33",
      isFemale: false,
      isElderly: false,
      isToddler: false,
      isBoy7: false,
      toothless: false,
      eyeStyle: "heavy_lid",
      shoulderPath:
        "M-312 450 L-296 236 C-288 172, -238 134, -148 112 L-46 84 L54 84 L158 116 C246 140, 294 178, 302 242 L314 450 Z",
      rimPath: "M-290 404 L-276 238 C-268 182, -222 146, -140 124",
      neckPath: "M-48 98 L-44 -6 L50 -6 L54 98 C26 116, -24 116, -48 98 Z",
      neckStroke: "M-48 98 L-44 -2 M50 -2 L54 98",
      neckShadowPath: "M-44 20 C-10 56, 30 56, 52 22 L50 -8 L-44 -8 Z",
      headY: -106,
      headScale: 1.02,
      facePath: (j) =>
        `M-96 -26 C-100 -100, -52 -136, 16 -134 C88 -132, 118 -78, 114 -12 C114 24, 116 54, 102 82 C84 114, 52 ${136 + j}, 12 ${138 + j} C-44 ${138 + j * 0.6}, -94 102, -96 38 Z`,
      nosePath: "M38 -14 C54 8, 62 24, 52 34 C42 40, 28 36, 22 29",
      eyeLeftX: -14,
      eyeRightX: 68,
      eyeY: -18,
      eyeScale: 2.8,
      mouthX: 34,
      mouthY: 74,
      mouthScale: 3.15,
    };
  }

  // 9. REGISTRY CLERK — thin sharp face, spectacles, grey shirt
  if (character === "clerk") {
    return {
      skin: "#BC9174",
      skinShadow: "#8C634A",
      hairColor: "#252220",
      lipColor: "#6D413B",
      outfitMain: "#83909B",
      outfitShadow: "#606B74",
      outfitAccent: "#3E4750",
      isFemale: false,
      isElderly: false,
      isToddler: false,
      isBoy7: false,
      toothless: false,
      eyeStyle: "sharp",
      shoulderPath:
        "M-274 450 L-260 250 C-252 188, -206 148, -130 124 L-40 90 L48 90 L142 126 C218 152, 258 192, 266 254 L276 450 Z",
      rimPath: "M-252 405 L-240 252 C-232 198, -190 160, -122 136",
      neckPath: "M-40 98 L-36 -8 L42 -8 L46 98 C20 116, -20 116, -40 98 Z",
      neckStroke: "M-40 98 L-36 -4 M42 -4 L46 98",
      neckShadowPath: "M-36 18 C-8 54, 26 54, 44 20 L42 -10 L-36 -10 Z",
      headY: -108,
      headScale: 0.98,
      facePath: (j) =>
        `M-88 -28 C-92 -104, -44 -140, 16 -136 C82 -132, 108 -80, 102 -14 C100 18, 98 44, 86 76 C70 112, 42 ${138 + j}, 12 ${140 + j} C-34 ${138 + j * 0.6}, -82 96, -88 38 Z`,
      nosePath: "M42 -20 C54 4, 62 20, 54 30 C46 35, 34 32, 28 26",
      eyeLeftX: -14,
      eyeRightX: 66,
      eyeY: -18,
      eyeScale: 2.8,
      mouthX: 34,
      mouthY: 74,
      mouthScale: 3.1,
    };
  }

  // 10. YOUNG / MID-AGE MA — warm oval Bengali face, soft wear & tear, thin-bordered sari
  if (character === "ma_young" || character === "ma_mid") {
    return {
      skin: "#C69575",
      skinShadow: "#96684C",
      hairColor: character === "ma_mid" ? "#3B3937" : "#1A1513",
      lipColor: "#78423D",
      outfitMain: HERO_COLORS.maSariBase,
      outfitShadow: HERO_COLORS.maSariShadow,
      outfitAccent: HERO_COLORS.maSariBorder,
      isFemale: true,
      isElderly: false,
      isToddler: false,
      isBoy7: false,
      toothless: false,
      eyeStyle: "soft",
      shoulderPath:
        "M-260 450 L-246 254 C-238 192, -194 152, -124 126 L-38 94 L44 94 L132 130 C204 156, 242 196, 250 258 L262 450 Z",
      rimPath: "M-240 406 L-228 256 C-220 202, -182 164, -116 138",
      neckPath: "M-36 98 L-33 -4 L39 -4 L42 98 C20 114, -16 114, -36 98 Z",
      neckStroke: "M-36 98 L-33 0 M39 0 L42 98",
      neckShadowPath: "M-33 20 C-6 54, 24 54, 40 22 L39 -6 L-33 -6 Z",
      headY: -104,
      headScale: 0.98,
      facePath: (j) =>
        `M-90 -26 C-94 -100, -46 -136, 16 -134 C82 -130, 108 -78, 104 -12 C102 18, 102 42, 90 70 C74 106, 44 ${132 + j}, 12 ${134 + j} C-36 ${134 + j * 0.6}, -82 94, -90 36 Z`,
      nosePath: "M38 -18 C48 2, 54 18, 48 27 C42 32, 30 30, 25 25",
      eyeLeftX: -14,
      eyeRightX: 66,
      eyeY: -18,
      eyeScale: 2.95,
      mouthX: 33,
      mouthY: 72,
      mouthScale: 3.1,
    };
  }

  // 11. RASEL (adult office shirt OR present-day blue cable-knit sweater) — lean angular jaw, thoughtful brow
  const isSweater = character === "rasel_sweater" || character === "rasel_present";
  return {
    skin: isSweater ? "#BE9173" : "#C69878",
    skinShadow: "#91654B",
    hairColor: "#1B1715",
    lipColor: "#6E3F39",
    outfitMain: isSweater ? "#2B5C8F" : "#DDDAD1",
    outfitShadow: isSweater ? "#1C3F66" : "#A8A397",
    outfitAccent: isSweater ? "#173557" : "#52585E",
    isFemale: false,
    isElderly: false,
    isToddler: false,
    isBoy7: false,
    toothless: false,
    eyeStyle: "soft",
    shoulderPath:
      "M-292 450 L-278 242 C-270 178, -222 138, -138 116 L-44 86 L52 86 L152 120 C234 146, 274 184, 282 248 L294 450 Z",
    rimPath: "M-270 405 L-258 244 C-250 188, -206 150, -128 128",
    neckPath: "M-44 98 L-40 -8 L46 -8 L50 98 C24 116, -22 116, -44 98 Z",
    neckStroke: "M-44 98 L-40 -4 M46 -4 L50 98",
    neckShadowPath: "M-40 18 C-10 54, 30 54, 48 20 L46 -10 L-40 -10 Z",
    headY: -108,
    headScale: 1.0,
    facePath: (j) =>
      `M-90 -28 C-94 -104, -46 -142, 16 -138 C84 -134, 110 -82, 104 -14 C102 18, 104 40, 92 74 C76 110, 44 ${138 + j}, 12 ${140 + j} C-36 ${138 + j * 0.6}, -84 98, -90 38 Z`,
    nosePath: "M40 -18 C50 4, 58 20, 52 29 C45 35, 32 33, 26 28",
    eyeLeftX: -14,
    eyeRightX: 68,
    eyeY: -18,
    eyeScale: 2.95,
    mouthX: 34,
    mouthY: 74,
    mouthScale: 3.15,
  };
}

/**
 * Reusable Sculpted Character Bust renderer (used in BOTH PortraitCloseUp AND TwoShotConversation!)
 * Guarantees 100% consistent model sheets across Close-Ups and Medium Two-Shots.
 */
export const CharacterBust: React.FC<{
  character: PortraitCharacter;
  facing: "left" | "right";
  expression?: Expression;
  mouthShape?: MouthShape;
  blink?: boolean;
  frame?: number;
  mood?: PortraitMood;
  tears?: boolean;
  coldBreath?: boolean;
  coldBlueLips?: boolean;
  propHint?: PortraitCloseUpProps["propHint"];
  cx: number;
  cy: number;
  scale?: number;
  uidSuffix?: string;
}> = ({
  character: rawCharacter,
  facing,
  expression = "neutral",
  mouthShape = "X",
  blink: explicitBlink,
  frame = 0,
  mood = "day_muted",
  tears = false,
  coldBreath = false,
  coldBlueLips = false,
  propHint = "none",
  cx,
  cy,
  scale = 1.14,
  uidSuffix = "main",
}) => {
  const character: PortraitCharacter =
    rawCharacter === "rasel_present" ? "rasel_sweater" : rawCharacter;
  const spec = getCharacterSpec(character);
  const blink = explicitBlink !== undefined ? explicitBlink : isBlinkingAtFrame(frame, character.length * 7 + 11);

  const dir = facing === "right" ? 1 : -1;
  const isSpeaking = mouthShape !== "X" && mouthShape !== "A";
  const jawDrop = getJawDropForMouth(mouthShape);

  const shiverX = coldBreath ? Math.sin(frame * 1.45) * 1.8 : 0;
  const breathY = Math.sin(frame * 0.085) * 3.6;
  const speakNod = isSpeaking ? Math.sin(frame * 0.24) * 2.2 : 0;
  const angerLean = expression === "angry" ? 2.4 : expression === "guilty" || expression === "sad" ? -1.8 : 0;
  const headTilt = Math.sin(frame * 0.042) * 1.2 + speakNod + angerLean;
  const ancholWave = Math.sin(frame * 0.068) * 5;

  const microDart = Math.sin(frame * 0.055) > 0.88 ? -0.35 : 0;
  const gazeX = 1.2 + microDart;
  const gazeY =
    expression === "guilty" || expression === "sad"
      ? 0.85
      : expression === "pleading"
        ? -0.25
        : 0.05;

  const tearDrop = (frame * 1.35) % 86;
  const rimColor =
    mood === "winter_night"
      ? "#9EC2E0"
      : mood === "memory_warm" || mood === "dining_warm"
        ? "#FFD48A"
        : "#EFECE4";
  const rimOp = mood === "winter_night" ? 0.52 : mood === "memory_warm" || mood === "dining_warm" ? 0.55 : 0.36;

  const isSweater = character === "rasel_sweater";
  const isChild = spec.isToddler || spec.isBoy7;
  const bustScale = spec.isToddler ? scale * 0.84 : spec.isBoy7 ? scale * 0.90 : scale;

  const skinGradId = `cuSkinV5_${character}_${uidSuffix}`;
  const clothGradId = `cuClothV5_${character}_${uidSuffix}`;

  return (
    <g transform={`translate(${cx + shiverX}, ${cy + breathY}) scale(${bustScale})`}>
      <defs>
        <radialGradient id={skinGradId} cx="44%" cy="36%" r="64%">
          <stop offset="0%" stopColor={spec.skin} />
          <stop offset="76%" stopColor={spec.skin} />
          <stop offset="100%" stopColor={spec.skinShadow} />
        </radialGradient>
        <linearGradient id={clothGradId} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor={spec.outfitShadow} />
          <stop offset="42%" stopColor={spec.outfitMain} />
          <stop offset="100%" stopColor={spec.outfitMain} />
        </linearGradient>
      </defs>

      <g transform={`scale(${dir}, 1)`}>
        {/* NATURAL CHARACTER-SPECIFIC SHOULDERS & TRAPEZIUS */}
        <path
          d={spec.shoulderPath}
          fill={`url(#${clothGradId})`}
          stroke="#1E1917"
          strokeWidth="3.4"
        />

        {isSweater && (
          <path d={spec.shoulderPath} fill="url(#woolKnitTex)" opacity={0.75} />
        )}

        {/* Toddler Nati's iconic striped jersey matching NatiRig wide shots 100%! */}
        {spec.isToddler && (
          <g>
            <path d="M-142 232 Q0 248 144 232" stroke={spec.outfitAccent} strokeWidth="18" fill="none" />
            <path d="M-158 310 Q0 326 162 310" stroke={spec.outfitAccent} strokeWidth="18" fill="none" />
            <path d="M-166 388 Q0 404 170 388" stroke={spec.outfitAccent} strokeWidth="18" fill="none" />
            {/* Clean toddler crew-neck collar (ZERO adult panjabi buttons, ZERO collar spikes!) */}
            <path d="M-40 144 Q2 174 44 144" fill="none" stroke="#855128" strokeWidth="10" strokeLinecap="round" />
            <path d="M-40 144 Q2 174 44 144" fill="none" stroke="#241A12" strokeWidth="2.6" strokeLinecap="round" />
          </g>
        )}

        {/* 7yo Boy crew/round-neck cotton shirt (ZERO collar spikes!) */}
        {spec.isBoy7 && (
          <g>
            <path d="M-44 126 Q2 158 48 126" fill="none" stroke="#8E7A58" strokeWidth="9" strokeLinecap="round" />
            <path d="M-44 126 Q2 158 48 126" fill="none" stroke="#261F18" strokeWidth="2.6" strokeLinecap="round" />
          </g>
        )}

        {/* Character-matched shoulder rim highlight (ALWAYS hugs the actual shoulder — NEVER floats in midair!) */}
        <path
          d={spec.rimPath}
          stroke={rimColor}
          strokeOpacity={rimOp * 0.42}
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Authentic Bengali Adult Garment Necklines (clamped strictly inside shoulder contour — ZERO floating triangles!) */}
        {!isChild && spec.isFemale && (
          <g>
            <path
              d={
                spec.isElderly
                  ? "M-34 109 Q2 148 36 109 L34 105 L-32 105 Z"
                  : "M-38 98 Q4 142 44 98 L40 94 L-36 94 Z"
              }
              fill={spec.skin}
              stroke="#241D1A"
              strokeWidth="2.6"
            />
            <path
              d={
                spec.isElderly
                  ? "M-126 144 C-32 214, 50 308, 128 450 L204 450 C124 294, 38 192, -64 118 Z"
                  : "M-148 134 C-38 216, 56 310, 136 450 L220 450 C138 292, 42 188, -76 106 Z"
              }
              fill={spec.outfitMain}
              stroke="#221C1A"
              strokeWidth="3.2"
            />
            <path
              d="M-148 134 C-38 216, 56 310, 136 450"
              stroke={spec.outfitAccent}
              strokeWidth="15"
              fill="none"
            />
            <path
              d={`M-108 164 Q${-18 + ancholWave} 265 76 408 M-194 248 Q${-138 + ancholWave * 0.5} 340 -118 450`}
              stroke="#241E1B"
              strokeOpacity="0.28"
              strokeWidth="2.8"
              fill="none"
            />
          </g>
        )}

        {!isChild && !spec.isFemale && (
          <g>
            {isSweater ? (
              <g>
                <path d="M-58 92 L4 186 L66 92 L44 80 L-38 80 Z" fill="#D5D2C8" stroke="#1A2838" strokeWidth="3.0" />
                <path d="M-60 94 L4 190 L68 94" fill="none" stroke="#173454" strokeWidth="10" strokeLinejoin="round" />
              </g>
            ) : (
              <g>
                {/* Clean tucked Bengali Panjabi / Shirt collar (strictly inside shoulder seam — ZERO spikes!) */}
                <path d="M-46 88 L4 162 L54 88" fill={spec.skin} stroke="#282320" strokeWidth="3.0" />
                <path
                  d="M-48 86 L-36 122 L4 162 L44 122 L56 86"
                  fill="none"
                  stroke="#282320"
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
                <line x1={4} y1={162} x2={4} y2={342} stroke="#282320" strokeWidth="2.6" />
                <circle cx={4} cy={204} r={4.5} fill="#4D4842" />
                <circle cx={4} cy={254} r={4.5} fill="#4D4842" />
                <circle cx={4} cy={304} r={4.5} fill="#4D4842" />
                {/* Imam's warm grey winter shawl across left shoulder */}
                {character === "imam" && (
                  <path
                    d="M-168 142 C-128 242, -98 340, -82 450 L-204 450 C-212 340, -214 232, -168 142 Z"
                    fill="#8C8678"
                    stroke="#2B2722"
                    strokeWidth="3.2"
                  />
                )}
                {/* Shopkeeper's red-checked rural gamcha over shoulder */}
                {character === "shopkeeper" && (
                  <path
                    d="M-175 138 C-140 245, -110 342, -94 450 L-190 450 C-204 338, -206 226, -175 138 Z"
                    fill="#9E3B33"
                    stroke="#381816"
                    strokeWidth="3.0"
                  />
                )}
                {/* Clerk's shirt pocket & pen */}
                {character === "clerk" && (
                  <g transform="translate(86, 232)">
                    <rect x={-32} y={0} width={64} height={74} rx={4} fill="#76838E" stroke="#2D353C" strokeWidth="2.4" />
                    <rect x={-16} y={-22} width={8} height={36} rx={3} fill="#253652" />
                  </g>
                )}
              </g>
            )}
          </g>
        )}

        {/* CHARACTER-MATCHED ANATOMICAL NECK (short child neck for toddler, thick neck for Kamal, slender for Ma!) */}
        <path d={spec.neckPath} fill={spec.skin} />
        <path d={spec.neckStroke} stroke="#201A17" strokeWidth="3.0" fill="none" />
        <path d={spec.neckShadowPath} fill={spec.skinShadow} fillOpacity="0.52" />

        {/* SCULPTED 3/4 CHARACTER HEAD */}
        <g transform={`translate(4, ${spec.headY}) scale(${spec.headScale}) rotate(${headTilt})`}>
          {/* Back hair bun / Elderly Ma ghomta */}
          {spec.isFemale && (
            <g>
              <circle
                cx={character === "boro_bhabi" ? -112 : -104}
                cy={character === "boro_bhabi" ? 28 : 20}
                r={character === "boro_bhabi" ? 50 : 44}
                fill={spec.hairColor}
                stroke="#1B1715"
                strokeWidth="3.4"
              />
              <path d="M-126 8 Q-106 26 -88 12" stroke="#3B3532" strokeOpacity="0.35" strokeWidth="2.5" fill="none" />
              {character === "ma_elderly" && (
                <g>
                  <path
                    d="M-160 310 C-166 135, -152 -124, -6 -150 C72 -150, 108 -110, 102 -74 C14 -98, -72 -68, -84 32 C-94 118, -58 218, -38 315 Z"
                    fill={HERO_COLORS.maSariBase}
                    stroke="#24201D"
                    strokeWidth="3.4"
                  />
                  <path
                    d="M-130 220 C-132 76, -120 -70, -14 -114"
                    stroke={HERO_COLORS.maSariShadow}
                    strokeOpacity="0.45"
                    strokeWidth="5"
                    fill="none"
                  />
                </g>
              )}
            </g>
          )}

          {/* Back ear + character-specific earrings */}
          <ellipse
            cx={spec.isToddler ? -98 : -94}
            cy={spec.isToddler ? 18 : 14}
            rx={spec.isToddler ? 15 : 17}
            ry={spec.isToddler ? 24 : 29}
            fill={spec.skin}
            stroke="#221C19"
            strokeWidth="3"
          />
          <path d="M-96 4 C-88 10, -88 22, -96 28" stroke="#6E4D3B" strokeWidth="2.2" fill="none" />
          {character === "runa" && (
            /* Runa's delicate gold jhumka earring */
            <g transform="translate(-92, 46)">
              <circle cx={0} cy={0} r={5.5} fill="#D4AA52" stroke="#5A4216" strokeWidth="1.6" />
              <path d="M-7 14 Q0 24 7 14 L4 5 L-4 5 Z" fill="#D4AA52" stroke="#5A4216" strokeWidth="1.6" />
            </g>
          )}
          {character === "boro_bhabi" && (
            /* Boro Bhabi's heavy round gold ear stud */
            <circle cx={-94} cy={38} r={7.5} fill="#CFA24B" stroke="#594014" strokeWidth="1.8" />
          )}

          {/* UNIQUE CHARACTER FACE CONTOUR WITH SOFT INTEGRATED LIGHTING (v6: NO harsh cutout stroke!) */}
          <path
            d={spec.facePath(jawDrop)}
            fill={`url(#${skinGradId})`}
            stroke="#2B1F18"
            strokeOpacity="0.68"
            strokeWidth="2.4"
          />

          {/* Motivated cheek-plane & under-nose cast shadow for 3D sculptural depth */}
          <path
            d={spec.isToddler ? "M-92 14 C-84 72, -32 98, 22 96 C-34 86, -68 58, -82 12 Z" : "M-86 12 C-78 86, -24 130, 32 132 C-24 118, -58 84, -72 14 Z"}
            fill={spec.skinShadow}
            fillOpacity={mood === "winter_night" ? 0.34 : 0.22}
          />

          {/* Soft toddler rosy cheeks for Nati */}
          {spec.isToddler && (
            <g opacity={0.28}>
              <ellipse cx={-42} cy={44} rx={26} ry={16} fill="#D96E64" />
              <ellipse cx={74} cy={42} rx={20} ry={14} fill="#D96E64" />
            </g>
          )}

          {/* Subtle cold winter desaturation veil across face when coldBlueLips is set (ZERO blobby white cheek ovals!) */}
          {coldBlueLips && (
            <path
              d={spec.facePath(jawDrop)}
              fill="#9CB4C8"
              fillOpacity={0.14}
              pointerEvents="none"
            />
          )}

          {/* Soft temple & cheekbone rim light */}
          <path
            d={spec.isToddler ? "M-94 -12 C-98 -82, -50 -128, 8 -126" : "M-84 -16 C-87 -84, -44 -126, 14 -125"}
            stroke={rimColor}
            strokeOpacity={rimOp * 0.72}
            strokeWidth="5.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* UNIQUE CHARACTER HAIRLINE / TUPI / BEARD */}
          {character === "imam" ? (
            <g>
              {/* Authentic embroidered Bengali prayer tupi (NO hospital head-bandage flat strip!) */}
              <path
                d="M-92 -52 C-90 -138, -46 -160, 12 -158 C72 -156, 104 -128, 102 -52 C68 -66, -54 -66, -92 -52 Z"
                fill="#EAE6DC"
                stroke="#3A342C"
                strokeOpacity="0.72"
                strokeWidth="2.4"
              />
              <path d="M-86 -72 Q8 -86 96 -70" stroke="#C5BEB0" strokeWidth="2.6" strokeDasharray="7 5" fill="none" />
              <path d="M-78 -98 Q8 -110 88 -96" stroke="#CFC9BC" strokeWidth="2.2" strokeDasharray="5 6" fill="none" />
              {/* Soft grey temples peeking below tupi */}
              <path d="M-92 -50 C-98 -22, -94 14, -84 44 L-72 34 C-78 8, -80 -22, -74 -52 Z" fill="#C4C0B7" />
              {/* FULL NATURAL LAYERED SILVER-GREY BEARD (v6 Rebuild: Fixes #129 Joker-smile chin-strap!) */}
              <path
                d={`M-84 36 C-92 84, -66 ${152 + jawDrop * 0.7}, -10 ${178 + jawDrop * 0.8} C34 ${188 + jawDrop * 0.8}, 86 ${162 + jawDrop * 0.7}, 102 98 C108 66, 104 42, 96 28 C88 54, 72 64, 58 60 C46 54, 24 54, 8 60 C-14 66, -42 54, -64 34 Z`}
                fill="#D4D1C8"
                stroke="#6E6A62"
                strokeOpacity="0.52"
                strokeWidth="1.8"
              />
              {/* Soft beard shadow & natural vertical silver hair wisps */}
              <path
                d={`M-68 72 C-58 124, -18 ${164 + jawDrop * 0.7}, 24 ${168 + jawDrop * 0.7} C62 ${164 + jawDrop * 0.7}, 88 128, 92 78`}
                fill="none"
                stroke="#A8A399"
                strokeOpacity="0.45"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <path
                d={`M-46 86 Q-34 ${132 + jawDrop * 0.5} -16 ${158 + jawDrop * 0.6} M-12 96 Q-4 ${138 + jawDrop * 0.5} 6 ${168 + jawDrop * 0.6} M28 96 Q36 ${136 + jawDrop * 0.5} 34 ${166 + jawDrop * 0.6} M64 84 Q68 ${124 + jawDrop * 0.5} 58 ${150 + jawDrop * 0.6}`}
                stroke="#8F8A80"
                strokeOpacity="0.38"
                strokeWidth="2.4"
                strokeLinecap="round"
                fill="none"
              />
              {/* Gentle silver mustache blending naturally into beard */}
              <path
                d="M6 54 Q34 44 66 56 Q34 56 6 54 Z"
                fill="#CCC9C0"
                stroke="#8A857C"
                strokeOpacity="0.42"
                strokeWidth="1.2"
              />
            </g>
          ) : spec.isToddler ? (
            /* Fluffy soft unruly toddler hair — unmistakably an adorable 4-year-old boy! */
            <path
              d="M-104 -18 C-112 -106, -54 -150, 12 -146 C80 -142, 116 -92, 112 -32 C94 -74, 66 -82, 42 -60 C24 -84, -8 -86, -34 -60 C-56 -78, -82 -56, -104 -18 Z"
              fill={spec.hairColor}
              stroke="#191513"
              strokeWidth="2.2"
            />
          ) : character === "kamal" || character === "kamal_present" ? (
            /* Kamal's thicker slightly receding rural hairline */
            <path
              d="M-102 -8 C-108 -114, -46 -152, 26 -146 C94 -138, 122 -92, 116 -46 C94 -84, 54 -92, 24 -76 C-6 -96, -54 -84, -80 -46 L-88 -2 L-102 -8 Z"
              fill={spec.hairColor}
              stroke="#191513"
              strokeWidth="2.4"
            />
          ) : character === "runa" ? (
            /* Runa's sleek center-parted waves framing sharp face */
            <path
              d="M-92 -24 C-98 -112, -38 -146, 26 -140 C86 -136, 110 -92, 106 -46 C76 -84, 28 -96, -12 -74 C-46 -64, -74 -36, -92 -24 Z"
              fill={spec.hairColor}
              stroke="#191513"
              strokeWidth="2.4"
            />
          ) : character === "boro_bhabi" ? (
            /* Boro Bhabi's fuller swept-back matronly hairline */
            <path
              d="M-102 -20 C-108 -110, -44 -146, 28 -142 C92 -138, 120 -92, 116 -46 C86 -94, 18 -106, -34 -88 C-72 -74, -88 -42, -102 -20 Z"
              fill={spec.hairColor}
              stroke="#191513"
              strokeWidth="2.4"
            />
          ) : (
            <path
              d={
                spec.isFemale
                  ? "M-92 -26 C-98 -112, -38 -146, 28 -140 C86 -136, 110 -92, 106 -46 C78 -88, 20 -98, -24 -82 C-60 -70, -78 -40, -92 -26 Z"
                  : "M-94 -6 C-102 -114, -40 -152, 28 -144 C92 -136, 116 -90, 110 -38 C90 -74, 54 -94, 18 -84 C-10 -92, -44 -78, -70 -46 L-80 -2 L-94 -6 Z"
              }
              fill={spec.hairColor}
              stroke="#191513"
              strokeWidth="2.4"
            />
          )}

          {/* Runa's signature maroon Bengali tip/bindi ONLY (Boro Bhabi has NO green bindi — matches BoroBhabiRig!) */}
          {character === "runa" && <circle cx={40} cy={-44} r={6.4} fill="#8E282E" />}

          {/* Mid-age Ma's tiny gold nose stud (nakful) */}
          {character === "ma_mid" && <circle cx={48} cy={22} r={3.6} fill="#E4B84A" />}

          {/* Kamal's thick signature mustache (tracks speech gently so no stretching gap!) */}
          {(character === "kamal" || character === "kamal_present") && (
            <path
              d={`M6 ${52 + jawDrop * 0.12} Q38 ${37 + jawDrop * 0.08} 72 ${54 + jawDrop * 0.12} Q56 ${56 + jawDrop * 0.12} 38 ${51 + jawDrop * 0.1} Q20 ${56 + jawDrop * 0.12} 6 ${52 + jawDrop * 0.12} Z`}
              fill={character === "kamal_present" ? "#45423E" : "#1D1714"}
              stroke="#120F0D"
              strokeWidth="1.4"
            />
          )}

          {/* Shopkeeper's light rural mustache & chin stubble */}
          {character === "shopkeeper" && (
            <g>
              <path d="M14 52 Q36 44 60 53 Q36 51 14 52 Z" fill="#2A2420" />
              <path d="M-36 96 C-12 128, 52 128, 82 94" stroke="#4D3D33" strokeOpacity="0.24" strokeWidth="14" strokeLinecap="round" fill="none" />
            </g>
          )}

          {/* Present-day Rasel's subtle 5-o'clock grief stubble & tired under-eye shadows */}
          {isSweater && (
            <g>
              <path
                d={`M-44 86 C-14 ${130 + jawDrop * 0.6}, 54 ${130 + jawDrop * 0.6}, 86 84`}
                stroke="#433730"
                strokeOpacity="0.22"
                strokeWidth="16"
                strokeLinecap="round"
                fill="none"
              />
              <path d="M-30 2 Q-14 10 2 2 M52 2 Q68 10 82 2" stroke="#6E4E3D" strokeOpacity="0.35" strokeWidth="3.5" fill="none" />
            </g>
          )}

          {/* Clerk's thin wire-rim spectacles */}
          {character === "clerk" && (
            <g stroke="#2C2E30" strokeWidth="3.2" fill="rgba(225,235,240,0.16)">
              <rect x={-44} y={-40} width={58} height={42} rx={10} />
              <rect x={38} y={-40} width={56} height={42} rx={10} />
              <line x1={14} y1={-22} x2={38} y2={-22} />
              <line x1={-44} y1={-24} x2={-90} y2={-14} />
            </g>
          )}

          {/* Subtle dignified aging lines for Elderly Ma & Imam */}
          {spec.isElderly && (
            <g stroke="#7A5743" strokeOpacity="0.46" strokeWidth="1.8" fill="none" strokeLinecap="round">
              <path d="M-16 -64 Q24 -70 62 -62" />
              <path d="M-10 -52 Q24 -56 56 -50" />
              <path d="M-18 36 Q-26 62 -10 86" />
              <path d="M72 36 Q80 58 70 78" />
              <path d="M-38 -10 Q-48 -14 -52 -6" />
            </g>
          )}

          {/* Character-specific sculpted nose bridge + subtle soft cast shadow */}
          <path d={spec.nosePath} stroke="#6A4937" strokeOpacity={0.22} strokeWidth="6.5" fill="none" strokeLinecap="round" transform="translate(-3, 3)" />
          <path d={spec.nosePath} stroke="#5F3F2E" strokeOpacity={0.78} strokeWidth={spec.isToddler ? "2.2" : "2.6"} fill="none" strokeLinecap="round" />

          {/* SOULFUL EXPRESSIVE BENGALI EYES — unique eyeStyle per character! */}
          <ExpressiveEyes
            leftX={spec.eyeLeftX}
            rightX={spec.eyeRightX}
            y={spec.eyeY}
            expression={expression}
            blink={blink}
            cataract={character === "ma_elderly"}
            lookOffsetX={gazeX}
            lookOffsetY={gazeY}
            browColor={character === "ma_elderly" ? "#76726C" : "#201A17"}
            scale={spec.eyeScale}
            eyeStyle={spec.eyeStyle}
            idPrefix={`cuEye_${character}_${uidSuffix}_${frame % 17}`}
          />

          {/* Delicate translucent glistening tears (v6: NO thick white war-paint stripes!) */}
          {(tears || expression === "crying" || expression === "weeping") && (
            <g>
              {/* Subtle pooled moisture shimmer along lower eyelid */}
              <ellipse cx={spec.eyeLeftX + 2} cy={spec.eyeY + 14} rx={14} ry={3.2} fill="#E4F2FC" fillOpacity="0.52" />
              <ellipse cx={spec.eyeRightX - 2} cy={spec.eyeY + 14} rx={13} ry={3.0} fill="#E4F2FC" fillOpacity="0.48" />
              {/* Faint translucent wet sheen down cheek */}
              <path
                d={`M${spec.eyeLeftX + 6} ${spec.eyeY + 18} Q${spec.eyeLeftX + 1} ${spec.eyeY + 54} ${spec.eyeLeftX + 5} ${spec.eyeY + 86} M${spec.eyeRightX} ${spec.eyeY + 20} Q${spec.eyeRightX + 4} ${spec.eyeY + 52} ${spec.eyeRightX + 1} ${spec.eyeY + 82}`}
                stroke="#D4EAF8"
                strokeOpacity="0.34"
                strokeWidth="2.1"
                strokeLinecap="round"
                fill="none"
              />
              {/* Small glistening rolling teardrop */}
              <path
                d={`M${spec.eyeLeftX + 4} ${spec.eyeY + 22 + tearDrop * 0.72} C${spec.eyeLeftX} ${spec.eyeY + 29 + tearDrop * 0.72}, ${spec.eyeLeftX + 8} ${spec.eyeY + 29 + tearDrop * 0.72}, ${spec.eyeLeftX + 4} ${spec.eyeY + 22 + tearDrop * 0.72} Z`}
                fill="#EFF8FF"
                fillOpacity="0.78"
              />
            </g>
          )}

          {/* ANATOMICALLY CLIPPED LIP-SYNCED MOUTH (ZERO protruding teeth, ZERO double lips!) */}
          <PhoneticMouth
            x={spec.mouthX}
            y={spec.mouthY + jawDrop * 0.25}
            shape={mouthShape}
            expression={expression}
            lipColor={spec.lipColor}
            scale={spec.mouthScale}
            toothless={spec.toothless}
            coldBlue={coldBlueLips}
            idPrefix={`cuMouth_${character}_${uidSuffix}_${frame % 17}`}
          />

          {/* Subtle cold Poush winter breath mist */}
          {coldBreath && (
            <g opacity={0.30 + Math.sin(frame * 0.08) * 0.14} filter="url(#softMistBlur)">
              <ellipse
                cx={92 + ((frame * 1.4) % 88)}
                cy={74 - ((frame * 0.55) % 36)}
                rx={30 + ((frame * 0.4) % 24)}
                ry={17 + ((frame * 0.25) % 14)}
                fill="#E4EEF4"
              />
            </g>
          )}
        </g>
      </g>

      {/* Optional foreground props & ACTING HAND GESTURES (v6: Soft folded knit sweater, NOT flat blue rect!) */}
      {(propHint === "blue_sweater" || propHint === "sweater") && (
        <g transform={`translate(${dir * 135}, 305) rotate(${dir * -6})`}>
          <path
            d="M-135 88 C-148 22, -138 -42, -96 -66 C-42 -84, 52 -82, 102 -62 C142 -38, 148 26, 132 92 C60 112, -60 112, -135 88 Z"
            fill="#244E7A"
            stroke="#132942"
            strokeWidth="3.2"
          />
          <path
            d="M-135 88 C-148 22, -138 -42, -96 -66 C-42 -84, 52 -82, 102 -62 C142 -38, 148 26, 132 92 C60 112, -60 112, -135 88 Z"
            fill="url(#woolKnitTex)"
            opacity={0.78}
          />
          {/* Soft folded wool sweater collar, cable-knit ridges & draped sleeve fold */}
          <path d="M-86 -42 Q0 -14 88 -38 M-104 8 Q0 34 106 10 M-92 54 Q0 76 92 56" stroke="#153252" strokeOpacity="0.58" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path d="M-46 -68 L0 -26 L48 -68" fill="none" stroke="#17385C" strokeWidth="10" strokeLinejoin="round" />
          <path d="M-74 -54 Q0 -34 74 -52" stroke="#5384B8" strokeOpacity="0.38" strokeWidth="5" fill="none" />
        </g>
      )}
      {(propHint === "letter" || propHint === "paper") && (
        <g transform={`translate(${dir * 175}, 295) rotate(${dir * -8})`}>
          <rect x={-90} y={-105} width={180} height={210} rx={6} fill="#EFE6CE" stroke="#362F24" strokeWidth="3.5" />
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={i} x1={-64} y1={-62 + i * 30} x2={64} y2={-62 + i * 30} stroke="#6E5D47" strokeWidth="3.2" />
          ))}
          <ellipse cx={dir * -62} cy={45} rx={28} ry={22} fill={spec.skin} stroke="#221C19" strokeWidth="3" />
        </g>
      )}
      {propHint === "bundle" && (
        <g transform={`translate(${dir * -150}, 355)`}>
          <path d="M-110 85 C-135 -10, -75 -85, 10 -80 C95 -75, 145 0, 118 85 Z" fill="#C6B8A2" stroke="#3E352A" strokeWidth="3.8" />
          <path d="M-45 -68 Q10 -102 58 -64" stroke="#5E5242" strokeWidth="4" fill="none" />
        </g>
      )}
      {propHint === "pen" && (
        <g transform={`translate(${dir * 190}, 275) rotate(${dir * -24})`}>
          <rect x={-8} y={-95} width={16} height={170} rx={5} fill="#B8292F" stroke="#2D1214" strokeWidth="2.8" />
          <polygon points="-8,75 8,75 0,104" fill="#E6DEC8" stroke="#2D1214" strokeWidth="2.4" />
          <path
            d={`M${dir * -18} -25 C${dir * 26} -35, ${dir * 38} 25, ${dir * 6} 42 C${dir * -26} 48, ${dir * -35} 5, ${dir * -18} -25 Z`}
            fill={spec.skin}
            stroke="#221C19"
            strokeWidth="3"
          />
        </g>
      )}
      {propHint === "inhaler" && (
        <g transform={`translate(${dir * 145}, 215) rotate(${dir * -12})`}>
          <path d="M-26 -58 L24 -58 L24 30 L68 30 L68 68 L-26 68 Z" fill="#4E83AE" stroke="#182C3D" strokeWidth="3.2" />
          <rect x={-16} y={-96} width={30} height={42} rx={4} fill="#D0D6DC" stroke="#283038" strokeWidth="2.4" />
          <ellipse cx={-6} cy={22} rx={32} ry={24} fill={spec.skin} stroke="#221C19" strokeWidth="3" />
        </g>
      )}
      {propHint === "torch" && (
        <g transform={`translate(${dir * 205}, 295) rotate(${dir * 22})`}>
          <path d="M-22 145 L-18 18 L22 18 L28 145 Z" fill={spec.outfitMain} stroke="#1E1A18" strokeWidth="3.2" />
          <rect x={-22} y={-68} width={44} height={115} rx={7} fill="#2A343E" stroke="#11161C" strokeWidth="3.2" />
          <polygon points="-30,-68 30,-68 40,-102 -40,-102" fill="#465462" stroke="#11161C" strokeWidth="3" />
          <ellipse cx={0} cy={-105} rx={36} ry={12} fill="#FFF4C2" />
          <circle cx={0} cy={-115} r={145} fill="#FFE99E" fillOpacity="0.28" filter="url(#lampGlowBlur)" />
          <rect x={-26} y={-14} width={52} height={42} rx={12} fill={spec.skin} stroke="#221C19" strokeWidth="3" />
        </g>
      )}
      {propHint === "rice_glass" && (
        <g transform={`translate(${dir * 165}, 280)`}>
          <path d="M-38 -52 L38 -52 L28 64 L-28 64 Z" fill="#BBD0DF" fillOpacity="0.65" stroke="#2A3A46" strokeWidth="3" />
          <path d="M-32 -8 L32 -8 L26 60 L-26 60 Z" fill="#8FB8D6" fillOpacity="0.58" />
          <ellipse cx={dir * -28} cy={18} rx={30} ry={22} fill={spec.skin} stroke="#221C19" strokeWidth="3" />
        </g>
      )}
      {propHint === "anchal_sniff" && (
        /* Ma lifting her cotton sari anchal up to her nose to quietly smell herself ("নিজের গায়ের গন্ধ শুঁকতো") */
        <g transform={`translate(${dir * 52}, 22)`}>
          <path
            d={`M${dir * -120} 260 C${dir * -45} 120, ${dir * -10} 20, ${dir * 24} -12 C${dir * 56} 18, ${dir * 64} 135, ${dir * 34} 265 Z`}
            fill={HERO_COLORS.maSariBase}
            stroke="#24201D"
            strokeWidth="3.2"
          />
          <path d={`M${dir * -40} 180 Q${dir * 10} 80 ${dir * 26} -4`} stroke={HERO_COLORS.maSariBorder} strokeWidth="9" fill="none" />
          <ellipse cx={dir * 22} cy={18} rx={26} ry={18} fill={spec.skin} stroke="#221C19" strokeWidth="2.8" />
        </g>
      )}
      {propHint === "hand_gesture_angry" && (
        /* Raised emphatic accusing finger with connected sleeved forearm rising cleanly from lower frame */
        <g transform={`translate(${dir * 195}, ${245 + Math.sin(frame * 0.25) * 9}) rotate(${dir * -10})`}>
          {/* Connected shirt/sari sleeve rising from bottom frame */}
          <path d="M-34 260 L-24 58 L26 58 L38 260 Z" fill={spec.outfitMain} stroke="#221C19" strokeWidth="3.2" />
          {/* Wrist & palm */}
          <path d="M-20 62 L-18 18 L22 18 L24 62 Z" fill={spec.skin} stroke="#221C19" strokeWidth="2.8" />
          {/* Pointing index finger */}
          <rect x={-16} y={-58} width={15} height={82} rx={7.5} fill={spec.skin} stroke="#221C19" strokeWidth="2.8" />
          {/* Curled fist fingers & thumb */}
          <ellipse cx={12} cy={14} rx={22} ry={22} fill={spec.skin} stroke="#221C19" strokeWidth="2.8" />
          <path d="M-4 4 Q16 0 28 8 M-2 16 Q16 14 26 20" stroke="#78523E" strokeWidth="2.2" fill="none" />
        </g>
      )}
      {propHint === "hand_gesture_plead" && (
        /* Open trembling palm with connected sleeve raised in quiet pleading */
        <g transform={`translate(${dir * 185}, ${255 + Math.sin(frame * 0.16) * 6}) rotate(${dir * 8})`}>
          <path d="M-34 250 L-24 44 L28 44 L40 250 Z" fill={spec.outfitMain} stroke="#221C19" strokeWidth="3.2" />
          <path d="M-20 48 L-18 14 L22 14 L24 48 Z" fill={spec.skin} stroke="#221C19" strokeWidth="2.8" />
          <path d="M-22 22 C-26 -24, -14 -48, -6 -44 C-2 -18, 2 -50, 12 -46 C18 -20, 26 -36, 32 -28 C34 8, 22 36, -22 22 Z" fill={spec.skin} stroke="#221C19" strokeWidth="2.8" />
        </g>
      )}
      {propHint === "hand_wipe_tear" && (
        /* Graceful sleeved arm rising from outer shoulder holding soft cotton anchal to wipe cheek tear */
        <g transform={`translate(0, ${Math.sin(frame * 0.12) * 4})`}>
          {/* Connected draped sleeve rising cleanly from bottom-outer edge */}
          <path
            d={`M${dir * 265} 440 C${dir * 225} 280, ${dir * 170} 160, ${dir * 102} 56 L${dir * 60} 76 C${dir * 108} 180, ${dir * 145} 300, ${dir * 175} 440 Z`}
            fill={spec.outfitMain}
            stroke="#221C19"
            strokeWidth="3.2"
          />
          {/* Soft folded cotton anchal tip dabbing cheek below eye */}
          <path
            d={`M${dir * 52} 84 C${dir * 38} 48, ${dir * 46} 16, ${dir * 74} 18 C${dir * 104} 22, ${dir * 116} 60, ${dir * 96} 96 Z`}
            fill={spec.isFemale ? spec.outfitMain : "#E6E1D6"}
            stroke="#221C19"
            strokeWidth="2.8"
          />
          {/* Gentle curled hand holding the cloth */}
          <ellipse cx={dir * 86} cy={62} rx={24} ry={18} fill={spec.skin} stroke="#221C19" strokeWidth="2.8" />
        </g>
      )}
    </g>
  );
};

/**
 * Anatomically Sculpted Over-The-Shoulder (OTS) Listener Foreground Silhouette (v5 — ZERO grey potato blobs!)
 * Shows authentic blurred back-of-head, hair bun / ghomta / neck, and sloping shoulder.
 */
const AnatomicalOtsForeground: React.FC<{
  side: "left" | "right";
  who: PortraitCloseUpProps["otsForeground"];
  fallbackColor: string;
  panX: number;
}> = ({ side, who, fallbackColor, panX }) => {
  const isLeft = side === "left";
  const flip = isLeft ? 1 : -1;
  const anchorX = isLeft ? 0 : 1920;

  const clothCol =
    who === "ma"
      ? "#A39C8E"
      : who === "runa"
        ? "#5E2630"
        : who === "boro_bhabi"
          ? "#3F4938"
          : who === "rasel"
            ? "#2F4154"
            : who === "kamal"
              ? "#4E4133"
              : who === "imam"
                ? "#9A9589"
                : who === "nati"
                  ? "#8C5D36"
                  : fallbackColor;
  const hairCol = who === "ma" ? "#B8B5AC" : who === "imam" ? "#D0CEC6" : "#181412";
  const hasBun = who === "runa" || who === "boro_bhabi";
  const isChildOts = who === "nati";

  return (
    <ParallaxLayer depth={0.48} panX={panX}>
      <g transform={`translate(${anchorX}, 0) scale(${flip}, 1)`} filter="url(#fgDepthBlur)" opacity={0.92}>
        {/* Sloping human shoulder & back */}
        <path
          d={
            isChildOts
              ? "M-80 1140 L-80 780 C45 770, 175 810, 265 905 C325 965, 360 1055, 385 1140 Z"
              : "M-80 1140 L-80 650 C70 635, 225 690, 345 795 C418 860, 468 980, 495 1140 Z"
          }
          fill={clothCol}
        />
        {/* Neck */}
        <rect x={isChildOts ? 25 : 42} y={isChildOts ? 680 : 540} width={isChildOts ? 95 : 132} height={140} rx={36} fill="#362820" />
        {/* Back of human head */}
        <ellipse
          cx={isChildOts ? 82 : 112}
          cy={isChildOts ? 590 : 415}
          rx={isChildOts ? 118 : 158}
          ry={isChildOts ? 132 : 184}
          fill={who === "ma" ? "#ACA69A" : hairCol}
        />
        {/* Women's back hair bun */}
        {hasBun && <circle cx={195} cy={465} r={54} fill={hairCol} />}
        {/* Elderly Ma's draped ghomta veil silhouette */}
        {who === "ma" && (
          <path
            d="M-60 980 C-45 640, -10 270, 125 235 C215 245, 255 345, 235 510 C210 660, 160 820, 180 1120 Z"
            fill="#A69F92"
            opacity={0.92}
          />
        )}
      </g>
    </ParallaxLayer>
  );
};

/**
 * Feature-Film Close-Up / Over-The-Shoulder / Reaction Portrait Composition (v5 Rebuilt).
 * - 11 completely distinct character model sheets (ZERO same-face clones!)
 * - Genuine 4-year-old toddler anatomy for `nati` (ZERO giraffe neck, ZERO floating rim-light, ZERO adult clothes!)
 * - Strictly clipped `PhoneticMouth` + physical jaw drop (ZERO protruding teeth, ZERO double lips!)
 * - Varied cinema camera grammar (push, pull, pan drift, Dutch tension, handheld raw) + multi-layer parallax!
 */
export const PortraitCloseUp: React.FC<PortraitCloseUpProps> = ({
  character: rawCharacter,
  facing,
  expression = "neutral",
  mouthShape = "X",
  blink,
  frame = 0,
  mood = "day_muted",
  location: explicitLocation,
  otsSide: rawOtsSide = "none",
  otsColor: rawOtsColor = "#251E1B",
  otsForeground = "none",
  handheld = 0.34,
  tears = false,
  coldBreath = false,
  coldBlueLips = false,
  cameraStyle = "intimate_drift",
  propHint = "none",
}) => {
  const character: PortraitCharacter =
    rawCharacter === "rasel_present" ? "rasel_sweater" : rawCharacter;

  const location: PortraitLocation =
    explicitLocation ??
    (propHint === "din_bars" || mood === "dining_warm"
      ? "dining"
      : propHint === "pen"
        ? "verandah"
        : propHint === "torch"
          ? "road"
          : character === "clerk"
            ? "registry"
            : character === "shopkeeper"
              ? "cloth_shop"
              : mood === "memory_warm" && character === "ma_young"
                ? "old_hut"
                : mood === "winter_night"
                  ? "courtyard"
                  : "verandah");

  const otsSide: "none" | "left" | "right" =
    rawOtsSide !== "none"
      ? rawOtsSide
      : otsForeground === "none"
        ? "none"
        : facing === "right"
          ? "right"
          : "left";

  // Dynamic cinema camera choreography based on cameraStyle (v6: genuinely visible lens motion!)
  const t = Math.min(1, frame / 170);
  let camZoom = 1.05 + t * 0.08;
  let camFocusX = 960;
  let camFocusY = 535;
  let camRot = 0;
  let effHandheld = Math.max(handheld, 0.36);
  let panX = Math.sin(frame * 0.022) * 32;

  if (cameraStyle === "slow_push") {
    camZoom = 1.04 + t * 0.16;
    camFocusX = facing === "right" ? 895 : 1025;
    camFocusY = 515;
    panX = (facing === "right" ? -18 : 18) + t * (facing === "right" ? -34 : 34);
  } else if (cameraStyle === "slow_pull") {
    camZoom = 1.18 - t * 0.12;
    camFocusY = 525;
    panX = -24 + t * 48;
  } else if (cameraStyle === "pan_across") {
    camZoom = 1.12;
    camFocusX = 890 + t * 140;
    panX = -58 + t * 116;
  } else if (cameraStyle === "dutch_tense") {
    camZoom = 1.09 + t * 0.09;
    camRot = facing === "right" ? -3.1 : 3.1;
    effHandheld = Math.max(handheld, 0.62);
  } else if (cameraStyle === "handheld_raw") {
    camZoom = 1.08 + t * 0.10;
    effHandheld = Math.max(handheld, 0.78);
  }

  const cx = facing === "right" ? 745 : 1175;
  const cy = 678;

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <SharedTextureDefs />
      <CameraRig
        zoom={camZoom}
        focusX={camFocusX}
        focusY={camFocusY}
        rotateDeg={camRot}
        frame={frame}
        handheld={effHandheld}
      >
        <g>
          <PortraitLocationBackdrop
            location={location}
            mood={mood}
            facing={facing}
            frame={frame}
            panX={panX}
          />

          <CharacterBust
            character={character}
            facing={facing}
            expression={expression}
            mouthShape={mouthShape}
            blink={blink}
            frame={frame}
            mood={mood}
            tears={tears}
            coldBreath={coldBreath}
            coldBlueLips={coldBlueLips}
            propHint={propHint}
            cx={cx}
            cy={cy}
            scale={1.14}
            uidSuffix="solo"
          />

          {/* Prominent dark wrought-iron foreground window bars slicing across lens when peering through window */}
          {propHint === "din_bars" && (
            <ParallaxLayer depth={0.48} panX={panX}>
              <g opacity={0.86}>
                {[310, 620, 960, 1300, 1610].map((bx) => (
                  <g key={bx}>
                    <rect x={bx} y={-40} width={28} height={1160} fill="#141A21" />
                    <rect x={bx + 4} y={-40} width={5} height={1160} fill="#465868" opacity={0.32} />
                  </g>
                ))}
                <rect x={-40} y={840} width={2000} height={36} fill="#192028" />
              </g>
            </ParallaxLayer>
          )}

          {/* Anatomically sculpted blurred OTS listener foreground */}
          {otsSide !== "none" && (
            <AnatomicalOtsForeground
              side={otsSide}
              who={otsForeground}
              fallbackColor={rawOtsColor}
              panX={panX}
            />
          )}
        </g>
      </CameraRig>
      <PaperGrainOverlay opacity={0.06} />
    </svg>
  );
};

export type TwoShotConversationProps = {
  leftCharacter: PortraitCharacter;
  rightCharacter: PortraitCharacter;
  leftExpression?: Expression;
  rightExpression?: Expression;
  leftMouthShape?: MouthShape;
  rightMouthShape?: MouthShape;
  leftTears?: boolean;
  rightTears?: boolean;
  leftColdBlueLips?: boolean;
  rightColdBlueLips?: boolean;
  leftPropHint?: PortraitCloseUpProps["propHint"];
  rightPropHint?: PortraitCloseUpProps["propHint"];
  /** Highlights & subtly shifts camera focus toward active speaker ("left" | "right" | "both") */
  activeSide?: "left" | "right" | "both";
  location: PortraitLocation;
  mood?: PortraitMood;
  frame?: number;
  coldBreath?: boolean;
  handheld?: number;
  rotateDeg?: number;
};

/**
 * Cinema Medium Two-Shot Conversation Frame (v6 Upgraded):
 * - Dynamic active-speaker camera pan & emotional push-in (NO dead static split screen!)
 * - Proper intimate eye-level child framing so 4yo Nati is NEVER buried under 60% empty wall!
 * - Subtle listener reactive lean/breathing so the silent character stays alive!
 */
export const TwoShotConversation: React.FC<TwoShotConversationProps> = ({
  leftCharacter,
  rightCharacter,
  leftExpression = "neutral",
  rightExpression = "neutral",
  leftMouthShape = "X",
  rightMouthShape = "X",
  leftTears = false,
  rightTears = false,
  leftColdBlueLips = false,
  rightColdBlueLips = false,
  leftPropHint = "none",
  rightPropHint = "none",
  activeSide = "both",
  location,
  mood = "day_muted",
  frame = 0,
  coldBreath = false,
  handheld = 0.42,
  rotateDeg = 0,
}) => {
  const t = Math.min(1, frame / 180);
  const focusX = activeSide === "left" ? 885 : activeSide === "right" ? 1035 : 960;
  const zoom = 1.07 + t * 0.09;
  const panX = activeSide === "left" ? -48 : activeSide === "right" ? 48 : Math.sin(frame * 0.022) * 32;

  const leftIsChild = leftCharacter === "nati" || leftCharacter === "child_boy";
  const rightIsChild = rightCharacter === "nati" || rightCharacter === "child_boy";

  // Reactive subtle listener lean when the other character speaks
  const leftReactShift = activeSide === "right" ? Math.sin(frame * 0.06) * 5 - 4 : 0;
  const rightReactShift = activeSide === "left" ? Math.sin(frame * 0.06 + 1.2) * 5 + 4 : 0;

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <SharedTextureDefs />
      <CameraRig
        zoom={zoom}
        focusX={focusX}
        focusY={leftIsChild || rightIsChild ? 575 : 535}
        rotateDeg={rotateDeg}
        frame={frame}
        handheld={handheld}
      >
        <g>
          <PortraitLocationBackdrop
            location={location}
            mood={mood}
            facing="right"
            frame={frame}
            panX={panX}
          />

          {/* Left character facing right */}
          <CharacterBust
            character={leftCharacter}
            facing="right"
            expression={leftExpression}
            mouthShape={leftMouthShape}
            frame={frame}
            mood={mood}
            tears={leftTears}
            coldBreath={coldBreath}
            coldBlueLips={leftColdBlueLips}
            propHint={leftPropHint}
            cx={555 + leftReactShift}
            cy={leftIsChild ? 730 : 695}
            scale={leftIsChild ? 0.96 : 0.90}
            uidSuffix="twoL"
          />

          {/* Right character facing left */}
          <CharacterBust
            character={rightCharacter}
            facing="left"
            expression={rightExpression}
            mouthShape={rightMouthShape}
            frame={frame + 13}
            mood={mood}
            tears={rightTears}
            coldBreath={coldBreath}
            coldBlueLips={rightColdBlueLips}
            propHint={rightPropHint}
            cx={1365 + rightReactShift}
            cy={rightIsChild ? 730 : 695}
            scale={rightIsChild ? 0.96 : 0.90}
            uidSuffix="twoR"
          />
        </g>
      </CameraRig>
      <PaperGrainOverlay opacity={0.06} />
    </svg>
  );
};
