import React from "react";
import { HERO_COLORS } from "../styles/palette";
import { AluminumMug, AsthmaInhaler, ClothBundle, DentedTinPlate } from "../props/HeroProps";
import { ExpressiveEyes, Expression, MouthShape, PhoneticMouth } from "./MouthAndFace";

export type MaAge = "elderly" | "mid_age" | "young_widow";
export type MaPosture = "standing" | "walking" | "sitting" | "curled";
export type MaArmAction =
  | "default"
  | "holding_mug"
  | "holding_plate"
  | "holding_inhaler"
  | "reaching_out"
  | "stamping_thumb"
  | "offering_sweet"
  | "offering_money"
  | "clinging_pillar"
  | "pedaling_dheki"
  | "knocking";

export type MaRigProps = {
  x: number;
  y: number;
  scale?: number;
  facing?: "right" | "left";
  age?: MaAge;
  posture?: MaPosture;
  seatStyle?: "floor" | "bench";
  armAction?: MaArmAction;
  /** 0..1 continuous lift factor for mug / inhaler / reaching actions */
  actionLift?: number;
  expression?: Expression;
  mouthShape?: MouthShape;
  blink?: boolean;
  frame?: number;
  walkPhase?: number;
  breathOffset?: number;
  holdingStick?: boolean;
  holdingBundle?: boolean;
  bundleFuller?: boolean;
  coldTint?: boolean;
  showContactShadow?: boolean;
  idPrefix?: string;
};

/**
 * Character Rig: মা (Ma) — hand-drawn literary 2D illustration style.
 * Natural sloping shoulders, draped cotton sari folds, expressive sculpted face, grounded feet.
 */
export const MaRig: React.FC<MaRigProps> = ({
  x,
  y,
  scale = 1,
  facing = "right",
  age = "elderly",
  posture = "standing",
  seatStyle = "floor",
  armAction = "default",
  actionLift = 0,
  expression = "sad",
  mouthShape = "X",
  blink = false,
  frame,
  walkPhase = 0,
  breathOffset = 0,
  holdingStick = false,
  holdingBundle = false,
  bundleFuller = false,
  coldTint = false,
  showContactShadow = true,
  idPrefix,
}) => {
  const autoBlink = frame !== undefined ? frame % 126 >= 122 : false;
  const effBlink = blink || autoBlink;
  const effBreath = breathOffset !== 0 ? breathOffset : frame !== undefined ? Math.sin(frame * 0.068) * 2.2 : 0;
  const eyePrefix = idPrefix || `maEye_${Math.round(x)}_${Math.round(y)}_${posture}`;
  const isElderly = age === "elderly";
  const isYoung = age === "young_widow";

  const skinBase = coldTint ? "#A88875" : isYoung ? "#CA9570" : "#BA8C6D";
  const skinShadow = coldTint ? "#846758" : isYoung ? "#A16E4D" : "#93694F";
  const lipColor = coldTint ? "#5F5266" : "#6E3F39";
  const hairColor = isElderly ? "#BEBCB6" : age === "mid_age" ? "#4F4D4A" : "#221D1A";
  const hairShadow = isElderly ? "#8F8E88" : "#151210";
  const sariMain = isYoung ? "#DFDACF" : HERO_COLORS.maSariBase;
  const sariShadow = isYoung ? "#B4AE9F" : HERO_COLORS.maSariShadow;
  const sariBorder = isYoung ? "#8C7D6B" : HERO_COLORS.maSariBorder;

  const flipX = facing === "left" ? -1 : 1;

  // Curled motionless posture beside cold mud hearth (SEQ 01 / SEQ 10)
  // Sculpted natural shoulder, tucked knees, draped folds, frail fingers resting in dead ash
  if (posture === "curled") {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
        {showContactShadow && (
          <ellipse cx={6} cy={14} rx={138} ry={22} fill="#080C11" fillOpacity="0.58" />
        )}
        {/* Tucked back legs & frail bare feet emerging under damp sari */}
        <path
          d="M68 -6 C94 -12, 118 -4, 124 8 C114 16, 90 16, 72 10 Z"
          fill={sariShadow}
          stroke="#1B1F23"
          strokeWidth="2"
        />
        <path
          d="M112 2 C126 1, 134 7, 130 14 C121 17, 110 14, 108 8 Z"
          fill={skinShadow}
          stroke="#1B1F23"
          strokeWidth="1.6"
        />

        {/* Sculpted curled body — raised shoulder blade, hip curve, tucked knees */}
        <path
          d="M-86 10 C-90 -16, -68 -44, -26 -54 C14 -62, 54 -44, 78 -24 C98 -8, 106 6, 98 14 C64 22, -46 22, -86 10 Z"
          fill={sariMain}
          stroke="#1B1F23"
          strokeWidth="2.2"
        />
        {/* Natural cloth fold shading along back & curled knees */}
        <path
          d="M-74 10 C-62 -16, -24 -28, 22 -24 C56 -20, 86 -4, 94 12 C62 20, -38 20, -74 10 Z"
          fill={sariShadow}
          fillOpacity="0.58"
        />
        <path
          d="M-34 -42 Q8 -24 52 -10 M-18 -14 Q28 -6 72 6"
          stroke="#7A7469"
          strokeWidth="1.6"
          fill="none"
          strokeOpacity="0.65"
        />
        {/* Thin sari border hem */}
        <path d="M-64 14 Q14 23 92 13" stroke={sariBorder} strokeWidth="4.2" fill="none" strokeOpacity="0.78" />

        {/* Right frail arm & hand extended naturally from bent shoulder into the cold mud chula ash */}
        <path
          d="M-56 -24 C-78 -16, -98 -4, -124 8 C-134 12, -140 10, -138 4 C-128 -4, -104 -18, -68 -36 Z"
          fill={sariMain}
          stroke="#1B1F23"
          strokeWidth="1.9"
        />
        {/* Frail anatomical 5-fingered hand resting pale & limp in cold ash */}
        <g>
          <path
            d="M-124 4 C-132 3, -138 5, -142 9 C-137 13, -128 13, -122 10 Z"
            fill={skinBase}
            stroke="#1B1F23"
            strokeWidth="1.4"
          />
          <path
            d="M-134 4 L-148 3 M-137 6 L-153 7 M-137 9 L-152 11 M-135 11 L-147 14 M-129 3 L-137 -2"
            stroke={skinBase}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M-134 4 L-148 3 M-137 6 L-153 7 M-137 9 L-152 11 M-135 11 L-147 14 M-129 3 L-137 -2"
            stroke="#1B1F23"
            strokeWidth="0.9"
            strokeLinecap="round"
            opacity={0.75}
          />
        </g>

        {/* Fuller cloth bundle clutched tightly under left arm */}
        <ClothBundle x={-8} y={-2} scale={0.78} fuller={true} glimpseBlueWool={true} rotation={-14} />

        {/* Left thin hand gripping cloth bundle */}
        <path
          d="M-28 -26 C-26 -8, -14 2, 2 4 C8 5, 10 -2, 3 -6 C-8 -10, -16 -18, -18 -30 Z"
          fill={skinBase}
          stroke="#1B1F23"
          strokeWidth="1.6"
        />

        {/* Head resting limp sideways on folded sari/earth */}
        <g transform="translate(-68, -28) rotate(28)">
          <circle cx={20} cy={-8} r={13} fill={hairShadow} stroke="#1B1F23" strokeWidth="1.7" />
          <ellipse cx={0} cy={0} rx={20} ry={23} fill={skinBase} stroke="#1B1F23" strokeWidth="1.9" />
          <path d="M-18 -6 C-15 -24, 14 -26, 20 -6 C11 -14, -9 -14, -18 -6 Z" fill={hairColor} stroke="#1B1F23" strokeWidth="1.5" />
          <path d="M-8 6 Q-4 12 2 14" stroke={skinShadow} strokeWidth="1.2" fill="none" />
          <ExpressiveEyes
            leftX={-10}
            rightX={3}
            y={-2}
            expression="still_half_open"
            cataract={true}
            browColor="#5D5C58"
            scale={0.76}
            idPrefix={`${eyePrefix}_curled`}
          />
          <PhoneticMouth x={-4} y={11.5} shape="X" expression="still_half_open" lipColor={lipColor} scale={0.76} toothless={isElderly} coldBlue={coldTint} />
        </g>
      </g>
    );
  }

  // Sitting posture (on bamboo chouki/bench OR woven floor mat — GROUNDED FLUSH ON SEAT, ZERO FLOATING!)
  if (posture === "sitting") {
    const isBench = seatStyle === "bench";
    const benchDropY = isBench ? 30 : 0;
    const effMouth: MouthShape =
      armAction === "holding_inhaler" && actionLift > 0.68 ? "E" : mouthShape;

    // Inhaler coordinates in torso-local space (head at x=7, y=-179; mouth at x=10.5, y=-166)
    const inhX = 36 - actionLift * 9; // at lift=1 -> x=27 -> flipped mouthpiece tip hits x=13.5 (right on lips!)
    const inhY = -132 - actionLift * 43; // at lift=1 -> y=-175 -> mouthpiece hits y=-166.2 (dead center of lips!)

    return (
      <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
        {showContactShadow && (
          <ellipse cx={isBench ? 22 : 6} cy={isBench ? 44 : 2} rx={isBench ? 48 : 58} ry={10} fill="#12161B" fillOpacity="0.28" />
        )}

        {isBench ? (
          /* BENCH-SEATED LEGS: hips & thighs rest FLUSH on bamboo chouki surface (y=0), knees bend naturally over front lip, bare feet grounded on verandah floor! */
          <g>
            {/* Seat contact shadow anchoring Ma firmly to the bamboo chouki slats */}
            <ellipse cx={-2} cy={3} rx={38} ry={6.5} fill="#16120D" fillOpacity="0.34" />
            {/* Back shin & grounded bare foot */}
            <path
              d="M16 -24 C34 -22, 44 -14, 44 2 L40 36 L22 36 L24 4 C16 -2, 6 -4, 6 -16 Z"
              fill={sariShadow}
              stroke="#211D1A"
              strokeWidth="1.8"
            />
            <ellipse cx={36} cy={40} rx={12.5} ry={4.8} fill={skinShadow} stroke="#211D1A" strokeWidth="1.5" />
            {/* Front thigh resting flush along y=-34..+2 + bent knee + hanging shin draped in cotton sari */}
            <path
              d="M-32 -34 C-10 -40, 34 -38, 55 -24 C63 -16, 61 6, 55 38 L28 38 C28 16, 26 4, 22 -1 C4 3, -18 3, -32 -3 C-38 -10, -38 -26, -32 -34 Z"
              fill={sariMain}
              stroke="#211D1A"
              strokeWidth="2"
            />
            {/* Knee fold crease & thin dark sari hem border */}
            <path d="M22 -1 C34 -6, 47 -12, 54 -20" stroke={sariShadow} strokeWidth="2.3" fill="none" />
            <path d="M28 34 Q42 38 55 34" stroke={sariBorder} strokeWidth="4.4" fill="none" />
            {/* Front bare ankle & grounded foot */}
            <path d="M36 37 L48 37 L56 42 C58 45, 52 47, 38 46 C32 46, 30 42, 36 37 Z" fill={skinBase} stroke="#211D1A" strokeWidth="1.6" />
          </g>
        ) : (
          /* FLOOR-SEATED LEGS: real cross-legged / tucked knees, sari folds, and both visible bare feet! */
          <g>
            <ellipse cx={-26} cy={-2} rx={11.5} ry={4.6} fill={skinShadow} stroke="#211D1A" strokeWidth="1.4" />
            <path
              d="M-32 -66 C-10 -76, 30 -72, 54 -52 C62 -40, 60 -12, 46 -2 L-30 -2 C-44 -14, -46 -46, -32 -66 Z"
              fill={sariMain}
              stroke="#211D1A"
              strokeWidth="2"
            />
            <path d="M-12 -52 C10 -46, 32 -36, 46 -24 M-26 -18 C-4 -24, 22 -22, 46 -12" stroke={sariShadow} strokeWidth="2.4" fill="none" />
            <path d="M-30 -3 C-8 -10, 22 -10, 46 -3" stroke={sariBorder} strokeWidth="4.5" fill="none" />
            <ellipse cx={46} cy={-1} rx={12.5} ry={4.8} fill={skinBase} stroke="#211D1A" strokeWidth="1.5" />
          </g>
        )}

        {/* Torso + Arms + Head group — seamlessly joined to hips with ZERO gap! */}
        <g transform={`translate(0, ${benchDropY})`}>
          {/* Gently curved torso with realistic shoulder slope */}
          <path
            d={`M-24 -144 C-18 -160, 14 -158, 22 -138 C28 -116, 28 -80, 22 -58 L-28 -58 C-34 -84, -32 -120, -24 -144 Z`}
            fill={sariMain}
            stroke="#211D1A"
            strokeWidth="2"
          />
          {/* Draped anchal */}
          <path
            d="M-20 -150 C-4 -138, 14 -106, 26 -60 L8 -58 C-6 -96, -22 -124, -28 -138 Z"
            fill={sariShadow}
            fillOpacity="0.54"
          />
          <path d="M-20 -148 Q4 -114 22 -60" stroke={sariBorder} strokeWidth="3.2" fill="none" />

          {/* Head (rendered before front raised arm so inhaler & raised hand overlap chin naturally!) */}
          <g transform={`translate(${isElderly ? 7 : 2}, ${-179 + effBreath}) rotate(${isElderly ? 5 : 0})`}>
            <rect x={-6.5} y={13} width={13} height={15} rx={5} fill={skinShadow} />
            <circle cx={-20} cy={3} r={12.5} fill={hairShadow} stroke="#211D1A" strokeWidth="1.7" />
            <circle cx={-18} cy={1} r={9.5} fill={hairColor} />
            <ellipse cx={-16} cy={2} rx={3.5} ry={5.5} fill={skinBase} stroke="#211D1A" strokeWidth="1.3" />
            <path
              d="M-17 -7 C-18 -26, 15 -27, 19 -5 C20 11, 11 23, 0 23 C-12 23, -17 11, -17 -7 Z"
              fill={skinBase}
              stroke="#211D1A"
              strokeWidth="1.9"
            />
            <path d="M-16 4 C-14 15, -6 21, 3 21 C-5 17, -11 10, -12 1 Z" fill={skinShadow} fillOpacity="0.42" />
            <path
              d="M-18 -5 C-18 -27, 16 -28, 19 -8 C10 -16, -6 -16, -14 -5 Z"
              fill={hairColor}
              stroke="#211D1A"
              strokeWidth="1.6"
            />
            {isElderly && (
              <path
                d="M-24 18 C-28 -14, -14 -30, 12 -26 C-2 -22, -16 -12, -16 18 Z"
                fill={sariMain}
                stroke="#211D1A"
                strokeWidth="1.6"
              />
            )}
            <path d="M4.5 -2 L7.5 5.8 L2.8 7.5" stroke="#6E4E3B" strokeWidth="1.4" fill="none" strokeLinecap="round" />
            {isElderly && (
              <g stroke={skinShadow} strokeWidth="1" fill="none" strokeOpacity="0.65">
                <path d="M-7 -11 Q2 -13 10 -11" />
                <path d="M-5 8 Q-3 12 -1 14" />
              </g>
            )}
            <ExpressiveEyes
              leftX={-3.5}
              rightX={10.5}
              y={-3}
              expression={expression}
              blink={effBlink}
              cataract={isElderly}
              browColor={isElderly ? "#6B6A64" : "#221D1A"}
              scale={0.8}
              idPrefix={`${eyePrefix}_sit`}
            />
            <PhoneticMouth x={3.5} y={13} shape={effMouth} expression={expression} lipColor={lipColor} scale={0.78} toothless={isElderly} coldBlue={coldTint} />
          </g>

          {/* Strictly owned organic front arm + hand (CLOSED FILLED SLEEVE POLYGONS — ZERO black center-wire!) */}
          {armAction === "holding_mug" ? (
            <g>
              <path
                d={`M-20 -134 C-18 -104, ${2 + actionLift * 4} ${-86 - actionLift * 20}, ${28 - actionLift * 8} ${-88 - actionLift * 62} L${32 - actionLift * 8} ${-98 - actionLift * 62} C${8 + actionLift * 4} ${-98 - actionLift * 20}, -6 -112, -8 -134 Z`}
                fill={sariMain}
                stroke="#211D1A"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <AluminumMug
                x={38 - actionLift * 14}
                y={-94 - actionLift * 64}
                scale={0.78}
              />
              <path
                d={`M${25 - actionLift * 8} ${-96 - actionLift * 62} C${32 - actionLift * 8} ${-98 - actionLift * 62}, ${36 - actionLift * 8} ${-92 - actionLift * 62}, ${32 - actionLift * 8} ${-87 - actionLift * 62} C${27 - actionLift * 8} ${-86 - actionLift * 62}, ${23 - actionLift * 8} ${-91 - actionLift * 62}, ${25 - actionLift * 8} ${-96 - actionLift * 62} Z`}
                fill={skinBase}
                stroke="#211D1A"
                strokeWidth="1.4"
              />
            </g>
          ) : armAction === "holding_inhaler" ? (
            <g>
              {/* Tapered organic cotton sleeve bending smoothly at elbow up toward Ma's lips */}
              <path
                d={`M-21 -134 C-19 -108, -4 -98, 12 -108 C22 -116, ${inhX + 6} ${inhY + 26}, ${inhX + 5} ${inhY + 8} L${inhX - 4} ${inhY + 6} C${inhX - 4} ${inhY + 22}, 14 -122, 6 -120 C-4 -116, -8 -122, -9 -136 Z`}
                fill={sariMain}
                stroke="#211D1A"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              {/* Horizontally flipped AsthmaInhaler so mouthpiece points LEFT straight into Ma's parted lips! */}
              <g transform={`translate(${inhX}, ${inhY}) scale(-0.54, 0.54)`}>
                <AsthmaInhaler x={0} y={0} scale={1} rotation={0} mode="empty" />
              </g>
              {/* Shaded frail hand gripping upright inhaler actuator (thumb below + index finger pressing canister top!) */}
              <path
                d={`M${inhX - 2} ${inhY + 12} C${inhX + 6} ${inhY + 13}, ${inhX + 10} ${inhY + 4}, ${inhX + 7} ${inhY - 8} C${inhX + 5} ${inhY - 16}, ${inhX - 1} ${inhY - 21}, ${inhX - 3} ${inhY - 18} C${inhX - 1} ${inhY - 12}, ${inhX + 1} ${inhY - 2}, ${inhX - 2} ${inhY + 12} Z`}
                fill={skinBase}
                stroke="#211D1A"
                strokeWidth="1.4"
              />
              <ellipse cx={inhX + 3} cy={inhY + 6} rx={5.2} ry={3.8} fill={skinBase} stroke="#211D1A" strokeWidth="1.3" />
            </g>
          ) : armAction === "offering_sweet" || armAction === "offering_money" ? (
            <g>
              <path
                d={`M-20 -134 C-14 -106, 12 -96, ${44 + actionLift * 14} ${-99 - actionLift * 8} L${45 + actionLift * 14} ${-109 - actionLift * 8} C16 -108, -2 -114, -8 -134 Z`}
                fill={sariMain}
                stroke="#211D1A"
                strokeWidth="1.8"
              />
              <path
                d={`M${43 + actionLift * 14} ${-108 - actionLift * 8} C${50 + actionLift * 14} ${-109 - actionLift * 8}, ${55 + actionLift * 14} ${-104 - actionLift * 8}, ${51 + actionLift * 14} ${-99 - actionLift * 8} L${43 + actionLift * 14} ${-99 - actionLift * 8} Z`}
                fill={skinBase}
                stroke="#211D1A"
                strokeWidth="1.4"
              />
              {armAction === "offering_sweet" ? (
                <ellipse cx={50 + actionLift * 14} cy={-109 - actionLift * 8} rx={5.5} ry={3.2} fill="#F2ECE0" stroke="#9B8E7A" strokeWidth="1.2" />
              ) : (
                <rect x={44 + actionLift * 14} y={-114 - actionLift * 8} width={16} height={9} rx={1.5} fill="#8FA67B" stroke="#364A2B" strokeWidth="1.2" />
              )}
            </g>
          ) : armAction === "clinging_pillar" ? (
            <g>
              <path
                d="M-18 -136 C6 -126, 24 -122, 46 -122 L46 -132 C24 -132, 6 -136, -8 -144 Z"
                fill={sariMain}
                stroke="#211D1A"
                strokeWidth="1.8"
              />
              <path
                d="M44 -132 C52 -133, 56 -128, 54 -122 C50 -120, 46 -120, 44 -122 Z"
                fill={skinBase}
                stroke="#211D1A"
                strokeWidth="1.4"
              />
            </g>
          ) : (
            <g>
              <path
                d="M-15 -126 C-12 -102, 4 -86, 24 -84 C29 -84, 30 -77, 23 -75 C2 -75, -20 -88, -24 -118 Z"
                fill={sariMain}
                stroke="#211D1A"
                strokeWidth="1.7"
              />
              {armAction === "holding_plate" && (
                <DentedTinPlate x={32} y={-78} scale={0.72} />
              )}
              <path
                d="M20 -83 C26 -83, 33 -80, 34 -76 C33 -72, 24 -73, 19 -76 Z"
                fill={skinBase}
                stroke="#211D1A"
                strokeWidth="1.4"
              />
            </g>
          )}
          {holdingBundle && <ClothBundle x={24} y={-88} scale={0.62} fuller={bundleFuller} />}
        </g>
      </g>
    );
  }

  // Standing / Walking posture
  const isWalking = posture === "walking";
  const stride = isWalking ? Math.sin(walkPhase) : 0;
  const bob = isWalking ? Math.abs(Math.cos(walkPhase)) * 5 : 0;
  const stoop = isElderly ? 10 : 0;
  const bodyH = isYoung ? 268 : 246;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
      {showContactShadow && (
        <ellipse cx={stoop * 0.5} cy={2} rx={42} ry={9.5} fill="#12161B" fillOpacity="0.3" />
      )}

      {/* Feet */}
      <g transform={`translate(${-stride * 15}, ${-Math.max(0, -stride) * 4})`}>
        <ellipse cx={-6} cy={-2} rx={11.5} ry={4.6} fill={skinShadow} stroke="#211D1A" strokeWidth="1.4" />
      </g>
      <g transform={`translate(${stride * 15}, ${-Math.max(0, stride) * 4})`}>
        <ellipse cx={12} cy={-2} rx={12.5} ry={4.8} fill={skinBase} stroke="#211D1A" strokeWidth="1.5" />
      </g>

      <g transform={`translate(0, ${-bob})`}>
        {/* Lower sari skirt */}
        <path
          d={`M${-26 - stride * 4} -8 L${-22} ${-bodyH * 0.52} L${22 + stoop * 0.3} ${-bodyH * 0.52} L${28 + stride * 7} -8 C12 -2, -12 -2, ${-26 - stride * 4} -8 Z`}
          fill={sariMain}
          stroke="#211D1A"
          strokeWidth="2"
        />
        <path
          d={`M${-26 - stride * 4} -8 L${-22} ${-bodyH * 0.52} L${22 + stoop * 0.3} ${-bodyH * 0.52} L${28 + stride * 7} -8 Z`}
          fill="url(#cottonWeaveTex)"
        />
        <path
          d={`M-7 ${-bodyH * 0.5} L-10 -6 M5 ${-bodyH * 0.5} L8 -6 M16 ${-bodyH * 0.48} L19 -8`}
          stroke={sariShadow}
          strokeWidth="2"
          strokeOpacity="0.65"
        />
        <path
          d={`M${-26 - stride * 4} -11 C-10 -6, 12 -6, ${28 + stride * 7} -11`}
          stroke={sariBorder}
          strokeWidth="5"
          fill="none"
        />

        {/* Upper torso with soft sloping shoulders */}
        <path
          d={`M${-22} ${-bodyH * 0.51} C${-24} ${-bodyH * 0.67}, ${-16 + stoop * 0.6} ${-bodyH * 0.79}, ${stoop} ${-bodyH * 0.8} C${16 + stoop} ${-bodyH * 0.79}, ${24 + stoop * 0.8} ${-bodyH * 0.67}, ${22 + stoop * 0.3} ${-bodyH * 0.51} Z`}
          fill={sariMain}
          stroke="#211D1A"
          strokeWidth="2"
        />
        {/* Diagonal sari anchal */}
        <path
          d={`M${-16 + stoop * 0.4} ${-bodyH * 0.77} C${2 + stoop * 0.5} ${-bodyH * 0.67}, ${16 + stoop * 0.3} ${-bodyH * 0.55}, ${23 + stoop * 0.3} ${-bodyH * 0.44} L${9} ${-bodyH * 0.44} C${-4} ${-bodyH * 0.57}, ${-20} ${-bodyH * 0.67}, ${-23} ${-bodyH * 0.71} Z`}
          fill={sariShadow}
          fillOpacity="0.5"
        />
        <path
          d={`M${-16 + stoop * 0.4} ${-bodyH * 0.77} Q${4 + stoop * 0.4} ${-bodyH * 0.61} ${22 + stoop * 0.3} ${-bodyH * 0.45}`}
          stroke={sariBorder}
          strokeWidth="3.3"
          fill="none"
        />

        {/* Bamboo walking stick (লাঠি) */}
        {holdingStick && (
          <g>
            <path
              d={`M${34 + stoop - stride * 5} ${-bodyH * 0.55} L${47 + stoop + stride * 4} 0`}
              stroke="#6D573B"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d={`M${34 + stoop - stride * 5} ${-bodyH * 0.55} L${47 + stoop + stride * 4} 0`}
              stroke="#241C13"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        )}

        {/* Cloth bundle tucked under left/back arm */}
        {holdingBundle && (
          <ClothBundle
            x={-21 + stoop * 0.3}
            y={-bodyH * 0.54}
            scale={0.64}
            fuller={bundleFuller}
            rotation={-8}
          />
        )}

        {/* Tapered front arm & natural hand (proper filled shaded sleeve — ZERO thin stick-line!) */}
        {armAction === "stamping_thumb" ? (
          <g>
            {/* Shaded tapered sari sleeve + forearm reaching down smoothly onto registry deed */}
            <path
              d={`M${8 + stoop * 0.7} ${-bodyH * 0.77} C${28 + actionLift * 10} ${-bodyH * 0.72}, ${48 + actionLift * 18} ${-bodyH * 0.62 + actionLift * 16}, ${64 + actionLift * 20} ${-bodyH * 0.50 + actionLift * 22} L${56 + actionLift * 20} ${-bodyH * 0.44 + actionLift * 22} C${40 + actionLift * 16} ${-bodyH * 0.55 + actionLift * 15}, ${22 + actionLift * 8} ${-bodyH * 0.64}, ${4 + stoop * 0.6} ${-bodyH * 0.69} Z`}
              fill={sariMain}
              stroke="#211D1A"
              strokeWidth="1.8"
            />
            <ellipse
              cx={64 + actionLift * 20}
              cy={-bodyH * 0.46 + actionLift * 22}
              rx={7.5}
              ry={5.2}
              fill={skinBase}
              stroke="#211D1A"
              strokeWidth="1.4"
            />
            <circle cx={69 + actionLift * 20} cy={-bodyH * 0.45 + actionLift * 22} r={3.2} fill="#1E2D59" />
          </g>
        ) : armAction === "pedaling_dheki" ? (
          <g>
            {/* Both arms reaching forward cleanly to grip the wooden bamboo dheki support bar! */}
            <path
              d={`M${6 + stoop * 0.6} ${-bodyH * 0.76} L${48 + stoop * 0.4} ${-bodyH * 0.68} L${46 + stoop * 0.4} ${-bodyH * 0.61} L${2 + stoop * 0.5} ${-bodyH * 0.68} Z`}
              fill={sariMain}
              stroke="#211D1A"
              strokeWidth="1.7"
            />
            <circle cx={50 + stoop * 0.4} cy={-bodyH * 0.64} r={5.5} fill={skinBase} stroke="#211D1A" strokeWidth="1.4" />
          </g>
        ) : armAction === "knocking" ? (
          <g>
            {/* Raised trembling hand knocking rhythmically against Kamal's closed timber door! */}
            {(() => {
              const knockTap = frame !== undefined ? Math.max(0, Math.sin(frame * 0.45)) * 12 : 6;
              return (
                <>
                  <path
                    d={`M${8 + stoop * 0.7} ${-bodyH * 0.77} C${28 + knockTap * 0.4} ${-bodyH * 0.80}, ${42 + knockTap * 0.7} ${-bodyH * 0.86}, ${56 + knockTap} ${-bodyH * 0.84} L${52 + knockTap} ${-bodyH * 0.76} C${36 + knockTap * 0.6} ${-bodyH * 0.78}, ${22 + knockTap * 0.3} ${-bodyH * 0.73}, ${4 + stoop * 0.6} ${-bodyH * 0.70} Z`}
                    fill={sariMain}
                    stroke="#211D1A"
                    strokeWidth="1.8"
                  />
                  <ellipse cx={58 + knockTap} cy={-bodyH * 0.80} rx={6.8} ry={5.4} fill={skinBase} stroke="#211D1A" strokeWidth="1.5" />
                </>
              );
            })()}
          </g>
        ) : armAction === "clinging_pillar" ? (
          <g>
            {/* Both frail standing arms reaching forward to grip verandah wooden/concrete pillar */}
            <path
              d={`M${6 + stoop * 0.6} ${-bodyH * 0.77} C${22 + stoop * 0.5} ${-bodyH * 0.74}, ${36 + stoop * 0.4} ${-bodyH * 0.71}, ${52 + stoop * 0.4} ${-bodyH * 0.70} L${50 + stoop * 0.4} ${-bodyH * 0.62} C${34 + stoop * 0.4} ${-bodyH * 0.63}, ${20 + stoop * 0.5} ${-bodyH * 0.66}, ${2 + stoop * 0.5} ${-bodyH * 0.69} Z`}
              fill={sariMain}
              stroke="#211D1A"
              strokeWidth="1.8"
            />
            <path
              d={`M${48 + stoop * 0.4} ${-bodyH * 0.70} C${56 + stoop * 0.4} ${-bodyH * 0.71}, ${61 + stoop * 0.4} ${-bodyH * 0.66}, ${58 + stoop * 0.4} ${-bodyH * 0.61} L${48 + stoop * 0.4} ${-bodyH * 0.61} Z`}
              fill={skinBase}
              stroke="#211D1A"
              strokeWidth="1.5"
            />
          </g>
        ) : (
          <g>
            {/* Filled tapered sleeve (ZERO black centerline wire!) */}
            <path
              d={`M${6 + stoop * 0.6} ${-bodyH * 0.77} C${18 + stoop * 0.7} ${-bodyH * 0.69}, ${26 + stoop - stride * 4} ${-bodyH * 0.61}, ${35 + stoop - stride * 5} ${-bodyH * 0.56} L${29 + stoop - stride * 5} ${-bodyH * 0.49} C${18 + stoop * 0.7} ${-bodyH * 0.55}, ${10 + stoop * 0.6} ${-bodyH * 0.63}, ${2 + stoop * 0.5} ${-bodyH * 0.70} Z`}
              fill={sariMain}
              stroke="#211D1A"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d={`M${31 + stoop - stride * 5} ${-bodyH * 0.55} C${36 + stoop - stride * 5} ${-bodyH * 0.56}, ${40 + stoop - stride * 5} ${-bodyH * 0.52}, ${38 + stoop - stride * 5} ${-bodyH * 0.48} C${35 + stoop - stride * 5} ${-bodyH * 0.47}, ${30 + stoop - stride * 5} ${-bodyH * 0.49}, ${31 + stoop - stride * 5} ${-bodyH * 0.55} Z`}
              fill={skinBase}
              stroke="#211D1A"
              strokeWidth="1.5"
            />
          </g>
        )}

        {/* Head & Neck */}
        <g transform={`translate(${stoop + 3}, ${-bodyH * 0.89 + effBreath}) rotate(${isElderly ? 6 : 0})`}>
          <rect x={-6.5} y={13} width={13} height={14} rx={5} fill={skinShadow} />
          <circle cx={-19} cy={3} r={12.5} fill={hairShadow} stroke="#211D1A" strokeWidth="1.7" />
          <circle cx={-17} cy={1} r={9.5} fill={hairColor} />
          <ellipse cx={-15.5} cy={2} rx={3.5} ry={5.5} fill={skinBase} stroke="#211D1A" strokeWidth="1.3" />
          <path
            d="M-17 -7 C-18 -26, 15 -27, 19 -5 C20 11, 11 23, 0 23 C-12 23, -17 11, -17 -7 Z"
            fill={skinBase}
            stroke="#211D1A"
            strokeWidth="1.9"
          />
          <path d="M-16 4 C-14 15, -6 21, 3 21 C-5 17, -11 10, -12 1 Z" fill={skinShadow} fillOpacity="0.42" />
          <path
            d="M-18 -5 C-18 -27, 16 -28, 19 -8 C10 -16, -6 -16, -14 -5 Z"
            fill={hairColor}
            stroke="#211D1A"
            strokeWidth="1.6"
          />
          {(isElderly || coldTint) && (
            <path
              d="M-23 16 C-27 -15, -13 -30, 14 -26 C0 -23, -15 -13, -16 16 Z"
              fill={sariMain}
              stroke="#211D1A"
              strokeWidth="1.6"
            />
          )}
          {age === "mid_age" && <circle cx={7.5} cy={5.5} r={1.8} fill="#E4B84A" />}
          <path d="M4.5 -2 L7.5 5.8 L2.8 7.5" stroke="#6E4E3B" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          {isElderly && (
            <g stroke={skinShadow} strokeWidth="1" fill="none" strokeOpacity="0.65">
              <path d="M-7 -11 Q2 -13 10 -11" />
              <path d="M-5 8 Q-3 12 -1 14" />
            </g>
          )}
          <ExpressiveEyes
            leftX={-3.5}
            rightX={10.5}
            y={-3}
            expression={expression}
            blink={effBlink}
            cataract={isElderly}
            browColor={isElderly ? "#6B6A64" : "#221D1A"}
            scale={0.8}
            idPrefix={`${eyePrefix}_stand`}
          />
          <PhoneticMouth x={3.5} y={13} shape={mouthShape} expression={expression} lipColor={lipColor} scale={0.78} toothless={isElderly} coldBlue={coldTint} />
        </g>
      </g>
    </g>
  );
};
