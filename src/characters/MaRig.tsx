import React from "react";
import { HERO_COLORS } from "../styles/palette";
import { ClothBundle } from "../props/HeroProps";
import { ExpressiveEyes, Expression, MouthShape, PhoneticMouth } from "./MouthAndFace";

export type MaAge = "elderly" | "mid_age" | "young_widow";
export type MaPosture = "standing" | "walking" | "sitting" | "curled";

export type MaRigProps = {
  x: number;
  y: number;
  scale?: number;
  facing?: "right" | "left";
  age?: MaAge;
  posture?: MaPosture;
  expression?: Expression;
  mouthShape?: MouthShape;
  blink?: boolean;
  /** Walk phase in radians for deterministic gait */
  walkPhase?: number;
  /** Gentle breathing / shiver offset */
  breathOffset?: number;
  holdingStick?: boolean;
  holdingBundle?: boolean;
  bundleFuller?: boolean;
  coldTint?: boolean;
  showContactShadow?: boolean;
};

/**
 * Character Rig: মা (Ma) — 3 age variants (young_widow 35-40, mid_age 50s, elderly 65-70).
 * Anchored at ground contact point (feet at y = 0 in local space, height ~255px elderly / 275px young).
 */
export const MaRig: React.FC<MaRigProps> = ({
  x,
  y,
  scale = 1,
  facing = "right",
  age = "elderly",
  posture = "standing",
  expression = "sad",
  mouthShape = "X",
  blink = false,
  walkPhase = 0,
  breathOffset = 0,
  holdingStick = false,
  holdingBundle = false,
  bundleFuller = false,
  coldTint = false,
  showContactShadow = true,
}) => {
  const isElderly = age === "elderly";
  const isYoung = age === "young_widow";

  const skinBase = coldTint ? "#A88875" : isYoung ? "#C8926D" : "#B88A6B";
  const skinShadow = coldTint ? "#846758" : isYoung ? "#A26F4E" : "#936A50";
  const lipColor = coldTint ? "#5F5266" : "#6D3F39";
  const hairColor = isElderly ? "#B9B8B2" : age === "mid_age" ? "#4F4D4A" : "#221D1A";
  const hairShadow = isElderly ? "#8D8C86" : "#151210";
  const sariMain = isYoung ? "#DCD7CB" : HERO_COLORS.maSariBase;
  const sariShadow = isYoung ? "#B4AE9F" : HERO_COLORS.maSariShadow;
  const sariBorder = isYoung ? "#8C7D6B" : HERO_COLORS.maSariBorder;

  const flipX = facing === "left" ? -1 : 1;

  // Curled motionless posture on dhekighor floor (SEQ 01 / SEQ 10)
  if (posture === "curled") {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
        {showContactShadow && (
          <ellipse cx={12} cy={14} rx={128} ry={22} fill="#090D12" fillOpacity="0.52" />
        )}
        {/* Thin damp cotton sari draped over frail curled torso & tucked knees */}
        <path
          d="M-92 8 C-98 -32, -52 -58, 12 -52 C68 -46, 108 -22, 114 8 C98 20, -68 22, -92 8 Z"
          fill={sariMain}
          stroke="#1D2024"
          strokeWidth="2.3"
        />
        <path
          d="M-84 8 C-78 -20, -34 -34, 18 -30 C64 -26, 98 -8, 108 8 C84 18, -58 19, -84 8 Z"
          fill={sariShadow}
          fillOpacity="0.55"
        />
        {/* Sari border hem */}
        <path
          d="M-76 12 Q8 22 98 11"
          stroke={sariBorder}
          strokeWidth="4.5"
          fill="none"
          strokeOpacity="0.72"
        />
        {/* Bare frail feet peeking out back */}
        <path d="M98 2 C112 0, 122 5, 120 13 C110 15, 98 13, 95 8 Z" fill={skinShadow} stroke="#1D2024" strokeWidth="1.7" />
        {/* Cloth bundle clutched tightly under left arm */}
        <ClothBundle x={-16} y={-2} scale={0.78} fuller={true} glimpseBlueWool={true} rotation={-12} />
        {/* Right frail hand extended slightly toward cold ash */}
        <path
          d="M-48 -2 C-66 4, -84 8, -104 12 C-112 14, -118 11, -116 7 C-108 2, -88 -2, -52 -10 Z"
          fill={skinBase}
          stroke="#1D2024"
          strokeWidth="1.8"
        />
        {/* Head resting sideways on arm/cloth */}
        <g transform="translate(-62, -26) rotate(22)">
          {/* Silver-white low bun */}
          <circle cx={20} cy={-8} r={14} fill={hairShadow} stroke="#1D2024" strokeWidth="1.8" />
          {/* Head shape */}
          <ellipse cx={0} cy={0} rx={21} ry={24} fill={skinBase} stroke="#1D2024" strokeWidth="2" />
          {/* Silver hair framing forehead */}
          <path d="M-19 -6 C-16 -24, 14 -27, 21 -6 C12 -15, -10 -15, -19 -6 Z" fill={hairColor} stroke="#1D2024" strokeWidth="1.6" />
          {/* Hollow cheek line */}
          <path d="M-8 6 Q-4 12 2 14" stroke={skinShadow} strokeWidth="1.3" fill="none" />
          {/* Still half-open eyes */}
          <ExpressiveEyes
            leftX={-10}
            rightX={3}
            y={-2}
            expression="still_half_open"
            cataract={true}
            browColor="#5D5C58"
            scale={0.78}
          />
          <PhoneticMouth x={-4} y={12} shape="X" expression="still_half_open" lipColor={lipColor} scale={0.78} />
        </g>
      </g>
    );
  }

  // Sitting posture (on bamboo chouki or verandah step)
  if (posture === "sitting") {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
        {showContactShadow && (
          <ellipse cx={0} cy={2} rx={54} ry={11} fill="#12161B" fillOpacity="0.3" />
        )}
        {/* Seated legs draped in sari */}
        <path
          d="M-32 -66 C-14 -72, 26 -72, 42 -54 C52 -42, 48 -14, 38 -2 L-24 -2 C-38 -16, -42 -48, -32 -66 Z"
          fill={sariMain}
          stroke="#211D1A"
          strokeWidth="2.1"
        />
        <path
          d="M-24 -2 C-8 -10, 18 -10, 38 -2"
          stroke={sariBorder}
          strokeWidth="5"
          fill="none"
        />
        {/* Bare feet resting */}
        <ellipse cx={34} cy={-1} rx={12} ry={5} fill={skinBase} stroke="#211D1A" strokeWidth="1.6" />
        {/* Slightly stooped torso */}
        <path
          d="M-28 -144 C-22 -162, 16 -160, 24 -140 C30 -116, 30 -84, 24 -66 L-28 -66 C-34 -88, -34 -122, -28 -144 Z"
          fill={sariMain}
          stroke="#211D1A"
          strokeWidth="2.1"
        />
        {/* Draped anchal across shoulder */}
        <path
          d="M-22 -152 C-6 -140, 16 -108, 28 -68 L8 -66 C-6 -100, -24 -126, -32 -140 Z"
          fill={sariShadow}
          fillOpacity="0.58"
        />
        <path d="M-22 -150 Q4 -116 24 -68" stroke={sariBorder} strokeWidth="3.5" fill="none" />
        {/* Folded hands resting on lap or holding bundle */}
        <path
          d="M-16 -126 C-14 -102, 4 -86, 26 -84 C32 -84, 34 -76, 26 -74 C2 -74, -22 -88, -26 -118 Z"
          fill={sariMain}
          stroke="#211D1A"
          strokeWidth="1.8"
        />
        <ellipse cx={26} cy={-79} rx={9} ry={6} fill={skinBase} stroke="#211D1A" strokeWidth="1.6" />
        {holdingBundle && (
          <ClothBundle x={24} y={-88} scale={0.62} fuller={bundleFuller} />
        )}

        {/* Head (slightly bowed if elderly) */}
        <g transform={`translate(${isElderly ? 8 : 2}, ${-180 + breathOffset}) rotate(${isElderly ? 6 : 0})`}>
          {/* Neck */}
          <rect x={-7} y={14} width={14} height={14} rx={5} fill={skinShadow} />
          {/* Hair bun (খোঁপা) */}
          <circle cx={-21} cy={2} r={13} fill={hairShadow} stroke="#211D1A" strokeWidth="1.8" />
          <circle cx={-19} cy={0} r={10} fill={hairColor} />
          {/* Head oval */}
          <path
            d="M-19 -6 C-20 -26, 16 -27, 20 -5 C21 11, 12 24, 0 24 C-13 24, -19 12, -19 -6 Z"
            fill={skinBase}
            stroke="#211D1A"
            strokeWidth="2"
          />
          {/* Subtle jaw/cheek shadow */}
          <path d="M-17 4 C-15 16, -6 22, 4 22 C-5 18, -11 11, -12 2 Z" fill={skinShadow} fillOpacity="0.45" />
          {/* Hair sweep */}
          <path
            d="M-20 -4 C-20 -28, 17 -29, 20 -8 C11 -16, -6 -16, -15 -4 Z"
            fill={hairColor}
            stroke="#211D1A"
            strokeWidth="1.7"
          />
          {/* Nose */}
          <path d="M5 -2 L8 6 L3 8" stroke="#6E4E3B" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          {/* Age lines for elderly */}
          {isElderly && (
            <g stroke={skinShadow} strokeWidth="1.1" fill="none" strokeOpacity="0.7">
              <path d="M-8 -11 Q2 -13 11 -11" />
              <path d="M-6 8 Q-4 13 -2 15" />
            </g>
          )}
          <ExpressiveEyes
            leftX={-3}
            rightX={11}
            y={-3}
            expression={expression}
            blink={blink}
            cataract={isElderly}
            browColor={isElderly ? "#6B6A64" : "#221D1A"}
            scale={0.82}
          />
          <PhoneticMouth x={4} y={13} shape={mouthShape} expression={expression} lipColor={lipColor} scale={0.82} />
        </g>
      </g>
    );
  }

  // Standing / Walking posture (feet grounded at y = 0)
  const isWalking = posture === "walking";
  const stride = isWalking ? Math.sin(walkPhase) : 0;
  const bob = isWalking ? Math.abs(Math.cos(walkPhase)) * 5 : 0;
  const stoop = isElderly ? 11 : 0;
  const bodyH = isYoung ? 268 : 246;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
      {showContactShadow && (
        <ellipse cx={stoop * 0.5} cy={2} rx={44} ry={10} fill="#12161B" fillOpacity="0.32" />
      )}

      {/* Back leg & foot */}
      <g transform={`translate(${-stride * 15}, ${-Math.max(0, -stride) * 4})`}>
        <ellipse cx={-6} cy={-2} rx={12} ry={5} fill={skinShadow} stroke="#211D1A" strokeWidth="1.5" />
      </g>

      {/* Front leg & foot */}
      <g transform={`translate(${stride * 15}, ${-Math.max(0, stride) * 4})`}>
        <ellipse cx={12} cy={-2} rx={13} ry={5.2} fill={skinBase} stroke="#211D1A" strokeWidth="1.6" />
      </g>

      {/* Main figure shifted subtly by walk bob */}
      <g transform={`translate(0, ${-bob})`}>
        {/* Lower sari skirt with graceful movement */}
        <path
          d={`M${-28 - stride * 4} -8 L${-24} ${-bodyH * 0.52} L${24 + stoop * 0.3} ${-bodyH * 0.52} L${30 + stride * 7} -8 C14 -2, -14 -2, ${-28 - stride * 4} -8 Z`}
          fill={sariMain}
          stroke="#211D1A"
          strokeWidth="2.1"
        />
        {/* Cotton weave & vertical sari pleats */}
        <path
          d={`M${-28 - stride * 4} -8 L${-24} ${-bodyH * 0.52} L${24 + stoop * 0.3} ${-bodyH * 0.52} L${30 + stride * 7} -8 Z`}
          fill="url(#cottonWeaveTex)"
        />
        <path
          d={`M-8 ${-bodyH * 0.5} L-11 -6 M6 ${-bodyH * 0.5} L9 -6 M18 ${-bodyH * 0.48} L21 -8`}
          stroke={sariShadow}
          strokeWidth="2.2"
          strokeOpacity="0.7"
        />
        {/* Bottom border (পাড়) */}
        <path
          d={`M${-28 - stride * 4} -11 C-10 -6, 12 -6, ${30 + stride * 7} -11`}
          stroke={sariBorder}
          strokeWidth="5.5"
          fill="none"
        />

        {/* Upper torso (blouse + draped sari anchal) */}
        <path
          d={`M${-24} ${-bodyH * 0.51} C${-26} ${-bodyH * 0.68}, ${-18 + stoop * 0.6} ${-bodyH * 0.8}, ${stoop} ${-bodyH * 0.81} C${18 + stoop} ${-bodyH * 0.8}, ${26 + stoop * 0.8} ${-bodyH * 0.68}, ${24 + stoop * 0.3} ${-bodyH * 0.51} Z`}
          fill={sariMain}
          stroke="#211D1A"
          strokeWidth="2.1"
        />
        {/* Diagonal anchal drape across chest */}
        <path
          d={`M${-18 + stoop * 0.4} ${-bodyH * 0.78} C${2 + stoop * 0.5} ${-bodyH * 0.68}, ${18 + stoop * 0.3} ${-bodyH * 0.56}, ${25 + stoop * 0.3} ${-bodyH * 0.44} L${10} ${-bodyH * 0.44} C${-4} ${-bodyH * 0.58}, ${-22} ${-bodyH * 0.68}, ${-25} ${-bodyH * 0.72} Z`}
          fill={sariShadow}
          fillOpacity="0.52"
        />
        <path
          d={`M${-18 + stoop * 0.4} ${-bodyH * 0.78} Q${4 + stoop * 0.4} ${-bodyH * 0.62} ${24 + stoop * 0.3} ${-bodyH * 0.45}`}
          stroke={sariBorder}
          strokeWidth="3.6"
          fill="none"
        />

        {/* Bamboo walking stick (লাঠি) in front hand */}
        {holdingStick && (
          <g>
            <path
              d={`M${34 + stoop - stride * 5} ${-bodyH * 0.55} L${48 + stoop + stride * 4} 0`}
              stroke="#6D573B"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <path
              d={`M${34 + stoop - stride * 5} ${-bodyH * 0.55} L${48 + stoop + stride * 4} 0`}
              stroke="#241C13"
              strokeWidth="1.6"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        )}

        {/* Cloth bundle tucked under left/back arm */}
        {holdingBundle && (
          <ClothBundle
            x={-22 + stoop * 0.3}
            y={-bodyH * 0.54}
            scale={0.65}
            fuller={bundleFuller}
            rotation={-8}
          />
        )}

        {/* Front arm & hand */}
        <path
          d={`M${12 + stoop * 0.7} ${-bodyH * 0.74} C${22 + stoop * 0.8} ${-bodyH * 0.65}, ${28 + stoop - stride * 4} ${-bodyH * 0.58}, ${34 + stoop - stride * 5} ${-bodyH * 0.53}`}
          stroke={sariMain}
          strokeWidth="13"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M${12 + stoop * 0.7} ${-bodyH * 0.74} C${22 + stoop * 0.8} ${-bodyH * 0.65}, ${28 + stoop - stride * 4} ${-bodyH * 0.58}, ${34 + stoop - stride * 5} ${-bodyH * 0.53}`}
          stroke="#211D1A"
          strokeWidth="1.9"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx={36 + stoop - stride * 5} cy={-bodyH * 0.52} r={6.5} fill={skinBase} stroke="#211D1A" strokeWidth="1.6" />

        {/* Head & Neck */}
        <g transform={`translate(${stoop + 4}, ${-bodyH * 0.89 + breathOffset}) rotate(${isElderly ? 7 : 0})`}>
          {/* Neck */}
          <rect x={-7} y={14} width={14} height={15} rx={5} fill={skinShadow} />
          {/* Low hair bun (খোঁপা) */}
          <circle cx={-20} cy={3} r={13} fill={hairShadow} stroke="#211D1A" strokeWidth="1.8" />
          <circle cx={-18} cy={1} r={10} fill={hairColor} />
          {/* Head */}
          <path
            d="M-19 -6 C-20 -26, 16 -27, 20 -5 C21 11, 12 24, 0 24 C-13 24, -19 12, -19 -6 Z"
            fill={skinBase}
            stroke="#211D1A"
            strokeWidth="2"
          />
          <path d="M-17 4 C-15 16, -6 22, 4 22 C-5 18, -11 11, -12 2 Z" fill={skinShadow} fillOpacity="0.45" />
          {/* Hairline */}
          <path
            d="M-20 -4 C-20 -28, 17 -29, 20 -8 C11 -16, -6 -16, -15 -4 Z"
            fill={hairColor}
            stroke="#211D1A"
            strokeWidth="1.7"
          />
          {/* Subtle sari pallu over crown if elderly & cold */}
          {coldTint && (
            <path
              d="M-22 14 C-26 -16, -12 -31, 16 -26 C2 -24, -14 -14, -16 14 Z"
              fill={sariMain}
              stroke="#211D1A"
              strokeWidth="1.8"
            />
          )}
          {/* Gold nose-pin ONLY in mid_age before S03_01 */}
          {age === "mid_age" && <circle cx={8} cy={5.5} r={1.8} fill="#E4B84A" />}
          {/* Nose */}
          <path d="M5 -2 L8 6 L3 8" stroke="#6E4E3B" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          {/* Gentle age creases */}
          {isElderly && (
            <g stroke={skinShadow} strokeWidth="1.1" fill="none" strokeOpacity="0.72">
              <path d="M-8 -11 Q2 -13 11 -11" />
              <path d="M-6 8 Q-4 13 -2 15" />
            </g>
          )}
          <ExpressiveEyes
            leftX={-3}
            rightX={11}
            y={-3}
            expression={expression}
            blink={blink}
            cataract={isElderly}
            browColor={isElderly ? "#6B6A64" : "#221D1A"}
            scale={0.82}
          />
          <PhoneticMouth x={4} y={13} shape={mouthShape} expression={expression} lipColor={lipColor} scale={0.82} />
        </g>
      </g>
    </g>
  );
};
