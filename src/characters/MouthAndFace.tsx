import React from "react";

export type MouthShape = "X" | "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H";

export type Expression =
  | "neutral"
  | "sad"
  | "weary"
  | "tender"
  | "smile"
  | "gentle_smile"
  | "angry"
  | "stern"
  | "shocked"
  | "exhausted"
  | "pleading"
  | "crying"
  | "weeping"
  | "guilty"
  | "strict"
  | "contempt"
  | "still_half_open"
  | "still_dead";

export type EyeStyle = "soft" | "sharp" | "droopy_elderly" | "child_big" | "heavy_lid";

/**
 * Compute natural downward jaw drop (in local portrait coordinates) driven by Rhubarb mouth shape.
 * Drives subtle synchronized chin articulation during speech.
 */
export function getJawDropForMouth(shape: MouthShape): number {
  switch (shape) {
    case "D":
      return 7.2;
    case "C":
      return 4.8;
    case "E":
      return 4.2;
    case "H":
      return 4.4;
    case "G":
      return 2.6;
    case "F":
      return 2.2;
    case "B":
      return 1.6;
    case "A":
      return 0.6;
    default:
      return 0;
  }
}

function stableDomId(prefix: string, salt: string): string {
  const clean = `${prefix}_${salt}`.replace(/[^a-zA-Z0-9_-]/g, "_");
  return clean;
}

/**
 * Expressive Bengali Eyes (v6 Studio-Cinema Rebuild):
 * Fixes Wave-2 #132 (haunted wide-eyed white sticker look) and #062 (invisible cataract):
 * - Warm natural ivory sclera (#EAE2D7) with upper-eyelid cast shadow (ZERO bug-eyed stark white!).
 * - Larger soulful deep-brown Bengali iris (+24%) with subtle corneal depth + dual soft catchlights.
 * - Distinct eye styles for 4yo/7yo children (huge luminous round eyes), elderly Ma (soft drooping
 *   lids + poignant pearly-blue cataract haze), sharp kajal Runa, heavy-lid Kamal/Bhabi.
 * - 100% deterministic SVG IDs (ZERO mutable global counters!).
 */
export const ExpressiveEyes: React.FC<{
  leftX: number;
  rightX: number;
  y: number;
  expression?: Expression;
  blink?: boolean;
  cataract?: boolean;
  lookOffsetX?: number;
  lookOffsetY?: number;
  browColor?: string;
  scale?: number;
  eyeStyle?: EyeStyle;
  idPrefix?: string;
}> = ({
  leftX,
  rightX,
  y,
  expression = "neutral",
  blink = false,
  cataract = false,
  lookOffsetX = 0,
  lookOffsetY = 0,
  browColor = "#231E1B",
  scale = 1,
  eyeStyle = "soft",
  idPrefix,
}) => {
  const isAngry = expression === "angry" || expression === "stern" || expression === "strict" || expression === "contempt";
  const isSad =
    expression === "sad" ||
    expression === "weary" ||
    expression === "pleading" ||
    expression === "crying" ||
    expression === "weeping" ||
    expression === "guilty";
  const isShocked = expression === "shocked";
  const isExhausted =
    expression === "exhausted" ||
    expression === "weary" ||
    expression === "still_half_open" ||
    expression === "still_dead";
  const isSmile = expression === "smile" || expression === "gentle_smile" || expression === "tender";
  const isChild = eyeStyle === "child_big";
  const isSharp = eyeStyle === "sharp";
  const isElderly = eyeStyle === "droopy_elderly";
  const isHeavy = eyeStyle === "heavy_lid";

  const baseId = stableDomId(
    idPrefix ?? "eye",
    `${Math.round(leftX)}_${Math.round(rightX)}_${Math.round(y)}_${eyeStyle}_${expression}`
  );

  // Larger, rounder eyes for toddlers/children; naturally proportioned almond eyes for adults
  const eyeRx = (isChild ? 4.9 : isSharp ? 4.6 : 4.35) * scale;
  const eyeRyBase = isChild ? 4.35 : isSharp ? 2.55 : isElderly ? 2.65 : isHeavy ? 2.6 : 3.05;
  const eyeRy = (isShocked ? eyeRyBase * 1.18 : isExhausted ? eyeRyBase * 0.72 : eyeRyBase) * scale;
  const irisR =
    (isChild ? 2.95 : isShocked ? 1.85 : isSharp ? 1.95 : isElderly ? 2.0 : 2.15) * scale;
  const pupilR = irisR * (isChild ? 0.54 : 0.48);

  const browYOffset = (isChild ? -6.2 : -5.4) * scale;
  const gx = Math.max(-1.25, Math.min(1.25, lookOffsetX)) * scale;
  const gy = Math.max(-0.9, Math.min(0.9, lookOffsetY)) * scale;

  const renderSingleEye = (cx: number, isRight: boolean) => {
    const sign = isRight ? 1 : -1;
    const clipId = `${baseId}_${isRight ? "R" : "L"}`;
    const irisGradId = `${clipId}_ig`;

    // Expressive anatomical eyebrow
    let browD: string;
    if (isAngry) {
      browD = isRight
        ? `M${cx - eyeRx * 1.18} ${y + browYOffset + 2.3 * scale} Q${cx} ${y + browYOffset - 0.3 * scale} ${cx + eyeRx * 1.25} ${y + browYOffset - 1.9 * scale}`
        : `M${cx - eyeRx * 1.25} ${y + browYOffset - 1.9 * scale} Q${cx} ${y + browYOffset - 0.3 * scale} ${cx + eyeRx * 1.18} ${y + browYOffset + 2.3 * scale}`;
    } else if (isSad) {
      browD = isRight
        ? `M${cx - eyeRx * 1.15} ${y + browYOffset - 1.6 * scale} Q${cx} ${y + browYOffset - 0.2 * scale} ${cx + eyeRx * 1.18} ${y + browYOffset + 1.8 * scale}`
        : `M${cx - eyeRx * 1.18} ${y + browYOffset + 1.8 * scale} Q${cx} ${y + browYOffset - 0.2 * scale} ${cx + eyeRx * 1.15} ${y + browYOffset - 1.6 * scale}`;
    } else if (isShocked) {
      browD = `M${cx - eyeRx * 1.15} ${y + browYOffset - 1.2 * scale} Q${cx} ${y + browYOffset - 3.2 * scale} ${cx + eyeRx * 1.15} ${y + browYOffset - 1.2 * scale}`;
    } else if (isChild) {
      // Soft delicate high-arched child eyebrows
      browD = `M${cx - eyeRx * 0.92} ${y + browYOffset + 0.4 * scale} Q${cx} ${y + browYOffset - 1.6 * scale} ${cx + eyeRx * 0.92} ${y + browYOffset + 0.3 * scale}`;
    } else {
      browD = `M${cx - eyeRx * 1.12} ${y + browYOffset + 0.4 * scale} Q${cx} ${y + browYOffset - 1.4 * scale} ${cx + eyeRx * 1.12} ${y + browYOffset + 0.6 * scale}`;
    }

    const browThickness = (isChild ? 0.95 : isHeavy ? 1.85 : isSharp ? 1.15 : 1.4) * scale;

    if (blink) {
      const closedCurve = isSad ? 1.8 : isSmile ? -1.4 : 1.1;
      return (
        <g key={clipId}>
          <path d={browD} stroke={browColor} strokeWidth={browThickness} fill="none" strokeLinecap="round" />
          <path
            d={`M${cx - eyeRx} ${y + 0.3 * scale} Q${cx} ${y + closedCurve * scale} ${cx + eyeRx} ${y + 0.3 * scale}`}
            stroke="#221915"
            strokeWidth={1.35 * scale}
            fill="none"
            strokeLinecap="round"
          />
          {!isChild && (
            <path
              d={`M${cx - eyeRx * 0.72} ${y - 1.3 * scale} Q${cx} ${y - 2.2 * scale} ${cx + eyeRx * 0.72} ${y - 1.2 * scale}`}
              stroke="#6B4D3C"
              strokeOpacity="0.45"
              strokeWidth={0.65 * scale}
              fill="none"
            />
          )}
        </g>
      );
    }

    // Sculpted almond/round aperture path (natural lower lid + expressive upper lid)
    const upperArch = isElderly ? eyeRy * 0.98 : isChild ? eyeRy * 1.24 : eyeRy * 1.14;
    const lowerArch = isSmile ? eyeRy * 0.48 : isChild ? eyeRy * 1.05 : eyeRy * 0.88;
    const apertureD = `M${cx - eyeRx} ${y + 0.25 * scale} C${cx - eyeRx * 0.52} ${y - upperArch}, ${cx + eyeRx * 0.52} ${y - upperArch}, ${cx + eyeRx} ${y + 0.25 * scale} C${cx + eyeRx * 0.52} ${y + lowerArch}, ${cx - eyeRx * 0.52} ${y + lowerArch}, ${cx - eyeRx} ${y + 0.25 * scale} Z`;

    const irisCx = cx + gx;
    const irisCy = y + gy + (isChild ? 0.2 : 0.1) * scale;

    return (
      <g key={clipId}>
        <defs>
          <clipPath id={clipId}>
            <path d={apertureD} />
          </clipPath>
          <radialGradient id={irisGradId} cx="42%" cy="38%" r="60%">
            <stop offset="0%" stopColor={cataract ? "#6E7980" : isChild ? "#4A2E1E" : "#3E261B"} />
            <stop offset="72%" stopColor={cataract ? "#444D54" : "#22140E"} />
            <stop offset="100%" stopColor="#120B08" />
          </radialGradient>
        </defs>

        {/* Soft orbital eye-socket depth shadow */}
        {!isChild && (
          <ellipse
            cx={cx}
            cy={y + 0.4 * scale}
            rx={eyeRx * 1.28}
            ry={eyeRy * 1.38}
            fill="#6C4937"
            fillOpacity={isElderly ? 0.22 : 0.11}
          />
        )}

        {/* Eyebrow */}
        <path d={browD} stroke={browColor} strokeWidth={browThickness} fill="none" strokeLinecap="round" />

        {/* Warm ivory natural sclera (NEVER stark cartoon #FFFFFF!) */}
        <path d={apertureD} fill={cataract ? "#DFDBD2" : "#EAE2D7"} />

        {/* Clipped eyeball interior: iris, pupil, cataract haze, upper-lid shadow & dual catchlights */}
        <g clipPath={`url(#${clipId})`}>
          {/* Soft iris */}
          <circle cx={irisCx} cy={irisCy} r={irisR} fill={`url(#${irisGradId})`} />
          {/* Deep pupil */}
          <circle cx={irisCx} cy={irisCy} r={pupilR} fill="#0D0806" />

          {/* Poignant visible milky-blue cataract veil for Elderly Ma */}
          {cataract && (
            <g>
              <circle cx={irisCx} cy={irisCy} r={irisR * 0.78} fill="#B2C4CE" fillOpacity="0.46" />
              <circle cx={irisCx - 0.3 * scale} cy={irisCy - 0.2 * scale} r={pupilR * 0.9} fill="#DCE7EE" fillOpacity="0.34" />
            </g>
          )}

          {/* Soft upper eyelid cast shadow across top of sclera & iris (eliminates bug-eyed sticker feel!) */}
          <rect
            x={cx - eyeRx * 1.2}
            y={y - upperArch * 1.2}
            width={eyeRx * 2.4}
            height={upperArch * (isExhausted || isHeavy ? 0.85 : isChild ? 0.42 : 0.62)}
            fill="#2B1C16"
            fillOpacity={isChild ? 0.16 : 0.24}
          />

          {/* Natural upper/lower lid emotional closure */}
          {(isExhausted || isSad || isHeavy) && (
            <path
              d={`M${cx - eyeRx * 1.2} ${y - eyeRy * 1.4} L${cx + eyeRx * 1.2} ${y - eyeRy * 1.4} L${cx + eyeRx * 1.2} ${y - eyeRy * (isExhausted ? 0.12 : 0.35)} Q${cx} ${y - eyeRy * (isExhausted ? 0.05 : 0.28)} ${cx - eyeRx * 1.2} ${y - eyeRy * (isExhausted ? 0.12 : 0.35)} Z`}
              fill="#B28469"
              fillOpacity="0.48"
            />
          )}

          {/* Glossy corneal catchlights (dual warm highlights for toddlers/crying) */}
          <circle
            cx={irisCx - irisR * 0.34}
            cy={irisCy - irisR * 0.34}
            r={(isChild ? 0.95 : 0.62) * scale}
            fill="#FFFDF8"
            fillOpacity={cataract ? 0.55 : 0.92}
          />
          {(isChild || isSad) && (
            <circle
              cx={irisCx + irisR * 0.34}
              cy={irisCy + irisR * 0.28}
              r={(isChild ? 0.52 : 0.42) * scale}
              fill="#EEF6FC"
              fillOpacity={0.78}
            />
          )}
        </g>

        {/* Sculpted upper lash line (with subtle kajal wing on Runa) */}
        <path
          d={`M${cx - eyeRx} ${y + 0.25 * scale} C${cx - eyeRx * 0.52} ${y - upperArch}, ${cx + eyeRx * 0.52} ${y - upperArch}, ${cx + eyeRx} ${y + 0.25 * scale}${isSharp ? ` L${cx + eyeRx + 1.15 * sign * scale} ${y - 0.35 * scale}` : ""}`}
          stroke="#1C1411"
          strokeWidth={(isSharp ? 1.55 : isChild ? 1.25 : 1.35) * scale}
          fill="none"
          strokeLinecap="round"
        />

        {/* Delicate lower lash rim (subtle warm brown, NOT harsh black cartoon outline!) */}
        <path
          d={`M${cx - eyeRx * 0.82} ${y + 0.45 * scale} C${cx - eyeRx * 0.4} ${y + lowerArch * 0.92}, ${cx + eyeRx * 0.4} ${y + lowerArch * 0.92}, ${cx + eyeRx * 0.82} ${y + 0.45 * scale}`}
          stroke="#4F362B"
          strokeOpacity="0.52"
          strokeWidth={0.68 * scale}
          fill="none"
          strokeLinecap="round"
        />

        {/* Upper eyelid crease */}
        {!isChild && (
          <path
            d={`M${cx - eyeRx * 0.78} ${y - upperArch * 1.18} Q${cx} ${y - upperArch * 1.48} ${cx + eyeRx * 0.78} ${y - upperArch * 1.12}`}
            stroke="#5D3E2E"
            strokeOpacity={isElderly ? 0.55 : 0.34}
            strokeWidth={0.62 * scale}
            fill="none"
            strokeLinecap="round"
          />
        )}

        {/* Under-eye emotional fatigue / tear-sheen line for elderly or weeping */}
        {(isElderly || isSad) && (
          <path
            d={`M${cx - eyeRx * 0.75} ${y + eyeRy * 1.18} Q${cx} ${y + eyeRy * 1.56} ${cx + eyeRx * 0.75} ${y + eyeRy * 1.14}`}
            stroke={isSad ? "#6F4E3E" : "#7A5845"}
            strokeOpacity={isElderly ? 0.44 : 0.28}
            strokeWidth={0.6 * scale}
            fill="none"
            strokeLinecap="round"
          />
        )}
      </g>
    );
  };

  return (
    <g>
      {renderSingleEye(leftX, false)}
      {renderSingleEye(rightX, true)}
    </g>
  );
};

/**
 * Anatomically Sculpted, Expression-Aware Lip-Sync Mouth (v6 COMPLETE REBUILD):
 * Fixes ALL 7 Wave-1 & Wave-2 mouth defects (#001–#006, #119–#120):
 * 1. ZERO detached double lower lip — `lowerLipShadeD` is COMPLETELY ELIMINATED! Soft organic lip
 *    coloring is painted seamlessly as a thin inner/border contour integrated with the mouth edge.
 * 2. ZERO blinding white teeth bar on viseme `B` (`547×`!) — viseme `B` renders a warm softly parted
 *    lip seam with a tiny shadowed ivory glint tucked behind the upper lip (`0` teeth if `toothless`).
 * 3. EVERY open viseme (`B–H`) warps dynamically with `expression`:
 *    - Angry/strict/contempt -> downturned tense corners & snarled upper lip (NEVER smiles!).
 *    - Sad/crying/weeping/pleading/guilty -> drooping quivering corners (heartbroken mid-speech!).
 *    - Smile/tender -> warm lifted corners!
 * 4. Soft blended lip edges (no harsh thick black marker outline at 3.25x close-up!).
 * 5. 100% deterministic SVG clipPath IDs (no mutable global counters!).
 */
export const PhoneticMouth: React.FC<{
  x: number;
  y: number;
  shape?: MouthShape;
  expression?: Expression;
  lipColor?: string;
  scale?: number;
  toothless?: boolean;
  coldBlue?: boolean;
  idPrefix?: string;
}> = ({
  x,
  y,
  shape = "X",
  expression = "neutral",
  lipColor = "#7A4842",
  scale = 1,
  toothless = false,
  coldBlue = false,
  idPrefix,
}) => {
  const effectiveLip = coldBlue ? "#6E738A" : lipColor;
  const cavityDark = coldBlue ? "#2A1F28" : "#341717";
  const tongueTone = coldBlue ? "#775664" : "#8F4A4B";
  const upperLipTint = coldBlue ? "#606478" : effectiveLip;
  const toothIvory = "#DFD7C8";

  const isAngry = expression === "angry" || expression === "stern" || expression === "strict" || expression === "contempt";
  const isSad =
    expression === "sad" ||
    expression === "weary" ||
    expression === "crying" ||
    expression === "weeping" ||
    expression === "pleading" ||
    expression === "guilty" ||
    expression === "exhausted";
  const isSmile = expression === "smile" || expression === "gentle_smile" || expression === "tender";
  const isShocked = expression === "shocked";

  const clipId = stableDomId(
    idPrefix ?? "mclip",
    `${Math.round(x)}_${Math.round(y)}_${shape}_${expression}`
  );

  // Emotional corner deflection applied to BOTH closed AND open visemes!
  const cornerDy = isSmile ? -1.15 : isAngry ? 1.25 : isSad ? 1.35 : isShocked ? 0.55 : 0.15;

  // 1. CLOSED RESTING ("X") & BILABIAL PRESSED ("A": M/P/B)
  if (shape === "X" || shape === "A") {
    const pressed = shape === "A";
    const w = pressed ? 5.6 : isSmile ? 6.6 : isAngry ? 6.2 : 5.8;
    const midDip = pressed ? 0.15 : isSmile ? 0.7 : isSad ? -0.45 : isAngry ? -0.55 : 0.15;
    const pathD = `M${-w} ${cornerDy} Q0 ${midDip} ${w} ${cornerDy}`;
    const upperBowD = `M${-w * 0.88} ${cornerDy - 0.1} Q${-w * 0.25} ${midDip - 1.35} 0 ${midDip - 0.9} Q${w * 0.25} ${midDip - 1.35} ${w * 0.88} ${cornerDy - 0.1} Q0 ${midDip + 0.1} ${-w * 0.88} ${cornerDy - 0.1} Z`;
    const lowerFullD = `M${-w * 0.82} ${cornerDy + 0.05} Q0 ${midDip + (pressed ? 1.45 : 2.1)} ${w * 0.82} ${cornerDy + 0.05} Q0 ${midDip + 0.25} ${-w * 0.82} ${cornerDy + 0.05} Z`;

    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        {/* Soft natural upper & lower lip fills — flush against seam, ZERO detached blob! */}
        <path d={upperBowD} fill={upperLipTint} fillOpacity={0.55} />
        <path d={lowerFullD} fill={effectiveLip} fillOpacity={0.46} />
        {/* Delicate lip parting seam */}
        <path d={pathD} stroke="#2E1917" strokeOpacity={0.82} strokeWidth={0.78} fill="none" strokeLinecap="round" />
        {/* Tiny subtle chin dimple shadow far softer & only when smiling/resting */}
        {!pressed && (
          <path
            d={`M${-w * 0.34} ${midDip + 2.45} Q0 ${midDip + 2.85} ${w * 0.34} ${midDip + 2.45}`}
            stroke="#6C4A3B"
            strokeOpacity={0.22}
            strokeWidth={0.45}
            fill="none"
            strokeLinecap="round"
          />
        )}
      </g>
    );
  }

  // 2. OPEN SPEECH VISEMES ("B".."H") — Expression-warped organic lip aperture, strictly clipped interior, ZERO detached double lip!
  // Width (rx), upper height (upH), lower drop (dnH), and subtle tooth/tongue ratios per viseme
  let rx = 5.4;
  let upH = 1.2;
  let dnH = 2.0;
  let showTeeth = !toothless;
  let teethDepth = 0.28; // fraction of opening height, tucked softly under upper lip!
  let showTongue = false;
  let tongueLift = 0.35;

  switch (shape) {
    case "B": // Soft slightly parted consonants (K/S/T/N/R) — NO solid white bar!
      rx = isSmile ? 5.9 : 5.3;
      upH = 0.72;
      dnH = 1.05;
      teethDepth = 0.24; // subtle shadowed ivory glimpse only, NEVER 88% solid bar!
      showTongue = false;
      break;
    case "C": // Mid-open vowels (Eh/Ae)
      rx = isAngry ? 6.1 : 5.8;
      upH = isAngry ? 1.4 : 1.1;
      dnH = 2.65;
      teethDepth = 0.26;
      showTongue = true;
      tongueLift = 0.34;
      break;
    case "D": // Wide open (Ah/Aa) — warps DOWN when angry/crying so it NEVER looks like a happy smile!
      rx = isSad ? 5.6 : 6.3;
      upH = isAngry ? 1.7 : 1.25;
      dnH = isShocked ? 4.3 : 3.9;
      teethDepth = 0.23;
      showTongue = true;
      tongueLift = 0.32;
      break;
    case "E": // Rounded mid vowel (Oh)
      rx = 4.4;
      upH = 1.25;
      dnH = 3.0;
      teethDepth = 0.2;
      showTongue = true;
      tongueLift = 0.36;
      break;
    case "F": // Pursed (Oo/W)
      rx = 3.15;
      upH = 1.2;
      dnH = 2.1;
      showTeeth = false;
      showTongue = false;
      break;
    case "G": // Labiodental (F/V) — subtle upper teeth grazing lower lip
      rx = 5.4;
      upH = 0.85;
      dnH = 1.3;
      teethDepth = 0.34;
      showTongue = false;
      break;
    case "H": // Lateral (L)
      rx = 5.5;
      upH = 1.1;
      dnH = 2.45;
      teethDepth = 0.25;
      showTongue = true;
      tongueLift = 0.48;
      break;
  }

  // Sculpted expression-aware mouth aperture path:
  // Upper arch curves with subtle cupid's bow; lower arch responds to emotional corners!
  const cY = cornerDy * (shape === "F" ? 0.35 : 0.85);
  const topY = -upH + (isAngry ? -0.25 : isSad ? -0.15 : 0);
  const botY = dnH + (isSmile ? 0.15 : isAngry ? 0.45 : isSad ? 0.35 : 0);

  // When angry or sad, upper arch peaks higher in center (frown/snarl) and corners pull down!
  const upperCtrlY = isAngry || isSad ? topY - 0.55 : topY;
  const lowerCtrlY = isSmile ? botY + 0.55 : isAngry ? botY - 0.35 : botY;

  const apertureD =
    shape === "F"
      ? `M${-rx} ${cY} C${-rx} ${topY * 1.15}, ${rx} ${topY * 1.15}, ${rx} ${cY} C${rx} ${botY * 1.12}, ${-rx} ${botY * 1.12}, ${-rx} ${cY} Z`
      : `M${-rx} ${cY} C${-rx * 0.48} ${upperCtrlY}, ${rx * 0.48} ${upperCtrlY}, ${rx} ${cY} C${rx * 0.56} ${lowerCtrlY}, ${-rx * 0.56} ${lowerCtrlY}, ${-rx} ${cY} Z`;

  // Flush organic upper & lower lip ribbons hugging the exact aperture boundary (ZERO detached floating lip!)
  const upperLipOuterD = `M${-rx * 1.02} ${cY} C${-rx * 0.5} ${upperCtrlY - 1.18}, ${rx * 0.5} ${upperCtrlY - 1.18}, ${rx * 1.02} ${cY} C${rx * 0.48} ${upperCtrlY + 0.1}, ${-rx * 0.48} ${upperCtrlY + 0.1}, ${-rx * 1.02} ${cY} Z`;
  const lowerLipOuterD = `M${-rx * 0.96} ${cY} C${-rx * 0.52} ${lowerCtrlY + 1.12}, ${rx * 0.52} ${lowerCtrlY + 1.12}, ${rx * 0.96} ${cY} C${rx * 0.56} ${lowerCtrlY - 0.08}, ${-rx * 0.56} ${lowerCtrlY - 0.08}, ${-rx * 0.96} ${cY} Z`;

  const openSpan = Math.max(1.2, botY - topY);
  const teethH = openSpan * teethDepth;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <clipPath id={clipId}>
          <path d={apertureD} />
        </clipPath>
      </defs>

      {/* Flush, attached upper & lower lip tints — seamlessly integrated, ZERO double-lip gap! */}
      <path d={upperLipOuterD} fill={upperLipTint} fillOpacity={0.62} />
      <path d={lowerLipOuterD} fill={effectiveLip} fillOpacity={0.54} />

      {/* Oral cavity interior */}
      <path d={apertureD} fill={cavityDark} />

      {/* Clipped interior: softly shadowed upper teeth edge & subtle tongue */}
      <g clipPath={`url(#${clipId})`}>
        {showTongue && (
          <ellipse
            cx={0}
            cy={botY + openSpan * (0.28 - tongueLift * 0.42)}
            rx={rx * 0.72}
            ry={openSpan * 0.44}
            fill={tongueTone}
            fillOpacity={0.82}
          />
        )}
        {showTeeth && teethH > 0.32 && (
          <g>
            {/* Soft warm-ivory tooth edge tucked high behind upper lip */}
            <path
              d={`M${-rx * 0.72} ${topY - 0.2} L${rx * 0.72} ${topY - 0.2} L${rx * 0.62} ${topY + teethH} Q0 ${topY + teethH + 0.22} ${-rx * 0.62} ${topY + teethH} Z`}
              fill={toothIvory}
              fillOpacity={shape === "B" ? 0.56 : 0.78}
            />
            {/* Upper-lip cast shadow softening the top of the teeth so it NEVER flashes bright white */}
            <rect
              x={-rx}
              y={topY - 0.4}
              width={rx * 2}
              height={teethH * 0.55 + 0.35}
              fill="#2D1515"
              fillOpacity={0.34}
            />
          </g>
        )}
      </g>

      {/* Subtle feathered lip contour — soft muted ink, NOT thick black marker! */}
      <path d={apertureD} fill="none" stroke="#361D1A" strokeOpacity={0.74} strokeWidth={0.58} strokeLinejoin="round" />
    </g>
  );
};
