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
  frame?: number;
  breathOffset?: number;
  walkPhase?: number;
  showContactShadow?: boolean;
  idPrefix?: string;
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
  frame,
  breathOffset = 0,
  walkPhase = 0,
  shirtColor = "#7E93A6",
  shortsColor = "#4B5056",
  posture = "standing",
  showContactShadow = true,
  idPrefix,
}) => {
  const flipX = facing === "left" ? -1 : 1;
  const effBlink = blink || (frame !== undefined ? (frame + 17) % 108 >= 105 : false);
  const effBreath = breathOffset !== 0 ? breathOffset : frame !== undefined ? Math.sin((frame + 9) * 0.085) * 1.7 : 0;
  const eyePrefix = idPrefix || `childEye_${Math.round(x)}_${Math.round(y)}`;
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
        <g transform={`translate(0, ${(posture === "sitting" ? -96 : -144) + effBreath})`}>
          <rect x={-5} y={10} width={10} height={12} rx={4} fill={skinShadow} />
          <ellipse cx={0} cy={-2} rx={16.5} ry={18.5} fill={skinBase} stroke="#231F1D" strokeWidth="1.8" />
          <path d="M-17 -5 C-17 -23, 15 -24, 17 -6 C10 -14, -7 -14, -15 -5 Z" fill="#1A1716" />
          <ExpressiveEyes leftX={-4} rightX={8} y={-2} expression={expression} blink={effBlink} scale={0.84} eyeStyle="child_big" idPrefix={eyePrefix} />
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
  frame,
  breathOffset = 0,
  walkPhase = 0,
  showContactShadow = true,
  idPrefix,
}) => {
  const flipX = facing === "left" ? -1 : 1;
  const effBlink = blink || (frame !== undefined ? (frame + Math.round(x) % 53) % 128 >= 124 : false);
  const effBreath = breathOffset !== 0 ? breathOffset : frame !== undefined ? Math.sin((frame + Math.round(x) * 0.1) * 0.068) * 1.8 : 0;
  const eyePrefix = idPrefix || `supEye_${role}_${Math.round(x)}_${Math.round(y)}`;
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
            {/* Lungi (checkered Bangladeshi weave) / pajama lower garment */}
            <path
              d={`M${-24 - stride * 5} -8 L-21 -128 L21 -128 L${24 + stride * 5} -8 Z`}
              fill={role === "imam" ? "#D6D2C9" : role === "clerk" ? "#3E4752" : "url(#lungiCheckTex)"}
              stroke="#1E2125"
              strokeWidth="1.9"
            />
            {/* Sandals/feet grounded */}
            <ellipse cx={-10 - stride * 4} cy={-4} rx={10} ry={4.2} fill="#46362A" stroke="#1E1814" strokeWidth="1.3" />
            <ellipse cx={10 + stride * 4} cy={-4} rx={10} ry={4.2} fill="#46362A" stroke="#1E1814" strokeWidth="1.3" />
            {/* Panjabi / shirt with placket & shoulder shading */}
            <path
              d="M-28 -124 L-26 -212 C-14 -226, 14 -226, 26 -212 L28 -124 Z"
              fill={mainCol}
              stroke="#1E2125"
              strokeWidth="1.9"
            />
            <path d="M-9 -222 L0 -208 L9 -222 M0 -208 L0 -158" stroke="#2D3034" strokeOpacity="0.48" strokeWidth="1.5" fill="none" />
          </g>
        )}

        {/* Shaded arms & hands (strict 2-arm ownership) */}
        <path
          d={`M-24 -208 C${-35 - stride * 4} -182, -33 -154, -22 -140 L-13 -144 C-22 -158, -23 -180, -16 -202 Z`}
          fill={mainCol}
          stroke="#1E2125"
          strokeWidth="1.7"
        />
        <ellipse cx={-17} cy={-139} rx={5.5} ry={4.8} fill={skinShadow} stroke="#221E1C" strokeWidth="1.3" />
        {holdingPaper ? (
          <g>
            <path
              d="M22 -208 C35 -186, 44 -176, 52 -172 L46 -162 C36 -168, 26 -180, 16 -198 Z"
              fill={mainCol}
              stroke="#1E2125"
              strokeWidth="1.7"
            />
            <ellipse cx={50} cy={-168} rx={5.8} ry={4.8} fill={skinBase} stroke="#221E1C" strokeWidth="1.3" />
            <rect x={44} y={-196} width={30} height={38} rx={2} fill="#EFE9D8" stroke="#3A352E" strokeWidth="1.5" />
            <line x1={49} y1={-186} x2={69} y2={-186} stroke="#6B6255" strokeWidth="1.4" />
            <line x1={49} y1={-178} x2={68} y2={-178} stroke="#6B6255" strokeWidth="1.4" />
            <line x1={49} y1={-170} x2={65} y2={-170} stroke="#6B6255" strokeWidth="1.4" />
          </g>
        ) : (
          <g>
            <path
              d={`M24 -208 C${35 + stride * 4} -182, 33 -154, 22 -140 L13 -144 C22 -158, 23 -180, 16 -202 Z`}
              fill={mainCol}
              stroke="#1E2125"
              strokeWidth="1.7"
            />
            <ellipse cx={17} cy={-139} rx={5.5} ry={4.8} fill={skinBase} stroke="#221E1C" strokeWidth="1.3" />
          </g>
        )}

        {/* Head with directional eye gaze */}
        <g transform={`translate(0, ${-248 + effBreath})`}>
          <rect x={-7} y={13} width={14} height={15} rx={5} fill={skinShadow} />
          <path
            d="M-18 -7 C-19 -26, 17 -27, 19 -6 C20 12, 11 23, 0 23 C-12 23, -18 12, -18 -7 Z"
            fill={skinBase}
            stroke="#221E1C"
            strokeWidth="1.9"
          />
          {role === "imam" ? (
            <g>
              <path d="M-18 -10 C-17 -29, 17 -29, 18 -10 Z" fill="#EAE6DC" stroke="#221E1C" strokeWidth="1.7" />
              <path d="M-17 6 C-18 24, -6 36, 4 36 C14 35, 19 22, 17 6 C11 12, -8 12, -17 6 Z" fill="#D5D2CB" stroke="#7A766E" strokeWidth="1.1" />
            </g>
          ) : role === "auntie" ? (
            <path d="M-21 -6 C-21 -30, 19 -31, 21 -6 L24 22 L-24 22 Z" fill={mainCol} fillOpacity="0.32" stroke="#221E1C" strokeWidth="1.5" />
          ) : (
            <path d="M-19 -7 C-19 -27, 16 -28, 19 -8 C10 -16, -6 -16, -15 -7 Z" fill="#1F1C1A" />
          )}
          <ExpressiveEyes leftX={-4} rightX={9} y={-3} expression={expression} blink={effBlink} lookOffsetX={1.8} scale={0.8} idPrefix={eyePrefix} />
          <PhoneticMouth x={3} y={13} shape={mouthShape} expression={expression} scale={0.78} />
        </g>
      </g>
    </g>
  );
};
