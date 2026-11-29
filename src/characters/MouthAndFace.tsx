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
 * Rhubarb-compatible phonetic mouth shapes anchored to (cx, cy).
 * Sculpted Bengali literary-illustration lips with natural upper bow, warm inner cavity,
 * soft lower-lip fullness, and clean coarticulation across all 9 visemes (A-H, X).
 */
export const PhoneticMouth: React.FC<{
  x: number;
  y: number;
  shape?: MouthShape;
  expression?: Expression;
  lipColor?: string;
  scale?: number;
}> = ({ x, y, shape = "X", expression: rawExpression = "neutral", lipColor = "#6E3F39", scale = 1 }) => {
  const expression = normalizeExpression(rawExpression);
  const isClosed = shape === "X" || shape === "A";

  if (isClosed) {
    const d =
      expression === "gentle_smile"
        ? "M-6.6 -0.5 Q-2.2 3.2 0 3.4 Q2.2 3.2 6.6 -0.5"
        : expression === "sad" || expression === "weeping" || expression === "pleading"
          ? "M-6.2 2.4 Q-2.2 -1.2 0 -1.4 Q2.2 -1.2 6.2 2.4"
          : expression === "stern" || expression === "angry"
            ? "M-7.0 0.8 Q0 -0.8 7.0 0.8"
            : expression === "still_half_open"
              ? "M-5.2 0.7 Q0 2.6 5.2 0.7"
              : "M-6.0 0.3 Q-2.0 1.4 0 1.4 Q2.0 1.4 6.0 0.3";
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        {/* Soft upper lip subtle bow */}
        <path
          d="M-5.2 -0.6 Q-2.2 -2.1 0 -1.3 Q2.2 -2.1 5.2 -0.6"
          stroke={lipColor}
          strokeOpacity="0.34"
          strokeWidth="1.25"
          fill="none"
          strokeLinecap="round"
        />
        {/* Primary lip line */}
        <path d={d} stroke={lipColor} strokeWidth="2.0" fill="none" strokeLinecap="round" />
        {/* Warm lower lip shadow */}
        <path
          d="M-3.6 3.5 Q0 4.9 3.6 3.5"
          stroke={lipColor}
          strokeOpacity="0.36"
          strokeWidth="1.25"
          fill="none"
          strokeLinecap="round"
        />
      </g>
    );
  }

  let rx = 5.4;
  let ry = 2.4;
  let teeth = false;
  let tongue = false;
  if (shape === "B") {
    rx = 6.1;
    ry = 2.0;
    teeth = true;
  } else if (shape === "C") {
    rx = 6.5;
    ry = 3.9;
    teeth = true;
    tongue = true;
  } else if (shape === "D") {
    rx = 6.9;
    ry = 5.2;
    teeth = true;
    tongue = true;
  } else if (shape === "E") {
    rx = 5.0;
    ry = 4.3;
    tongue = true;
  } else if (shape === "F") {
    rx = 3.3;
    ry = 3.2;
  } else if (shape === "G") {
    rx = 6.0;
    ry = 2.3;
    teeth = true;
  } else if (shape === "H") {
    rx = 6.1;
    ry = 4.0;
    tongue = true;
  }

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Dark warm mouth interior */}
      <ellipse cx={0} cy={0.9} rx={rx} ry={ry} fill="#36181A" stroke={lipColor} strokeWidth="1.55" />
      {/* Subtle tongue tint inside open vowels */}
      {tongue && (
        <ellipse cx={0} cy={ry * 0.65} rx={rx * 0.62} ry={ry * 0.36} fill="#8C4948" fillOpacity="0.82" />
      )}
      {/* Upper teeth hint */}
      {teeth && (
        <path
          d={`M${-rx + 1.6} ${-ry + 1.4} Q0 ${-ry + 2.2} ${rx - 1.6} ${-ry + 1.4}`}
          stroke="#F2ECE2"
          strokeWidth="1.65"
          fill="none"
          strokeLinecap="round"
        />
      )}
      {/* Lower lip highlight */}
      <path
        d={`M${-rx * 0.62} ${ry + 1.7} Q0 ${ry + 2.7} ${rx * 0.62} ${ry + 1.7}`}
        stroke={lipColor}
        strokeOpacity="0.34"
        strokeWidth="1.15"
        fill="none"
        strokeLinecap="round"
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
}) => {
  const expression = normalizeExpression(rawExpression);
  const halfClosed = expression === "still_half_open" || expression === "weary";
  const tearful = expression === "weeping" || expression === "pleading";
  const isAngry = expression === "angry" || expression === "stern";
  const isSad = expression === "sad" || expression === "pleading" || expression === "weeping" || expression === "guilty";

  // Clamp look offsets so pupil NEVER drifts awkwardly into the ear/corner
  const gx = Math.max(-1.85, Math.min(1.85, lookOffsetX));
  const gy = Math.max(-1.1, Math.min(1.3, lookOffsetY));

  const uid = idPrefix ?? `eye_${Math.round(leftX * 10)}_${Math.round(rightX * 10)}_${Math.round(y * 10)}_${++eyeClipCounter % 9999}`;

  const browLift = isSad ? -14 : isAngry ? 12 : expression === "gentle_smile" ? -4 : 0;

  const scleraPath = halfClosed
    ? "M-6.3 0.2 Q-1.5 -2.6 0 -2.6 Q1.5 -2.6 6.3 0.2 Q0 2.5 -6.3 0.2 Z"
    : isAngry
      ? "M-6.4 0.1 Q0 -3.4 6.4 0.1 Q0 3.3 -6.4 0.1 Z"
      : "M-6.5 0.1 Q-2.2 -4.7 0 -4.7 Q2.2 -4.7 6.5 0.1 Q0 3.9 -6.5 0.1 Z";

  const upperLashPath = halfClosed
    ? "M-6.6 0.1 Q0 -2.9 6.6 0.1"
    : isAngry
      ? "M-6.7 0.0 Q0 -3.7 6.7 0.0"
      : "M-6.8 0.0 Q-2.2 -5.0 0 -5.0 Q2.2 -5.0 6.8 0.0";

  const renderEye = (ex: number, isLeft: boolean) => {
    const tilt = isLeft ? browLift : -browLift;
    const clipId = `${uid}_${isLeft ? "L" : "R"}`;
    const irisR = halfClosed ? 2.85 : 3.35;
    const pupilR = halfClosed ? 1.45 : 1.72;

    return (
      <g key={isLeft ? "L" : "R"} transform={`translate(${ex}, ${y}) scale(${scale})`}>
        {/* Sculpted tapered eyebrow */}
        <path
          d={
            isLeft
              ? "M-7.2 -8.6 Q-1.0 -11.9 6.6 -9.0"
              : "M-6.6 -9.0 Q1.0 -11.9 7.2 -8.6"
          }
          stroke={browColor}
          strokeWidth={isAngry ? "2.2" : "1.85"}
          fill="none"
          strokeLinecap="round"
          transform={`rotate(${tilt}, 0, -9.8)`}
        />

        {blink ? (
          <g>
            {/* Soft closed upper lid fold */}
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
              d={halfClosed ? "M-5.8 -3.8 Q0 -5.4 5.8 -3.8" : "M-6.0 -5.2 Q0 -7.2 6.0 -5.2"}
              stroke="#684836"
              strokeOpacity="0.46"
              strokeWidth="1.0"
              fill="none"
              strokeLinecap="round"
            />

            {/* Warm off-white sclera */}
            <path d={scleraPath} fill={cataract ? "#EAE8E2" : "#F7F4EE"} stroke="#261E1B" strokeWidth="1.05" />

            {/* CLIPPED IRIS + PUPIL (`chokher moni`) + UPPER LID SHADOW */}
            <g clipPath={`url(#${clipId})`}>
              {/* Outer dark limbal ring */}
              <circle cx={gx} cy={gy - 0.15} r={irisR} fill="#1B120E" />
              {/* Warm deep espresso-brown Bengali iris */}
              <circle cx={gx} cy={gy - 0.15} r={irisR * 0.84} fill={cataract ? "#3D322D" : "#44281B"} />
              {/* Subtle warm lower iris bounce crescent */}
              <path
                d={`M${gx - irisR * 0.52} ${gy + irisR * 0.25} Q${gx} ${gy + irisR * 0.72} ${gx + irisR * 0.52} ${gy + irisR * 0.25}`}
                stroke={cataract ? "#7E7872" : "#7D4D32"}
                strokeOpacity="0.58"
                strokeWidth="1.1"
                fill="none"
              />
              {/* Crisp jet-black pupil — ALWAYS dark, soulful & legible */}
              <circle cx={gx} cy={gy - 0.15} r={pupilR} fill="#090706" />
              {/* Ultra-subtle cataract rim sheen ONLY at outer iris edge (never hides pupil!) */}
              {cataract && (
                <circle
                  cx={gx}
                  cy={gy - 0.15}
                  r={irisR * 0.76}
                  fill="none"
                  stroke="#B8C3CA"
                  strokeOpacity="0.26"
                  strokeWidth="0.95"
                />
              )}
              {/* Soft shadow cast by upper eyelid across top of sclera & iris */}
              <path
                d="M-7.5 -5.5 L7.5 -5.5 L7.5 -1.8 Q0 -2.6 -7.5 -1.8 Z"
                fill="#1D1512"
                fillOpacity="0.22"
              />
              {/* Primary crisp specular catchlight */}
              {!halfClosed && (
                <>
                  <circle cx={gx - 1.1} cy={gy - 1.25} r={0.92} fill="#FFFFFF" fillOpacity="0.92" />
                  <circle cx={gx + 1.05} cy={gy + 0.95} r={0.42} fill="#FFF7EB" fillOpacity="0.58" />
                </>
              )}
              {halfClosed && (
                <circle cx={gx - 0.9} cy={gy - 0.5} r={0.58} fill="#FFFFFF" fillOpacity="0.55" />
              )}
            </g>

            {/* Tapered expressive upper lash line */}
            <path d={upperLashPath} stroke="#171210" strokeWidth="2.1" fill="none" strokeLinecap="round" />

            {/* Subtle lower eyelid margin */}
            <path
              d="M-5.2 2.4 Q0 4.0 5.2 2.4"
              stroke="#5A3F32"
              strokeOpacity="0.38"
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
