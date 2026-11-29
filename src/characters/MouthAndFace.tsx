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
 * Natural literary illustration lip curves — subtle upper/lower lip tone without harsh blocks.
 */
export const PhoneticMouth: React.FC<{
  x: number;
  y: number;
  shape?: MouthShape;
  expression?: Expression;
  lipColor?: string;
  scale?: number;
}> = ({ x, y, shape = "X", expression: rawExpression = "neutral", lipColor = "#6F4039", scale = 1 }) => {
  const expression = normalizeExpression(rawExpression);
  const isClosed = shape === "X" || shape === "A";

  if (isClosed) {
    const d =
      expression === "gentle_smile"
        ? "M-6.5 -0.4 Q0 4.4 6.5 -0.4"
        : expression === "sad" || expression === "weeping" || expression === "pleading"
          ? "M-6 2.2 Q0 -1.3 6 2.2"
          : expression === "stern" || expression === "angry"
            ? "M-6.8 0.6 Q0 -0.4 6.8 0.6"
            : expression === "still_half_open"
              ? "M-5 0.6 Q0 2.5 5 0.6"
              : "M-5.8 0.3 Q0 1.4 5.8 0.3";
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        <path d={d} stroke={lipColor} strokeWidth="2" fill="none" strokeLinecap="round" />
        {/* Soft lower lip shadow */}
        <path d="M-3.5 3.6 Q0 4.8 3.5 3.6" stroke={lipColor} strokeOpacity="0.32" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      </g>
    );
  }

  let rx = 5.4;
  let ry = 2.4;
  let teeth = false;
  if (shape === "B") {
    rx = 6.0;
    ry = 2.0;
    teeth = true;
  } else if (shape === "C") {
    rx = 6.4;
    ry = 3.8;
    teeth = true;
  } else if (shape === "D") {
    rx = 6.8;
    ry = 5.2;
    teeth = true;
  } else if (shape === "E") {
    rx = 4.8;
    ry = 4.3;
  } else if (shape === "F") {
    rx = 3.2;
    ry = 3.1;
  } else if (shape === "G") {
    rx = 6.0;
    ry = 2.2;
    teeth = true;
  } else if (shape === "H") {
    rx = 6.0;
    ry = 3.9;
  }

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={0.8} rx={rx} ry={ry} fill="#3C1E1E" stroke={lipColor} strokeWidth="1.5" />
      {teeth && (
        <path
          d={`M${-rx + 1.8} ${-ry + 1.5} Q0 ${-ry + 2.2} ${rx - 1.8} ${-ry + 1.5}`}
          stroke="#EFE9DF"
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
        />
      )}
    </g>
  );
};

/**
 * Hand-drawn expressive Bengali eyes & gracefully arched eyebrows.
 * Softer almond curves, upper eyelid fold line, optional subtle cataract tint & tear glint.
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
}> = ({
  leftX,
  rightX,
  y,
  expression: rawExpression = "neutral",
  blink = false,
  cataract = false,
  lookOffsetX = 0,
  lookOffsetY = 0,
  browColor = "#241E1B",
  scale = 1,
}) => {
  const expression = normalizeExpression(rawExpression);
  const halfClosed = expression === "still_half_open" || expression === "weary";
  const tearful = expression === "weeping" || expression === "pleading";

  const browLift =
    expression === "sad" || expression === "pleading" || expression === "weeping" || expression === "guilty"
      ? -13
      : expression === "angry" || expression === "stern"
        ? 11
        : 0;

  const renderEye = (ex: number, isLeft: boolean) => {
    const tilt = isLeft ? browLift : -browLift;
    return (
      <g key={isLeft ? "L" : "R"} transform={`translate(${ex}, ${y}) scale(${scale})`}>
        {/* Natural arched eyebrow */}
        <path
          d={isLeft ? "M-6.5 -8.5 Q-0.5 -11.5 6.2 -8.8" : "M-6.2 -8.8 Q0.5 -11.5 6.5 -8.5"}
          stroke={browColor}
          strokeWidth="1.9"
          fill="none"
          strokeLinecap="round"
          transform={`rotate(${tilt}, 0, -9.5)`}
        />
        {blink ? (
          <path d="M-5.8 0 Q0 2.6 5.8 0" stroke="#221C19" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        ) : (
          <g>
            {/* Subtle upper eyelid crease */}
            <path
              d="M-5.5 -4.4 Q0 -6.4 5.5 -4.4"
              stroke="#6E4E3B"
              strokeOpacity="0.45"
              strokeWidth="1"
              fill="none"
            />
            {/* Sclera */}
            <path
              d={
                halfClosed
                  ? "M-5.8 0 Q0 -2.3 5.8 0 Q0 2.2 -5.8 0 Z"
                  : "M-6.0 0 Q0 -4.2 6.0 0 Q0 3.7 -6.0 0 Z"
              }
              fill={cataract ? "#DBDCD7" : "#F5F1EB"}
              stroke="#241D1A"
              strokeWidth="1.2"
            />
            {/* Warm dark Bengali iris & pupil */}
            <circle
              cx={lookOffsetX}
              cy={lookOffsetY}
              r={halfClosed ? 1.9 : 2.65}
              fill={cataract ? "#62696E" : "#221915"}
            />
            {cataract && (
              <circle cx={lookOffsetX} cy={lookOffsetY} r={1.55} fill="#B0BAC0" fillOpacity="0.6" />
            )}
            {!halfClosed && (
              <circle cx={lookOffsetX - 0.85} cy={lookOffsetY - 0.85} r={0.8} fill="#FFFFFF" fillOpacity="0.78" />
            )}
            {/* Soft upper lash line */}
            <path
              d={halfClosed ? "M-6.1 -0.3 Q0 -2.6 6.1 -0.3" : "M-6.4 -0.2 Q0 -4.5 6.4 -0.2"}
              stroke="#1C1714"
              strokeWidth="1.85"
              fill="none"
              strokeLinecap="round"
            />
            {tearful && (
              <path
                d="M-3.8 3.2 Q0 4.2 3.8 3.0"
                stroke="#DCE9F2"
                strokeWidth="1.35"
                strokeOpacity="0.84"
                fill="none"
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
