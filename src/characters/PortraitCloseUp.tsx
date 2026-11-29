import React from "react";
import { ExpressiveEyes, Expression, MouthShape, PhoneticMouth } from "./MouthAndFace";
import { HERO_COLORS } from "../styles/palette";
import { SharedTextureDefs, PaperGrainOverlay } from "../styles/textures";
import { CameraRig } from "../camera/CameraRig";
import { isBlinkingAtFrame } from "../timeline/lipsync";

export type PortraitCharacter =
  | "ma_elderly"
  | "ma_young"
  | "ma_mid"
  | "rasel"
  | "rasel_sweater"
  | "rasel_present"
  | "kamal"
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
  | "dining_warm";

export type PortraitLocation =
  | "verandah"
  | "courtyard"
  | "dhekighor"
  | "dining"
  | "old_hut"
  | "registry"
  | "market"
  | "road"
  | "bedroom"
  | "office";

export type PortraitCloseUpProps = {
  character: PortraitCharacter;
  /** Direction character is looking/turned toward ("left" or "right") — NEVER blankly staring at lens! */
  facing: "left" | "right";
  expression?: Expression;
  mouthShape?: MouthShape;
  blink?: boolean;
  frame?: number;
  mood?: PortraitMood;
  /** Real story location for rich depth-of-field architectural & botanical backdrop (NO empty solid walls!) */
  location?: PortraitLocation;
  /** Optional blurred foreground Over-The-Shoulder silhouette side */
  otsSide?: "none" | "left" | "right";
  otsColor?: string;
  /** Convenient character-named OTS foreground helper */
  otsForeground?: "none" | "ma" | "runa" | "rasel" | "kamal";
  /** Subtle handheld breathing amplitude (0..1) */
  handheld?: number;
  /** Optional glistening tear drop animation */
  tears?: boolean;
  /** Optional subtle cold winter breath vapor puff + subtle winter shiver */
  coldBreath?: boolean;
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
    | "rice_glass";
};

/**
 * Rich, location-specific depth-of-field background for close-ups (Playbooks 19 & 35).
 * Ensures ZERO empty flat-gradient portraits — every CU inherits its scene's real architecture,
 * practical light sources, and rural Bangladeshi foliage in soft cinema bokeh.
 */
const PortraitLocationBackdrop: React.FC<{
  location: PortraitLocation;
  mood: PortraitMood;
  facing: "left" | "right";
  frame: number;
}> = ({ location, mood, facing, frame }) => {
  const isNight = mood === "winter_night";
  const isWarm = mood === "memory_warm" || mood === "dining_warm";
  const isDawn = mood === "winter_dawn" || mood === "poush_fog_morning";
  const sway = Math.sin(frame * 0.03) * 14;
  const openSideLeft = facing === "left";

  const skyTop = isNight ? "#0B131E" : isWarm ? "#4A311C" : isDawn ? "#5E6E7C" : "#7D8B92";
  const skyBot = isNight ? "#1E2E40" : isWarm ? "#946A40" : isDawn ? "#B4C1C8" : "#C2BEB2";
  const wallBase = isNight ? "#2B343E" : isWarm ? "#A58A68" : isDawn ? "#9CA3A6" : "#BDB7AA";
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
      <rect x={0} y={0} width={1920} height={1080} fill={`url(#pBgGrad_${location}_${mood})`} />

      {/* Depth-of-field architectural & natural environment layer */}
      <g filter="url(#bgDepthBlur)">
        {location === "verandah" && (
          <g>
            {/* Plastered verandah wall + lower dado band */}
            <rect x={0} y={0} width={1920} height={1080} fill={wallBase} />
            <rect x={0} y={0} width={1920} height={1080} fill="url(#plasterTex)" opacity={0.65} />
            <rect x={0} y={670} width={1920} height={410} fill={isNight ? "#1E252D" : "#8E8B82"} opacity={0.55} />
            {/* Courtyard open doorway on opposite side showing weathered brick house & swaying banana leaves */}
            <rect x={openSideLeft ? 0 : 1420} y={0} width={500} height={1080} fill={skyBot} />
            <rect x={openSideLeft ? 0 : 1620} y={240} width={300} height={840} fill={brickBase} opacity={0.85} />
            <path
              d={
                openSideLeft
                  ? `M40 720 Q${220 + sway} 420 460 460 Q${290 + sway} 580 180 780 Z`
                  : `M1880 720 Q${1700 + sway} 420 1460 460 Q${1630 + sway} 580 1740 780 Z`
              }
              fill={foliage}
              opacity={0.78}
            />
            {/* Verandah pillar & blurred wall calendar edge */}
            <rect x={openSideLeft ? 485 : 1385} y={0} width={52} height={1080} fill={isNight ? "#22282F" : "#7D766B"} />
            <g transform={`translate(${openSideLeft ? 610 : 1090}, 190)`} opacity={0.82}>
              <rect x={0} y={0} width={220} height={290} rx={6} fill="#EAE4D6" />
              <rect x={0} y={0} width={220} height={58} fill="#8C2B2D" />
              {[88, 134, 180, 226].map((ry) => (
                <line key={ry} x1={22} y1={ry} x2={198} y2={ry} stroke="#A89F92" strokeWidth="6" />
              ))}
            </g>
            {/* Iron-barred wooden window frame in background */}
            <g transform={`translate(${openSideLeft ? 1320 : 210}, 170)`} opacity={0.75}>
              <rect x={0} y={0} width={360} height={340} fill={isNight ? "#15202D" : "#32404B"} stroke="#3C2D20" strokeWidth="14" />
              {[90, 180, 270].map((bx) => (
                <line key={bx} x1={bx} y1={0} x2={bx} y2={340} stroke="#1B2127" strokeWidth="8" />
              ))}
            </g>
          </g>
        )}

        {location === "courtyard" && (
          <g>
            {/* Distant hills & village treeline */}
            <path d="M0 640 Q480 560 960 610 Q1440 550 1920 630 L1920 1080 L0 1080 Z" fill={isNight ? "#14202C" : "#566658"} opacity={0.75} />
            {/* Weathered red brick house facade edge with glowing window */}
            <rect x={openSideLeft ? 1320 : 0} y={120} width={600} height={960} fill={brickBase} />
            <rect x={openSideLeft ? 1320 : 0} y={120} width={600} height={960} fill="url(#brickWallTex)" opacity={0.75} />
            <rect x={openSideLeft ? 1460 : 160} y={310} width={250} height={270} fill={windowGlow} opacity={isNight ? 0.85 : 0.45} />
            {/* Distant corrugated tin dhekighor silhouette */}
            <rect x={openSideLeft ? 340 : 1020} y={590} width={440} height={240} fill={isNight ? "#151D26" : "#4D555B"} />
            <polygon points={openSideLeft ? "300,590 820,570 810,618 310,630" : "980,590 1500,570 1490,618 990,630"} fill={isNight ? "#222E3A" : "#5D6973"} />
            {/* Tall rural coconut palms & bamboo stalks swaying */}
            {[220, 460, 1460, 1720].map((px, i) => (
              <g key={px} transform={`translate(${px}, 220)`} opacity={0.62}>
                <path d={`M0 620 Q${18 + sway * 0.4} 320 ${-10 + sway * 0.6} 0`} stroke={foliage} strokeWidth="22" fill="none" />
                <ellipse cx={-10 + sway * 0.6} cy={10} rx={125} ry={42} fill={foliage} transform={`rotate(${i % 2 === 0 ? -18 : 22}, ${-10 + sway * 0.6}, 10)`} />
              </g>
            ))}
            {/* Moonlight or dawn glow orb */}
            <circle cx={openSideLeft ? 320 : 1600} cy={220} r={74} fill={isNight ? "#D2E2F2" : "#FFF1D4"} opacity={isNight ? 0.35 : 0.42} />
          </g>
        )}

        {location === "dhekighor" && (
          <g>
            {/* Weathered vertical corrugated tin wall & timber support beams */}
            <rect x={0} y={0} width={1920} height={1080} fill={isNight ? "#1E262E" : "#6A6D6F"} />
            <rect x={0} y={0} width={1920} height={1080} fill="url(#tinRoofTex)" opacity={0.75} />
            <rect x={280} y={0} width={58} height={1080} fill="#3B2B1E" opacity={0.85} />
            <rect x={1560} y={0} width={58} height={1080} fill="#3B2B1E" opacity={0.85} />
            {/* Diagonal moonlight / winter dawn dust shaft */}
            <polygon
              points="180,0 740,0 1380,1080 620,1080"
              fill={isNight ? "#8BB4D6" : "#E5EEF4"}
              opacity={isNight ? 0.14 : 0.24}
            />
            {/* Hanging paddy sack & wooden dheki beam edge */}
            <path d="M1260 660 L1920 560 L1920 650 L1260 740 Z" fill="#5D412A" opacity={0.75} />
          </g>
        )}

        {location === "dining" && (
          <g>
            {/* Warm tungsten-lit plaster dining room + barred window into dark blue night */}
            <rect x={0} y={0} width={1920} height={1080} fill={isNight ? "#222C38" : "#BAA686"} />
            <rect x={0} y={0} width={1920} height={1080} fill="url(#plasterTex)" opacity={0.55} />
            {/* Hanging warm bulb bokeh */}
            <circle cx={openSideLeft ? 380 : 1540} cy={220} r={180} fill="#FFC664" opacity={0.42} />
            <circle cx={openSideLeft ? 380 : 1540} cy={220} r={46} fill="#FFF4CC" opacity={0.75} />
            {/* Barred window looking out */}
            <g transform={`translate(${openSideLeft ? 120 : 1380}, 240)`}>
              <rect x={0} y={0} width={420} height={380} fill={isNight ? "#E6AF5B" : "#141E2B"} opacity={isNight ? 0.42 : 0.85} stroke="#2E2016" strokeWidth="14" />
              {[105, 210, 315].map((bx) => (
                <line key={bx} x1={bx} y1={0} x2={bx} y2={380} stroke="#14181E" strokeWidth="10" />
              ))}
            </g>
            {/* Spice jar shelf */}
            <rect x={openSideLeft ? 1280 : 160} y={320} width={440} height={24} fill="#523926" />
            {[40, 140, 240, 340].map((dx, i) => (
              <rect key={dx} x={(openSideLeft ? 1280 : 160) + dx} y={240} width={66} height={80} rx={8} fill={i % 2 === 0 ? "#B4BCC0" : "#8A5638"} />
            ))}
          </g>
        )}

        {location === "old_hut" && (
          <g>
            {/* Woven bamboo bera mat walls + warm golden kupi lamp glow */}
            <rect x={0} y={0} width={1920} height={1080} fill="#7B5D42" />
            <rect x={0} y={0} width={1920} height={1080} fill="url(#bambooWeaveTex)" opacity={0.82} />
            <rect x={0} y={0} width={1920} height={110} fill="#463322" />
            <rect x={openSideLeft ? 240 : 1580} y={0} width={62} height={1080} fill="#4A3624" />
            <circle cx={openSideLeft ? 380 : 1540} cy={660} r={260} fill="#FFB94E" opacity={0.38} />
            <circle cx={openSideLeft ? 380 : 1540} cy={660} r={62} fill="#FFE9A8" opacity={0.62} />
          </g>
        )}

        {location === "registry" && (
          <g>
            {/* Old Bangladeshi sub-registrar office: lime-green/cream damp walls, tall green file shelves */}
            <rect x={0} y={0} width={1920} height={1080} fill="#A7A89A" />
            <rect x={0} y={0} width={1920} height={1080} fill="url(#plasterTex)" opacity={0.6} />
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

        {location === "market" && (
          <g>
            {/* Stocked rural bazaar shelves & warm tungsten shop bulbs */}
            <rect x={0} y={0} width={1920} height={1080} fill="#544232" />
            {[160, 380, 600].map((sy, r) => (
              <g key={sy}>
                <rect x={0} y={sy} width={1920} height={24} fill="#38281A" />
                {[120, 340, 560, 1280, 1500, 1720].map((sx, c) => (
                  <rect
                    key={sx}
                    x={sx}
                    y={sy - 120}
                    width={160}
                    height={120}
                    rx={8}
                    fill={["#8A3C42", "#4B6958", "#B58E4E", "#486582", "#9A6244", "#6B5672"][(r * 3 + c) % 6]}
                    opacity={0.78}
                  />
                ))}
              </g>
            ))}
            <circle cx={420} cy={180} r={140} fill="#FFD27D" opacity={0.4} />
            <circle cx={1520} cy={180} r={140} fill="#FFD27D" opacity={0.4} />
          </g>
        )}

        {(location === "road" || location === "bedroom" || location === "office") && (
          <g>
            {location === "road" ? (
              <g>
                {/* Misty rural roadside palms, bamboo & faint moonlight */}
                <path d="M0 720 Q480 650 960 695 Q1440 640 1920 715 L1920 1080 L0 1080 Z" fill={isNight ? "#121C26" : "#56636C"} />
                {[180, 420, 1480, 1740].map((tx) => (
                  <path key={tx} d={`M${tx} 1080 Q${tx + 24 + sway * 0.4} 580 ${tx - 16 + sway * 0.7} 160`} stroke={foliage} strokeWidth="26" fill="none" opacity={0.68} />
                ))}
                <circle cx={openSideLeft ? 340 : 1580} cy={230} r={76} fill="#D5E4F2" opacity={0.32} />
                <ellipse cx={960} cy={880} rx={1100} ry={220} fill="#B8C8D4" opacity={isNight ? 0.16 : 0.34} />
              </g>
            ) : (
              <g>
                {/* Bedroom / Office interior plaster wall + foggy window + calendar/shelf */}
                <rect x={0} y={0} width={1920} height={1080} fill={wallBase} />
                <rect x={0} y={0} width={1920} height={1080} fill="url(#plasterTex)" opacity={0.55} />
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

      {/* Atmospheric cinematic vignette + gentle winter mist */}
      <rect x={0} y={0} width={1920} height={1080} fill={isNight ? "#08101A" : "#1D1B18"} opacity={isNight ? 0.24 : 0.08} />
    </g>
  );
};

/**
 * Feature-Film Close-Up / Over-The-Shoulder / Reaction Portrait Composition (V4.2.0 Redesigned!).
 * - 100% on-model character proportions, face silhouette, hairline, costume, and soulful Bengali eyes (`chokher moni`)
 * - Fixed gaze direction (ZERO double-flip!) + subtle motivated eye-glance & speaking head rhythm
 * - Rich location-matched depth-of-field backgrounds (NEVER empty flat blobs!)
 * - Articulated hands gripping props naturally + authentic blurred OTS listener foreground
 */
export const PortraitCloseUp: React.FC<PortraitCloseUpProps> = ({
  character: rawCharacter,
  facing,
  expression = "neutral",
  mouthShape = "X",
  blink: explicitBlink,
  frame = 0,
  mood = "day_muted",
  location: explicitLocation,
  otsSide: rawOtsSide = "none",
  otsColor: rawOtsColor = "#251E1B",
  otsForeground = "none",
  handheld = 0.3,
  tears = false,
  coldBreath = false,
  propHint = "none",
}) => {
  const character =
    rawCharacter === "ma_mid"
      ? "ma_young"
      : rawCharacter === "rasel_present"
        ? "rasel_sweater"
        : rawCharacter === "child_boy"
          ? "nati"
          : rawCharacter;

  // Smart default location so EVERY close-up has a rich story-authentic background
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
              ? "market"
              : mood === "memory_warm" && character === "ma_young"
                ? "old_hut"
                : mood === "winter_night"
                  ? "courtyard"
                  : "verandah");

  const blink = explicitBlink !== undefined ? explicitBlink : isBlinkingAtFrame(frame, character.length * 7 + 11);

  const otsSide: "none" | "left" | "right" =
    rawOtsSide !== "none"
      ? rawOtsSide
      : otsForeground === "none"
        ? "none"
        : facing === "right"
          ? "right"
          : "left";
  const otsColor =
    otsForeground === "ma"
      ? "#9C968A"
      : otsForeground === "runa"
        ? "#622B35"
        : otsForeground === "rasel"
          ? "#344659"
          : otsForeground === "kamal"
            ? "#4A3A2B"
            : rawOtsColor;

  const dir = facing === "right" ? 1 : -1;
  const isSpeaking = mouthShape !== "X" && mouthShape !== "A";
  const shiverX = coldBreath ? Math.sin(frame * 1.45) * 1.8 : 0;
  const breathY = Math.sin(frame * 0.085) * 3.8;
  // Motivated speaking head nod & subtle listening tilt (Playbook 08 & 30)
  const speakNod = isSpeaking ? Math.sin(frame * 0.24) * 2.1 : 0;
  const headTilt = Math.sin(frame * 0.042) * 1.3 + speakNod;
  const ancholWave = Math.sin(frame * 0.068) * 5;

  // CRITICAL FIX: Inside <g transform="scale(dir, 1)">, forward gaze is ALWAYS POSITIVE (+X)!
  // Never multiply by `dir` here (that caused the cross-eyed backward-looking bug in v3!).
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

  const isMa = character === "ma_elderly" || character === "ma_young";
  const isElderly = character === "ma_elderly" || character === "imam";
  const isFemale = isMa || character === "runa" || character === "boro_bhabi";
  const isChild = character === "nati";

  const skin =
    character === "ma_elderly"
      ? "#BB9379"
      : character === "runa"
        ? "#C89B7D"
        : character === "boro_bhabi"
          ? "#C29578"
          : character === "imam"
            ? "#B88F74"
            : "#C19476";
  const skinShadow = "#91664D";
  const hairColor = character === "ma_elderly" ? "#CECCC5" : character === "imam" ? "#D6D4CD" : "#1C1715";
  const outfitMain =
    character === "ma_elderly" || character === "ma_young"
      ? HERO_COLORS.maSariBase
      : character === "rasel_sweater"
        ? "#2B5C8F"
        : character === "rasel"
          ? "#DDDAD1"
          : character === "kamal"
            ? "#C8BFA8"
            : character === "runa"
              ? HERO_COLORS.runaSari
              : character === "boro_bhabi"
                ? HERO_COLORS.boroBhabiSari
                : character === "nati"
                  ? "#6F8CA3"
                  : character === "imam"
                    ? "#E9E6DD"
                    : "#6D7B70";
  const outfitShadow =
    character === "runa"
      ? "#5B242E"
      : character === "boro_bhabi"
        ? "#414A3A"
        : character === "rasel_sweater"
          ? "#1C3F66"
          : character === "ma_elderly" || character === "ma_young"
            ? HERO_COLORS.maSariShadow
            : "#9E9788";
  const outfitAccent =
    character === "ma_elderly" || character === "ma_young"
      ? HERO_COLORS.maSariBorder
      : character === "runa"
        ? "#C29B58"
        : character === "boro_bhabi"
          ? "#9A926E"
          : character === "rasel_sweater"
            ? "#1B3D63"
            : "#4B5054";

  // Rule-of-thirds placement filling cinema frame naturally (1.14x bust scale, grounded framing!)
  const cx = (facing === "right" ? 735 : 1185) + shiverX;
  const cy = 678 + breathY;
  const bustScale = isChild ? 1.0 : 1.14;
  const headScale = isChild ? 0.86 : 1.0;

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <SharedTextureDefs />
      <CameraRig zoom={1.03} focusX={960} focusY={540} frame={frame} handheld={handheld}>
        <g>
          <defs>
            <radialGradient id={`cuSkinV4_${character}`} cx="44%" cy="36%" r="64%">
              <stop offset="0%" stopColor={skin} />
              <stop offset="76%" stopColor={skin} />
              <stop offset="100%" stopColor={skinShadow} />
            </radialGradient>
            <linearGradient id={`cuClothShade_${character}`} x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0%" stopColor={outfitShadow} />
              <stop offset="42%" stopColor={outfitMain} />
              <stop offset="100%" stopColor={outfitMain} />
            </linearGradient>
          </defs>

          {/* Rich location-authentic blurred background */}
          <PortraitLocationBackdrop location={location} mood={mood} facing={facing} frame={frame} />

          {/* HERO 3/4 BUST PORTRAIT (True-to-model human proportions, natural cinema framing!) */}
          <g transform={`translate(${cx}, ${cy}) scale(${bustScale})`}>
            <g transform={`scale(${dir}, 1)`}>
              {/* NATURAL HUMAN SHOULDERS & TRAPEZIUS */}
              <path
                d={
                  isChild
                    ? "M-195 450 C-190 290, -155 190, -90 148 C-56 128, -32 118, -22 106 L34 106 C48 118, 72 130, 108 152 C170 192, 198 290, 205 450 Z"
                    : "M-295 450 C-285 275, -242 175, -135 128 C-82 104, -52 94, -42 82 L50 82 C66 96, 100 110, 152 134 C248 178, 286 278, 296 450 Z"
                }
                fill={`url(#cuClothShade_${character})`}
                stroke="#1E1917"
                strokeWidth="3.4"
              />

              {character === "rasel_sweater" && (
                <path
                  d="M-295 450 C-285 275, -242 175, -135 128 C-82 104, -52 94, -42 82 L50 82 C66 96, 100 110, 152 134 C248 178, 286 278, 296 450 Z"
                  fill="url(#woolKnitTex)"
                  opacity={0.75}
                />
              )}

              {/* Delicate natural rim highlight */}
              <path
                d="M-266 405 C-256 268, -220 180, -126 138"
                stroke={rimColor}
                strokeOpacity={rimOp * 0.42}
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              />

              {/* Authentic Bengali garment neckline & cloth folds */}
              {isFemale ? (
                <g>
                  {/* Blouse scoop neckline showing collarbone skin naturally */}
                  <path
                    d="M-56 96 Q4 148 64 96 L48 80 L-42 80 Z"
                    fill={skin}
                    stroke="#241D1A"
                    strokeWidth="2.8"
                  />
                  {/* Draped sari anchol pleats across shoulder & chest */}
                  <path
                    d="M-156 132 C-42 215, 58 310, 140 450 L226 450 C142 292, 42 188, -82 104 Z"
                    fill={outfitMain}
                    stroke="#221C1A"
                    strokeWidth="3.2"
                  />
                  <path
                    d="M-156 132 C-42 215, 58 310, 140 450"
                    stroke={outfitAccent}
                    strokeWidth="15"
                    fill="none"
                  />
                  <path
                    d={`M-112 162 Q${-18 + ancholWave} 265 78 408 M-205 245 Q${-142 + ancholWave * 0.5} 340 -122 450`}
                    stroke="#241E1B"
                    strokeOpacity="0.28"
                    strokeWidth="2.8"
                    fill="none"
                  />
                </g>
              ) : (
                <g>
                  {character === "rasel_sweater" ? (
                    <g>
                      {/* Ribbed cable-knit V-neck with inner collar shirt */}
                      <path d="M-64 92 L4 188 L72 92 L48 78 L-42 78 Z" fill="#D5D2C8" stroke="#1A2838" strokeWidth="3.2" />
                      <path d="M-66 94 L4 192 L74 94" fill="none" stroke="#173454" strokeWidth="10" strokeLinejoin="round" />
                    </g>
                  ) : (
                    <g>
                      {/* Authentic Bengali Panjabi / Shirt collar & button placket */}
                      <path d="M-54 88 L4 166 L62 88" fill={skin} stroke="#282320" strokeWidth="3.2" />
                      <path d="M-58 84 L-44 128 L4 166 L52 128 L66 84" fill="none" stroke="#282320" strokeWidth="3.0" />
                      <line x1={4} y1={166} x2={4} y2={345} stroke="#282320" strokeWidth="2.8" />
                      <circle cx={4} cy={208} r={4.8} fill="#4D4842" />
                      <circle cx={4} cy={258} r={4.8} fill="#4D4842" />
                      <circle cx={4} cy={308} r={4.8} fill="#4D4842" />
                    </g>
                  )}
                </g>
              )}

              {/* PROPORTIONED GROUNDED NECK (compact, human width — NO giraffe stick!) */}
              <path
                d="M-46 98 L-42 -8 L46 -8 L52 98 C24 120, -24 120, -46 98 Z"
                fill={skin}
              />
              <path d="M-46 98 L-42 -2 M46 -2 L52 98" stroke="#201A17" strokeWidth="3.2" fill="none" />
              {/* Soft natural chin shadow cast onto upper neck */}
              <path
                d="M-42 18 C-10 56, 30 56, 48 22 L46 -10 L-42 -10 Z"
                fill={skinShadow}
                fillOpacity="0.54"
              />

              {/* SCULPTED 3/4 BENGALI HEAD (balanced human proportions matching full-body rigs!) */}
              <g transform={`translate(4, -108) scale(${headScale}) rotate(${headTilt})`}>
                {/* Back hair bun for women */}
                {isFemale && (
                  <g>
                    <circle cx={-106} cy={22} r={46} fill={hairColor} stroke="#1B1715" strokeWidth="3.4" />
                    <path d="M-128 8 Q-108 26 -90 12" stroke="#3B3532" strokeOpacity="0.35" strokeWidth="2.5" fill="none" />
                    {character === "ma_elderly" && (
                      /* Softly draped white cotton ghomta (ঘোমটা) flowing seamlessly from head down over shoulders! */
                      <g>
                        <path
                          d="M-168 320 C-174 140, -158 -126, -6 -152 C74 -152, 112 -112, 106 -76 C14 -102, -76 -70, -88 32 C-98 118, -62 225, -42 325 Z"
                          fill={HERO_COLORS.maSariBase}
                          stroke="#24201D"
                          strokeWidth="3.4"
                        />
                        <path
                          d="M-136 225 C-138 78, -126 -72, -14 -116"
                          stroke={HERO_COLORS.maSariShadow}
                          strokeOpacity="0.45"
                          strokeWidth="5"
                          fill="none"
                        />
                      </g>
                    )}
                  </g>
                )}

                {/* Back ear */}
                <ellipse cx={-96} cy={14} rx={18} ry={30} fill={skin} stroke="#221C19" strokeWidth="3" />
                <path d="M-98 0 C-88 8, -88 22, -98 28" stroke="#6E4D3B" strokeWidth="2.4" fill="none" />

                {/* Sculpted 3/4 face oval with soft cheekbone & natural chin */}
                <path
                  d="M-94 -28 C-98 -104, -50 -142, 16 -138 C86 -134, 114 -82, 108 -14 C106 16, 112 38, 102 68 C88 106, 52 136, 12 138 C-40 140, -88 98, -94 38 Z"
                  fill={`url(#cuSkinV4_${character})`}
                  stroke="#1F1916"
                  strokeWidth="3.6"
                />

                {/* Soft temple & cheekbone rim light */}
                <path
                  d="M-86 -16 C-89 -86, -44 -128, 14 -127"
                  stroke={rimColor}
                  strokeOpacity={rimOp * 0.72}
                  strokeWidth="6.5"
                  strokeLinecap="round"
                  fill="none"
                />

                {/* Hairline / Imam white tupi + beard */}
                {character === "imam" ? (
                  <g>
                    <path d="M-94 -48 C-88 -144, 98 -144, 104 -48 Z" fill="#EFECE4" stroke="#221E1B" strokeWidth="3.4" />
                    <path d="M-90 -58 L100 -58" stroke="#CFCAC0" strokeWidth="3" strokeDasharray="8 6" />
                    <path
                      d="M-50 68 C-44 136, 68 148, 98 74 C80 112, -16 114, -50 68 Z"
                      fill="#DFDDD6"
                      stroke="#2B2825"
                      strokeWidth="2.8"
                    />
                  </g>
                ) : (
                  <path
                    d={
                      isFemale
                        ? "M-96 -26 C-102 -114, -40 -148, 30 -142 C88 -138, 114 -94, 110 -48 C82 -90, 22 -100, -24 -84 C-62 -72, -80 -42, -96 -26 Z"
                        : isChild
                          ? "M-96 -18 C-100 -116, -42 -148, 28 -144 C88 -138, 114 -92, 110 -42 C82 -82, 42 -84, 10 -72 C-28 -78, -68 -56, -96 -18 Z"
                          : "M-96 -6 C-104 -116, -42 -154, 30 -146 C94 -138, 120 -92, 112 -40 C92 -76, 56 -96, 18 -86 C-10 -94, -46 -80, -72 -48 L-82 -2 L-96 -6 Z"
                    }
                    fill={hairColor}
                    stroke="#191513"
                    strokeWidth="2.8"
                  />
                )}

                {/* Traditional Bengali bindi / tip for Runa & Boro Bhabi */}
                {(character === "runa" || character === "boro_bhabi") && (
                  <circle cx={40} cy={-44} r={6.8} fill={character === "runa" ? "#8E282E" : "#3E5442"} />
                )}

                {/* Kamal's signature mustache */}
                {character === "kamal" && (
                  <path d="M12 48 Q38 39 64 50 Q38 47 12 48 Z" fill="#231D1A" stroke="#181412" strokeWidth="1.5" />
                )}

                {/* Subtle dignified aging lines for Elderly Ma & Imam */}
                {isElderly && (
                  <g stroke="#7A5743" strokeOpacity="0.46" strokeWidth="2.0" fill="none" strokeLinecap="round">
                    <path d="M-16 -64 Q24 -70 64 -62" />
                    <path d="M-10 -52 Q26 -56 58 -50" />
                    <path d="M-14 40 Q-22 64 -8 86" />
                    <path d="M76 38 Q84 60 74 80" />
                  </g>
                )}

                {/* Soft sculpted 3/4 nose bridge */}
                <path
                  d="M40 -18 C50 4, 58 20, 52 29 C45 35, 32 33, 26 28"
                  stroke="#6A4937"
                  strokeWidth="3.0"
                  fill="none"
                  strokeLinecap="round"
                />

                {/* SOULFUL EXPRESSIVE BENGALI EYES (`chokher moni` — natural inter-ocular spacing, clipped iris, warm gaze!) */}
                <ExpressiveEyes
                  leftX={-14}
                  rightX={68}
                  y={-18}
                  expression={expression}
                  blink={blink}
                  cataract={character === "ma_elderly"}
                  lookOffsetX={gazeX}
                  lookOffsetY={gazeY}
                  browColor={character === "ma_elderly" ? "#76726C" : "#201A17"}
                  scale={2.95}
                  idPrefix={`cuEye_${character}_${frame % 17}`}
                />

                {/* Animated glistening tears on emotional scenes */}
                {(tears || expression === "crying" || expression === "weeping") && (
                  <g>
                    <path
                      d="M-6 4 Q-12 40 -6 84 M68 6 Q74 40 68 80"
                      stroke="#DCEEF9"
                      strokeOpacity="0.62"
                      strokeWidth="4.2"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <ellipse cx={-8} cy={14 + tearDrop} rx={4.5} ry={7.8} fill="#EFF8FF" fillOpacity="0.86" />
                    <ellipse cx={70} cy={10 + ((tearDrop + 40) % 86)} rx={4.0} ry={7.0} fill="#EFF8FF" fillOpacity="0.82" />
                  </g>
                )}

                {/* Lip-synced Bengali mouth */}
                <PhoneticMouth
                  x={34}
                  y={74}
                  shape={mouthShape}
                  expression={expression}
                  lipColor={character === "ma_elderly" ? "#7C544B" : "#6F3F38"}
                  scale={3.35}
                />

                {/* Subtle cold Poush winter breath mist */}
                {coldBreath && (
                  <g opacity={0.28 + Math.sin(frame * 0.08) * 0.14} filter="url(#softMistBlur)">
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

            {/* Optional foreground props gripped naturally by anatomical hands */}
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
                <ellipse cx={dir * -62} cy={45} rx={28} ry={22} fill={skin} stroke="#221C19" strokeWidth="3" />
              </g>
            )}
            {propHint === "bundle" && (
              <g transform={`translate(${dir * -160}, 365)`}>
                <path d="M-110 85 C-135 -10, -75 -85, 10 -80 C95 -75, 145 0, 118 85 Z" fill="#C6B8A2" stroke="#3E352A" strokeWidth="3.8" />
                <path d="M-45 -68 Q10 -102 58 -64" stroke="#5E5242" strokeWidth="4" fill="none" />
              </g>
            )}
            {propHint === "pen" && (
              <g transform={`translate(${dir * 195}, 275) rotate(${dir * -24})`}>
                <rect x={-8} y={-95} width={16} height={170} rx={5} fill="#B8292F" stroke="#2D1214" strokeWidth="2.8" />
                <polygon points="-8,75 8,75 0,104" fill="#E6DEC8" stroke="#2D1214" strokeWidth="2.4" />
                <path d={`M${dir * -18} -25 C${dir * 26} -35, ${dir * 38} 25, ${dir * 6} 42 C${dir * -26} 48, ${dir * -35} 5, ${dir * -18} -25 Z`} fill={skin} stroke="#221C19" strokeWidth="3" />
              </g>
            )}
            {propHint === "inhaler" && (
              <g transform={`translate(${dir * 145}, 215) rotate(${dir * -12})`}>
                <path d="M-26 -58 L24 -58 L24 30 L68 30 L68 68 L-26 68 Z" fill="#4E83AE" stroke="#182C3D" strokeWidth="3.2" />
                <rect x={-16} y={-96} width={30} height={42} rx={4} fill="#D0D6DC" stroke="#283038" strokeWidth="2.4" />
                <ellipse cx={-6} cy={22} rx={32} ry={24} fill={skin} stroke="#221C19" strokeWidth="3" />
              </g>
            )}
            {propHint === "torch" && (
              <g transform={`translate(${dir * 205}, 295) rotate(${dir * 22})`}>
                <path d="M-22 145 L-18 18 L22 18 L28 145 Z" fill={outfitMain} stroke="#1E1A18" strokeWidth="3.2" />
                <rect x={-22} y={-68} width={44} height={115} rx={7} fill="#2A343E" stroke="#11161C" strokeWidth="3.2" />
                <polygon points="-30,-68 30,-68 40,-102 -40,-102" fill="#465462" stroke="#11161C" strokeWidth="3" />
                <ellipse cx={0} cy={-105} rx={36} ry={12} fill="#FFF4C2" />
                <circle cx={0} cy={-115} r={145} fill="#FFE99E" fillOpacity="0.28" filter="url(#lampGlowBlur)" />
                <rect x={-26} y={-14} width={52} height={42} rx={12} fill={skin} stroke="#221C19" strokeWidth="3" />
              </g>
            )}
            {propHint === "rice_glass" && (
              <g transform={`translate(${dir * 165}, 280)`}>
                <path d="M-38 -52 L38 -52 L28 64 L-28 64 Z" fill="#BBD0DF" fillOpacity="0.65" stroke="#2A3A46" strokeWidth="3" />
                <path d="M-32 -8 L32 -8 L26 60 L-26 60 Z" fill="#8FB8D6" fillOpacity="0.58" />
                <ellipse cx={dir * -28} cy={18} rx={30} ry={22} fill={skin} stroke="#221C19" strokeWidth="3" />
              </g>
            )}
          </g>

          {/* Foreground Iron Window Bars if character is speaking from outside/inside barred dining window */}
          {propHint === "din_bars" && (
            <g opacity={0.62}>
              {[280, 560, 1380, 1660].map((bx) => (
                <rect key={bx} x={bx} y={0} width={22} height={1080} fill="#181F26" />
              ))}
            </g>
          )}

          {/* Blurred foreground Over-The-Shoulder silhouette for authentic cinema depth */}
          {otsSide !== "none" && (
            <g filter="url(#fgDepthBlur)" opacity={0.9}>
              {otsSide === "left" ? (
                <path
                  d="M-60 1120 C-40 620, 45 480, 210 470 C290 465, 345 530, 395 690 L460 1120 Z"
                  fill={otsColor}
                />
              ) : (
                <path
                  d="M1980 1120 C1960 620, 1875 480, 1710 470 C1630 465, 1575 530, 1525 690 L1460 1120 Z"
                  fill={otsColor}
                />
              )}
            </g>
          )}
        </g>
      </CameraRig>
      <PaperGrainOverlay opacity={0.06} />
    </svg>
  );
};
