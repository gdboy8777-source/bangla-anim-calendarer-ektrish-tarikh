import React from "react";
import { ExpressiveEyes, Expression, getJawDropForMouth, MouthShape, PhoneticMouth } from "./MouthAndFace";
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
              <rect x={-80} y={-40} width={2080} height={1160} fill={isNight ? "#222C38" : "#BAA686"} />
              <rect x={-80} y={-40} width={2080} height={1160} fill="url(#plasterTex)" opacity={0.55} />
              <circle cx={openSideLeft ? 380 : 1540} cy={220} r={180} fill="#FFC664" opacity={0.44} />
              <circle cx={openSideLeft ? 380 : 1540} cy={220} r={46} fill="#FFF4CC" opacity={0.78} />
              <g transform={`translate(${openSideLeft ? 120 : 1380}, 240)`}>
                <rect x={0} y={0} width={420} height={380} fill={isNight ? "#E6AF5B" : "#141E2B"} opacity={isNight ? 0.42 : 0.85} stroke="#2E2016" strokeWidth="14" />
                {[105, 210, 315].map((bx) => (
                  <line key={bx} x1={bx} y1={0} x2={bx} y2={380} stroke="#14181E" strokeWidth="10" />
                ))}
              </g>
              <rect x={openSideLeft ? 1280 : 160} y={320} width={440} height={24} fill="#523926" />
              {[40, 140, 240, 340].map((dx, i) => (
                <rect key={dx} x={(openSideLeft ? 1280 : 160) + dx} y={240} width={66} height={80} rx={8} fill={i % 2 === 0 ? "#B4BCC0" : "#8A5638"} />
              ))}
            </g>
          )}

          {location === "old_hut" && (
            <g>
              <rect x={-80} y={-40} width={2080} height={1160} fill="#7B5D42" />
              <rect x={-80} y={-40} width={2080} height={1160} fill="url(#bambooWeaveTex)" opacity={0.82} />
              <rect x={-80} y={-40} width={2080} height={150} fill="#463322" />
              <rect x={openSideLeft ? 240 : 1580} y={-40} width={62} height={1160} fill="#4A3624" />
              <circle cx={openSideLeft ? 380 : 1540} cy={660} r={260 + Math.sin(frame * 0.23) * 14} fill="#FFB94E" opacity={0.40} />
              <circle cx={openSideLeft ? 380 : 1540} cy={660} r={62} fill="#FFE9A8" opacity={0.65} />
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
              <rect x={-80} y={-40} width={2080} height={1160} fill="#544232" />
              {[160, 380, 600].map((sy, r) => (
                <g key={sy}>
                  <rect x={-80} y={sy} width={2080} height={24} fill="#38281A" />
                  {[120, 340, 560, 1280, 1500, 1720].map((sx, c) => (
                    <rect
                      key={sx}
                      x={sx}
                      y={sy - 120}
                      width={160}
                      height={120}
                      rx={8}
                      fill={["#8A3C42", "#2B5C8F", "#B58E4E", "#4B6958", "#9A6244", "#6B5672"][(r * 3 + c) % 6]}
                      opacity={0.82}
                    />
                  ))}
                </g>
              ))}
              {/* Hanging sweaters bokeh in cloth shop */}
              {location === "cloth_shop" && (
                <g opacity={0.72}>
                  <rect x={280} y={40} width={135} height={180} rx={22} fill="#2B5C8F" />
                  <rect x={1490} y={40} width={135} height={180} rx={22} fill="#7B373E" />
                </g>
              )}
              <circle cx={420} cy={180} r={140} fill="#FFD27D" opacity={0.44} />
              <circle cx={1520} cy={180} r={140} fill="#FFD27D" opacity={0.44} />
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
  eyeStyle: "default" | "child_big" | "sharp" | "droopy_elderly" | "heavy_lid";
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
  // 1. 4-YEAR-OLD GRANDSON (NATI) — GENUINE TODDLER ANATOMY (big round head, short child neck, narrow striped jersey!)
  if (character === "nati") {
    return {
      skin: "#D1A280",
      skinShadow: "#A87A5C",
      hairColor: "#1B1614",
      lipColor: "#8A4E47",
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
        "M-168 450 C-164 315, -142 225, -92 184 C-62 162, -38 152, -26 140 L30 140 C42 152, 66 164, 96 186 C146 226, 168 315, 174 450 Z",
      rimPath: "M-150 410 C-146 306, -126 228, -86 194",
      neckPath: "M-26 146 L-24 92 L28 92 L30 146 C12 158, -10 158, -26 146 Z",
      neckStroke: "M-26 146 L-24 94 M28 94 L30 146",
      neckShadowPath: "M-24 106 C-6 124, 14 124, 28 106 L28 90 L-24 90 Z",
      headY: -22,
      headScale: 1.0,
      facePath: (j) =>
        `M-96 -8 C-102 -84, -56 -124, 6 -122 C74 -120, 108 -72, 104 -2 C108 32, 102 68, 84 92 C62 114, 34 ${118 + j * 0.7}, 6 ${118 + j * 0.7} C-44 ${118 + j * 0.5}, -92 84, -96 34 Z`,
      nosePath: "M34 6 C41 16, 44 23, 38 28 C33 31, 25 29, 22 25",
      eyeLeftX: -18,
      eyeRightX: 60,
      eyeY: -8,
      eyeScale: 3.15,
      mouthX: 28,
      mouthY: 64,
      mouthScale: 2.75,
    };
  }

  // 2. 7-YEAR-OLD BOY (Child Rasel / Child Kamal flashback) — genuine kid anatomy
  if (character === "child_boy") {
    return {
      skin: "#CC9B79",
      skinShadow: "#A27455",
      hairColor: "#1D1715",
      lipColor: "#7E4842",
      outfitMain: "#CCB792",
      outfitShadow: "#A5916D",
      outfitAccent: "#6E5E44",
      isFemale: false,
      isElderly: false,
      isToddler: false,
      isBoy7: true,
      toothless: false,
      eyeStyle: "child_big",
      shoulderPath:
        "M-192 450 C-188 308, -160 212, -104 168 C-68 144, -42 134, -30 122 L34 122 C48 134, 74 146, 110 170 C164 214, 190 308, 196 450 Z",
      rimPath: "M-174 410 C-168 300, -144 216, -98 178",
      neckPath: "M-30 128 L-28 66 L32 66 L34 128 C14 142, -12 142, -30 128 Z",
      neckStroke: "M-30 128 L-28 68 M32 68 L34 128",
      neckShadowPath: "M-28 84 C-8 106, 16 106, 32 84 L32 64 L-28 64 Z",
      headY: -46,
      headScale: 0.98,
      facePath: (j) =>
        `M-94 -14 C-98 -90, -52 -128, 10 -126 C78 -124, 108 -74, 104 -4 C106 28, 102 64, 86 92 C66 116, 38 ${124 + j * 0.8}, 8 ${124 + j * 0.8} C-42 ${124 + j * 0.5}, -88 86, -94 34 Z`,
      nosePath: "M36 -2 C44 12, 48 22, 42 29 C36 33, 27 31, 23 27",
      eyeLeftX: -16,
      eyeRightX: 62,
      eyeY: -12,
      eyeScale: 3.05,
      mouthX: 30,
      mouthY: 66,
      mouthScale: 2.85,
    };
  }

  // 3. ELDERLY MA — frail slender shoulders, hollowed aged cheeks, soft drooping cataract eyes, toothless!
  if (character === "ma_elderly") {
    return {
      skin: "#BA9177",
      skinShadow: "#8C634B",
      hairColor: "#C9C7C0",
      lipColor: "#7A544C",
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
        "M-246 450 C-238 292, -206 196, -118 148 C-74 124, -44 112, -34 98 L40 98 C54 112, 82 126, 126 150 C208 196, 240 294, 248 450 Z",
      rimPath: "M-226 408 C-218 286, -188 198, -112 158",
      neckPath: "M-36 104 L-33 4 L37 4 L42 104 C20 122, -16 122, -36 104 Z",
      neckStroke: "M-36 104 L-33 8 M37 8 L42 104",
      neckShadowPath: "M-33 24 C-6 58, 22 58, 39 26 L37 2 L-33 2 Z",
      headY: -98,
      headScale: 0.96,
      facePath: (j) =>
        `M-88 -26 C-92 -102, -46 -138, 16 -134 C82 -130, 108 -80, 102 -12 C98 16, 100 34, 88 64 C74 102, 46 ${132 + j}, 10 ${134 + j} C-36 ${134 + j * 0.6}, -78 96, -88 38 Z`,
      nosePath: "M40 -18 C51 4, 59 22, 52 32 C44 37, 30 34, 24 28",
      eyeLeftX: -12,
      eyeRightX: 64,
      eyeY: -18,
      eyeScale: 2.75,
      mouthX: 32,
      mouthY: 74,
      mouthScale: 3.1,
    };
  }

  // 4. RUNA (Rasel's wife) — sharp heart-shaped chin, sculpted cheekbones, sharp kajal eyes, maroon sari + red bindi
  if (character === "runa") {
    return {
      skin: "#CCA082",
      skinShadow: "#9B6F54",
      hairColor: "#171211",
      lipColor: "#7F363B",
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
        "M-266 450 C-258 282, -218 184, -126 136 C-78 112, -48 100, -38 88 L44 88 C58 102, 88 116, 134 140 C222 184, 258 284, 268 450 Z",
      rimPath: "M-244 405 C-236 276, -198 188, -118 146",
      neckPath: "M-38 96 L-35 -6 L41 -6 L44 96 C22 114, -18 114, -38 96 Z",
      neckStroke: "M-38 96 L-35 -2 M41 -2 L44 96",
      neckShadowPath: "M-35 18 C-6 52, 24 52, 42 20 L41 -8 L-35 -8 Z",
      headY: -106,
      headScale: 0.98,
      facePath: (j) =>
        `M-90 -28 C-94 -102, -46 -138, 18 -134 C84 -130, 110 -78, 102 -12 C98 16, 98 38, 86 68 C70 104, 42 ${134 + j}, 16 ${136 + j} C-28 ${134 + j * 0.6}, -80 94, -90 36 Z`,
      nosePath: "M40 -20 C51 2, 58 18, 52 26 C46 31, 34 29, 28 24",
      eyeLeftX: -14,
      eyeRightX: 66,
      eyeY: -18,
      eyeScale: 2.95,
      mouthX: 34,
      mouthY: 72,
      mouthScale: 3.15,
    };
  }

  // 5. BORO BHABI (Kamal's wife) — DISTINCT fuller rounder face, heavier mature cheeks/eyelids, olive sari, NO green bindi!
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
        "M-312 450 C-304 274, -258 172, -144 126 C-88 102, -56 92, -46 80 L54 80 C70 94, 106 108, 160 132 C264 176, 304 278, 314 450 Z",
      rimPath: "M-286 405 C-278 268, -234 178, -134 136",
      neckPath: "M-48 96 L-44 -4 L50 -4 L54 96 C26 116, -24 116, -48 96 Z",
      neckStroke: "M-48 96 L-44 0 M50 0 L54 96",
      neckShadowPath: "M-44 22 C-12 58, 30 58, 52 24 L50 -6 L-44 -6 Z",
      headY: -102,
      headScale: 1.02,
      facePath: (j) =>
        `M-100 -24 C-104 -98, -54 -138, 16 -136 C88 -134, 118 -80, 114 -10 C116 24, 118 54, 102 82 C84 116, 52 ${138 + j}, 12 ${140 + j} C-48 ${142 + j * 0.6}, -98 102, -100 38 Z`,
      nosePath: "M38 -16 C48 4, 54 20, 48 30 C41 36, 28 34, 22 28",
      eyeLeftX: -14,
      eyeRightX: 68,
      eyeY: -18,
      eyeScale: 2.85,
      mouthX: 34,
      mouthY: 74,
      mouthScale: 3.25,
    };
  }

  // 6. KAMAL (Elder brother) — broader heavier shoulders, square heavy jaw, thick mustache, fuller cheeks
  if (character === "kamal" || character === "kamal_present") {
    const isPresent = character === "kamal_present";
    return {
      skin: "#BC8B69",
      skinShadow: "#8C5F43",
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
        "M-332 450 C-322 268, -274 166, -154 122 C-94 98, -62 88, -52 76 L58 76 C76 90, 114 104, 172 128 C280 172, 322 272, 334 450 Z",
      rimPath: "M-304 404 C-294 262, -250 172, -144 132",
      neckPath: "M-56 96 L-52 -8 L58 -8 L62 96 C28 118, -28 118, -56 96 Z",
      neckStroke: "M-56 96 L-52 -4 M58 -4 L62 96",
      neckShadowPath: "M-52 20 C-14 58, 36 58, 60 22 L58 -10 L-52 -10 Z",
      headY: -108,
      headScale: 1.04,
      facePath: (j) =>
        `M-102 -26 C-106 -104, -56 -144, 18 -140 C92 -136, 122 -82, 116 -12 C116 22, 120 52, 108 82 C94 114, 60 ${136 + j}, 16 ${138 + j} C-46 ${140 + j * 0.6}, -98 104, -102 40 Z`,
      nosePath: "M42 -18 C54 4, 62 22, 55 32 C47 38, 32 36, 25 30",
      eyeLeftX: -14,
      eyeRightX: 70,
      eyeY: -20,
      eyeScale: 2.9,
      mouthX: 36,
      mouthY: 76,
      mouthScale: 3.3,
    };
  }

  // 7. IMAM SAHEB — dignified slim elder, white tupi, full silver-white beard, grey wool winter shawl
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
        "M-282 450 C-274 280, -234 180, -132 132 C-80 108, -50 96, -40 84 L48 84 C64 98, 96 112, 146 136 C238 182, 276 282, 284 450 Z",
      rimPath: "M-256 405 C-248 274, -212 186, -124 142",
      neckPath: "M-42 96 L-38 -6 L44 -6 L48 96 C22 116, -20 116, -42 96 Z",
      neckStroke: "M-42 96 L-38 -2 M44 -2 L48 96",
      neckShadowPath: "M-38 20 C-8 54, 28 54, 46 22 L44 -8 L-38 -8 Z",
      headY: -106,
      headScale: 1.0,
      facePath: (j) =>
        `M-90 -28 C-94 -102, -46 -138, 16 -136 C82 -132, 108 -80, 104 -14 C102 18, 104 44, 94 74 C78 112, 46 ${140 + j}, 12 ${142 + j} C-38 ${142 + j * 0.6}, -84 100, -90 38 Z`,
      nosePath: "M40 -18 C52 6, 58 24, 50 32 C43 37, 30 34, 25 28",
      eyeLeftX: -14,
      eyeRightX: 66,
      eyeY: -20,
      eyeScale: 2.8,
      mouthX: 34,
      mouthY: 70,
      mouthScale: 3.1,
    };
  }

  // 8. SHOPKEEPER / TRADER — weathered square face, gamcha on shoulder, olive kurta, stubble
  if (character === "shopkeeper") {
    return {
      skin: "#B68666",
      skinShadow: "#865A3E",
      hairColor: "#24201D",
      lipColor: "#6A3E37",
      outfitMain: "#6A7866",
      outfitShadow: "#4D594A",
      outfitAccent: "#9E3B33",
      isFemale: false,
      isElderly: false,
      isToddler: false,
      isBoy7: false,
      toothless: false,
      eyeStyle: "default",
      shoulderPath:
        "M-304 450 C-296 274, -252 172, -142 126 C-86 102, -54 92, -44 80 L52 80 C68 94, 102 108, 156 132 C256 176, 296 276, 306 450 Z",
      rimPath: "M-278 404 C-270 268, -228 178, -134 136",
      neckPath: "M-48 96 L-44 -6 L50 -6 L54 96 C26 116, -24 116, -48 96 Z",
      neckStroke: "M-48 96 L-44 -2 M50 -2 L54 96",
      neckShadowPath: "M-44 20 C-10 56, 30 56, 52 22 L50 -8 L-44 -8 Z",
      headY: -106,
      headScale: 1.0,
      facePath: (j) =>
        `M-94 -26 C-98 -102, -50 -140, 16 -138 C86 -134, 114 -82, 110 -14 C110 20, 112 48, 100 78 C84 110, 50 ${136 + j}, 12 ${138 + j} C-42 ${138 + j * 0.6}, -90 100, -94 38 Z`,
      nosePath: "M40 -16 C52 6, 60 22, 52 32 C44 38, 30 35, 24 29",
      eyeLeftX: -14,
      eyeRightX: 68,
      eyeY: -18,
      eyeScale: 2.85,
      mouthX: 34,
      mouthY: 74,
      mouthScale: 3.2,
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
        "M-274 450 C-266 280, -226 182, -128 134 C-78 110, -48 98, -38 86 L46 86 C60 100, 92 114, 140 138 C230 184, 266 282, 276 450 Z",
      rimPath: "M-250 405 C-242 274, -204 188, -120 144",
      neckPath: "M-40 96 L-36 -8 L42 -8 L46 96 C20 116, -20 116, -40 96 Z",
      neckStroke: "M-40 96 L-36 -4 M42 -4 L46 96",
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

  // 10. YOUNG / MID-AGE MA — warm oval Bengali face, dark braided/bun hair, thin-bordered sari
  if (character === "ma_young" || character === "ma_mid") {
    return {
      skin: "#C99877",
      skinShadow: "#996B4F",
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
      eyeStyle: "default",
      shoulderPath:
        "M-262 450 C-254 282, -214 184, -124 138 C-76 114, -46 102, -36 90 L42 90 C56 104, 86 118, 132 142 C218 186, 254 284, 264 450 Z",
      rimPath: "M-240 406 C-232 276, -194 188, -116 148",
      neckPath: "M-36 96 L-33 -4 L39 -4 L42 96 C20 114, -16 114, -36 96 Z",
      neckStroke: "M-36 96 L-33 0 M39 0 L42 96",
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
    eyeStyle: "default",
    shoulderPath:
      "M-292 450 C-284 276, -240 176, -134 128 C-82 104, -52 94, -42 82 L50 82 C66 96, 100 110, 150 134 C244 178, 284 278, 294 450 Z",
    rimPath: "M-264 405 C-256 268, -218 180, -124 138",
    neckPath: "M-44 96 L-40 -8 L46 -8 L50 96 C24 116, -22 116, -44 96 Z",
    neckStroke: "M-44 96 L-40 -4 M46 -4 L50 96",
    neckShadowPath: "M-40 18 C-10 54, 30 54, 48 20 L46 -10 L-40 -10 Z",
    headY: -108,
    headScale: 1.0,
    facePath: (j) =>
      `M-92 -28 C-96 -104, -48 -142, 16 -138 C86 -134, 112 -82, 106 -14 C104 18, 108 40, 96 72 C82 108, 48 ${136 + j}, 12 ${138 + j} C-38 ${138 + j * 0.6}, -86 98, -92 38 Z`,
    nosePath: "M40 -18 C50 4, 58 20, 52 29 C45 35, 32 33, 26 28",
    eyeLeftX: -14,
    eyeRightX: 68,
    eyeY: -18,
    eyeScale: 2.95,
    mouthX: 34,
    mouthY: 74,
    mouthScale: 3.2,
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

        {/* Authentic Bengali Adult Garment Necklines (ZERO vampire collar spikes!) */}
        {!isChild && spec.isFemale && (
          <g>
            <path
              d="M-50 96 Q4 146 58 96 L44 82 L-38 82 Z"
              fill={spec.skin}
              stroke="#241D1A"
              strokeWidth="2.8"
            />
            <path
              d="M-148 134 C-38 216, 56 310, 136 450 L220 450 C138 292, 42 188, -76 106 Z"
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

          {/* UNIQUE CHARACTER FACE CONTOUR WITH REAL SPEAKING JAW ARTICULATION! */}
          <path
            d={spec.facePath(jawDrop)}
            fill={`url(#${skinGradId})`}
            stroke="#1F1916"
            strokeWidth="3.5"
          />

          {/* Soft toddler rosy cheeks for Nati */}
          {spec.isToddler && (
            <g opacity={0.22}>
              <ellipse cx={-34} cy={34} rx={24} ry={14} fill="#D96E64" />
              <ellipse cx={74} cy={32} rx={18} ry={13} fill="#D96E64" />
            </g>
          )}

          {/* Cold winter frost/salt pale cheek sheen when coldBlueLips is set ("কুয়াশার লবণ") */}
          {coldBlueLips && (
            <g opacity={0.26}>
              <ellipse cx={-28} cy={36} rx={32} ry={22} fill="#C6D6E2" />
              <ellipse cx={74} cy={34} rx={22} ry={18} fill="#C6D6E2" />
            </g>
          )}

          {/* Soft temple & cheekbone rim light */}
          <path
            d={spec.isToddler ? "M-88 -4 C-92 -68, -48 -112, 6 -112" : "M-84 -16 C-87 -84, -44 -126, 14 -125"}
            stroke={rimColor}
            strokeOpacity={rimOp * 0.72}
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />

          {/* UNIQUE CHARACTER HAIRLINE / TUPI / BEARD */}
          {character === "imam" ? (
            <g>
              <path d="M-90 -48 C-84 -142, 94 -142, 100 -48 Z" fill="#EFECE4" stroke="#221E1B" strokeWidth="3.4" />
              <path d="M-86 -58 L96 -58" stroke="#CFCAC0" strokeWidth="3" strokeDasharray="8 6" />
              {/* Full dignified silver-white beard flowing smoothly with jaw drop */}
              <path
                d={`M-52 62 C-48 ${138 + jawDrop}, 66 ${152 + jawDrop}, 96 70 C78 ${114 + jawDrop * 0.7}, -16 ${116 + jawDrop * 0.7}, -52 62 Z`}
                fill="#DFDDD6"
                stroke="#2B2825"
                strokeWidth="2.8"
              />
            </g>
          ) : spec.isToddler ? (
            /* Soft wispy toddler fringe hair — unmistakably a 4-year-old boy! */
            <path
              d="M-98 -6 C-104 -96, -46 -132, 16 -130 C78 -126, 110 -78, 104 -26 C86 -66, 56 -72, 34 -54 C14 -72, -16 -74, -42 -54 C-66 -66, -84 -42, -98 -6 Z"
              fill={spec.hairColor}
              stroke="#191513"
              strokeWidth="2.6"
            />
          ) : character === "kamal" || character === "kamal_present" ? (
            /* Kamal's thicker slightly receding rural hairline */
            <path
              d="M-102 -8 C-108 -114, -46 -152, 26 -146 C94 -138, 122 -92, 116 -46 C94 -84, 54 -92, 24 -76 C-6 -96, -54 -84, -80 -46 L-88 -2 L-102 -8 Z"
              fill={spec.hairColor}
              stroke="#191513"
              strokeWidth="2.8"
            />
          ) : character === "runa" ? (
            /* Runa's sleek center-parted waves framing sharp face */
            <path
              d="M-92 -24 C-98 -112, -38 -146, 26 -140 C86 -136, 110 -92, 106 -46 C76 -84, 28 -96, -12 -74 C-46 -64, -74 -36, -92 -24 Z"
              fill={spec.hairColor}
              stroke="#191513"
              strokeWidth="2.8"
            />
          ) : character === "boro_bhabi" ? (
            /* Boro Bhabi's fuller swept-back matronly hairline */
            <path
              d="M-102 -20 C-108 -110, -44 -146, 28 -142 C92 -138, 120 -92, 116 -46 C86 -94, 18 -106, -34 -88 C-72 -74, -88 -42, -102 -20 Z"
              fill={spec.hairColor}
              stroke="#191513"
              strokeWidth="2.8"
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
              strokeWidth="2.8"
            />
          )}

          {/* Runa's signature maroon Bengali tip/bindi ONLY (Boro Bhabi has NO green bindi — matches BoroBhabiRig!) */}
          {character === "runa" && <circle cx={40} cy={-44} r={6.4} fill="#8E282E" />}

          {/* Mid-age Ma's tiny gold nose stud (nakful) */}
          {character === "ma_mid" && <circle cx={48} cy={22} r={3.6} fill="#E4B84A" />}

          {/* Kamal's thick signature mustache */}
          {(character === "kamal" || character === "kamal_present") && (
            <path
              d="M6 50 Q38 35 72 52 Q56 54 38 49 Q20 54 6 50 Z"
              fill={character === "kamal_present" ? "#45423E" : "#1D1714"}
              stroke="#120F0D"
              strokeWidth="1.6"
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
            <g stroke="#7A5743" strokeOpacity="0.48" strokeWidth="2.0" fill="none" strokeLinecap="round">
              <path d="M-16 -64 Q24 -70 62 -62" />
              <path d="M-10 -52 Q24 -56 56 -50" />
              <path d="M-18 36 Q-26 62 -10 86" />
              <path d="M72 36 Q80 58 70 78" />
              <path d="M-38 -10 Q-48 -14 -52 -6" />
            </g>
          )}

          {/* Character-specific sculpted nose bridge */}
          <path d={spec.nosePath} stroke="#6A4937" strokeWidth="3.0" fill="none" strokeLinecap="round" />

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

          {/* Animated glistening tears on emotional scenes */}
          {(tears || expression === "crying" || expression === "weeping") && (
            <g>
              <path
                d={`M${spec.eyeLeftX + 6} ${spec.eyeY + 22} Q${spec.eyeLeftX} ${spec.eyeY + 58} ${spec.eyeLeftX + 6} ${spec.eyeY + 102} M${spec.eyeRightX} ${spec.eyeY + 24} Q${spec.eyeRightX + 6} ${spec.eyeY + 58} ${spec.eyeRightX} ${spec.eyeY + 98}`}
                stroke="#DCEEF9"
                strokeOpacity="0.62"
                strokeWidth="4.0"
                strokeLinecap="round"
                fill="none"
              />
              <ellipse cx={spec.eyeLeftX + 4} cy={spec.eyeY + 32 + tearDrop} rx={4.2} ry={7.4} fill="#EFF8FF" fillOpacity="0.86" />
              <ellipse cx={spec.eyeRightX + 2} cy={spec.eyeY + 28 + ((tearDrop + 40) % 86)} rx={3.8} ry={6.8} fill="#EFF8FF" fillOpacity="0.82" />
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

      {/* Optional foreground props & ACTING HAND GESTURES */}
      {(propHint === "blue_sweater" || propHint === "sweater") && (
        <g transform={`translate(${dir * 165}, 325)`}>
          <rect x={-130} y={-75} width={260} height={175} rx={24} fill="#2B5C8F" stroke="#14273C" strokeWidth="4" />
          <rect x={-130} y={-75} width={260} height={175} rx={24} fill="url(#woolKnitTex)" />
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

  // Dynamic camera choreography based on cameraStyle
  const t = Math.min(1, frame / 180);
  let camZoom = 1.04 + t * 0.05;
  let camFocusX = 960;
  let camFocusY = 540;
  let camRot = 0;
  let effHandheld = handheld;
  let panX = Math.sin(frame * 0.018) * 18;

  if (cameraStyle === "slow_push") {
    camZoom = 1.03 + t * 0.11;
    camFocusX = facing === "right" ? 910 : 1010;
    camFocusY = 525;
  } else if (cameraStyle === "slow_pull") {
    camZoom = 1.13 - t * 0.08;
    camFocusY = 530;
  } else if (cameraStyle === "pan_across") {
    camZoom = 1.08;
    camFocusX = 920 + t * 80;
    panX = -32 + t * 64;
  } else if (cameraStyle === "dutch_tense") {
    camZoom = 1.07 + t * 0.05;
    camRot = facing === "right" ? -2.4 : 2.4;
    effHandheld = Math.max(handheld, 0.52);
  } else if (cameraStyle === "handheld_raw") {
    camZoom = 1.06 + t * 0.06;
    effHandheld = Math.max(handheld, 0.65);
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

          {/* Foreground Iron Window Bars if character is speaking from outside/inside barred dining window */}
          {propHint === "din_bars" && (
            <ParallaxLayer depth={0.42} panX={panX}>
              <g opacity={0.68}>
                {[280, 560, 1380, 1660].map((bx) => (
                  <rect key={bx} x={bx} y={-40} width={22} height={1160} fill="#181F26" />
                ))}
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
 * Cinema Medium Two-Shot Conversation Frame (v5 NEW!):
 * Breaks the repetitive Wide -> Single-Head CU ping-pong!
 * Shows BOTH characters facing each other in the same frame in their true location backdrop,
 * BOTH breathing, blinking, reacting emotionally, and lip-syncing with smooth camera focus drift!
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
  handheld = 0.32,
  rotateDeg = 0,
}) => {
  const t = Math.min(1, frame / 200);
  const focusX = activeSide === "left" ? 915 : activeSide === "right" ? 1005 : 960;
  const zoom = 1.05 + t * 0.04;
  const panX = activeSide === "left" ? -24 : activeSide === "right" ? 24 : Math.sin(frame * 0.02) * 16;

  // Height offset so 4yo toddler Nati naturally stands lower than elderly Ma!
  const leftIsChild = leftCharacter === "nati" || leftCharacter === "child_boy";
  const rightIsChild = rightCharacter === "nati" || rightCharacter === "child_boy";

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <SharedTextureDefs />
      <CameraRig
        zoom={zoom}
        focusX={focusX}
        focusY={545}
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
            cx={520}
            cy={leftIsChild ? 785 : 705}
            scale={0.86}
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
            cx={1400}
            cy={rightIsChild ? 785 : 705}
            scale={0.86}
            uidSuffix="twoR"
          />
        </g>
      </CameraRig>
      <PaperGrainOverlay opacity={0.06} />
    </svg>
  );
};
