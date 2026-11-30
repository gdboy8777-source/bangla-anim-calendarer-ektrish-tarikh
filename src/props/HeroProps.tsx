import React from "react";
import { HERO_COLORS } from "../styles/palette";
import { FONT_BENGALI_SANS, FONT_BENGALI_SERIF } from "../styles/fonts";

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
export const toBnNum = (n: number): string =>
  String(n)
    .split("")
    .map((ch) => (ch >= "0" && ch <= "9" ? BN_DIGITS[Number(ch)] : ch))
    .join("");

/**
 * Locked Hero Prop 1: Village Wall Calendar (ডিসেম্বর / পৌষ)
 * Red thick pen crosses over 1..crossedUntil; date 31 stark unmarked box.
 */
export const WallCalendar: React.FC<{
  x: number;
  y: number;
  scale?: number;
  crossedUntil?: number;
  monthLabel?: string;
  highlight31?: boolean;
  /** Poetic closing beat ("ক্যালেন্ডারের সব তারিখই একত্রিশ তারিখ হইয়া যায়") */
  allThirtyOne?: boolean;
  flutterDeg?: number;
}> = ({
  x,
  y,
  scale = 1,
  crossedUntil = 30,
  monthLabel = "ডিসেম্বর • পৌষ",
  highlight31 = true,
  allThirtyOne = false,
  flutterDeg = 0,
}) => {
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const weekDays = ["শ", "র", "সো", "ম", "বু", "বৃ", "শু"];
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale}) rotate(${flutterDeg}, 0, -90)`}>
      {/* Nail & string */}
      <circle cx={0} cy={-96} r={3.5} fill="#3A3633" />
      <path d="M-24 -76 L0 -96 L24 -76" stroke="#4A423A" strokeWidth="1.6" fill="none" />
      {/* Cast shadow */}
      <rect x={-72} y={-72} width={150} height={192} rx={3} fill="#14181D" fillOpacity="0.28" />
      {/* Paper body */}
      <rect
        x={-76}
        y={-78}
        width={152}
        height={192}
        rx={2}
        fill={HERO_COLORS.calendarPaper}
        stroke="#2B2622"
        strokeWidth="2"
      />
      {/* Top metal binding bar */}
      <rect x={-77} y={-81} width={154} height={9} rx={1.5} fill="#50565B" stroke="#222" strokeWidth="1.2" />
      {/* Header band */}
      <rect x={-75} y={-72} width={150} height={34} fill="#8F342C" />
      <text
        x={0}
        y={-49}
        textAnchor="middle"
        fill="#F8F3E8"
        fontSize="14.5"
        fontWeight="700"
        fontFamily={FONT_BENGALI_SERIF}
      >
        {monthLabel}
      </text>

      {/* Weekday strip */}
      <rect x={-75} y={-38} width={150} height={18} fill="#DFD8C8" />
      {weekDays.map((wd, idx) => (
        <text
          key={wd}
          x={-63 + idx * 21}
          y={-25}
          textAnchor="middle"
          fill={idx === 6 ? "#9D2B24" : "#3A332D"}
          fontSize="9.5"
          fontWeight="700"
          fontFamily={FONT_BENGALI_SANS}
        >
          {wd}
        </text>
      ))}

      {/* 7x5 day cells */}
      {days.map((d) => {
        const idx = d - 1;
        const col = idx % 7;
        const row = Math.floor(idx / 7);
        const cx = -63 + col * 21;
        const cy = -10 + row * 24;
        const isCrossed = !allThirtyOne && d <= crossedUntil;
        const is31 = allThirtyOne || d === 31;
        return (
          <g key={d}>
            <rect
              x={cx - 10}
              y={cy - 10}
              width={20}
              height={23}
              fill={is31 && highlight31 ? "#FFFDF7" : "none"}
              stroke={is31 && highlight31 ? "#A12D26" : "#CFC7B6"}
              strokeWidth={is31 && highlight31 ? "1.6" : "0.7"}
            />
            <text
              x={cx}
              y={cy + 5}
              textAnchor="middle"
              fill={is31 ? "#9C231D" : "#2D2723"}
              fontSize={is31 ? "12" : "10.5"}
              fontWeight={is31 ? "800" : "600"}
              fontFamily={FONT_BENGALI_SANS}
            >
              {toBnNum(allThirtyOne ? 31 : d)}
            </text>
            {isCrossed && (
              <path
                d={`M${cx - 7} ${cy - 7} L${cx + 7} ${cy + 8} M${cx + 7} ${cy - 6} L${cx - 7} ${cy + 8}`}
                stroke={HERO_COLORS.calendarRed}
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeOpacity="0.88"
              />
            )}
          </g>
        );
      })}
    </g>
  );
};

/**
 * Locked Hero Prop 2: Cloth Bundle (পুটলি)
 * fuller = true from SEQ 07 onward (contains white shroud + new blue wool sweater + 2 knit caps)
 */
export const ClothBundle: React.FC<{
  x: number;
  y: number;
  scale?: number;
  fuller?: boolean;
  glimpseBlueWool?: boolean;
  rotation?: number;
}> = ({ x, y, scale = 1, fuller = false, glimpseBlueWool = false, rotation = 0 }) => {
  const rx = fuller ? 46 : 36;
  const ry = fuller ? 36 : 27;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}>
      {/* Contact shadow */}
      <ellipse cx={2} cy={ry - 3} rx={rx * 0.92} ry={9} fill="#12161B" fillOpacity="0.3" />
      {/* Tied top ears */}
      <path
        d={`M-14 ${-ry + 4} C-24 ${-ry - 14}, -5 ${-ry - 20}, 2 ${-ry - 6} C10 ${-ry - 19}, 27 ${-ry - 11}, 14 ${-ry + 5} Z`}
        fill="#BDB7AA"
        stroke="#27231F"
        strokeWidth="2"
      />
      {/* Main rounded bundle sack */}
      <path
        d={`M${-rx} 4 C${-rx - 3} ${-ry * 0.72}, ${-rx * 0.55} ${-ry}, 0 ${-ry + 2} C${rx * 0.55} ${-ry}, ${rx + 3} ${-ry * 0.72}, ${rx} 4 C${rx - 2} ${ry * 0.88}, ${rx * 0.45} ${ry}, 0 ${ry} C${-rx * 0.45} ${ry}, ${-rx + 2} ${ry * 0.88}, ${-rx} 4 Z`}
        fill="#C8C2B5"
        stroke="#27231F"
        strokeWidth="2.2"
      />
      {/* Subtle cotton texture & fold shading */}
      <path
        d={`M${-rx + 3} 5 C${-rx * 0.5} ${ry * 0.95}, ${rx * 0.5} ${ry * 0.95}, ${rx - 3} 5 C${rx * 0.45} ${ry * 0.55}, ${-rx * 0.45} ${ry * 0.55}, ${-rx + 3} 5 Z`}
        fill="#948E81"
        fillOpacity="0.55"
      />
      <path
        d={`M-16 ${-ry + 6} Q-6 2 -24 14 M15 ${-ry + 7} Q8 5 26 16 M0 ${-ry + 6} Q2 6 -3 22`}
        stroke="#575148"
        strokeWidth="1.5"
        fill="none"
        strokeOpacity="0.65"
      />
      {/* Subtle hint of blue wool fold (ONLY in SEQ 01 Hook ECU or SEQ 12) */}
      {glimpseBlueWool && (
        <path
          d="M-12 2 C-3 -4, 10 -2, 16 7 C7 14, -6 14, -12 2 Z"
          fill={HERO_COLORS.sweaterBlueBase}
          stroke="#183454"
          strokeWidth="1.4"
        />
      )}
      {/* Center knot tie */}
      <ellipse cx={0} cy={-ry + 4} rx={11} ry={6} fill="#9F988B" stroke="#27231F" strokeWidth="1.8" />
    </g>
  );
};

/**
 * Locked Hero Prop 3: Opened Shroud + Brand-New Blue Wool Sweater + 2 Tiny Knit Caps (SEQ 12 & Model Sheet)
 */
export const BlueSweaterRevealProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  withShroud?: boolean;
  withCaps?: boolean;
}> = ({ x, y, scale = 1, withShroud = true, withCaps = true }) => {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {withShroud && (
        <g>
          {/* Crisp parted white kafon cloth */}
          <path
            d="M-145 12 C-138 -52, -72 -84, 0 -86 C75 -84, 142 -50, 148 15 C142 74, 76 92, 0 90 C-74 92, -138 74, -145 12 Z"
            fill={HERO_COLORS.kafonWhite}
            stroke="#3B3A36"
            strokeWidth="2"
          />
          <path
            d="M-122 -28 Q-60 -62 0 -58 Q62 -60 124 -24 M-118 44 Q-52 72 8 68 Q68 70 120 42"
            stroke={HERO_COLORS.kafonShadow}
            strokeWidth="3"
            fill="none"
          />
        </g>
      )}
      {/* Folded / laid-out brand-new blue wool sweater */}
      <g>
        {/* Sleeves folded neatly inward */}
        <path
          d="M-64 -42 L-92 14 L-68 24 L-48 -18 Z M64 -42 L92 14 L68 24 L48 -18 Z"
          fill={HERO_COLORS.sweaterBlueDark}
          stroke="#142942"
          strokeWidth="2"
        />
        {/* Main torso knit body */}
        <path
          d="M-56 -46 C-34 -54, -18 -56, -15 -56 L0 -42 L15 -56 C18 -56, 34 -54, 56 -46 L62 46 C34 52, -34 52, -62 46 Z"
          fill={HERO_COLORS.sweaterBlueBase}
          stroke="#142942"
          strokeWidth="2.2"
        />
        {/* Knit weave texture overlay */}
        <path
          d="M-54 -44 C-32 -52, -18 -54, -14 -54 L0 -40 L14 -54 C18 -54, 32 -52, 54 -44 L59 43 C32 49, -32 49, -59 43 Z"
          fill="url(#blueWoolKnitTex)"
        />
        {/* Ribbed V-neck collar & hem */}
        <path
          d="M-17 -56 L0 -37 L17 -56"
          fill="none"
          stroke={HERO_COLORS.sweaterBlueLight}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <rect x={-59} y={35} width={118} height={11} rx={2} fill={HERO_COLORS.sweaterBlueDark} />
        <line x1={-45} y1={35} x2={-45} y2={46} stroke="#4377AD" strokeWidth="1.2" />
        <line x1={-25} y1={35} x2={-25} y2={46} stroke="#4377AD" strokeWidth="1.2" />
        <line x1={0} y1={35} x2={0} y2={46} stroke="#4377AD" strokeWidth="1.2" />
        <line x1={25} y1={35} x2={25} y2={46} stroke="#4377AD" strokeWidth="1.2" />
        <line x1={45} y1={35} x2={45} y2={46} stroke="#4377AD" strokeWidth="1.2" />
      </g>

      {/* Two tiny children's winter knit caps */}
      {withCaps && (
        <g>
          {/* Cap 1 (soft maroon-rust wool) */}
          <g transform="translate(86, 38) rotate(12)">
            <path d="M-22 10 C-22 -14, 22 -14, 22 10 Z" fill="#8C423B" stroke="#231917" strokeWidth="1.8" />
            <rect x={-24} y={5} width={48} height={9} rx={3} fill="#6F312B" stroke="#231917" strokeWidth="1.6" />
            <circle cx={0} cy={-13} r={5.5} fill="#C8B9A6" stroke="#231917" strokeWidth="1.4" />
          </g>
          {/* Cap 2 (soft mustard-ochre wool) */}
          <g transform="translate(-88, 40) rotate(-14)">
            <path d="M-21 10 C-21 -13, 21 -13, 21 10 Z" fill="#B5893D" stroke="#231917" strokeWidth="1.8" />
            <rect x={-23} y={5} width={46} height={9} rx={3} fill="#936B2A" stroke="#231917" strokeWidth="1.6" />
            <circle cx={0} cy={-12} r={5} fill="#DFD5C3" stroke="#231917" strokeWidth="1.4" />
          </g>
        </g>
      )}
    </g>
  );
};

/**
 * Locked Hero Prop 4: Dented Tin Plate, Aluminum Mug & Rusted Horlicks Jar
 */
export const DentedTinPlate: React.FC<{ x: number; y: number; scale?: number; withBones?: boolean; withFishHead?: boolean }> = ({
  x,
  y,
  scale = 1,
  withBones = false,
  withFishHead = false,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <ellipse cx={2} cy={7} rx={36} ry={11} fill="#11161C" fillOpacity="0.28" />
    {/* Outer dented rim */}
    <path
      d="M-36 0 C-36 -9, -14 -13, 4 -12 C18 -11, 33 -8, 35 -1 C37 6, 18 12, -2 12 C-22 12, -36 7, -36 0 Z"
      fill={HERO_COLORS.tinMetal}
      stroke="#2B3034"
      strokeWidth="1.8"
    />
    {/* Inner well */}
    <ellipse cx={-1} cy={1} rx={25} ry={7.2} fill={HERO_COLORS.tinDark} fillOpacity="0.45" stroke="#51585E" strokeWidth="1" />
    {/* Subtle dent crease */}
    <path d="M18 -8 Q22 -4 25 -2" stroke="#4D5459" strokeWidth="1.5" fill="none" />
    {withBones && (
      <g stroke="#DFD7C8" strokeWidth="1.6" strokeLinecap="round">
        <path d="M-12 2 L8 -1 M-5 -3 L-2 4 M2 -3 L5 4" />
      </g>
    )}
    {withFishHead && (
      <g>
        <ellipse cx={-6} cy={-1} rx={15} ry={5.8} fill="#ECE6D8" stroke="#6E695E" strokeWidth="1" />
        <ellipse cx={11} cy={-2} rx={9.5} ry={5.5} fill="#8C5939" stroke="#302016" strokeWidth="1.3" />
        <circle cx={14} cy={-3} r={1.6} fill="#EFECE6" />
      </g>
    )}
  </g>
);

export const AluminumMug: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <ellipse cx={1} cy={18} rx={15} ry={4.5} fill="#11161C" fillOpacity="0.28" />
    {/* Handle */}
    <path d="M12 -9 C24 -9, 24 10, 12 10" fill="none" stroke="#6D767C" strokeWidth="3.2" />
    <path d="M12 -9 C24 -9, 24 10, 12 10" fill="none" stroke="#252A2E" strokeWidth="1.2" />
    {/* Body */}
    <path d="M-13 -14 L-11 16 C-6 19, 6 19, 11 16 L13 -14 Z" fill="#A6B0B6" stroke="#252A2E" strokeWidth="1.8" />
    <rect x={-9} y={-12} width={5} height={26} fill="#DCE2E6" fillOpacity="0.45" />
    <ellipse cx={0} cy={-14} rx={13} ry={3.8} fill="#7B858B" stroke="#252A2E" strokeWidth="1.6" />
  </g>
);

export const RustyHorlicksJar: React.FC<{ x: number; y: number; scale?: number; openWithMoney?: boolean }> = ({
  x,
  y,
  scale = 1,
  openWithMoney = false,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <ellipse cx={2} cy={28} rx={21} ry={6} fill="#11161C" fillOpacity="0.3" />
    {/* Jar body */}
    <rect x={-19} y={-18} width={38} height={45} rx={5} fill="#9C8469" stroke="#29211B" strokeWidth="1.9" />
    {/* Faded vintage band */}
    <rect x={-18} y={-5} width={36} height={19} fill="#C5B08B" fillOpacity="0.72" />
    {/* Rust patches */}
    <path d="M-18 14 Q-8 10 -4 25 L-18 25 Z M8 -16 Q16 -8 18 -14 L18 4 Q10 -2 8 -16 Z" fill="#77442A" fillOpacity="0.58" />
    {/* Lid */}
    {!openWithMoney ? (
      <rect x={-20} y={-26} width={40} height={10} rx={2.5} fill={HERO_COLORS.rustJarLid} stroke="#221914" strokeWidth="1.8" />
    ) : (
      <g>
        {/* Crumpled 20/50 taka notes peeking */}
        <path d="M-10 -18 L-6 -32 L6 -29 L3 -18 Z" fill="#6F9A7B" stroke="#223428" strokeWidth="1.3" />
        <path d="M0 -18 L7 -34 L16 -28 L10 -18 Z" fill="#C49A6C" stroke="#3D2B1B" strokeWidth="1.3" />
        <rect x={-19} y={-20} width={38} height={5} fill="#443225" />
      </g>
    )}
  </g>
);

/**
 * Locked Hero Prop 5: Metered-Dose Asthma Inhaler (working vs empty — strictly ZERO mist when empty)
 */
export const AsthmaInhaler: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotation?: number;
  mode?: "working" | "empty" | "full";
}> = ({ x, y, scale = 1, rotation = 0, mode = "empty" }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}>
    {/* Metal top canister */}
    <rect x={-8} y={-36} width={16} height={24} rx={3} fill={HERO_COLORS.inhalerMetal} stroke="#232A30" strokeWidth="1.6" />
    <rect x={-4} y={-34} width={4} height={20} fill="#FFFFFF" fillOpacity="0.5" />
    {/* Blue L-shaped actuator */}
    <path
      d="M-11 -16 L11 -16 L11 10 L26 10 L26 24 L-7 24 C-10 24, -11 22, -11 18 Z"
      fill={HERO_COLORS.inhalerPlastic}
      stroke="#1A2C40"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    {/* Subtle highlight */}
    <path d="M-6 -12 L-6 17 L20 17" fill="none" stroke="#6FA6DC" strokeWidth="2.2" strokeOpacity="0.55" />
    {/* Very faint mist ONLY when mode === "working" */}
    {mode === "working" && (
      <g opacity={0.45}>
        <ellipse cx={36} cy={17} rx={9} ry={4} fill="#E7F2F8" />
        <ellipse cx={47} cy={17} rx={12} ry={5.5} fill="#E7F2F8" opacity={0.55} />
      </g>
    )}
  </g>
);

/**
 * Locked Hero Prop 6: Bamboo Chouki (বাঁশের চৌকি)
 */
export const BambooChouki: React.FC<{ x: number; y: number; width?: number; scale?: number }> = ({
  x,
  y,
  width = 230,
  scale = 1,
}) => {
  const half = width / 2;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Under-bed shadow */}
      <ellipse cx={0} cy={52} rx={half + 14} ry={13} fill="#14181D" fillOpacity="0.34" />
      {/* Back legs */}
      <rect x={-half + 18} y={10} width={11} height={38} rx={2} fill="#6E5A3E" stroke="#292118" strokeWidth="1.7" />
      <rect x={half - 29} y={10} width={11} height={38} rx={2} fill="#6E5A3E" stroke="#292118" strokeWidth="1.7" />
      {/* Top bamboo slat surface */}
      <path
        d={`M${-half} 0 L${-half + 20} -22 L${half - 20} -22 L${half} 0 Z`}
        fill="#9F8861"
        stroke="#292118"
        strokeWidth="2"
      />
      <path
        d={`M${-half} 0 L${-half + 20} -22 L${half - 20} -22 L${half} 0 Z`}
        fill="url(#bambooWeaveTex)"
      />
      {/* Folded thin faded kantha mat on one side */}
      <path
        d={`M${-half + 28} -20 L${half - 56} -20 L${half - 44} -4 L${-half + 16} -4 Z`}
        fill="#9D8B7E"
        stroke="#362C26"
        strokeWidth="1.5"
      />
      {/* Front rail */}
      <rect x={-half} y={0} width={width} height={14} rx={3} fill="#856E4B" stroke="#292118" strokeWidth="2" />
      {/* Bamboo node rings */}
      <line x1={-half * 0.45} y1={0} x2={-half * 0.45} y2={14} stroke="#4C3B24" strokeWidth="2" />
      <line x1={half * 0.35} y1={0} x2={half * 0.35} y2={14} stroke="#4C3B24" strokeWidth="2" />
      {/* Front legs */}
      <rect x={-half + 6} y={12} width={13} height={42} rx={2} fill="#8C7450" stroke="#292118" strokeWidth="1.9" />
      <rect x={half - 19} y={12} width={13} height={42} rx={2} fill="#8C7450" stroke="#292118" strokeWidth="1.9" />
    </g>
  );
};

/**
 * Locked Prop: Authentic Bangladeshi No. 6 Cast-Iron Tube-Well (কলের পাড়)
 */
export const TubeWellProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  waterFlow?: boolean;
  waterFlowing?: boolean;
  handleAngle?: number;
}> = ({
  x,
  y,
  scale = 1,
  waterFlow = false,
  waterFlowing = false,
  handleAngle = 0,
}) => {
  const flowing = waterFlow || waterFlowing;
  return (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Wet cement platform */}
    <path d="M-54 14 L-36 -6 L42 -6 L58 14 L58 24 L-54 24 Z" fill="#8B9194" stroke="#292E32" strokeWidth="1.9" />
    <ellipse cx={-6} cy={7} rx={28} ry={7} fill="#5C6970" fillOpacity="0.45" />
    {/* Cast-iron vertical stand & pump head */}
    <rect x={-8} y={-64} width={16} height={68} rx={2} fill="#4D6659" stroke="#1E2723" strokeWidth="2" />
    <path d="M-12 -66 L12 -66 L10 -96 L-10 -96 Z" fill="#5A7567" stroke="#1E2723" strokeWidth="2" />
    {/* Spout pointing left */}
    <path d="M-10 -68 L-34 -62 L-34 -54 L-10 -57 Z" fill="#465D51" stroke="#1E2723" strokeWidth="1.8" />
    {/* Articulated pump handle extending right */}
    <g transform={`rotate(${handleAngle}, 4, -82)`}>
      <path d="M6 -86 L48 -58 L44 -52 L4 -78 Z" fill="#3C4E45" stroke="#1E2723" strokeWidth="1.8" />
      <circle cx={4} cy={-82} r={4} fill="#2A342F" />
    </g>
    {flowing && (
      <path d="M-32 -54 Q-36 -25 -30 6" stroke="#CFE3EC" strokeWidth="4.2" strokeOpacity="0.84" fill="none" />
    )}
  </g>
  );
};

export const WallCalendarProp = WallCalendar;
export const HorlicksJar = RustyHorlicksJar;

/**
 * Hero Accent Prop: Brand-New Blue Wool Sweater (#2B5C8F — sole warm accent in the film)
 * Upgraded with rich cable-knit stitch texture (woolKnitTex), ribbed collar/cuffs/hem & soft depth shadows.
 */
export const BlueWoolSweater: React.FC<{
  x: number;
  y: number;
  scale?: number;
  folded?: boolean;
  hanging?: boolean;
  showHanger?: boolean;
}> = ({ x, y, scale = 1, folded = true, hanging, showHanger = true }) => {
  const isFolded = hanging !== undefined ? !hanging : folded;
  return (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {isFolded ? (
      <g>
        <ellipse cx={2} cy={52} rx={76} ry={14} fill="#0F1B29" fillOpacity="0.26" />
        <rect x={-74} y={-50} width={148} height={100} rx={14} fill="#2B5C8F" stroke="#15283D" strokeWidth="2.8" />
        <rect x={-74} y={-50} width={148} height={100} rx={14} fill="url(#woolKnitTex)" />
        {/* Soft specular fabric fold highlight */}
        <path d="M-66 -38 Q0 -44 66 -36 L66 -12 Q0 -18 -66 -12 Z" fill="#6AA0D4" fillOpacity="0.16" />
        {/* Folded sleeves & cable-knit vertical ribs */}
        <path d="M-74 -10 L74 -10 M-74 18 L74 18" stroke="#183A5E" strokeWidth="2.4" strokeOpacity="0.65" />
        {[-44, -22, 0, 22, 44].map((vx) => (
          <line key={vx} x1={vx} y1={-46} x2={vx} y2={46} stroke="#1B3E63" strokeOpacity="0.28" strokeWidth="2" />
        ))}
        {/* Ribbed V-neck collar detail */}
        <path d="M-38 -50 L-26 -20 Q0 -10 26 -20 L38 -50" fill="#1D4269" stroke="#15283D" strokeWidth="2.4" />
        <path d="M-30 -50 L-20 -26 Q0 -18 20 -26 L30 -50" fill="none" stroke="#5E91C4" strokeWidth="1.6" strokeDasharray="4 3" />
        <path d="M-58 34 L58 34" stroke="#689BD0" strokeWidth="2.2" strokeDasharray="6 4" />
      </g>
    ) : (
      <g>
        {/* Wooden hanger hook (only shown when hanging on shop rack — omitted when laid inside cloth bundle!) */}
        {showHanger && (
          <g>
            <path d="M0 -88 C0 -98, 12 -98, 12 -88 C12 -82, 0 -80, 0 -74" stroke="#3D3126" strokeWidth="3.2" fill="none" />
            <path d="M-42 -66 L0 -78 L42 -66" stroke="#6B4F35" strokeWidth="5.5" strokeLinecap="round" fill="none" />
          </g>
        )}
        {/* Knitted blue wool sweater */}
        <path
          d="M-36 -72 L36 -72 L92 -20 L68 4 L40 -18 L44 82 L-44 82 L-40 -18 L-68 4 L-92 -20 Z"
          fill="#2B5C8F"
          stroke="#15283D"
          strokeWidth="2.8"
        />
        <path
          d="M-36 -72 L36 -72 L92 -20 L68 4 L40 -18 L44 82 L-44 82 L-40 -18 L-68 4 L-92 -20 Z"
          fill="url(#woolKnitTex)"
        />
        {/* Collar, cuffs & waist ribbing */}
        <path d="M-22 -72 Q0 -52 22 -72" fill="#1B3C5E" stroke="#15283D" strokeWidth="2.2" />
        <rect x={-44} y={64} width={88} height={18} fill="#20476F" stroke="#15283D" strokeWidth="2" />
        {[-32, -20, -8, 4, 16, 28].map((rx) => (
          <line key={rx} x1={rx} y1={65} x2={rx} y2={81} stroke="#142C47" strokeWidth="1.6" />
        ))}
      </g>
    )}
  </g>
  );
};

/**
 * Culturally Authentic Bangladeshi Rohu Carp Fish (রুই মাছ) — detailed scales, gill plate, coral fins, glistening eye!
 */
export const DetailedRohuFish: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotateDeg?: number;
  flipX?: boolean;
}> = ({ x, y, scale = 1, rotateDeg = 0, flipX = false }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotateDeg}) scale(${flipX ? -scale : scale}, ${scale})`}>
    <ellipse cx={0} cy={22} rx={92} ry={13} fill="#10181C" fillOpacity="0.28" />
    {/* Dorsal & coral-red pectoral/pelvic/anal fins */}
    <path d="M-26 -24 C-10 -46, 26 -42, 40 -22 Z" fill="#5D747E" stroke="#1E2B30" strokeWidth="1.8" />
    <path d="M-54 14 C-44 36, -24 38, -14 20 Z" fill="#C46B58" stroke="#3D221B" strokeWidth="1.6" />
    <path d="M12 20 C22 36, 40 36, 46 18 Z" fill="#BA6452" stroke="#3D221B" strokeWidth="1.6" />
    <path d="M52 14 C62 28, 76 26, 80 10 Z" fill="#9E5648" stroke="#3D221B" strokeWidth="1.5" />
    {/* Deeply forked tail fin */}
    <path d="M84 0 L122 -28 C110 -8, 108 8, 122 28 L84 4 Z" fill="#4E6068" stroke="#1D272B" strokeWidth="1.9" />
    {/* Streamlined fusiform Rohu body */}
    <path
      d="M-98 2 C-82 -26, -34 -34, 18 -26 C54 -20, 76 -10, 90 0 C76 12, 52 24, 14 26 C-38 28, -80 22, -98 2 Z"
      fill="#7A949E"
      stroke="#1C272C"
      strokeWidth="2.2"
    />
    {/* Pale silver-cream lower belly highlight */}
    <path
      d="M-92 5 C-62 24, 24 26, 82 4 C44 12, -32 10, -92 5 Z"
      fill="#DCE6EA"
      fillOpacity="0.88"
    />
    {/* Shimmering diamond scale lattice across body */}
    <path
      d="M-58 -24 C-16 -32, 42 -22, 82 -2 C50 18, -14 22, -58 14 Z"
      fill="url(#fishScaleTex)"
    />
    {/* Lateral line & specular wet sheen */}
    <path d="M-56 -2 Q10 -8 78 0" stroke="#3E545E" strokeWidth="1.3" strokeDasharray="3 2" fill="none" />
    <path d="M-46 -18 Q8 -24 54 -12" stroke="#F4FBFF" strokeOpacity="0.52" strokeWidth="3.5" strokeLinecap="round" fill="none" />
    {/* Curved operculum gill plate */}
    <path d="M-56 -22 C-48 -6, -48 10, -60 22" stroke="#223036" strokeWidth="2.4" fill="none" />
    <path d="M-62 -18 C-56 -4, -56 8, -66 18" stroke="#B4574D" strokeOpacity="0.55" strokeWidth="1.8" fill="none" />
    {/* Natural carp mouth & glistening amber-black eye */}
    <path d="M-97 2 C-90 7, -84 7, -80 4" stroke="#253036" strokeWidth="2" fill="none" />
    <circle cx={-76} cy={-5} r={6.2} fill="#E4C886" stroke="#1E2528" strokeWidth="1.6" />
    <circle cx={-77} cy={-5} r={3.6} fill="#121618" />
    <circle cx={-78.5} cy={-6.5} r={1.4} fill="#FFFFFF" />
  </g>
);

/**
 * Woven Bangladeshi Market Fish Basket (ঝুড়ি) overflowing with fresh Rohu & river fish on wet banana leaves!
 */
export const FishBasket: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <ellipse cx={0} cy={38} rx={96} ry={18} fill="#0F1418" fillOpacity="0.34" />
    {/* Wet green banana leaf liner sticking out */}
    <path d="M-98 -10 C-74 -34, 74 -34, 98 -10 L84 12 L-84 12 Z" fill="#3E6B33" stroke="#1A2C16" strokeWidth="2" />
    {/* Pile of gleaming Rohu & smaller fish nestled inside */}
    <DetailedRohuFish x={-10} y={-22} scale={0.56} rotateDeg={-10} />
    <DetailedRohuFish x={18} y={-10} scale={0.58} rotateDeg={8} />
    <DetailedRohuFish x={-16} y={-2} scale={0.52} rotateDeg={-3} />
    {/* Woven bamboo basket body */}
    <path
      d="M-94 -6 C-88 26, -68 42, 0 42 C68 42, 88 26, 94 -6 Z"
      fill="#A8864D"
      stroke="#2D2112"
      strokeWidth="2.4"
    />
    <path
      d="M-94 -6 C-88 26, -68 42, 0 42 C68 42, 88 26, 94 -6 Z"
      fill="url(#bambooWeaveTex)"
    />
    {/* Thick braided basket rim */}
    <ellipse cx={0} cy={-6} rx={95} ry={12} fill="none" stroke="#6E522B" strokeWidth="6" />
    <ellipse cx={0} cy={-6} rx={95} ry={12} fill="none" stroke="#2D2112" strokeWidth="2" />
  </g>
);

/**
 * Detailed Ribbed Hand Flashlight (টর্চলাইট) held physically in Rasel's hand with anchored lens cone!
 */
export const HandTorch: React.FC<{
  x: number;
  y: number;
  angleDeg?: number;
  beamOn?: boolean;
  beamLength?: number;
}> = ({ x, y, angleDeg = 0, beamOn = true, beamLength = 520 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${angleDeg})`}>
    {beamOn && (
      <g>
        <defs>
          <linearGradient id="handTorchConeGrad" x1="0" y1="0.5" x2="1" y2="0.5">
            <stop offset="0%" stopColor="#FFF4CC" stopOpacity="0.62" />
            <stop offset="45%" stopColor="#F5DE9B" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#E6CF8E" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon
          points={`26,-9 ${beamLength},${-beamLength * 0.28} ${beamLength},${beamLength * 0.28} 26,9`}
          fill="url(#handTorchConeGrad)"
          filter="url(#softMistBlur)"
        />
        <ellipse cx={27} cy={0} rx={5} ry={10} fill="#FFF9DE" />
      </g>
    )}
    {/* Ribbed black metallic flashlight barrel & flared reflector head */}
    <rect x={-16} y={-6} width={30} height={12} rx={3} fill="#252B31" stroke="#0C0F12" strokeWidth="1.8" />
    <line x1={-10} y1={-5} x2={-10} y2={5} stroke="#48535E" strokeWidth="1.4" />
    <line x1={-4} y1={-5} x2={-4} y2={5} stroke="#48535E" strokeWidth="1.4" />
    <rect x={2} y={-8} width={6} height={3} rx={1} fill="#B34036" />
    <polygon points="14,-7 26,-11 26,11 14,7" fill="#3B444D" stroke="#0C0F12" strokeWidth="1.8" />
  </g>
);

/**
 * Richly Detailed Bengali Dinner Spread for Dining Table (steaming rice plates, fish-head curry bowl, dal, water glass, lemon & green chili!)
 */
export const BengaliDiningSpread: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame?: number;
  showSteam?: boolean;
}> = ({ x, y, scale = 1, frame = 0, showSteam = true }) => {
  const s1 = Math.sin(frame * 0.08) * 7;
  const s2 = Math.cos(frame * 0.065) * 6;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Left steel thali with fluffy rice mound, fish piece, lemon wedge & green chili */}
      <g transform="translate(-175, 4)">
        <ellipse cx={0} cy={4} rx={68} ry={17} fill="#B9C1C6" stroke="#2D3338" strokeWidth="2.2" />
        <ellipse cx={0} cy={2} rx={54} ry={12} fill="#CFD6DA" stroke="#6E777D" strokeWidth="1.1" />
        {/* Textured rice mound */}
        <path d="M-38 2 C-32 -18, 12 -20, 26 2 Z" fill="#F2EDE1" stroke="#8C8476" strokeWidth="1.2" />
        {/* Rich red-brown fish curry spooned beside rice */}
        <ellipse cx={24} cy={0} rx={16} ry={8} fill="#A34926" stroke="#4D2111" strokeWidth="1.2" />
        {/* Green chili & yellow lemon wedge */}
        <path d="M-42 4 Q-36 -2 -30 4" stroke="#3F7A33" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        <path d="M-24 8 Q-18 2 -12 8 Z" fill="#E3CC5A" stroke="#7A6B22" strokeWidth="1" />
      </g>

      {/* Center hero terracotta/ceramic serving bowl of steaming Rohu Fish-Head Curry (রুই মাছের মাথা) */}
      <g transform="translate(0, -4)">
        <ellipse cx={0} cy={14} rx={78} ry={16} fill="#1B120C" fillOpacity="0.32" />
        <path d="M-74 -6 C-70 20, -44 26, 0 26 C44 26, 70 20, 74 -6 Z" fill="#8C422B" stroke="#2D160E" strokeWidth="2.4" />
        <ellipse cx={0} cy={-6} rx={74} ry={17} fill="#B85328" stroke="#2D160E" strokeWidth="2.2" />
        {/* Visible rich cooked Rohu fish head & curry spices inside bowl */}
        <ellipse cx={-8} cy={-8} rx={30} ry={11} fill="#7B4326" stroke="#2E180D" strokeWidth="1.6" />
        <circle cx={-22} cy={-9} r={3.5} fill="#EAE3D3" stroke="#2E180D" strokeWidth="1" />
        <ellipse cx={28} cy={-4} rx={16} ry={7} fill="#964928" stroke="#381A0E" strokeWidth="1.3" />
        {/* Floating coriander flecks */}
        <circle cx={6} cy={-2} r={2.2} fill="#3F7A36" />
        <circle cx={-34} cy={-4} r={2} fill="#4A8A40" />
        <circle cx={18} cy={-11} r={2} fill="#4A8A40" />
        {showSteam && (
          <g stroke="#FAF3E4" strokeOpacity="0.46" strokeWidth="3.2" fill="none" strokeLinecap="round" filter="url(#softMistBlur)">
            <path d={`M-20 -18 Q${-32 + s1} -52 -14 -88`} />
            <path d={`M6 -20 Q${18 + s2} -58 4 -98`} />
            <path d={`M28 -16 Q${16 - s1} -48 32 -82`} />
          </g>
        )}
      </g>

      {/* Small yellow dal bowl & steel water tumbler */}
      <g transform="translate(116, -2)">
        <path d="M-32 -2 C-28 14, 28 14, 32 -2 Z" fill="#8B9499" stroke="#282E32" strokeWidth="1.8" />
        <ellipse cx={0} cy={-2} rx={32} ry={9} fill="#D9A73E" stroke="#6E5015" strokeWidth="1.4" />
      </g>
      <g transform="translate(-262, -14)">
        <path d="M-12 -18 L12 -18 L9 18 L-9 18 Z" fill="#C4CDD2" stroke="#2A3035" strokeWidth="1.8" />
        <ellipse cx={0} cy={-18} rx={12} ry={3.8} fill="#DCE6EB" stroke="#2A3035" strokeWidth="1.4" />
      </g>

      {/* Right steel thali for Runa */}
      <g transform="translate(215, 4)">
        <ellipse cx={0} cy={4} rx={64} ry={16} fill="#B9C1C6" stroke="#2D3338" strokeWidth="2.2" />
        <ellipse cx={0} cy={2} rx={50} ry={11} fill="#CFD6DA" stroke="#6E777D" strokeWidth="1.1" />
        <path d="M-28 2 C-22 -14, 14 -16, 26 2 Z" fill="#F2EDE1" stroke="#8C8476" strokeWidth="1.2" />
      </g>
    </g>
  );
};

