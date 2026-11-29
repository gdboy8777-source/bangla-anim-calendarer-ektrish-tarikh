import React from "react";
import { ExpressiveEyes, Expression, MouthShape, PhoneticMouth } from "./MouthAndFace";

type BaseProps = {
  x: number;
  y: number;
  scale?: number;
  facing?: "right" | "left";
  expression?: Expression;
  mouthShape?: MouthShape;
  blink?: boolean;
  breathOffset?: number;
  walkPhase?: number;
  showContactShadow?: boolean;
};

/**
 * Character Rig: Child / Grandson Boy (7yo Rasel, 11yo Kamal, 4yo Grandson Nati)
 * Strict 2-arm anatomical ownership + walking legs + seated option.
 */
export const ChildBoyRig: React.FC<
  BaseProps & {
    shirtColor?: string;
    shortsColor?: string;
    posture?: "standing" | "sitting" | "pointing";
  }
> = ({
  x,
  y,
  scale = 1,
  facing = "right",
  expression = "neutral",
  mouthShape = "X",
  blink = false,
  breathOffset = 0,
  walkPhase = 0,
  shirtColor = "#7E93A6",
  shortsColor = "#4B5056",
  posture = "standing",
  showContactShadow = true,
}) => {
  const flipX = facing === "left" ? -1 : 1;
  const skinBase = "#C99B7B";
  const skinShadow = "#A4785B";
  const stride = walkPhase !== 0 ? Math.sin(walkPhase) : 0;
  const bob = walkPhase !== 0 ? Math.abs(Math.cos(walkPhase)) * 3 : 0;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
      {showContactShadow && <ellipse cx={0} cy={2} rx={28} ry={7} fill="#12161B" fillOpacity="0.28" />}
      <g transform={`translate(0, ${-bob})`}>
        {posture === "sitting" ? (
          <g>
            <path d="M-20 -18 L18 -18 L24 -4 L-22 -4 Z" fill={shortsColor} stroke="#231F1D" strokeWidth="1.6" />
            <ellipse cx={22} cy={-4} rx={8} ry={4} fill={skinBase} stroke="#231F1D" strokeWidth="1.2" />
            <path d="M-18 -18 L-16 -74 L16 -74 L18 -18 Z" fill={shirtColor} stroke="#231F1D" strokeWidth="1.8" />
            <path d="M12 -66 Q24 -48 16 -28" stroke={skinBase} strokeWidth="6.5" strokeLinecap="round" fill="none" />
          </g>
        ) : (
          <g>
            {/* Legs */}
            <path d={`M-9 -48 L${-11 - stride * 9} -4`} stroke={skinShadow} strokeWidth="8.5" strokeLinecap="round" />
            <path d={`M9 -48 L${11 + stride * 9} -4`} stroke={skinBase} strokeWidth="8.5" strokeLinecap="round" />
            {/* Shorts */}
            <path d="M-16 -64 L16 -64 L18 -34 L4 -34 L0 -46 L-4 -34 L-18 -34 Z" fill={shortsColor} stroke="#231F1D" strokeWidth="1.7" />
            {/* Shirt */}
            <path d="M-18 -64 L-16 -120 C-10 -128, 10 -128, 16 -120 L18 -64 Z" fill={shirtColor} stroke="#231F1D" strokeWidth="1.8" />
            {/* Arms (strict 2-arm ownership) */}
            <path
              d={`M-16 -116 C${-24 - stride * 4} -96, ${-22 - stride * 4} -78, -14 -72`}
              stroke={skinShadow}
              strokeWidth="6.8"
              strokeLinecap="round"
              fill="none"
            />
            {posture === "pointing" ? (
              <path
                d="M15 -114 Q32 -128 48 -144"
                stroke={skinBase}
                strokeWidth="6.8"
                strokeLinecap="round"
                fill="none"
              />
            ) : (
              <path
                d={`M16 -116 C${24 + stride * 4} -96, ${22 + stride * 4} -78, 14 -72`}
                stroke={skinBase}
                strokeWidth="6.8"
                strokeLinecap="round"
                fill="none"
              />
            )}
          </g>
        )}

        {/* Head */}
        <g transform={`translate(0, ${(posture === "sitting" ? -96 : -144) + breathOffset})`}>
          <rect x={-5} y={10} width={10} height={12} rx={4} fill={skinShadow} />
          <ellipse cx={0} cy={-2} rx={16.5} ry={18.5} fill={skinBase} stroke="#231F1D" strokeWidth="1.8" />
          <path d="M-17 -5 C-17 -23, 15 -24, 17 -6 C10 -14, -7 -14, -15 -5 Z" fill="#1A1716" />
          <ExpressiveEyes leftX={-4} rightX={8} y={-2} expression={expression} blink={blink} scale={0.78} />
          <PhoneticMouth x={2.5} y={10} shape={mouthShape} expression={expression} scale={0.72} />
        </g>
      </g>
    </g>
  );
};

/**
 * Character Rig: Village Supporting Adult (Imam Saheb, Clerk, Shopkeeper, Fishmonger, Neighbor Auntie, Villager)
 */
export const SupportingAdultRig: React.FC<
  BaseProps & {
    role: "imam" | "clerk" | "shopkeeper" | "auntie" | "villager";
    outfitColor?: string;
    holdingPaper?: boolean;
  }
> = ({
  x,
  y,
  scale = 1,
  facing = "right",
  role,
  outfitColor,
  holdingPaper = false,
  expression = "neutral",
  mouthShape = "X",
  blink = false,
  breathOffset = 0,
  walkPhase = 0,
  showContactShadow = true,
}) => {
  const flipX = facing === "left" ? -1 : 1;
  const skinBase = role === "auntie" ? "#C59474" : "#BA8B6B";
  const skinShadow = "#946A4F";
  const stride = walkPhase !== 0 ? Math.sin(walkPhase) : 0;
  const bob = walkPhase !== 0 ? Math.abs(Math.cos(walkPhase)) * 4 : 0;

  const mainCol =
    outfitColor ??
    (role === "imam"
      ? "#E2DED6"
      : role === "clerk"
        ? "#84909B"
        : role === "shopkeeper"
          ? "#6E7B6A"
          : role === "auntie"
            ? "#6D6270"
            : "#5E6970");

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
      {showContactShadow && <ellipse cx={0} cy={2} rx={42} ry={9.5} fill="#12161B" fillOpacity="0.3" />}
      <g transform={`translate(0, ${-bob})`}>
        {role === "auntie" ? (
          <g>
            <path d="M-28 -10 L-22 -140 L22 -140 L28 -10 C10 -3, -10 -3, -28 -10 Z" fill={mainCol} stroke="#231F1D" strokeWidth="1.9" />
            <path d="M-23 -140 L-22 -210 C-12 -224, 12 -224, 22 -210 L23 -140 Z" fill={mainCol} stroke="#231F1D" strokeWidth="1.8" />
            <path d="M-22 -212 C-4 -192, 12 -164, 24 -134 L8 -132 C-6 -162, -20 -188, -26 -202 Z" fill={mainCol} stroke="#231F1D" strokeWidth="1.6" />
          </g>
        ) : (
          <g>
            {/* Lungi / pajama lower garment */}
            <path
              d={`M${-24 - stride * 5} -8 L-21 -128 L21 -128 L${24 + stride * 5} -8 Z`}
              fill={role === "imam" ? "#D6D2C9" : "#444C54"}
              stroke="#1E2125"
              strokeWidth="1.9"
            />
            {/* Panjabi / shirt */}
            <path
              d="M-28 -124 L-26 -212 C-14 -226, 14 -226, 26 -212 L28 -124 Z"
              fill={mainCol}
              stroke="#1E2125"
              strokeWidth="1.9"
            />
          </g>
        )}

        {/* Arms */}
        <path
          d={`M-24 -206 C${-34 - stride * 4} -180, -30 -154, -18 -144`}
          stroke={mainCol}
          strokeWidth="11"
          strokeLinecap="round"
          fill="none"
        />
        {holdingPaper ? (
          <g>
            <path d="M22 -204 Q38 -176 46 -170" stroke={mainCol} strokeWidth="11" strokeLinecap="round" fill="none" />
            <rect x={42} y={-194} width={28} height={36} rx={2} fill="#EFE9D8" stroke="#3A352E" strokeWidth="1.5" />
            <line x1={47} y1={-184} x2={65} y2={-184} stroke="#6B6255" strokeWidth="1.4" />
            <line x1={47} y1={-176} x2={64} y2={-176} stroke="#6B6255" strokeWidth="1.4" />
            <line x1={47} y1={-168} x2={62} y2={-168} stroke="#6B6255" strokeWidth="1.4" />
          </g>
        ) : (
          <path
            d={`M24 -206 C${34 + stride * 4} -180, 30 -154, 18 -144`}
            stroke={mainCol}
            strokeWidth="11"
            strokeLinecap="round"
            fill="none"
          />
        )}

        {/* Head */}
        <g transform={`translate(0, ${-248 + breathOffset})`}>
          <rect x={-7} y={13} width={14} height={15} rx={5} fill={skinShadow} />
          <path
            d="M-18 -7 C-19 -26, 17 -27, 19 -6 C20 12, 11 23, 0 23 C-12 23, -18 12, -18 -7 Z"
            fill={skinBase}
            stroke="#221E1C"
            strokeWidth="1.9"
          />
          {role === "imam" ? (
            <g>
              {/* White prayer cap (tupi) & dignified white beard */}
              <path d="M-18 -10 C-17 -29, 17 -29, 18 -10 Z" fill="#EAE6DC" stroke="#221E1C" strokeWidth="1.7" />
              <path d="M-15 8 C-14 26, 0 34, 14 25 C17 18, 17 10, 15 8 C8 16, -6 16, -15 8 Z" fill="#D5D2CB" stroke="#221E1C" strokeWidth="1.4" />
            </g>
          ) : role === "auntie" ? (
            <path d="M-21 -6 C-21 -30, 19 -31, 21 -6 L24 22 L-24 22 Z" fill={mainCol} fillOpacity="0.32" stroke="#221E1C" strokeWidth="1.5" />
          ) : (
            <path d="M-19 -7 C-19 -27, 16 -28, 19 -8 C10 -16, -6 -16, -15 -7 Z" fill="#1F1C1A" />
          )}
          <ExpressiveEyes leftX={-4} rightX={9} y={-3} expression={expression} blink={blink} scale={0.8} />
          <PhoneticMouth x={3} y={13} shape={mouthShape} expression={expression} scale={0.78} />
        </g>
      </g>
    </g>
  );
};
