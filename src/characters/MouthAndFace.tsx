import React from "react";

export type MouthShape = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "X";

export type Expression =
  | "neutral"
  | "sad"
  | "weary"
  | "gentle_smile"
  | "tender"
  | "stern"
  | "angry"
  | "pleading"
  | "guilty"
  | "weeping"
  | "crying"
  | "shocked"
  | "still_half_open"
  | "still_dead";

const normalizeExpression = (e: Expression): Expression => {
  if (e === "tender") return "gentle_smile";
  if (e === "crying") return "weeping";
  if (e === "still_dead") return "still_half_open";
  if (e === "shocked") return "pleading";
  return e;
};

/**
 * Returns natural lower-jaw drop (in close-up head units) synced to Rhubarb phonetic visemes
 * so the chin & lower face articulate physically when speaking.
 */
export function getJawDropForMouth(shape: MouthShape = "X"): number {
  switch (shape) {
    case "D":
      return 10.5;
    case "C":
      return 7.0;
    case "E":
      return 6.5;
    case "H":
      return 6.0;
    case "G":
      return 4.0;
    case "B":
      return 3.0;
    case "F":
      return 2.5;
    case "A":
    case "X":
    default:
      return 0;
  }
}

let mouthClipCounter = 0;

/**
 * Anatomically sculpted Rhubarb-compatible Bengali 2D mouth (`PhoneticMouth` v5).
 * - STRICT SVG `<clipPath>` on the mouth aperture so teeth and tongue can NEVER protrude onto the upper lip or cheeks.
 * - Single clean sculpted upper & lower lip silhouettes — ZERO double-lips, ZERO detached floating strokes.
 * - Respects `toothless` (elderly Ma's "ফোকলা দাঁত" smile) and `coldBlue` (Poush winter cyanosis).
 */
export const PhoneticMouth: React.FC<{
  x: number;
  y: number;
  shape?: MouthShape;
  expression?: Expression;
  lipColor?: string;
  scale?: number;
  /** Elderly toothless interior ("ফোকলা দাঁত") — suppresses bright white teeth */
  toothless?: boolean;
  /** Cold winter cyanosis tint ("ঠোঁট নীল হইয়া গেছে") */
  coldBlue?: boolean;
  /** Optional deterministic clipPath prefix */
  idPrefix?: string;
}> = ({
  x,
  y,
  shape = "X",
  expression: rawExpression = "neutral",
  lipColor: rawLipColor = "#6E3F39",
  scale = 1,
  toothless = false,
  coldBlue = false,
  idPrefix,
}) => {
  const expression = normalizeExpression(rawExpression);
  const lipColor = coldBlue ? "#4E4D6B" : rawLipColor;
  const lipFill = coldBlue ? "#696787" : "#9E645A";
  const isClosed = shape === "X" || shape === "A";

  // 1. CLOSED / RESTING VISEMES (X, A) — single clean anatomical lip form (ZERO double/triple overlapping curves!)
  if (isClosed) {
    if (expression === "still_half_open") {
      // Barely parted lifeless / exhausted lips — single narrow dark slit
      return (
        <g transform={`translate(${x}, ${y}) scale(${scale})`}>
          <path
            d="M-5.4 0.2 Q-2.2 -1.2 0 -0.8 Q2.2 -1.2 5.4 0.2 Q2.4 2.3 0 2.4 Q-2.4 2.3 -5.4 0.2 Z"
            fill="#2B1418"
            stroke={lipColor}
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path
            d="M-3.2 2.9 Q0 3.7 3.2 2.9"
            stroke={lipColor}
            strokeOpacity="0.32"
            strokeWidth="0.9"
            fill="none"
            strokeLinecap="round"
          />
        </g>
      );
    }

    // Determine single expressive mouth center line + integrated subtle upper/lower fullness
    let lineD = "M-6.0 0.2 Q-2.0 1.2 0 1.2 Q2.0 1.2 6.0 0.2";
    let upperFillD = "M-5.6 0.2 Q-2.2 -1.3 0 -0.7 Q2.2 -1.3 5.6 0.2 Q2.0 1.1 0 1.1 Q-2.0 1.1 -5.6 0.2 Z";
    let lowerFillD = "M-4.8 0.6 Q0 1.4 4.8 0.6 Q2.2 3.1 0 3.2 Q-2.2 3.1 -4.8 0.6 Z";

    if (expression === "gentle_smile") {
      lineD = "M-6.6 -0.6 Q-2.4 2.4 0 2.6 Q2.4 2.4 6.6 -0.6";
      upperFillD = "M-6.2 -0.5 Q-2.4 -1.4 0 -0.6 Q2.4 -1.4 6.2 -0.5 Q2.2 2.2 0 2.4 Q-2.2 2.2 -6.2 -0.5 Z";
      lowerFillD = "M-4.6 1.2 Q0 2.6 4.6 1.2 Q2.2 4.1 0 4.3 Q-2.2 4.1 -4.6 1.2 Z";
    } else if (expression === "sad" || expression === "weeping" || expression === "pleading" || expression === "guilty") {
      lineD = "M-5.8 1.8 Q-2.0 -0.5 0 -0.6 Q2.0 -0.5 5.8 1.8";
      upperFillD = "M-5.4 1.6 Q-2.0 -1.6 0 -1.2 Q2.0 -1.6 5.4 1.6 Q2.0 -0.4 0 -0.5 Q-2.0 -0.4 -5.4 1.6 Z";
      lowerFillD = "M-4.2 0.8 Q0 -0.3 4.2 0.8 Q2.0 2.6 0 2.7 Q-2.0 2.6 -4.2 0.8 Z";
    } else if (expression === "stern" || expression === "angry") {
      lineD = "M-6.6 0.8 Q0 -0.5 6.6 0.8";
      upperFillD = "M-6.0 0.7 Q-2.2 -1.2 0 -0.9 Q2.2 -1.2 6.0 0.7 Q0 -0.4 -6.0 0.7 Z";
      lowerFillD = "M-4.8 0.6 Q0 -0.2 4.8 0.6 Q2.0 2.3 0 2.4 Q-2.0 2.3 -4.8 0.6 Z";
    }

    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        {/* Soft translucent anatomical upper & lower lip tint (NO harsh detached black lines!) */}
        <path d={upperFillD} fill={lipFill} fillOpacity={coldBlue ? "0.42" : "0.26"} />
        <path d={lowerFillD} fill={lipFill} fillOpacity={coldBlue ? "0.38" : "0.22"} />
        {/* Single crisp expressive mouth parting line */}
        <path d={lineD} stroke={lipColor} strokeWidth="1.75" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    );
  }

  // 2. OPEN PHONETIC VISEMES (B, C, D, E, F, G, H) — STRICT CLIPPATH ANATOMY!
  const uid =
    idPrefix ??
    `mclip_${Math.round(x * 10)}_${Math.round(y * 10)}_${shape}_${++mouthClipCounter % 9999}`;

  // Define sculpted natural mouth aperture (NOT a plain oval!) + teeth/tongue flags
  let apertureD = "";
  let upperLipCapD = "";
  let lowerLipShadeD = "";
  let upperTeethY = -1.8;
  let showUpperTeeth = false;
  let showLowerTeeth = false;
  let tongueCx = 0;
  let tongueCy = 2.6;
  let tongueRx = 4.0;
  let tongueRy = 1.9;
  let showTongue = false;

  if (shape === "B") {
    // Slightly parted consonant (k, s, t, n, d) — narrow clean opening with subtle upper teeth edge
    apertureD = "M-5.8 0.2 Q-2.4 -1.3 0 -1.0 Q2.4 -1.3 5.8 0.2 Q2.8 2.0 0 2.1 Q-2.8 2.0 -5.8 0.2 Z";
    upperLipCapD = "M-6.0 0.2 Q-2.5 -2.2 0 -1.5 Q2.5 -2.2 6.0 0.2 Q2.4 -1.1 0 -0.9 Q-2.4 -1.1 -6.0 0.2 Z";
    lowerLipShadeD = "M-4.6 1.8 Q0 3.3 4.6 1.8 Q2.2 2.4 0 2.4 Q-2.2 2.4 -4.6 1.8 Z";
    showUpperTeeth = !toothless;
    upperTeethY = -1.2;
  } else if (shape === "C") {
    // Mid-open vowel ("eh", "ae", "e")
    apertureD = "M-6.3 0.0 Q-2.6 -1.6 0 -1.2 Q2.6 -1.6 6.3 0.0 Q4.0 3.9 0 4.1 Q-4.0 3.9 -6.3 0.0 Z";
    upperLipCapD = "M-6.5 0.0 Q-2.6 -2.5 0 -1.8 Q2.6 -2.5 6.5 0.0 Q2.5 -1.4 0 -1.1 Q-2.5 -1.4 -6.5 0.0 Z";
    lowerLipShadeD = "M-4.8 3.7 Q0 5.5 4.8 3.7 Q2.4 4.3 0 4.4 Q-2.4 4.3 -4.8 3.7 Z";
    showUpperTeeth = !toothless;
    upperTeethY = -1.2;
    showTongue = true;
    tongueCy = 3.5;
    tongueRx = 4.2;
    tongueRy = 1.9;
  } else if (shape === "D") {
    // Wide-open vowel ("aa", "ha")
    apertureD = "M-6.6 -0.2 Q-2.8 -1.8 0 -1.4 Q2.8 -1.8 6.6 -0.2 Q4.8 5.6 0 5.9 Q-4.8 5.6 -6.6 -0.2 Z";
    upperLipCapD = "M-6.8 -0.2 Q-2.8 -2.8 0 -2.0 Q2.8 -2.8 6.8 -0.2 Q2.7 -1.6 0 -1.3 Q-2.7 -1.6 -6.8 -0.2 Z";
    lowerLipShadeD = "M-5.0 5.4 Q0 7.4 5.0 5.4 Q2.5 6.1 0 6.2 Q-2.5 6.1 -5.0 5.4 Z";
    showUpperTeeth = !toothless;
    showLowerTeeth = !toothless;
    upperTeethY = -1.4;
    showTongue = true;
    tongueCy = 4.6;
    tongueRx = 4.6;
    tongueRy = 2.4;
  } else if (shape === "E") {
    // Rounded mid vowel ("o", "aw")
    apertureD = "M-4.6 0.3 Q-2.2 -1.9 0 -1.9 Q2.2 -1.9 4.6 0.3 Q3.4 4.6 0 4.8 Q-3.4 4.6 -4.6 0.3 Z";
    upperLipCapD = "M-5.0 0.3 Q-2.2 -2.9 0 -2.4 Q2.2 -2.9 5.0 0.3 Q2.0 -1.7 0 -1.7 Q-2.0 -1.7 -5.0 0.3 Z";
    lowerLipShadeD = "M-3.6 4.4 Q0 6.1 3.6 4.4 Q1.8 5.0 0 5.1 Q-1.8 5.0 -3.6 4.4 Z";
    showUpperTeeth = !toothless;
    upperTeethY = -2.0;
    showTongue = true;
    tongueCy = 4.0;
    tongueRx = 3.2;
    tongueRy = 1.8;
  } else if (shape === "F") {
    // Labiodental / tight rounded ("oo", "f", "v", "w")
    apertureD = "M-3.4 0.5 Q-1.6 -1.5 0 -1.5 Q1.6 -1.5 3.4 0.5 Q2.2 3.3 0 3.4 Q-2.2 3.3 -3.4 0.5 Z";
    upperLipCapD = "M-3.8 0.5 Q-1.6 -2.4 0 -2.0 Q1.6 -2.4 3.8 0.5 Q1.4 -1.3 0 -1.3 Q-1.4 -1.3 -3.8 0.5 Z";
    lowerLipShadeD = "M-2.8 3.2 Q0 4.6 2.8 3.2 Q1.4 3.6 0 3.7 Q-1.4 3.6 -2.8 3.2 Z";
    showUpperTeeth = false;
    showTongue = false;
  } else if (shape === "G") {
    // Upper teeth gently touching lower lip ("f", "v", soft "th")
    apertureD = "M-5.6 0.1 Q-2.4 -1.4 0 -1.1 Q2.4 -1.4 5.6 0.1 Q3.2 2.4 0 2.5 Q-3.2 2.4 -5.6 0.1 Z";
    upperLipCapD = "M-5.8 0.1 Q-2.4 -2.3 0 -1.6 Q2.4 -2.3 5.8 0.1 Q2.3 -1.2 0 -1.0 Q-2.3 -1.2 -5.8 0.1 Z";
    lowerLipShadeD = "M-4.6 2.2 Q0 3.8 4.6 2.2 Q2.2 2.7 0 2.8 Q-2.2 2.7 -4.6 2.2 Z";
    showUpperTeeth = !toothless;
    upperTeethY = -1.2;
  } else {
    // "H" — soft L / open-narrow consonant-vowel transition
    apertureD = "M-5.8 0.1 Q-2.4 -1.6 0 -1.2 Q2.4 -1.6 5.8 0.1 Q3.6 4.0 0 4.2 Q-3.6 4.0 -5.8 0.1 Z";
    upperLipCapD = "M-6.0 0.1 Q-2.4 -2.5 0 -1.8 Q2.4 -2.5 6.0 0.1 Q2.3 -1.4 0 -1.1 Q-2.3 -1.4 -6.0 0.1 Z";
    lowerLipShadeD = "M-4.5 3.8 Q0 5.5 4.5 3.8 Q2.2 4.3 0 4.4 Q-2.2 4.3 -4.5 3.8 Z";
    showUpperTeeth = !toothless;
    upperTeethY = -1.3;
    showTongue = true;
    tongueCy = 3.2;
    tongueRx = 3.8;
    tongueRy = 2.0;
  }

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <clipPath id={uid}>
          <path d={apertureD} />
        </clipPath>
      </defs>

      {/* Soft natural outer upper & lower lip cushions (seamlessly joined to aperture) */}
      <path d={upperLipCapD} fill={lipFill} fillOpacity={coldBlue ? "0.46" : "0.34"} />
      <path d={lowerLipShadeD} fill={lipFill} fillOpacity={coldBlue ? "0.42" : "0.30"} />

      {/* Warm dark oral cavity */}
      <path d={apertureD} fill="#2B1114" />

      {/* STRICTLY CLIPPED TEETH & TONGUE — PHYSICALLY IMPOSSIBLE TO ESCAPE THE LIPS! */}
      <g clipPath={`url(#${uid})`}>
        {showTongue && (
          <ellipse
            cx={tongueCx}
            cy={tongueCy}
            rx={tongueRx}
            ry={tongueRy}
            fill="#8A4446"
            fillOpacity="0.90"
          />
        )}
        {showUpperTeeth && (
          <rect
            x={-6.4}
            y={upperTeethY - 0.6}
            width={12.8}
            height={1.85}
            rx={0.6}
            fill="#F1EBE0"
          />
        )}
        {showLowerTeeth && (
          <rect
            x={-4.6}
            y={4.8}
            width={9.2}
            height={1.3}
            rx={0.5}
            fill="#E7DFD2"
            fillOpacity="0.82"
          />
        )}
      </g>

      {/* Single crisp lip aperture border */}
      <path
        d={apertureD}
        fill="none"
        stroke={lipColor}
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </g>
  );
};

let eyeClipCounter = 0;

/**
 * Soulful, anatomically consistent Bengali 2D animated eyes (`chokher moni`) & expressive eyebrows.
 * - Clipped strictly to the almond sclera aperture so iris/pupil sit naturally beneath the upper eyelid.
 * - Rich multi-layer iris (outer dark limbal ring + warm deep brown iris + crisp jet-black pupil +
 *   dual specular catchlights) — NEVER grey-dot zombie eyes!
 * - Subtle sclera top-lid shadow, sculpted upper eyelid crease, tapered lash line, and tear meniscus.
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
  /** Optional unique id suffix to prevent SVG clipPath ID collisions across simultaneous rigs */
  idPrefix?: string;
  /** Optional eye shape style for distinct character model sheets */
  eyeStyle?: "default" | "child_big" | "sharp" | "droopy_elderly" | "heavy_lid";
}> = ({
  leftX,
  rightX,
  y,
  expression: rawExpression = "neutral",
  blink = false,
  cataract = false,
  lookOffsetX = 0,
  lookOffsetY = 0,
  browColor = "#221C19",
  scale = 1,
  idPrefix,
  eyeStyle = "default",
}) => {
  const expression = normalizeExpression(rawExpression);
  const halfClosed = expression === "still_half_open" || expression === "weary";
  const tearful = expression === "weeping" || expression === "pleading";
  const isAngry = expression === "angry" || expression === "stern";
  const isSad =
    expression === "sad" || expression === "pleading" || expression === "weeping" || expression === "guilty";

  // Clamp look offsets so pupil NEVER drifts awkwardly into the ear/corner
  const gx = Math.max(-1.85, Math.min(1.85, lookOffsetX));
  const gy = Math.max(-1.1, Math.min(1.3, lookOffsetY));

  const uid =
    idPrefix ??
    `eye_${Math.round(leftX * 10)}_${Math.round(rightX * 10)}_${Math.round(y * 10)}_${++eyeClipCounter % 9999}`;

  const browLift = isSad ? -14 : isAngry ? 13 : expression === "gentle_smile" ? -4 : 0;

  const scleraPath = halfClosed
    ? "M-6.3 0.2 Q-1.5 -2.6 0 -2.6 Q1.5 -2.6 6.3 0.2 Q0 2.5 -6.3 0.2 Z"
    : eyeStyle === "child_big"
      ? "M-6.4 0.3 Q-2.2 -5.8 0 -5.8 Q2.2 -5.8 6.4 0.3 Q0 5.2 -6.4 0.3 Z"
      : eyeStyle === "sharp"
        ? "M-6.9 0.4 Q-1.8 -3.8 0.4 -3.8 Q2.8 -3.8 6.9 -0.4 Q0.4 3.2 -6.9 0.4 Z"
        : eyeStyle === "droopy_elderly"
          ? "M-6.3 0.5 Q-1.8 -3.5 0 -3.6 Q2.2 -3.5 6.3 0.8 Q0 3.4 -6.3 0.5 Z"
          : eyeStyle === "heavy_lid"
            ? "M-6.6 0.2 Q-2.0 -3.2 0 -3.2 Q2.0 -3.2 6.6 0.2 Q0 3.5 -6.6 0.2 Z"
            : isAngry
              ? "M-6.4 0.1 Q0 -3.4 6.4 0.1 Q0 3.3 -6.4 0.1 Z"
              : "M-6.5 0.1 Q-2.2 -4.7 0 -4.7 Q2.2 -4.7 6.5 0.1 Q0 3.9 -6.5 0.1 Z";

  const upperLashPath = halfClosed
    ? "M-6.6 0.1 Q0 -2.9 6.6 0.1"
    : eyeStyle === "child_big"
      ? "M-6.7 0.2 Q-2.2 -6.1 0 -6.1 Q2.2 -6.1 6.7 0.2"
      : eyeStyle === "sharp"
        ? "M-7.2 0.3 Q-1.8 -4.1 0.4 -4.1 Q3.0 -4.1 7.4 -0.6"
        : eyeStyle === "droopy_elderly"
          ? "M-6.5 0.4 Q-1.8 -3.8 0 -3.9 Q2.2 -3.8 6.5 0.7"
          : eyeStyle === "heavy_lid"
            ? "M-6.8 0.1 Q0 -3.5 6.8 0.1"
            : isAngry
              ? "M-6.7 0.0 Q0 -3.7 6.7 0.0"
              : "M-6.8 0.0 Q-2.2 -5.0 0 -5.0 Q2.2 -5.0 6.8 0.0";

  const renderEye = (ex: number, isLeft: boolean) => {
    const tilt = isLeft ? browLift : -browLift;
    const clipId = `${uid}_${isLeft ? "L" : "R"}`;
    const irisR = halfClosed ? 2.85 : eyeStyle === "child_big" ? 4.05 : 3.35;
    const pupilR = halfClosed ? 1.45 : eyeStyle === "child_big" ? 2.15 : 1.72;

    return (
      <g key={isLeft ? "L" : "R"} transform={`translate(${ex}, ${y}) scale(${scale})`}>
        {/* Sculpted tapered eyebrow */}
        <path
          d={
            eyeStyle === "child_big"
              ? isLeft
                ? "M-5.8 -8.8 Q-0.8 -10.8 5.2 -9.0"
                : "M-5.2 -9.0 Q0.8 -10.8 5.8 -8.8"
              : isLeft
                ? "M-7.2 -8.6 Q-1.0 -11.9 6.6 -9.0"
                : "M-6.6 -9.0 Q1.0 -11.9 7.2 -8.6"
          }
          stroke={browColor}
          strokeWidth={eyeStyle === "child_big" ? "1.35" : isAngry ? "2.35" : "1.85"}
          fill="none"
          strokeLinecap="round"
          transform={`rotate(${tilt}, 0, -9.8)`}
        />

        {blink ? (
          <g>
            <path d="M-5.8 -2.2 Q0 -3.6 5.8 -2.2" stroke="#6C4C3A" strokeOpacity="0.4" strokeWidth="1.0" fill="none" />
            <path d="M-6.4 0.3 Q0 3.0 6.4 0.3" stroke="#1E1815" strokeWidth="1.95" fill="none" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <defs>
              <clipPath id={clipId}>
                <path d={scleraPath} />
              </clipPath>
            </defs>

            {/* Soft upper eyelid skin crease */}
            <path
              d={
                halfClosed
                  ? "M-5.8 -3.8 Q0 -5.4 5.8 -3.8"
                  : eyeStyle === "child_big"
                    ? "M-5.4 -6.6 Q0 -8.0 5.4 -6.6"
                    : "M-6.0 -5.2 Q0 -7.2 6.0 -5.2"
              }
              stroke="#684836"
              strokeOpacity="0.44"
              strokeWidth="1.0"
              fill="none"
              strokeLinecap="round"
            />

            {/* Warm off-white sclera */}
            <path d={scleraPath} fill={cataract ? "#EAE8E2" : "#F7F4EE"} stroke="#261E1B" strokeWidth="1.05" />

            {/* CLIPPED IRIS + PUPIL (`chokher moni`) + UPPER LID SHADOW */}
            <g clipPath={`url(#${clipId})`}>
              <circle cx={gx} cy={gy - 0.15} r={irisR} fill="#1B120E" />
              <circle cx={gx} cy={gy - 0.15} r={irisR * 0.84} fill={cataract ? "#3D322D" : "#44281B"} />
              <path
                d={`M${gx - irisR * 0.52} ${gy + irisR * 0.25} Q${gx} ${gy + irisR * 0.72} ${gx + irisR * 0.52} ${gy + irisR * 0.25}`}
                stroke={cataract ? "#7E7872" : "#7D4D32"}
                strokeOpacity="0.58"
                strokeWidth="1.1"
                fill="none"
              />
              <circle cx={gx} cy={gy - 0.15} r={pupilR} fill="#090706" />
              {cataract && (
                <circle
                  cx={gx}
                  cy={gy - 0.15}
                  r={irisR * 0.76}
                  fill="none"
                  stroke="#B8C3CA"
                  strokeOpacity="0.28"
                  strokeWidth="0.95"
                />
              )}
              <path
                d="M-7.5 -6.5 L7.5 -6.5 L7.5 -1.8 Q0 -2.6 -7.5 -1.8 Z"
                fill="#1D1512"
                fillOpacity="0.20"
              />
              {!halfClosed && (
                <>
                  <circle
                    cx={gx - 1.1}
                    cy={gy - 1.25}
                    r={eyeStyle === "child_big" ? 1.22 : 0.92}
                    fill="#FFFFFF"
                    fillOpacity="0.94"
                  />
                  <circle cx={gx + 1.05} cy={gy + 0.95} r={0.44} fill="#FFF7EB" fillOpacity="0.60" />
                </>
              )}
              {halfClosed && (
                <circle cx={gx - 0.9} cy={gy - 0.5} r={0.58} fill="#FFFFFF" fillOpacity="0.55" />
              )}
            </g>

            {/* Tapered expressive upper lash line */}
            <path
              d={upperLashPath}
              stroke="#171210"
              strokeWidth={eyeStyle === "sharp" ? "2.35" : "2.05"}
              fill="none"
              strokeLinecap="round"
            />

            {/* Subtle lower eyelid margin */}
            <path
              d="M-5.2 2.4 Q0 4.0 5.2 2.4"
              stroke="#5A3F32"
              strokeOpacity="0.36"
              strokeWidth="0.9"
              fill="none"
              strokeLinecap="round"
            />

            {/* Glistening watery tear meniscus when weeping / pleading */}
            {tearful && (
              <path
                d="M-4.4 2.5 Q0 4.0 4.4 2.4"
                stroke="#E4F2FC"
                strokeWidth="1.45"
                strokeOpacity="0.88"
                fill="none"
                strokeLinecap="round"
              />
            )}
          </g>
        )}
      </g>
    );
  };

  return (
    <g>
      {renderEye(leftX, true)}
      {renderEye(rightX, false)}
    </g>
  );
};
