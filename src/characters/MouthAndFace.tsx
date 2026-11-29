import React from "react";

export type MouthShape = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "X";

export type Expression =
  | "neutral"
  | "sad"
  | "weary"
  | "gentle_smile"
  | "stern"
  | "angry"
  | "pleading"
  | "guilty"
  | "weeping"
  | "still_half_open";

/**
 * Rhubarb-compatible phonetic mouth shapes anchored to (cx, cy).
 * Restrained literary acting — readable rhythm without cartoon flapping.
 */
export const PhoneticMouth: React.FC<{
  x: number;
  y: number;
  shape?: MouthShape;
  expression?: Expression;
  lipColor?: string;
  scale?: number;
}> = ({ x, y, shape = "X", expression = "neutral", lipColor = "#6F3E37", scale = 1 }) => {
  const isClosed = shape === "X" || shape === "A";

  if (isClosed) {
    const d =
      expression === "gentle_smile"
        ? "M-7 -0.5 Q0 4.5 7 -0.5"
        : expression === "sad" || expression === "weeping" || expression === "pleading"
          ? "M-6.5 2 Q0 -1.5 6.5 2"
          : expression === "stern" || expression === "angry"
            ? "M-7 0.5 L7 0.5"
            : expression === "still_half_open"
              ? "M-5.5 0.5 Q0 2.8 5.5 0.5"
              : "M-6 0.2 Q0 1.4 6 0.2";
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        <path d={d} stroke={lipColor} strokeWidth="2.1" fill="none" strokeLinecap="round" />
      </g>
    );
  }

  let rx = 5.5;
  let ry = 2.6;
  let teeth = false;
  if (shape === "B") {
    rx = 6.2;
    ry = 2.0;
    teeth = true;
  } else if (shape === "C") {
    rx = 6.8;
    ry = 4.0;
    teeth = true;
  } else if (shape === "D") {
    rx = 7.2;
    ry = 5.6;
    teeth = true;
  } else if (shape === "E") {
    rx = 5.0;
    ry = 4.6;
  } else if (shape === "F") {
    rx = 3.4;
    ry = 3.4;
  } else if (shape === "G") {
    rx = 6.2;
    ry = 2.3;
    teeth = true;
  } else if (shape === "H") {
    rx = 6.4;
    ry = 4.2;
  }

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={0.8} rx={rx} ry={ry} fill="#3B1E1D" stroke={lipColor} strokeWidth="1.6" />
      {teeth && (
        <path
          d={`M${-rx + 1.8} ${-ry + 1.6} Q0 ${-ry + 2.4} ${rx - 1.8} ${-ry + 1.6}`}
          stroke="#ECE6DC"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
        />
      )}
    </g>
  );
};

/**
 * Expressive Bengali eyes & eyebrows (natural almond shape, optional cataract haze, blink, subtle tear glint).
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
  expression = "neutral",
  blink = false,
  cataract = false,
  lookOffsetX = 0,
  lookOffsetY = 0,
  browColor = "#241E1B",
  scale = 1,
}) => {
  const halfClosed = expression === "still_half_open" || expression === "weary";
  const tearful = expression === "weeping" || expression === "pleading";

  const browTiltLeft =
    expression === "sad" || expression === "pleading" || expression === "weeping" || expression === "guilty"
      ? -12
      : expression === "angry" || expression === "stern"
        ? 14
        : 0;
  const browTiltRight = -browTiltLeft;

  const renderEye = (ex: number, tilt: number, side: "L" | "R") => (
    <g key={side} transform={`translate(${ex}, ${y}) scale(${scale})`}>
      {/* Eyebrow */}
      <path
        d="M-7.5 -9.5 Q0 -12.2 7.5 -9.2"
        stroke={browColor}
        strokeWidth="2.1"
        fill="none"
        strokeLinecap="round"
        transform={`rotate(${tilt}, 0, -10)`}
      />
      {blink ? (
        <path d="M-6 0 Q0 2.6 6 0" stroke="#221C19" strokeWidth="1.9" fill="none" strokeLinecap="round" />
      ) : (
        <g>
          {/* Sclera */}
          <path
            d={
              halfClosed
                ? "M-6.2 0 Q0 -2.4 6.2 0 Q0 2.6 -6.2 0 Z"
                : "M-6.5 0 Q0 -4.6 6.5 0 Q0 4.2 -6.5 0 Z"
            }
            fill={cataract ? "#DDDCD6" : "#F3EFE8"}
            stroke="#221C19"
            strokeWidth="1.4"
          />
          {/* Iris & pupil */}
          <circle
            cx={lookOffsetX}
            cy={lookOffsetY}
            r={halfClosed ? 2.1 : 2.8}
            fill={cataract ? "#5E6468" : "#221A16"}
          />
          {cataract && (
            <circle cx={lookOffsetX} cy={lookOffsetY} r={1.6} fill="#A9B3B8" fillOpacity="0.62" />
          )}
          {!halfClosed && (
            <circle cx={lookOffsetX - 0.9} cy={lookOffsetY - 0.9} r={0.85} fill="#FFFFFF" fillOpacity="0.72" />
          )}
          {/* Upper lash accent */}
          <path
            d={halfClosed ? "M-6.5 -0.4 Q0 -2.6 6.5 -0.4" : "M-6.8 -0.3 Q0 -4.9 6.8 -0.3"}
            stroke="#1C1714"
            strokeWidth="1.8"
            fill="none"
            strokeLinecap="round"
          />
          {/* Subtle tear waterline (never cartoonish giant tears) */}
          {tearful && (
            <path
              d="M-4 3.4 Q0 4.4 4.2 3.1"
              stroke="#DCE9F0"
              strokeWidth="1.4"
              strokeOpacity="0.82"
              fill="none"
            />
          )}
        </g>
      )}
    </g>
  );

  return (
    <g>
      {renderEye(leftX, browTiltLeft, "L")}
      {renderEye(rightX, browTiltRight, "R")}
    </g>
  );
};
