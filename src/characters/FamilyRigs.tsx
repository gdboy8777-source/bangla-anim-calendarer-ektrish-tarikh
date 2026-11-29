import React from "react";
import { HERO_COLORS } from "../styles/palette";
import { ExpressiveEyes, Expression, MouthShape, PhoneticMouth } from "./MouthAndFace";

type CommonRigProps = {
  x: number;
  y: number;
  scale?: number;
  facing?: "right" | "left";
  expression?: Expression;
  mouthShape?: MouthShape;
  blink?: boolean;
  breathOffset?: number;
  showContactShadow?: boolean;
};

/**
 * Character Rig: রাসেল (Rasel — Narrator)
 * Variants: adult (~30 office shirt), present (35-40 wearing Ma's blue wool sweater!), child_7 (7yo boy).
 */
export const RaselRig: React.FC<
  CommonRigProps & {
    variant?: "adult" | "present" | "child_7";
    holdingBag?: boolean;
    headTiltDeg?: number;
  }
> = ({
  x,
  y,
  scale = 1,
  facing = "right",
  variant = "adult",
  expression = "guilty",
  mouthShape = "X",
  blink = false,
  breathOffset = 0,
  holdingBag = false,
  headTiltDeg = 0,
  showContactShadow = true,
}) => {
  const flipX = facing === "left" ? -1 : 1;
  const isChild = variant === "child_7";
  const isPresent = variant === "present";

  const skinBase = isPresent ? "#BC8C6D" : "#C79472";
  const skinShadow = "#9D6E51";

  if (isChild) {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
        {showContactShadow && <ellipse cx={0} cy={2} rx={26} ry={7} fill="#12161B" fillOpacity="0.3" />}
        {/* Bare legs & sandals */}
        <rect x={-13} y={-44} width={9} height={42} rx={4} fill={skinBase} stroke="#231D1A" strokeWidth="1.7" />
        <rect x={5} y={-44} width={9} height={42} rx={4} fill={skinBase} stroke="#231D1A" strokeWidth="1.7" />
        {/* Shorts */}
        <path d="M-19 -68 L19 -68 L22 -40 L2 -40 L0 -52 L-2 -40 L-22 -40 Z" fill="#5D5950" stroke="#231D1A" strokeWidth="1.8" />
        {/* Simple cotton shirt */}
        <path d="M-21 -116 C-16 -122, 16 -122, 21 -116 L24 -66 L-24 -66 Z" fill="#C9B48E" stroke="#231D1A" strokeWidth="1.9" />
        {/* Head */}
        <g transform={`translate(0, ${-144 + breathOffset})`}>
          <ellipse cx={0} cy={0} rx={19} ry={21} fill={skinBase} stroke="#231D1A" strokeWidth="1.9" />
          <path d="M-20 -4 C-20 -25, 19 -26, 20 -6 C10 -14, -8 -14, -20 -4 Z" fill="#1F1A17" stroke="#15110F" strokeWidth="1.5" />
          <ExpressiveEyes leftX={-4} rightX={9} y={-2} expression={expression} blink={blink} scale={0.85} />
          <PhoneticMouth x={3} y={11} shape={mouthShape} expression={expression} scale={0.8} />
        </g>
      </g>
    );
  }

  const shirtFill = isPresent ? HERO_COLORS.sweaterBlueBase : "#D4D7D8";
  const shirtShadow = isPresent ? HERO_COLORS.sweaterBlueDark : "#AEB4B8";

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
      {showContactShadow && <ellipse cx={0} cy={2} rx={46} ry={10} fill="#12161B" fillOpacity="0.34" />}
      {/* Shoes */}
      <ellipse cx={-12} cy={-3} rx={14} ry={5.5} fill="#2A2421" stroke="#141110" strokeWidth="1.5" />
      <ellipse cx={16} cy={-3} rx={15} ry={5.5} fill="#2A2421" stroke="#141110" strokeWidth="1.5" />
      {/* Trousers */}
      <path
        d="M-26 -136 L26 -136 L28 -6 L6 -6 L0 -84 L-6 -6 L-28 -6 Z"
        fill="#393D42"
        stroke="#1C1F22"
        strokeWidth="2.1"
      />
      <path d="M-25 -134 L-25 -6 L-8 -6 L-4 -86 Z" fill="#2A2E33" fillOpacity="0.5" />
      {/* Belt */}
      <rect x={-26} y={-140} width={52} height={7} fill="#2B221D" />

      {/* Torso (Office shirt OR Ma's new blue wool sweater in present) */}
      <path
        d="M-31 -226 C-22 -236, 22 -236, 31 -226 L35 -138 L-35 -138 Z"
        fill={shirtFill}
        stroke="#1B1F24"
        strokeWidth="2.1"
      />
      {isPresent && (
        <path
          d="M-30 -224 C-20 -234, 20 -234, 30 -224 L34 -139 L-34 -139 Z"
          fill="url(#blueWoolKnitTex)"
        />
      )}
      <path d="M-31 -224 L-12 -224 L-16 -139 L-34 -139 Z" fill={shirtShadow} fillOpacity="0.45" />
      {/* Collar detail */}
      {isPresent ? (
        <g>
          <path d="M-12 -234 L0 -216 L12 -234" fill="#CBD0D3" stroke="#1E2328" strokeWidth="1.6" />
          <path d="M-15 -233 L0 -212 L15 -233" fill="none" stroke={HERO_COLORS.sweaterBlueLight} strokeWidth="4" />
        </g>
      ) : (
        <g>
          <path d="M-11 -234 L0 -218 L11 -234" fill="none" stroke="#858E94" strokeWidth="2" />
          <line x1={0} y1={-218} x2={0} y2={-140} stroke="#9BA3A8" strokeWidth="1.4" />
        </g>
      )}

      {/* Arms */}
      <path
        d="M-30 -220 L-42 -148 L-30 -145 L-21 -202 Z M30 -220 L42 -148 L30 -145 L21 -202 Z"
        fill={shirtFill}
        stroke="#1B1F24"
        strokeWidth="2"
      />
      <circle cx={-36} cy={-143} r={7.5} fill={skinBase} stroke="#211D1A" strokeWidth="1.6" />
      <circle cx={36} cy={-143} r={7.5} fill={skinBase} stroke="#211D1A" strokeWidth="1.6" />
      {/* Wristwatch */}
      <rect x={30} y={-152} width={11} height={4.5} rx={1.5} fill="#2A2624" />
      {/* Optional office bag */}
      {holdingBag && (
        <g transform="translate(42, -138)">
          <path d="M-10 0 C-10 -12, 10 -12, 10 0" fill="none" stroke="#2D231C" strokeWidth="3" />
          <rect x={-24} y={0} width={48} height={38} rx={4} fill="#4A392E" stroke="#1E1612" strokeWidth="2" />
          <path d="M-24 12 L24 12" stroke="#2A1F18" strokeWidth="2" />
        </g>
      )}

      {/* Head */}
      <g transform={`translate(0, ${-262 + breathOffset}) rotate(${headTiltDeg})`}>
        <rect x={-9} y={14} width={18} height={18} rx={6} fill={skinShadow} />
        <path
          d="M-20 -8 C-21 -29, 20 -30, 22 -6 C23 12, 14 26, 0 26 C-14 26, -21 13, -20 -8 Z"
          fill={skinBase}
          stroke="#211D1A"
          strokeWidth="2"
        />
        <path d="M-19 2 C-17 16, -8 24, 3 24 C-6 19, -12 12, -13 0 Z" fill={skinShadow} fillOpacity="0.45" />
        {/* Neatly combed side-part Bengali hair */}
        <path
          d="M-22 -5 C-23 -32, 16 -35, 23 -12 C18 -18, 8 -20, -4 -17 C-12 -15, -16 -10, -22 -5 Z"
          fill="#1D1917"
          stroke="#120F0E"
          strokeWidth="1.6"
        />
        {/* Subtle stubble in present */}
        {isPresent && (
          <path
            d="M-14 11 C-10 23, 10 23, 15 11 C8 19, -8 19, -14 11 Z"
            fill="#473A32"
            fillOpacity="0.28"
          />
        )}
        <path d="M4 -2 L7 7 L2 9" stroke="#7A5640" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <ExpressiveEyes
          leftX={-4}
          rightX={11}
          y={-3}
          expression={expression}
          blink={blink}
          lookOffsetY={expression === "guilty" ? 1.5 : 0}
          scale={0.85}
        />
        <PhoneticMouth x={3} y={14} shape={mouthShape} expression={expression} scale={0.85} />
      </g>
    </g>
  );
};

/**
 * Character Rig: কামাল (Kamal — Elder brother, heavier build, rural grocer)
 */
export const KamalRig: React.FC<CommonRigProps & { variant?: "adult" | "present" | "child_11" }> = ({
  x,
  y,
  scale = 1,
  facing = "right",
  variant = "adult",
  expression = "stern",
  mouthShape = "X",
  blink = false,
  breathOffset = 0,
  showContactShadow = true,
}) => {
  const flipX = facing === "left" ? -1 : 1;
  const skinBase = "#BD8966";
  const skinShadow = "#966749";

  if (variant === "child_11") {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
        {showContactShadow && <ellipse cx={0} cy={2} rx={30} ry={8} fill="#12161B" fillOpacity="0.3" />}
        <rect x={-15} y={-58} width={10} height={56} rx={4} fill={skinBase} stroke="#231D1A" strokeWidth="1.8" />
        <rect x={6} y={-58} width={10} height={56} rx={4} fill={skinBase} stroke="#231D1A" strokeWidth="1.8" />
        <path d="M-22 -86 L22 -86 L24 -54 L2 -54 L0 -68 L-2 -54 L-24 -54 Z" fill="#4C544B" stroke="#231D1A" strokeWidth="1.8" />
        <path d="M-24 -144 C-18 -150, 18 -150, 24 -144 L27 -84 L-27 -84 Z" fill="#B5A48B" stroke="#231D1A" strokeWidth="1.9" />
        <g transform={`translate(0, ${-174 + breathOffset})`}>
          <ellipse cx={0} cy={0} rx={20} ry={22} fill={skinBase} stroke="#231D1A" strokeWidth="1.9" />
          <path d="M-21 -5 C-22 -27, 20 -28, 21 -7 C10 -15, -8 -15, -21 -5 Z" fill="#1F1A17" />
          <ExpressiveEyes leftX={-4} rightX={10} y={-2} expression={expression} blink={blink} scale={0.85} />
          <PhoneticMouth x={3} y={12} shape={mouthShape} expression={expression} scale={0.82} />
        </g>
      </g>
    );
  }

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
      {showContactShadow && <ellipse cx={0} cy={2} rx={52} ry={11} fill="#12161B" fillOpacity="0.35" />}
      {/* Sandals */}
      <ellipse cx={-13} cy={-2} rx={14} ry={5} fill="#46372C" stroke="#1A1410" strokeWidth="1.5" />
      <ellipse cx={16} cy={-2} rx={14} ry={5} fill="#46372C" stroke="#1A1410" strokeWidth="1.5" />
      {/* Checked rural lungi */}
      <path d="M-33 -134 L33 -134 L36 -10 C12 -4, -12 -4, -36 -10 Z" fill="#465D66" stroke="#1C2327" strokeWidth="2.1" />
      <path d="M-33 -104 H34 M-34 -72 H35 M-35 -40 H35 M-14 -134 V-8 M12 -134 V-8" stroke="#2A3B42" strokeWidth="2.2" strokeOpacity="0.65" />
      <path d="M-33 -134 L-12 -134 L-16 -8 L-36 -10 Z" fill="#233138" fillOpacity="0.35" />

      {/* Heavier torso (casual cream-ochre shirt/panjabi) */}
      <path
        d="M-39 -226 C-26 -238, 26 -238, 39 -226 L44 -130 C16 -124, -16 -124, -44 -130 Z"
        fill={variant === "present" ? "#8E8A80" : "#C5BA9F"}
        stroke="#221E1A"
        strokeWidth="2.2"
      />
      <path d="M-38 -224 L-14 -224 L-18 -128 L-43 -130 Z" fill="#8E846C" fillOpacity="0.45" />
      {/* Collar placket */}
      <path d="M-9 -235 L0 -216 L9 -235 M0 -216 L0 -175" stroke="#5A5344" strokeWidth="2" fill="none" />

      {/* Heavier arms */}
      <path
        d="M-38 -218 L-50 -146 L-36 -143 L-28 -198 Z M38 -218 L50 -146 L36 -143 L28 -198 Z"
        fill={variant === "present" ? "#8E8A80" : "#C5BA9F"}
        stroke="#221E1A"
        strokeWidth="2"
      />
      <circle cx={-43} cy={-140} r={8.5} fill={skinBase} stroke="#221E1A" strokeWidth="1.6" />
      <circle cx={43} cy={-140} r={8.5} fill={skinBase} stroke="#221E1A" strokeWidth="1.6" />

      {/* Broader head & short moustache */}
      <g transform={`translate(0, ${-262 + breathOffset})`}>
        <rect x={-11} y={14} width={22} height={18} rx={6} fill={skinShadow} />
        <path
          d="M-23 -8 C-24 -29, 22 -30, 24 -6 C25 13, 16 26, 0 26 C-16 26, -24 14, -23 -8 Z"
          fill={skinBase}
          stroke="#221E1A"
          strokeWidth="2.1"
        />
        <path d="M-22 2 C-20 17, -9 24, 3 24 C-7 19, -14 11, -15 0 Z" fill={skinShadow} fillOpacity="0.45" />
        <path
          d="M-24 -6 C-24 -32, 20 -34, 24 -10 C15 -18, -8 -18, -24 -6 Z"
          fill={variant === "present" ? "#3A3735" : "#1C1816"}
        />
        <path d="M5 -2 L8 6 L3 8" stroke="#754F3B" strokeWidth="1.6" fill="none" />
        {/* Short Bengali moustache */}
        <path d="M-4 11 Q4 8 12 11" stroke="#221D1A" strokeWidth="3.2" fill="none" strokeLinecap="round" />
        <ExpressiveEyes leftX={-4} rightX={12} y={-3} expression={expression} blink={blink} scale={0.86} />
        <PhoneticMouth x={4} y={15} shape={mouthShape} expression={expression} scale={0.85} />
      </g>
    </g>
  );
};

/**
 * Character Rig: রুনা (Runa — Rasel's wife; realistic composed controlling presence, never cartoon villain)
 */
export const RunaRig: React.FC<CommonRigProps & { armPose?: "neutral" | "pointing" | "akimbo" }> = ({
  x,
  y,
  scale = 1,
  facing = "left",
  expression = "stern",
  mouthShape = "X",
  blink = false,
  breathOffset = 0,
  armPose = "neutral",
  showContactShadow = true,
}) => {
  const flipX = facing === "left" ? -1 : 1;
  const skinBase = "#CFA07E";
  const skinShadow = "#AA7B5B";

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
      {showContactShadow && <ellipse cx={0} cy={2} rx={42} ry={9.5} fill="#12161B" fillOpacity="0.32" />}
      {/* Feet */}
      <ellipse cx={-8} cy={-2} rx={11} ry={4.5} fill={skinBase} stroke="#231D1A" strokeWidth="1.4" />
      <ellipse cx={12} cy={-2} rx={11} ry={4.5} fill={skinBase} stroke="#231D1A" strokeWidth="1.4" />

      {/* Maroon printed cotton sari */}
      <path d="M-28 -10 L-22 -142 L24 -142 L30 -10 C12 -3, -12 -3, -28 -10 Z" fill={HERO_COLORS.runaSariBase} stroke="#24191B" strokeWidth="2.1" />
      <path d="M-28 -10 L-22 -142 L24 -142 L30 -10 Z" fill="url(#cottonWeaveTex)" />
      {/* Gold-ochre border */}
      <path d="M-28 -14 C-10 -8, 12 -8, 30 -14" stroke={HERO_COLORS.runaSariBorder} strokeWidth="6" fill="none" />
      <path d="M-8 -138 L-11 -10 M6 -138 L9 -10" stroke="#57222B" strokeWidth="2" strokeOpacity="0.6" />

      {/* Fitted blouse & draped anchal */}
      <path d="M-24 -142 L-22 -214 C-12 -224, 12 -224, 22 -214 L24 -142 Z" fill="#632933" stroke="#24191B" strokeWidth="2" />
      <path
        d="M-20 -216 C-2 -198, 14 -168, 26 -134 L8 -132 C-6 -164, -22 -192, -26 -204 Z"
        fill={HERO_COLORS.runaSariBase}
        stroke="#24191B"
        strokeWidth="1.8"
      />
      <path d="M-20 -214 Q4 -176 24 -134" stroke={HERO_COLORS.runaSariBorder} strokeWidth="4" fill="none" />

      {/* Arms with glass bangles */}
      {armPose === "pointing" ? (
        <g>
          <path d="M18 -206 L58 -196" stroke={skinBase} strokeWidth="11" strokeLinecap="round" />
          <path d="M18 -206 L58 -196" stroke="#24191B" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <line x1={44} y1={-204} x2={44} y2={-193} stroke="#C59859" strokeWidth="3.2" />
        </g>
      ) : (
        <g>
          <path d="M-20 -206 C-34 -182, -32 -156, -14 -148" stroke={skinBase} strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M20 -206 C34 -182, 30 -156, 12 -148" stroke={skinBase} strokeWidth="10" strokeLinecap="round" fill="none" />
          <circle cx={-15} cy={-148} r={5} fill={skinBase} stroke="#24191B" strokeWidth="1.5" />
          <circle cx={13} cy={-148} r={5} fill={skinBase} stroke="#24191B" strokeWidth="1.5" />
        </g>
      )}

      {/* Head */}
      <g transform={`translate(0, ${-248 + breathOffset})`}>
        <rect x={-7} y={14} width={14} height={16} rx={5} fill={skinShadow} />
        {/* Neat dark low bun */}
        <circle cx={-19} cy={4} r={12} fill="#1A1514" stroke="#110E0D" strokeWidth="1.6" />
        <path
          d="M-18 -7 C-19 -27, 16 -28, 19 -6 C20 11, 11 23, 0 23 C-12 23, -18 11, -18 -7 Z"
          fill={skinBase}
          stroke="#24191B"
          strokeWidth="2"
        />
        <path d="M-19 -5 C-19 -28, 16 -30, 19 -9 C10 -17, -6 -17, -15 -5 Z" fill="#1C1716" />
        {/* Small bindi / tip */}
        <circle cx={4} cy={-9} r={1.8} fill="#8F2830" />
        <path d="M4 -2 L7 6 L2 7.5" stroke="#855C45" strokeWidth="1.4" fill="none" />
        <ExpressiveEyes leftX={-3} rightX={10} y={-3} expression={expression} blink={blink} scale={0.82} />
        <PhoneticMouth x={3.5} y={13} shape={mouthShape} expression={expression} lipColor="#7B353B" scale={0.8} />
      </g>
    </g>
  );
};

/**
 * Character Rig: বড় ভাবি (Boro Bhabi — Kamal's wife; cold, procedural boundary-keeper)
 */
export const BoroBhabiRig: React.FC<CommonRigProps> = ({
  x,
  y,
  scale = 1,
  facing = "right",
  expression = "stern",
  mouthShape = "X",
  blink = false,
  breathOffset = 0,
  showContactShadow = true,
}) => {
  const flipX = facing === "left" ? -1 : 1;
  const skinBase = "#C49373";
  const skinShadow = "#9D7054";

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
      {showContactShadow && <ellipse cx={0} cy={2} rx={45} ry={10} fill="#12161B" fillOpacity="0.33" />}
      <path d="M-32 -10 L-26 -140 L26 -140 L33 -10 C12 -3, -12 -3, -32 -10 Z" fill={HERO_COLORS.bhabiSariBase} stroke="#20221D" strokeWidth="2.1" />
      <path d="M-32 -14 C-10 -8, 12 -8, 33 -14" stroke={HERO_COLORS.bhabiSariBorder} strokeWidth="6" fill="none" />
      <path d="M-28 -140 L-26 -214 C-14 -225, 14 -225, 26 -214 L28 -140 Z" fill="#46503E" stroke="#20221D" strokeWidth="2" />
      <path d="M-24 -216 C-2 -198, 16 -166, 28 -134 L10 -132 C-6 -164, -24 -192, -30 -204 Z" fill={HERO_COLORS.bhabiSariBase} stroke="#20221D" strokeWidth="1.8" />
      <path d="M-24 -214 Q4 -176 26 -134" stroke={HERO_COLORS.bhabiSariBorder} strokeWidth="4" fill="none" />
      {/* Folded procedural arms */}
      <path d="M-26 -178 Q0 -164 26 -178 L24 -162 Q0 -150 -24 -162 Z" fill={HERO_COLORS.bhabiSariBase} stroke="#20221D" strokeWidth="1.8" />
      <g transform={`translate(0, ${-248 + breathOffset})`}>
        <rect x={-8} y={14} width={16} height={16} rx={5} fill={skinShadow} />
        <circle cx={-20} cy={4} r={13} fill="#1C1917" />
        <path
          d="M-20 -7 C-21 -27, 18 -28, 21 -6 C22 11, 13 24, 0 24 C-14 24, -20 12, -20 -7 Z"
          fill={skinBase}
          stroke="#20221D"
          strokeWidth="2"
        />
        <path d="M-21 -5 C-21 -28, 18 -30, 21 -9 C10 -17, -6 -17, -17 -5 Z" fill="#211D1B" />
        <path d="M4 -2 L7 6 L2 7.5" stroke="#7A543E" strokeWidth="1.5" fill="none" />
        <ExpressiveEyes leftX={-4} rightX={10} y={-3} expression={expression} blink={blink} scale={0.83} />
        <PhoneticMouth x={3} y={13} shape={mouthShape} expression={expression} scale={0.82} />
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
  breathOffset = 0,
  pointingUp = false,
  showContactShadow = true,
}) => {
  const flipX = facing === "left" ? -1 : 1;
  const skinBase = "#CFA07E";

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
      {showContactShadow && <ellipse cx={0} cy={2} rx={24} ry={6.5} fill="#12161B" fillOpacity="0.28" />}
      {/* Short toddler legs */}
      <rect x={-11} y={-36} width={8} height={34} rx={4} fill={skinBase} stroke="#231D1A" strokeWidth="1.7" />
      <rect x={4} y={-36} width={8} height={34} rx={4} fill={skinBase} stroke="#231D1A" strokeWidth="1.7" />
      {/* Shorts */}
      <path d="M-16 -56 L16 -56 L18 -33 L2 -33 L0 -42 L-2 -33 L-18 -33 Z" fill="#4C5866" stroke="#20252B" strokeWidth="1.7" />
      {/* Cozy striped cotton jersey */}
      <path d="M-19 -96 C-12 -102, 12 -102, 19 -96 L21 -54 L-21 -54 Z" fill="#C98A54" stroke="#241C16" strokeWidth="1.9" />
      <line x1={-19} y1={-82} x2={19} y2={-82} stroke="#EFE6D5" strokeWidth="3.5" />
      <line x1={-20} y1={-68} x2={20} y2={-68} stroke="#EFE6D5" strokeWidth="3.5" />
      {/* Arm pointing curiously up at calendar */}
      {pointingUp ? (
        <path d="M14 -92 L36 -124" stroke={skinBase} strokeWidth="8.5" strokeLinecap="round" />
      ) : (
        <path d="M16 -92 L24 -64" stroke={skinBase} strokeWidth="8" strokeLinecap="round" />
      )}
      {/* Head (authentic 4yo proportions) */}
      <g transform={`translate(0, ${-122 + breathOffset})`}>
        <ellipse cx={0} cy={0} rx={19} ry={20} fill={skinBase} stroke="#241C16" strokeWidth="1.9" />
        <path d="M-20 -4 C-20 -25, 19 -26, 20 -6 C12 -14, -7 -14, -20 -4 Z" fill="#1F1A17" />
        <ExpressiveEyes leftX={-4} rightX={9} y={-1} expression={expression} blink={blink} scale={0.9} />
        <PhoneticMouth x={3} y={10.5} shape={mouthShape} expression={expression} scale={0.78} />
      </g>
    </g>
  );
};

/**
 * Character Rig: ইমাম সাহেব (Imam Saheb — dignified elder in white panjabi, tupi, grey beard)
 */
export const ImamSahebRig: React.FC<CommonRigProps & { holdingLetter?: boolean }> = ({
  x,
  y,
  scale = 1,
  facing = "right",
  expression = "sad",
  mouthShape = "X",
  blink = false,
  breathOffset = 0,
  holdingLetter = true,
  showContactShadow = true,
}) => {
  const flipX = facing === "left" ? -1 : 1;
  const skinBase = "#BF8E6E";
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
      {showContactShadow && <ellipse cx={0} cy={2} rx={44} ry={10} fill="#12161B" fillOpacity="0.32" />}
      {/* White pajama */}
      <path d="M-22 -110 L22 -110 L24 -6 L5 -6 L0 -68 L-5 -6 L-24 -6 Z" fill="#DCD9CF" stroke="#24221F" strokeWidth="1.9" />
      {/* Long white panjabi */}
      <path d="M-32 -224 C-20 -234, 20 -234, 32 -224 L36 -86 C14 -80, -14 -80, -36 -86 Z" fill="#EAE7DE" stroke="#24221F" strokeWidth="2.1" />
      {/* Shawl over shoulder */}
      <path d="M-24 -224 L-8 -224 L-12 -136 L-30 -136 Z" fill="#8C8678" stroke="#24221F" strokeWidth="1.6" />
      {/* Hands holding Ma's letter */}
      {holdingLetter && (
        <g transform="translate(26, -162)">
          <rect x={-12} y={-16} width={28} height={34} rx={2} fill="#EFE9D8" stroke="#362F28" strokeWidth="1.6" transform="rotate(-8)" />
          <line x1={-6} y1={-8} x2={10} y2={-10} stroke="#6A5F52" strokeWidth="1.2" />
          <line x1={-5} y1={0} x2={11} y2={-2} stroke="#6A5F52" strokeWidth="1.2" />
          <line x1={-4} y1={8} x2={8} y2={6} stroke="#6A5F52" strokeWidth="1.2" />
        </g>
      )}
      <g transform={`translate(0, ${-258 + breathOffset})`}>
        <ellipse cx={0} cy={0} rx={20} ry={24} fill={skinBase} stroke="#24221F" strokeWidth="2" />
        {/* Trimmed grey beard */}
        <path d="M-17 4 C-16 24, 16 24, 18 4 C10 14, -10 14, -17 4 Z" fill="#C4C3BE" stroke="#353431" strokeWidth="1.5" />
        {/* White skullcap (টুপি) */}
        <path d="M-20 -10 C-19 -28, 19 -28, 20 -10 Z" fill="#F2EFE6" stroke="#2A2825" strokeWidth="1.8" />
        <ExpressiveEyes leftX={-4} rightX={10} y={-4} expression={expression} blink={blink} browColor="#6B6A66" scale={0.82} />
        <PhoneticMouth x={3} y={11} shape={mouthShape} expression={expression} scale={0.78} />
      </g>
    </g>
  );
};
