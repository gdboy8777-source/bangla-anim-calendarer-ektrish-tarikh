import React from "react";
import { HERO_COLORS } from "../styles/palette";
import { AsthmaInhaler, HandTorch } from "../props/HeroProps";
import { ExpressiveEyes, Expression, MouthShape, PhoneticMouth } from "./MouthAndFace";

type CommonRigProps = {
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
 * Character Rig: রাসেল (Rasel — Narrator)
 * Variants: adult (~30 office shirt), present (35-40 wearing Ma's blue wool sweater!), child_7 (standing or seated).
 */
export const RaselRig: React.FC<
  CommonRigProps & {
    variant?: "adult" | "present" | "child_7";
    age?: "adult" | "present";
    wearingBlueSweater?: boolean;
    posture?: "standing" | "seated" | "seated_chair" | "kneeling" | "hunched";
    armPose?:
      | "neutral"
      | "holding_torch"
      | "torch_down"
      | "clutching_sweater"
      | "head_bowed"
      | "hugging_feet"
      | "holding_head"
      | "writing"
      | "holding_inhaler";
    torchAngleDeg?: number;
    torchBeamLength?: number;
    holdingBag?: boolean;
    headTiltDeg?: number;
  }
> = ({
  x,
  y,
  scale = 1,
  facing = "right",
  variant,
  age,
  wearingBlueSweater,
  posture = "standing",
  armPose = "neutral",
  torchAngleDeg = 4,
  torchBeamLength = 520,
  expression = "guilty",
  mouthShape = "X",
  blink = false,
  frame,
  breathOffset = 0,
  walkPhase = 0,
  holdingBag = false,
  headTiltDeg = 0,
  showContactShadow = true,
  idPrefix,
}) => {
  const effBlink = blink || (frame !== undefined ? frame % 118 >= 114 : false);
  const effBreath = breathOffset !== 0 ? breathOffset : frame !== undefined ? Math.sin(frame * 0.072) * 2.0 : 0;
  const eyePrefix = idPrefix || `raselEye_${Math.round(x)}_${Math.round(y)}_${posture}`;
  const resolvedVariant = variant ?? (wearingBlueSweater || age === "present" ? "present" : "adult");
  const flipX = facing === "left" ? -1 : 1;
  const isChild = resolvedVariant === "child_7";
  const isPresent = resolvedVariant === "present" || Boolean(wearingBlueSweater);

  const skinBase = isPresent ? "#BD8E6F" : "#C99674";
  const skinShadow = "#9D6E51";

  if (isChild) {
    if (posture === "seated") {
      return (
        <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
          {showContactShadow && <ellipse cx={0} cy={4} rx={34} ry={8} fill="#160F0A" fillOpacity="0.34" />}
          {/* Cross-legged shorts & tucked calves */}
          <path
            d="M-32 -8 C-28 -26, 28 -26, 34 -8 C36 2, 16 6, 0 5 C-18 6, -34 2, -32 -8 Z"
            fill="#59554C"
            stroke="#221C18"
            strokeWidth="1.8"
          />
          <ellipse cx={-24} cy={1} rx={9} ry={4} fill={skinShadow} stroke="#221C18" strokeWidth="1.4" />
          <ellipse cx={22} cy={2} rx={9} ry={4} fill={skinBase} stroke="#221C18" strokeWidth="1.4" />
          {/* Cotton shirt torso */}
          <path
            d="M-21 -74 C-14 -82, 14 -82, 21 -74 L24 -22 C8 -18, -8 -18, -24 -22 Z"
            fill="#CCB792"
            stroke="#221C18"
            strokeWidth="1.9"
          />
          {/* Natural child arms leaning toward rice plate */}
          <path d="M-19 -68 C-28 -54, -26 -38, -14 -30" stroke="#CCB792" strokeWidth="9" strokeLinecap="round" fill="none" />
          <path d="M-19 -68 C-28 -54, -26 -38, -14 -30" stroke="#221C18" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <path d="M19 -68 C27 -52, 26 -34, 16 -24" stroke="#CCB792" strokeWidth="9" strokeLinecap="round" fill="none" />
          <path d="M19 -68 C27 -52, 26 -34, 16 -24" stroke="#221C18" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <circle cx={15} cy={-23} r={5} fill={skinBase} stroke="#221C18" strokeWidth="1.3" />
          {/* Head */}
          <g transform={`translate(2, ${-102 + effBreath})`}>
            <rect x={-5.5} y={12} width={11} height={11} rx={4} fill={skinShadow} />
            <ellipse cx={-16} cy={1} rx={3.5} ry={5} fill={skinBase} stroke="#221C18" strokeWidth="1.2" />
            <ellipse cx={0} cy={0} rx={18} ry={20} fill={skinBase} stroke="#221C18" strokeWidth="1.8" />
            <path d="M-19 -4 C-19 -24, 18 -25, 19 -6 C10 -14, -8 -14, -19 -4 Z" fill="#1F1A17" />
            <ExpressiveEyes leftX={-4} rightX={9} y={-2} expression={expression} blink={effBlink} scale={0.82} idPrefix={`${eyePrefix}_c7s`} />
            <PhoneticMouth x={3} y={10.5} shape={mouthShape} expression={expression} scale={0.78} />
          </g>
        </g>
      );
    }

    return (
      <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
        {showContactShadow && <ellipse cx={0} cy={2} rx={26} ry={7} fill="#12161B" fillOpacity="0.3" />}
        <rect x={-13} y={-44} width={9} height={42} rx={4} fill={skinBase} stroke="#231D1A" strokeWidth="1.7" />
        <rect x={5} y={-44} width={9} height={42} rx={4} fill={skinBase} stroke="#231D1A" strokeWidth="1.7" />
        <path d="M-19 -68 L19 -68 L22 -40 L2 -40 L0 -52 L-2 -40 L-22 -40 Z" fill="#5D5950" stroke="#231D1A" strokeWidth="1.8" />
        <path d="M-21 -116 C-15 -123, 15 -123, 21 -116 L24 -66 L-24 -66 Z" fill="#C9B48E" stroke="#231D1A" strokeWidth="1.9" />
        {/* Arms */}
        <path d="M-20 -110 L-27 -72" stroke="#C9B48E" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M20 -110 L27 -72" stroke="#C9B48E" strokeWidth="8.5" strokeLinecap="round" />
        <circle cx={-27} cy={-70} r={4.5} fill={skinBase} stroke="#231D1A" strokeWidth="1.3" />
        <circle cx={27} cy={-70} r={4.5} fill={skinBase} stroke="#231D1A" strokeWidth="1.3" />
        <g transform={`translate(0, ${-144 + effBreath})`}>
          <rect x={-5} y={12} width={10} height={10} rx={4} fill={skinShadow} />
          <ellipse cx={-16} cy={1} rx={3.5} ry={5} fill={skinBase} stroke="#231D1A" strokeWidth="1.2" />
          <ellipse cx={0} cy={0} rx={18} ry={20} fill={skinBase} stroke="#231D1A" strokeWidth="1.9" />
          <path d="M-19 -4 C-19 -24, 18 -25, 19 -6 C10 -14, -8 -14, -19 -4 Z" fill="#1F1A17" />
          <ExpressiveEyes leftX={-4} rightX={9} y={-2} expression={expression} blink={effBlink} scale={0.82} idPrefix={`${eyePrefix}_c7`} />
          <PhoneticMouth x={3} y={11} shape={mouthShape} expression={expression} scale={0.78} />
        </g>
      </g>
    );
  }

  const shirtFill = isPresent ? HERO_COLORS.sweaterBlueBase : "#D5D9DA";
  const shirtShadow = isPresent ? HERO_COLORS.sweaterBlueDark : "#ADB4B8";
  const isWalking = posture === "standing" && walkPhase !== 0;
  const stride = isWalking ? Math.sin(walkPhase) : 0;
  const bob = isWalking ? Math.abs(Math.cos(walkPhase)) * 4.5 : 0;
  const leftFootLift = isWalking ? Math.max(0, -Math.cos(walkPhase)) * 6 : 0;
  const rightFootLift = isWalking ? Math.max(0, Math.cos(walkPhase)) * 6 : 0;
  // Exact seamless waist-overlap drops (ZERO floating-torso gap!)
  const torsoDropY =
    posture === "kneeling"
      ? 96
      : posture === "hunched"
        ? 18
        : posture === "seated"
          ? 100
          : posture === "seated_chair"
            ? 62
            : -bob;
  const torsoLeanDeg =
    posture === "kneeling"
      ? armPose === "hugging_feet"
        ? 28
        : 14
      : posture === "hunched"
        ? 16
        : armPose === "writing"
          ? 11
          : armPose === "torch_down"
            ? 14
            : 0;
  const effHeadTilt =
    headTiltDeg !== 0
      ? headTiltDeg
      : armPose === "torch_down"
        ? 20
        : armPose === "writing"
          ? 14
          : 0;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
      {showContactShadow && (
        <ellipse
          cx={posture === "seated_chair" ? 16 : 0}
          cy={2}
          rx={posture === "kneeling" || posture === "seated" ? 56 : 45}
          ry={10}
          fill="#12161B"
          fillOpacity="0.32"
        />
      )}
      {posture === "kneeling" ? (
        <g>
          {/* Kneeling folded legs & tucked shoes grounded firmly on earth */}
          <path d="M-38 -8 C-30 -48, 28 -48, 36 -10 L26 -3 L-36 -3 Z" fill="#393E44" stroke="#1C1F22" strokeWidth="2" />
          <path d="M-16 -38 Q6 -26 24 -12" stroke="#24282C" strokeWidth="2" fill="none" />
          <ellipse cx={-34} cy={-3} rx={13} ry={5} fill="#2A2421" stroke="#141110" strokeWidth="1.4" />
        </g>
      ) : posture === "seated" ? (
        <g>
          {/* Cross-legged floor-seated trousers (hip joins seamlessly with torso bottom at y=-38 — ZERO gap!) */}
          <path
            d="M-48 -10 C-46 -40, -18 -50, 0 -46 C18 -50, 46 -40, 48 -10 C44 2, 16 4, 0 0 C-16 4, -44 2, -48 -10 Z"
            fill="#393E44"
            stroke="#1C1F22"
            strokeWidth="2"
          />
          {/* Crossed knee crease folds & tucked ankles/feet */}
          <path d="M-40 -18 C-18 -26, 8 -20, 32 -8 M40 -18 C20 -26, -6 -22, -26 -8" stroke="#23272B" strokeWidth="2.2" fill="none" />
          <ellipse cx={-28} cy={-2} rx={12} ry={4.6} fill="#2A2421" stroke="#141110" strokeWidth="1.4" />
          <ellipse cx={28} cy={-2} rx={12} ry={4.6} fill="#2A2421" stroke="#141110" strokeWidth="1.4" />
        </g>
      ) : posture === "seated_chair" ? (
        <g>
          {/* Chair-seated 3/4 legs: horizontal thighs resting on seat (y=-82..-54) + bent knee + vertical trouser shins + grounded shoes! */}
          <path
            d="M-18 -74 C6 -78, 36 -74, 46 -60 L46 -6 L30 -6 L30 -52 C14 -50, -8 -52, -22 -56 Z"
            fill="#2E3338"
            stroke="#1C1F22"
            strokeWidth="1.8"
          />
          <ellipse cx={42} cy={-3} rx={13} ry={4.8} fill="#221D1A" stroke="#141110" strokeWidth="1.4" />
          <path
            d="M-30 -84 C-4 -88, 38 -86, 56 -68 C62 -58, 58 -16, 54 -5 L32 -5 C32 -28, 32 -48, 24 -54 C6 -52, -16 -54, -30 -58 Z"
            fill="#393E44"
            stroke="#1C1F22"
            strokeWidth="2"
          />
          <path d="M24 -54 C36 -58, 48 -62, 54 -68" stroke="#23272B" strokeWidth="2.2" fill="none" />
          <ellipse cx={48} cy={-2} rx={14} ry={5} fill="#2A2421" stroke="#141110" strokeWidth="1.4" />
        </g>
      ) : (
        <g>
          {/* Articulated back leg + shoe */}
          <path
            d={`M-18 -136 L-4 -136 L${-6 - stride * 18} ${-7 - leftFootLift} L${-24 - stride * 18} ${-7 - leftFootLift} Z`}
            fill="#2E3338"
            stroke="#1C1F22"
            strokeWidth="2"
          />
          <ellipse cx={-13 - stride * 18} cy={-3 - leftFootLift} rx={14} ry={5.2} fill="#2A2421" stroke="#141110" strokeWidth="1.4" />
          {/* Articulated front leg + shoe */}
          <path
            d={`M4 -136 L22 -136 L${25 + stride * 18} ${-7 - rightFootLift} L${6 + stride * 18} ${-7 - rightFootLift} Z`}
            fill="#393E44"
            stroke="#1C1F22"
            strokeWidth="2"
          />
          <ellipse cx={16 + stride * 18} cy={-3 - rightFootLift} rx={15} ry={5.2} fill="#2A2421" stroke="#141110" strokeWidth="1.4" />
          {/* Pelvis / belt join */}
          <rect x={-24} y={-140} width={48} height={14} fill="#393E44" />
          <rect x={-25} y={-140} width={50} height={6.5} fill="#2B221D" />
        </g>
      )}

      {/* Torso, arms & head group (respects walk bob, seated drop, or kneeling grief lean) */}
      <g transform={`translate(0, ${torsoDropY}) rotate(${torsoLeanDeg}, 0, -138)`}>
      {/* Natural sloped torso (Office shirt OR Ma's new blue wool sweater) */}
      <path
        d="M-10 -234 C-22 -232, -31 -224, -33 -212 L-30 -134 L30 -134 L33 -212 C31 -224, 22 -232, 10 -234 Z"
        fill={shirtFill}
        stroke="#1B1F24"
        strokeWidth="2"
      />
      {isPresent && (
        <path
          d="M-10 -233 C-21 -231, -30 -223, -32 -211 L-29 -135 L29 -135 L32 -211 C30 -223, 21 -231, 10 -233 Z"
          fill="url(#woolKnitTex)"
        />
      )}
      <path d="M-31 -216 L-12 -224 L-15 -135 L-29 -135 Z" fill={shirtShadow} fillOpacity="0.42" />
      {isPresent ? (
        <g>
          <path d="M-11 -234 L0 -216 L11 -234" fill="#CBD0D3" stroke="#1E2328" strokeWidth="1.5" />
          <path d="M-14 -233 L0 -212 L14 -233" fill="none" stroke={HERO_COLORS.sweaterBlueLight} strokeWidth="3.8" />
          <rect x={-30} y={-143} width={60} height={9} fill={HERO_COLORS.sweaterBlueDark} />
        </g>
      ) : (
        <g>
          <path d="M-10 -234 L0 -218 L10 -234" fill="none" stroke="#858E94" strokeWidth="1.9" />
          <line x1={0} y1={-218} x2={0} y2={-136} stroke="#9BA3A8" strokeWidth="1.3" />
        </g>
      )}

      {/* Natural curved sleeves & tapered hands */}
      <path
        d={
          posture === "kneeling"
            ? "M-26 -216 C-12 -184, 16 -156, 38 -142 L30 -134 C8 -150, -18 -178, -32 -204 Z"
            : armPose === "writing"
              ? "M-24 -216 C-12 -188, 12 -168, 42 -162 L38 -150 C6 -158, -20 -180, -32 -204 Z"
              : `M-31 -218 C${-38 + stride * 8} -194, ${-40 + stride * 12} -168, ${-38 + stride * 14} -144 L${-27 + stride * 14} -144 C${-26 + stride * 10} -166, ${-24 + stride * 6} -188, -22 -204 Z`
        }
        fill={shirtFill}
        stroke="#1B1F24"
        strokeWidth="1.9"
      />
      {armPose === "holding_torch" || armPose === "torch_down" ? (
        <g>
          {/* Front arm angled downward (torch_down) or forward gripping the ribbed hand flashlight! */}
          <path
            d={
              armPose === "torch_down"
                ? "M24 -216 C38 -192, 54 -168, 70 -144 L59 -136 C42 -160, 28 -182, 16 -202 Z"
                : "M26 -216 C40 -196, 52 -178, 68 -170 L64 -158 C44 -166, 30 -184, 18 -204 Z"
            }
            fill={shirtFill}
            stroke="#1B1F24"
            strokeWidth="1.9"
          />
          <HandTorch
            x={armPose === "torch_down" ? 72 : 74}
            y={armPose === "torch_down" ? -138 : -163}
            angleDeg={armPose === "torch_down" ? (torchAngleDeg !== 4 ? torchAngleDeg : 32) : torchAngleDeg}
            beamOn={true}
            beamLength={torchBeamLength}
          />
          <ellipse
            cx={armPose === "torch_down" ? 66 : 68}
            cy={armPose === "torch_down" ? -140 : -163}
            rx={6.8}
            ry={5.6}
            fill={skinBase}
            stroke="#211D1A"
            strokeWidth="1.5"
          />
        </g>
      ) : armPose === "writing" ? (
        <g>
          {/* Front arm resting forward at desk height gripping a blue ballpoint pen onto open notebook */}
          <path
            d="M24 -216 C34 -198, 52 -192, 74 -196 L72 -184 C46 -180, 26 -188, 16 -204 Z"
            fill={shirtFill}
            stroke="#1B1F24"
            strokeWidth="1.9"
          />
          <ellipse cx={75} cy={-191} rx={7} ry={5} fill={skinBase} stroke="#211D1A" strokeWidth="1.5" />
          <line x1={71} y1={-196} x2={90} y2={-186} stroke="#244B7A" strokeWidth="3.4" strokeLinecap="round" />
          <circle cx={91} cy={-185.5} r={1.6} fill="#142238" />
        </g>
      ) : armPose === "holding_inhaler" ? (
        <g>
          {/* Seated Rasel holding Ma's empty blue asthma inhaler gently over his lap */}
          <path
            d="M24 -216 C32 -186, 38 -162, 48 -144 L36 -138 C26 -158, 20 -182, 16 -204 Z"
            fill={shirtFill}
            stroke="#1B1F24"
            strokeWidth="1.9"
          />
          <AsthmaInhaler x={50} y={-142} scale={0.56} rotation={-18} mode="empty" />
          <ellipse cx={45} cy={-139} rx={6.8} ry={5} fill={skinBase} stroke="#211D1A" strokeWidth="1.5" />
        </g>
      ) : (
        <g>
          <path
            d={
              posture === "kneeling"
                ? "M26 -216 C38 -186, 46 -156, 54 -138 L42 -134 C34 -152, 26 -180, 18 -204 Z"
                : `M31 -218 C${38 - stride * 8} -194, ${40 - stride * 12} -168, ${38 - stride * 14} -144 L${27 - stride * 14} -144 C${26 - stride * 10} -166, ${24 - stride * 6} -188, 22 -204 Z`
            }
            fill={shirtFill}
            stroke="#1B1F24"
            strokeWidth="1.9"
          />
          <path
            d={
              posture === "kneeling"
                ? "M44 -138 C51 -136, 56 -130, 52 -125 C47 -124, 41 -128, 41 -134 Z"
                : `M${37 - stride * 14} -144 C${39 - stride * 14} -136, ${34 - stride * 14} -131, ${29 - stride * 14} -133 C${26 - stride * 14} -136, ${27 - stride * 14} -142, ${29 - stride * 14} -144 Z`
            }
            fill={skinBase}
            stroke="#211D1A"
            strokeWidth="1.5"
          />
        </g>
      )}
      {/* Sculpted back hand */}
      <path
        d={
          posture === "kneeling"
            ? "M32 -142 C38 -140, 44 -135, 41 -129 C36 -127, 29 -131, 29 -138 Z"
            : armPose === "writing"
              ? "M38 -160 C44 -158, 48 -153, 45 -148 C40 -147, 35 -151, 35 -156 Z"
              : `M${-37 + stride * 14} -144 C${-39 + stride * 14} -136, ${-34 + stride * 14} -131, ${-29 + stride * 14} -133 C${-26 + stride * 14} -136, ${-27 + stride * 14} -142, ${-29 + stride * 14} -144 Z`
        }
        fill={skinBase}
        stroke="#211D1A"
        strokeWidth="1.5"
      />
      {posture === "standing" && armPose !== "holding_torch" && armPose !== "torch_down" && (
        <rect x={27 - stride * 14} y={-150} width={11} height={4.5} rx={1.5} fill="#2A2624" />
      )}

      {holdingBag && posture === "standing" && (
        <g transform={`translate(${39 - stride * 14}, -133)`}>
          <path d="M-9 0 C-9 -10, 9 -10, 9 0" fill="none" stroke="#2D231C" strokeWidth="2.8" />
          <rect x={-23} y={0} width={46} height={36} rx={4} fill="#4A392E" stroke="#1E1612" strokeWidth="2" />
          <path d="M-23 12 L23 12" stroke="#2A1F18" strokeWidth="1.8" />
        </g>
      )}

      {/* Head with ears & natural hairline */}
      <g transform={`translate(0, ${-261 + effBreath}) rotate(${effHeadTilt})`}>
        <rect x={-8.5} y={13} width={17} height={18} rx={6} fill={skinShadow} />
        <ellipse cx={-19.5} cy={1} rx={3.8} ry={6.2} fill={skinShadow} stroke="#211D1A" strokeWidth="1.4" />
        <ellipse cx={19.5} cy={1} rx={3.6} ry={5.8} fill={skinBase} stroke="#211D1A" strokeWidth="1.4" />
        <path
          d="M-19 -8 C-20 -28, 19 -29, 20 -6 C21 12, 13 25, 0 25 C-13 25, -20 13, -19 -8 Z"
          fill={skinBase}
          stroke="#211D1A"
          strokeWidth="1.9"
        />
        <path d="M-18 2 C-16 15, -8 23, 3 23 C-6 18, -11 11, -12 0 Z" fill={skinShadow} fillOpacity="0.42" />
        <path
          d="M-21 -5 C-22 -31, 15 -34, 21 -11 C16 -17, 7 -19, -4 -16 C-11 -14, -15 -9, -21 -5 Z"
          fill="#1D1917"
          stroke="#120F0E"
          strokeWidth="1.5"
        />
        {isPresent && (
          <path d="M-13 11 C-9 22, 9 22, 14 11 C7 18, -7 18, -13 11 Z" fill="#473A32" fillOpacity="0.26" />
        )}
        <path d="M3.5 -2 L6.5 6.8 L2 8.5" stroke="#7A5640" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <ExpressiveEyes
          leftX={-5}
          rightX={9.5}
          y={-3}
          expression={expression}
          blink={effBlink}
          lookOffsetX={2.0}
          lookOffsetY={expression === "guilty" ? 1.5 : 0}
          scale={0.82}
          idPrefix={`${eyePrefix}_adult`}
        />
        <PhoneticMouth x={2.5} y={14} shape={mouthShape} expression={expression} scale={0.82} />
      </g>
      </g>
    </g>
  );
};

/**
 * Character Rig: কামাল (Kamal — Elder brother, heavier build, rural grocer)
 */
export const KamalRig: React.FC<
  CommonRigProps & {
    variant?: "adult" | "present" | "child_11";
    age?: "adult" | "present";
    posture?: "standing" | "seated" | "kneeling";
    armPose?: "neutral" | "holding_head";
  }
> = ({
  x,
  y,
  scale = 1,
  facing = "right",
  variant,
  age,
  posture = "standing",
  armPose = "neutral",
  expression = "stern",
  mouthShape = "X",
  blink = false,
  frame,
  breathOffset = 0,
  walkPhase = 0,
  showContactShadow = true,
  idPrefix,
}) => {
  const resolvedVariant = variant ?? age ?? "adult";
  const flipX = facing === "left" ? -1 : 1;
  const effBlink = blink || (frame !== undefined ? (frame + 23) % 124 >= 120 : false);
  const effBreath = breathOffset !== 0 ? breathOffset : frame !== undefined ? Math.sin((frame + 11) * 0.066) * 2.1 : 0;
  const eyePrefix = idPrefix || `kamalEye_${Math.round(x)}_${Math.round(y)}_${posture}`;
  const skinBase = "#BF8B68";
  const skinShadow = "#966749";

  if (resolvedVariant === "child_11") {
    if (posture === "seated") {
      return (
        <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
          {showContactShadow && <ellipse cx={0} cy={4} rx={38} ry={9} fill="#160F0A" fillOpacity="0.34" />}
          <path
            d="M-36 -8 C-32 -28, 32 -28, 38 -8 C40 3, 18 7, 0 6 C-20 7, -38 3, -36 -8 Z"
            fill="#4C544B"
            stroke="#221C18"
            strokeWidth="1.8"
          />
          <ellipse cx={-26} cy={2} rx={10} ry={4.2} fill={skinShadow} stroke="#221C18" strokeWidth="1.4" />
          <ellipse cx={24} cy={2} rx={10} ry={4.2} fill={skinBase} stroke="#221C18" strokeWidth="1.4" />
          <path
            d="M-24 -86 C-16 -94, 16 -94, 24 -86 L28 -24 C10 -19, -10 -19, -28 -24 Z"
            fill="#B7A68C"
            stroke="#221C18"
            strokeWidth="1.9"
          />
          <path d="M-22 -78 C-32 -60, -30 -40, -16 -30" stroke="#B7A68C" strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M-22 -78 C-32 -60, -30 -40, -16 -30" stroke="#221C18" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <path d="M22 -78 C31 -60, 29 -38, 18 -26" stroke="#B7A68C" strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M22 -78 C31 -60, 29 -38, 18 -26" stroke="#221C18" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <circle cx={17} cy={-25} r={5.5} fill={skinBase} stroke="#221C18" strokeWidth="1.3" />
          <g transform={`translate(2, ${-116 + effBreath})`}>
            <rect x={-6} y={13} width={12} height={12} rx={4} fill={skinShadow} />
            <ellipse cx={-17.5} cy={1} rx={3.5} ry={5.5} fill={skinBase} stroke="#221C18" strokeWidth="1.2" />
            <ellipse cx={0} cy={0} rx={19} ry={21} fill={skinBase} stroke="#221C18" strokeWidth="1.8" />
            <path d="M-20 -5 C-21 -26, 19 -27, 20 -7 C10 -15, -8 -15, -20 -5 Z" fill="#1F1A17" />
            <ExpressiveEyes leftX={-4} rightX={9.5} y={-2} expression={expression} blink={effBlink} scale={0.83} idPrefix={`${eyePrefix}_c11s`} />
            <PhoneticMouth x={3} y={11.5} shape={mouthShape} expression={expression} scale={0.8} />
          </g>
        </g>
      );
    }

    return (
      <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
        {showContactShadow && <ellipse cx={0} cy={2} rx={30} ry={8} fill="#12161B" fillOpacity="0.3" />}
        <rect x={-15} y={-58} width={10} height={56} rx={4} fill={skinBase} stroke="#231D1A" strokeWidth="1.8" />
        <rect x={6} y={-58} width={10} height={56} rx={4} fill={skinBase} stroke="#231D1A" strokeWidth="1.8" />
        <path d="M-22 -86 L22 -86 L24 -54 L2 -54 L0 -68 L-2 -54 L-24 -54 Z" fill="#4C544B" stroke="#231D1A" strokeWidth="1.8" />
        <path d="M-24 -144 C-18 -151, 18 -151, 24 -144 L27 -84 L-27 -84 Z" fill="#B5A48B" stroke="#231D1A" strokeWidth="1.9" />
        <path d="M-23 -138 L-30 -92" stroke="#B5A48B" strokeWidth="9.5" strokeLinecap="round" />
        <path d="M23 -138 L30 -92" stroke="#B5A48B" strokeWidth="9.5" strokeLinecap="round" />
        <g transform={`translate(0, ${-174 + effBreath})`}>
          <ellipse cx={0} cy={0} rx={20} ry={22} fill={skinBase} stroke="#231D1A" strokeWidth="1.9" />
          <path d="M-21 -5 C-22 -27, 20 -28, 21 -7 C10 -15, -8 -15, -21 -5 Z" fill="#1F1A17" />
          <ExpressiveEyes leftX={-4} rightX={10} y={-2} expression={expression} blink={effBlink} scale={0.85} idPrefix={`${eyePrefix}_c11`} />
          <PhoneticMouth x={3} y={12} shape={mouthShape} expression={expression} scale={0.82} />
        </g>
      </g>
    );
  }

  const kWalk = posture === "standing" && walkPhase !== 0;
  const kStride = kWalk ? Math.sin(walkPhase) : 0;
  const kBob = kWalk ? Math.abs(Math.cos(walkPhase)) * 4 : 0;
  // Exact seamless waist overlap (ZERO floating-torso gap!)
  const kDropY = posture === "seated" ? 96 : posture === "kneeling" ? 84 : -kBob;
  const kLeanDeg = posture === "kneeling" ? 12 : 0;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
      {showContactShadow && <ellipse cx={0} cy={2} rx={posture === "seated" ? 58 : 50} ry={11} fill="#12161B" fillOpacity="0.34" />}
      {posture === "seated" ? (
        <g>
          {/* Grounded cross-legged checkered lungi with knee folds — overlaps panjabi hem seamlessly at y=-34! */}
          <path
            d="M-52 -10 C-50 -42, -20 -52, 0 -48 C20 -52, 50 -42, 52 -10 C46 3, 18 5, 0 1 C-18 5, -46 3, -52 -10 Z"
            fill="#465D66"
            stroke="#1C2327"
            strokeWidth="2"
          />
          <path d="M-44 -20 C-20 -28, 10 -22, 36 -8 M44 -20 C22 -28, -8 -22, -32 -8" stroke="#26373E" strokeWidth="2.4" fill="none" />
          <path d="M-24 -44 V-4 M0 -46 V0 M24 -44 V-4" stroke="#2A3B42" strokeWidth="1.8" strokeOpacity="0.58" />
          <ellipse cx={-32} cy={-2} rx={12} ry={4.6} fill="#46372C" stroke="#1A1410" strokeWidth="1.4" />
          <ellipse cx={32} cy={-2} rx={12} ry={4.6} fill="#46372C" stroke="#1A1410" strokeWidth="1.4" />
        </g>
      ) : posture === "kneeling" ? (
        <g>
          <path d="M-40 -8 C-32 -50, 32 -50, 38 -10 L28 -3 L-38 -3 Z" fill="#465D66" stroke="#1C2327" strokeWidth="2" />
          <path d="M-18 -40 Q6 -26 24 -12" stroke="#26373E" strokeWidth="2.2" fill="none" />
          <ellipse cx={-34} cy={-2} rx={13} ry={4.8} fill="#46372C" stroke="#1A1410" strokeWidth="1.4" />
        </g>
      ) : (
        <g>
          <ellipse cx={-13 - kStride * 14} cy={-2} rx={14} ry={4.8} fill="#46372C" stroke="#1A1410" strokeWidth="1.4" />
          <ellipse cx={16 + kStride * 14} cy={-2} rx={14} ry={4.8} fill="#46372C" stroke="#1A1410" strokeWidth="1.4" />
          <path
            d={`M-32 -134 L32 -134 L${35 + kStride * 7} -10 C12 -4, -12 -4, ${-35 - kStride * 7} -10 Z`}
            fill="#465D66"
            stroke="#1C2327"
            strokeWidth="2"
          />
          <path d="M-32 -104 H33 M-33 -72 H34 M-34 -40 H34 M-13 -134 V-8 M12 -134 V-8" stroke="#2A3B42" strokeWidth="2" strokeOpacity="0.62" />
          <path d="M-32 -134 L-12 -134 L-16 -8 L-35 -10 Z" fill="#233138" fillOpacity="0.34" />
        </g>
      )}

      <g transform={`translate(0, ${kDropY}) rotate(${kLeanDeg}, 0, -134)`}>
      {/* Sloped broader torso */}
      <path
        d="M-12 -236 C-26 -234, -38 -224, -40 -210 L-41 -130 C-15 -124, 15 -124, 41 -130 L40 -210 C38 -224, 26 -234, 12 -236 Z"
        fill={resolvedVariant === "present" ? "#8E8A80" : "#C6BB9F"}
        stroke="#221E1A"
        strokeWidth="2.1"
      />
      <path d="M-38 -216 L-14 -226 L-18 -128 L-40 -130 Z" fill="#8E846C" fillOpacity="0.42" />
      <path d="M-9 -235 L0 -216 L9 -235 M0 -216 L0 -175" stroke="#5A5344" strokeWidth="1.9" fill="none" />

      {/* Natural arms & hands (with walk counter-swing or holding head in grief!) */}
      {armPose === "holding_head" ? (
        <g>
          <path d="M-38 -216 C-52 -232, -48 -260, -24 -268 L-18 -254 C-34 -248, -36 -232, -28 -206 Z" fill={resolvedVariant === "present" ? "#8E8A80" : "#C6BB9F"} stroke="#221E1A" strokeWidth="1.9" />
          <path d="M38 -216 C52 -232, 48 -260, 24 -268 L18 -254 C34 -248, 36 -232, 28 -206 Z" fill={resolvedVariant === "present" ? "#8E8A80" : "#C6BB9F"} stroke="#221E1A" strokeWidth="1.9" />
          <ellipse cx={-21} cy={-262} rx={6.5} ry={5} fill={skinBase} stroke="#221E1A" strokeWidth="1.5" />
          <ellipse cx={21} cy={-262} rx={6.5} ry={5} fill={skinBase} stroke="#221E1A" strokeWidth="1.5" />
        </g>
      ) : (
        <g>
          <path
            d={`M-38 -216 C${-46 + kStride * 8} -192, ${-48 + kStride * 11} -166, ${-45 + kStride * 12} -142 L${-33 + kStride * 12} -142 C${-32 + kStride * 8} -164, -30 -186, -28 -202 Z`}
            fill={resolvedVariant === "present" ? "#8E8A80" : "#C6BB9F"}
            stroke="#221E1A"
            strokeWidth="1.9"
          />
          <path
            d={`M38 -216 C${46 - kStride * 8} -192, ${48 - kStride * 11} -166, ${45 - kStride * 12} -142 L${33 - kStride * 12} -142 C${32 - kStride * 8} -164, 30 -186, 28 -202 Z`}
            fill={resolvedVariant === "present" ? "#8E8A80" : "#C6BB9F"}
            stroke="#221E1A"
            strokeWidth="1.9"
          />
          <path d={`M${-44 + kStride * 12} -142 C${-47 + kStride * 12} -133, ${-41 + kStride * 12} -128, ${-35 + kStride * 12} -130 C${-32 + kStride * 12} -134, ${-33 + kStride * 12} -140, ${-35 + kStride * 12} -142 Z`} fill={skinBase} stroke="#221E1A" strokeWidth="1.5" />
          <path d={`M${44 - kStride * 12} -142 C${47 - kStride * 12} -133, ${41 - kStride * 12} -128, ${35 - kStride * 12} -130 C${32 - kStride * 12} -134, ${33 - kStride * 12} -140, ${35 - kStride * 12} -142 Z`} fill={skinBase} stroke="#221E1A" strokeWidth="1.5" />
        </g>
      )}

      <g transform={`translate(0, ${-262 + effBreath})`}>
        <rect x={-10} y={13} width={20} height={18} rx={6} fill={skinShadow} />
        <ellipse cx={-22} cy={1} rx={3.8} ry={6.2} fill={skinShadow} stroke="#221E1A" strokeWidth="1.4" />
        <ellipse cx={22} cy={1} rx={3.6} ry={6} fill={skinBase} stroke="#221E1A" strokeWidth="1.4" />
        <path
          d="M-22 -8 C-23 -28, 21 -29, 23 -6 C24 12, 15 25, 0 25 C-15 25, -23 13, -22 -8 Z"
          fill={skinBase}
          stroke="#221E1A"
          strokeWidth="2"
        />
        <path d="M-21 2 C-19 16, -9 23, 3 23 C-7 18, -13 11, -14 0 Z" fill={skinShadow} fillOpacity="0.42" />
        <path
          d="M-23 -6 C-23 -31, 19 -33, 23 -10 C14 -18, -8 -18, -23 -6 Z"
          fill={resolvedVariant === "present" ? "#3A3735" : "#1C1816"}
        />
        <path d="M4 -2 L7 6 L2.5 8" stroke="#754F3B" strokeWidth="1.5" fill="none" />
        <path d="M-4 11 Q3.5 8 11 11" stroke="#221D1A" strokeWidth="3" fill="none" strokeLinecap="round" />
        <ExpressiveEyes leftX={-5} rightX={11} y={-3} expression={expression} blink={effBlink} scale={0.84} idPrefix={`${eyePrefix}_adult`} />
        <PhoneticMouth x={3.5} y={15} shape={mouthShape} expression={expression} scale={0.82} />
      </g>
      </g>
    </g>
  );
};

/**
 * Character Rig: রুনা (Runa — Rasel's wife; strict 2-arm ownership + walk cycle + pen-holding rig)
 */
export const RunaRig: React.FC<
  CommonRigProps & {
    posture?: "standing" | "seated";
    armPose?: "neutral" | "pointing" | "holding_pen" | "akimbo";
    /** Optional pen-tip offset in local rig units when armPose === "holding_pen" */
    penOffset?: { dx: number; dy: number };
  }
> = ({
  x,
  y,
  scale = 1,
  facing = "left",
  posture = "standing",
  expression = "stern",
  mouthShape = "X",
  blink = false,
  frame,
  breathOffset = 0,
  walkPhase = 0,
  armPose = "neutral",
  penOffset = { dx: 0, dy: 0 },
  showContactShadow = true,
  idPrefix,
}) => {
  const flipX = facing === "left" ? -1 : 1;
  const effBlink = blink || (frame !== undefined ? (frame + 41) % 130 >= 126 : false);
  const effBreath = breathOffset !== 0 ? breathOffset : frame !== undefined ? Math.sin((frame + 19) * 0.07) * 1.9 : 0;
  const eyePrefix = idPrefix || `runaEye_${Math.round(x)}_${Math.round(y)}_${posture}`;
  const skinBase = "#CFA07E";
  const skinShadow = "#AA7B5B";
  const isSeated = posture === "seated";
  const stride = !isSeated && walkPhase !== 0 ? Math.sin(walkPhase) : 0;
  const bob = !isSeated && walkPhase !== 0 ? Math.abs(Math.cos(walkPhase)) * 4 : 0;
  const seatDrop = isSeated ? 62 : 0;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
      {showContactShadow && <ellipse cx={0} cy={2} rx={40} ry={9} fill="#12161B" fillOpacity="0.3" />}
      {!isSeated && (
        <g>
          <ellipse cx={-8 - stride * 12} cy={-2} rx={10.5} ry={4.2} fill={skinShadow} stroke="#231D1A" strokeWidth="1.3" />
          <ellipse cx={12 + stride * 12} cy={-2} rx={10.5} ry={4.2} fill={skinBase} stroke="#231D1A" strokeWidth="1.3" />
        </g>
      )}

      <g transform={`translate(0, ${-bob + seatDrop})`}>
        {isSeated ? (
          /* Seated sari lap + bent knees + feet grounded neatly at dining table (fixes #131!) */
          <g transform={`translate(0, ${-seatDrop})`}>
            <path d="M-30 -82 C-6 -88, 34 -86, 52 -70 C58 -60, 54 -16, 48 -4 L22 -4 C24 -26, 22 -48, 16 -54 C2 -52, -16 -54, -28 -58 Z" fill={HERO_COLORS.runaSariBase} stroke="#24191B" strokeWidth="2" />
            <path d="M22 -8 Q35 -4 48 -8" stroke={HERO_COLORS.runaSariBorder} strokeWidth="4.5" fill="none" />
            <ellipse cx={38} cy={-2} rx={11} ry={4.4} fill={skinBase} stroke="#231D1A" strokeWidth="1.3" />
          </g>
        ) : (
          <g>
            <path
              d={`M${-27 - stride * 4} -10 L-21 -142 L23 -142 L${29 + stride * 6} -10 C12 -3, -12 -3, ${-27 - stride * 4} -10 Z`}
              fill={HERO_COLORS.runaSariBase}
              stroke="#24191B"
              strokeWidth="2"
            />
            <path
              d={`M${-27 - stride * 4} -10 L-21 -142 L23 -142 L${29 + stride * 6} -10 Z`}
              fill="url(#cottonWeaveTex)"
            />
            <path
              d={`M${-27 - stride * 4} -14 C-10 -8, 12 -8, ${29 + stride * 6} -14`}
              stroke={HERO_COLORS.runaSariBorder}
              strokeWidth="5.5"
              fill="none"
            />
            <path d="M-8 -138 L-11 -10 M6 -138 L9 -10" stroke="#57222B" strokeWidth="1.8" strokeOpacity="0.58" />
          </g>
        )}

        {/* Sloped blouse & draped anchal */}
        <path d="M-23 -142 L-22 -210 C-14 -223, 14 -223, 22 -210 L23 -142 Z" fill="#632933" stroke="#24191B" strokeWidth="1.9" />
        <path
          d="M-19 -215 C-2 -198, 14 -168, 25 -134 L8 -132 C-6 -164, -21 -192, -25 -204 Z"
          fill={HERO_COLORS.runaSariBase}
          stroke="#24191B"
          strokeWidth="1.7"
        />
        <path d="M-19 -213 Q4 -176 23 -134" stroke={HERO_COLORS.runaSariBorder} strokeWidth="3.8" fill="none" />

        {/* STRICT 2-ARM OWNERSHIP: Back arm + Front arm cleanly articulated per pose */}
        {armPose === "holding_pen" ? (
          <g>
            {/* Back arm resting naturally at hip */}
            <path d="M-20 -206 C-30 -184, -28 -158, -14 -148" stroke={skinBase} strokeWidth="8.5" strokeLinecap="round" fill="none" />
            <path d="M-20 -206 C-30 -184, -28 -158, -14 -148" stroke="#24191B" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            {/* Front blouse sleeve */}
            <path d="M13 -214 L31 -204 L25 -191 L11 -199 Z" fill="#632933" stroke="#24191B" strokeWidth="1.6" />
            {/* Front articulated arm (shoulder -> elbow -> raised wrist gripping red pen) */}
            <path
              d={`M23 -200 Q46 ${-218 + penOffset.dy * 0.4} ${68 + penOffset.dx} ${-244 + penOffset.dy}`}
              stroke={skinBase}
              strokeWidth="8.2"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={`M23 -200 Q46 ${-218 + penOffset.dy * 0.4} ${68 + penOffset.dx} ${-244 + penOffset.dy}`}
              stroke="#24191B"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
            />
            {/* Glass bangles near wrist */}
            <line
              x1={56 + penOffset.dx * 0.8}
              y1={-236 + penOffset.dy * 0.8}
              x2={61 + penOffset.dx * 0.8}
              y2={-228 + penOffset.dy * 0.8}
              stroke="#C59859"
              strokeWidth="2.8"
            />
            {/* Red-ink ballpoint pen held cleanly in fingers */}
            <line
              x1={66 + penOffset.dx}
              y1={-243 + penOffset.dy}
              x2={86 + penOffset.dx}
              y2={-258 + penOffset.dy}
              stroke="#A9241E"
              strokeWidth="3.8"
              strokeLinecap="round"
            />
            <circle cx={68 + penOffset.dx} cy={-244 + penOffset.dy} r={4.5} fill={skinBase} stroke="#24191B" strokeWidth="1.3" />
          </g>
        ) : armPose === "pointing" ? (
          <g>
            <path d="M-20 -206 C-31 -184, -29 -158, -14 -148" stroke={skinBase} strokeWidth="9" strokeLinecap="round" fill="none" />
            <path d="M-20 -206 C-31 -184, -29 -158, -14 -148" stroke="#24191B" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            <path d="M14 -215 L32 -198 L24 -186 L12 -198 Z" fill="#632933" stroke="#24191B" strokeWidth="1.6" />
            <path d="M25 -193 Q40 -184 56 -194" stroke={skinBase} strokeWidth="8.5" strokeLinecap="round" fill="none" />
            <path d="M25 -193 Q40 -184 56 -194" stroke="#24191B" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            <line x1={46} y1={-196} x2={47} y2={-186} stroke="#C59859" strokeWidth="2.8" />
            <path d="M55 -195 L66 -197 L64 -192 L54 -191 Z" fill={skinBase} stroke="#24191B" strokeWidth="1.2" />
          </g>
        ) : (
          <g>
            <path
              d={`M-20 -206 C${-32 - stride * 5} -182, ${-30 - stride * 6} -156, ${-13 - stride * 4} -148`}
              stroke={skinBase}
              strokeWidth="9"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={`M-20 -206 C${-32 - stride * 5} -182, ${-30 - stride * 6} -156, ${-13 - stride * 4} -148`}
              stroke="#24191B"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={`M20 -206 C${32 + stride * 5} -182, ${28 + stride * 6} -156, ${12 + stride * 4} -148`}
              stroke={skinBase}
              strokeWidth="9"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={`M20 -206 C${32 + stride * 5} -182, ${28 + stride * 6} -156, ${12 + stride * 4} -148`}
              stroke="#24191B"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx={-13 - stride * 4} cy={-148} r={4.5} fill={skinBase} stroke="#24191B" strokeWidth="1.3" />
            <circle cx={12 + stride * 4} cy={-148} r={4.5} fill={skinBase} stroke="#24191B" strokeWidth="1.3" />
          </g>
        )}

        <g transform={`translate(0, ${-247 + effBreath})`}>
          <rect x={-6.5} y={13} width={13} height={15} rx={5} fill={skinShadow} />
          <circle cx={-18.5} cy={4} r={11.5} fill="#1A1514" stroke="#110E0D" strokeWidth="1.5" />
          <ellipse cx={-15.5} cy={2} rx={3.2} ry={5} fill={skinBase} stroke="#24191B" strokeWidth="1.2" />
          <path
            d="M-17 -7 C-18 -26, 15 -27, 18 -6 C19 11, 10 22, 0 22 C-11 22, -17 11, -17 -7 Z"
            fill={skinBase}
            stroke="#24191B"
            strokeWidth="1.9"
          />
          <path d="M-18 -5 C-18 -27, 15 -29, 18 -9 C10 -17, -6 -17, -14 -5 Z" fill="#1C1716" />
          <circle cx={3.5} cy={-9} r={1.7} fill="#8F2830" />
          <path d="M3.5 -2 L6.5 5.8 L2 7.3" stroke="#855C45" strokeWidth="1.3" fill="none" />
          <ExpressiveEyes leftX={-4} rightX={9.5} y={-3} expression={expression} blink={effBlink} scale={0.8} idPrefix={eyePrefix} />
          <PhoneticMouth x={3} y={13} shape={mouthShape} expression={expression} lipColor="#7B353B" scale={0.78} />
        </g>
      </g>
    </g>
  );
};

/**
 * Character Rig: বড় ভাবি (Boro Bhabi — Kamal's wife, with seated posture, walk cycle & arm poses)
 */
export const BoroBhabiRig: React.FC<
  CommonRigProps & { posture?: "standing" | "seated"; armPose?: "folded" | "pointing" | "lowering" }
> = ({
  x,
  y,
  scale = 1,
  facing = "right",
  posture = "standing",
  expression = "stern",
  mouthShape = "X",
  blink = false,
  frame,
  breathOffset = 0,
  walkPhase = 0,
  armPose = "folded",
  showContactShadow = true,
  idPrefix,
}) => {
  const flipX = facing === "left" ? -1 : 1;
  const effBlink = blink || (frame !== undefined ? (frame + 57) % 136 >= 132 : false);
  const effBreath = breathOffset !== 0 ? breathOffset : frame !== undefined ? Math.sin((frame + 27) * 0.068) * 1.9 : 0;
  const eyePrefix = idPrefix || `bhabiEye_${Math.round(x)}_${Math.round(y)}_${posture}`;
  const skinBase = "#C49373";
  const skinShadow = "#9D7054";
  const isSeated = posture === "seated";
  const stride = !isSeated && walkPhase !== 0 ? Math.sin(walkPhase) : 0;
  const bob = !isSeated && walkPhase !== 0 ? Math.abs(Math.cos(walkPhase)) * 4 : 0;
  const seatDrop = isSeated ? 62 : 0;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
      {showContactShadow && <ellipse cx={0} cy={2} rx={44} ry={9.5} fill="#12161B" fillOpacity="0.32" />}
      <g transform={`translate(0, ${-bob + seatDrop})`}>
        {isSeated ? (
          <g transform={`translate(0, ${-seatDrop})`}>
            <path d="M-34 -82 C-8 -88, 36 -86, 54 -70 C60 -60, 56 -16, 50 -4 L22 -4 C24 -26, 22 -48, 16 -54 C2 -52, -18 -54, -32 -58 Z" fill={HERO_COLORS.bhabiSariBase} stroke="#20221D" strokeWidth="2" />
            <path d="M22 -8 Q36 -4 50 -8" stroke={HERO_COLORS.bhabiSariBorder} strokeWidth="4.6" fill="none" />
            <ellipse cx={40} cy={-2} rx={11.5} ry={4.6} fill={skinBase} stroke="#20221D" strokeWidth="1.3" />
          </g>
        ) : (
          <g>
            <path
              d={`M${-31 - stride * 4} -10 L-25 -140 L25 -140 L${31 + stride * 6} -10 C12 -3, -12 -3, ${-31 - stride * 4} -10 Z`}
              fill={HERO_COLORS.bhabiSariBase}
              stroke="#20221D"
              strokeWidth="2"
            />
            <path
              d={`M${-31 - stride * 4} -14 C-10 -8, 12 -8, ${31 + stride * 6} -14`}
              stroke={HERO_COLORS.bhabiSariBorder}
              strokeWidth="5.5"
              fill="none"
            />
          </g>
        )}
        <path d="M-26 -140 L-25 -210 C-15 -224, 15 -224, 25 -210 L26 -140 Z" fill="#46503E" stroke="#20221D" strokeWidth="1.9" />
        <path d="M-23 -214 C-2 -198, 15 -166, 27 -134 L10 -132 C-6 -164, -23 -192, -29 -204 Z" fill={HERO_COLORS.bhabiSariBase} stroke="#20221D" strokeWidth="1.7" />
        <path d="M-23 -213 Q4 -176 25 -134" stroke={HERO_COLORS.bhabiSariBorder} strokeWidth="3.8" fill="none" />

        {armPose === "pointing" ? (
          <g>
            <path d="M-22 -204 C-32 -182, -28 -158, -14 -148" stroke={skinBase} strokeWidth="9" strokeLinecap="round" fill="none" />
            <path d="M20 -202 Q38 -192 56 -196" stroke={skinBase} strokeWidth="9" strokeLinecap="round" fill="none" />
            <path d="M20 -202 Q38 -192 56 -196" stroke="#20221D" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          </g>
        ) : armPose === "lowering" ? (
          <g>
            <path d="M16 -202 C28 -174, 34 -146, 44 -128" stroke={skinBase} strokeWidth="9" strokeLinecap="round" fill="none" />
            <path d="M16 -202 C28 -174, 34 -146, 44 -128" stroke="#20221D" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            <circle cx={45} cy={-126} r={5} fill={skinBase} stroke="#20221D" strokeWidth="1.3" />
          </g>
        ) : (
          <path d="M-25 -178 Q0 -164 25 -178 L23 -162 Q0 -150 -23 -162 Z" fill={HERO_COLORS.bhabiSariBase} stroke="#20221D" strokeWidth="1.7" />
        )}

        <g transform={`translate(0, ${-247 + effBreath})`}>
          <rect x={-7.5} y={13} width={15} height={15} rx={5} fill={skinShadow} />
          <circle cx={-19.5} cy={4} r={12.5} fill="#1C1917" />
          <ellipse cx={-16.5} cy={2} rx={3.3} ry={5.2} fill={skinBase} stroke="#20221D" strokeWidth="1.2" />
          <path
            d="M-19 -7 C-20 -26, 17 -27, 20 -6 C21 11, 12 23, 0 23 C-13 23, -19 12, -19 -7 Z"
            fill={skinBase}
            stroke="#20221D"
            strokeWidth="1.9"
          />
          <path d="M-20 -5 C-20 -27, 17 -29, 20 -9 C10 -17, -6 -17, -16 -5 Z" fill="#211D1B" />
          <path d="M3.5 -2 L6.5 5.8 L2 7.3" stroke="#7A543E" strokeWidth="1.4" fill="none" />
          <ExpressiveEyes leftX={-4.5} rightX={9.5} y={-3} expression={expression} blink={effBlink} scale={0.81} idPrefix={eyePrefix} />
          <PhoneticMouth x={3} y={13} shape={mouthShape} expression={expression} scale={0.8} />
        </g>
      </g>
    </g>
  );
};

/**
 * Character Rig: নাতি (4-year-old Grandson — innocent, curious)
 */
export const NatiRig: React.FC<CommonRigProps & { pointingUp?: boolean }> = ({
  x,
  y,
  scale = 1,
  facing = "right",
  expression = "neutral",
  mouthShape = "X",
  blink = false,
  frame,
  breathOffset = 0,
  pointingUp = false,
  showContactShadow = true,
  idPrefix,
}) => {
  const flipX = facing === "left" ? -1 : 1;
  const effBlink = blink || (frame !== undefined ? (frame + 13) % 102 >= 99 : false);
  const effBreath = breathOffset !== 0 ? breathOffset : frame !== undefined ? Math.sin((frame + 7) * 0.09) * 1.6 : 0;
  const eyePrefix = idPrefix || `natiEye_${Math.round(x)}_${Math.round(y)}`;
  const skinBase = "#CFA07E";
  const skinShadow = "#AA7C5D";

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
      {showContactShadow && <ellipse cx={0} cy={2} rx={24} ry={6.5} fill="#12161B" fillOpacity="0.28" />}
      <rect x={-11} y={-36} width={8} height={34} rx={4} fill={skinBase} stroke="#231D1A" strokeWidth="1.6" />
      <rect x={4} y={-36} width={8} height={34} rx={4} fill={skinBase} stroke="#231D1A" strokeWidth="1.6" />
      <path d="M-16 -56 L16 -56 L18 -33 L2 -33 L0 -42 L-2 -33 L-18 -33 Z" fill="#4C5866" stroke="#20252B" strokeWidth="1.6" />
      {/* Cozy striped jersey */}
      <path d="M-18 -96 C-12 -103, 12 -103, 18 -96 L20 -54 L-20 -54 Z" fill="#C98A54" stroke="#241C16" strokeWidth="1.8" />
      <line x1={-18} y1={-82} x2={18} y2={-82} stroke="#EFE6D5" strokeWidth="3.2" />
      <line x1={-19} y1={-68} x2={19} y2={-68} stroke="#EFE6D5" strokeWidth="3.2" />
      {/* Both little toddler arms */}
      <path d="M-17 -92 L-23 -64" stroke={skinBase} strokeWidth="7.5" strokeLinecap="round" />
      <path d="M-17 -92 L-23 -64" stroke="#241C16" strokeWidth="1.4" strokeLinecap="round" fill="none" />
      {pointingUp ? (
        <g>
          <path d="M15 -92 L35 -124" stroke={skinBase} strokeWidth="7.8" strokeLinecap="round" />
          <path d="M15 -92 L35 -124" stroke="#241C16" strokeWidth="1.4" strokeLinecap="round" fill="none" />
          <circle cx={36} cy={-126} r={3.8} fill={skinBase} stroke="#241C16" strokeWidth="1.2" />
        </g>
      ) : (
        <g>
          <path d="M17 -92 L23 -64" stroke={skinBase} strokeWidth="7.5" strokeLinecap="round" />
          <path d="M17 -92 L23 -64" stroke="#241C16" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        </g>
      )}
      <g transform={`translate(0, ${-121 + effBreath})`}>
        <rect x={-5} y={12} width={10} height={10} rx={4} fill={skinShadow} />
        <ellipse cx={-16.5} cy={1} rx={3.3} ry={5} fill={skinBase} stroke="#241C16" strokeWidth="1.2" />
        <ellipse cx={0} cy={0} rx={18} ry={19} fill={skinBase} stroke="#241C16" strokeWidth="1.8" />
        <path d="M-19 -4 C-19 -24, 18 -25, 19 -6 C12 -14, -7 -14, -19 -4 Z" fill="#1F1A17" />
        <ExpressiveEyes leftX={-4.5} rightX={8.5} y={-1} expression={expression} blink={effBlink} scale={0.92} eyeStyle="child_big" idPrefix={eyePrefix} />
        <PhoneticMouth x={2.5} y={10} shape={mouthShape} expression={expression} scale={0.75} />
      </g>
    </g>
  );
};

/**
 * Character Rig: ইমাম সাহেব (Imam Saheb — dignified village elder with full layered silver beard)
 */
export const ImamSahebRig: React.FC<CommonRigProps & { holdingLetter?: boolean }> = ({
  x,
  y,
  scale = 1,
  facing = "right",
  expression = "sad",
  mouthShape = "X",
  blink = false,
  frame,
  breathOffset = 0,
  holdingLetter = true,
  showContactShadow = true,
  idPrefix,
}) => {
  const flipX = facing === "left" ? -1 : 1;
  const effBlink = blink || (frame !== undefined ? (frame + 31) % 134 >= 130 : false);
  const effBreath = breathOffset !== 0 ? breathOffset : frame !== undefined ? Math.sin((frame + 5) * 0.064) * 1.9 : 0;
  const eyePrefix = idPrefix || `imamEye_${Math.round(x)}_${Math.round(y)}`;
  const skinBase = "#BF8E6E";
  const skinShadow = "#986B4E";
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
      {showContactShadow && <ellipse cx={0} cy={2} rx={44} ry={10} fill="#12161B" fillOpacity="0.32" />}
      <path d="M-21 -110 L21 -110 L23 -6 L5 -6 L0 -68 L-5 -6 L-23 -6 Z" fill="#DCD9CF" stroke="#24221F" strokeWidth="1.9" />
      <path
        d="M-12 -232 C-24 -230, -32 -220, -33 -208 L-35 -86 C-14 -80, 14 -80, 35 -86 L33 -208 C32 -220, 24 -230, 12 -232 Z"
        fill="#EAE7DE"
        stroke="#24221F"
        strokeWidth="2"
      />
      {/* Draped warm winter shawl */}
      <path d="M-24 -226 L-8 -226 L-12 -132 L-29 -132 Z" fill="#8C8678" stroke="#24221F" strokeWidth="1.5" />
      {/* Curved sleeves & hands gently holding Ma's letter */}
      <path
        d="M-31 -210 C-39 -186, -34 -164, -14 -158 L-12 -148 C-34 -152, -46 -174, -39 -202 Z"
        fill="#EAE7DE"
        stroke="#24221F"
        strokeWidth="1.8"
      />
      <path
        d="M31 -210 C40 -186, 36 -166, 22 -158 L16 -148 C34 -154, 46 -174, 39 -202 Z"
        fill="#EAE7DE"
        stroke="#24221F"
        strokeWidth="1.8"
      />
      {holdingLetter && (
        <g transform="translate(8, -156)">
          <rect x={-14} y={-18} width={30} height={36} rx={2} fill="#EFE9D8" stroke="#362F28" strokeWidth="1.6" transform="rotate(-6)" />
          <line x1={-7} y1={-9} x2={10} y2={-11} stroke="#6A5F52" strokeWidth="1.2" />
          <line x1={-6} y1={-1} x2={11} y2={-3} stroke="#6A5F52" strokeWidth="1.2" />
          <line x1={-5} y1={7} x2={8} y2={5} stroke="#6A5F52" strokeWidth="1.2" />
          <circle cx={-12} cy={4} r={5.5} fill={skinBase} stroke="#24221F" strokeWidth="1.3" />
          <circle cx={14} cy={3} r={5.5} fill={skinBase} stroke="#24221F" strokeWidth="1.3" />
        </g>
      )}
      <g transform={`translate(0, ${-257 + effBreath})`}>
        <rect x={-8} y={13} width={16} height={16} rx={5} fill={skinShadow} />
        <ellipse cx={-18.5} cy={1} rx={3.5} ry={5.5} fill={skinShadow} stroke="#24221F" strokeWidth="1.2" />
        <ellipse cx={0} cy={0} rx={19} ry={23} fill={skinBase} stroke="#24221F" strokeWidth="1.9" />
        {/* Full soft natural silver-grey beard extending gracefully below chin */}
        <path d="M-18 4 C-20 22, -10 34, 2 36 C14 36, 20 22, 18 4 C13 10, 8 11, 2 10 C-6 11, -13 10, -18 4 Z" fill="#D4D2CA" stroke="#7A766E" strokeWidth="1.1" />
        <path d="M-19 -10 C-18 -27, 18 -27, 19 -10 Z" fill="#F2EFE6" stroke="#2A2825" strokeWidth="1.7" />
        <ExpressiveEyes leftX={-4.5} rightX={9.5} y={-4} expression={expression} blink={effBlink} browColor="#6B6A66" scale={0.8} idPrefix={eyePrefix} />
        <PhoneticMouth x={2.5} y={11} shape={mouthShape} expression={expression} scale={0.76} />
      </g>
    </g>
  );
};
