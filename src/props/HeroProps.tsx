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
  flutterDeg?: number;
}> = ({
  x,
  y,
  scale = 1,
  crossedUntil = 30,
  monthLabel = "ডিসেম্বর • পৌষ",
  highlight31 = true,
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
        const isCrossed = d <= crossedUntil;
        const is31 = d === 31;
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
              {toBnNum(d)}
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
export const TubeWellProp: React.FC<{ x: number; y: number; scale?: number; waterFlow?: boolean }> = ({
  x,
  y,
  scale = 1,
  waterFlow = false,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Wet cement platform */}
    <path d="M-54 14 L-36 -6 L42 -6 L58 14 L58 24 L-54 24 Z" fill="#8B9194" stroke="#292E32" strokeWidth="1.9" />
    <ellipse cx={-6} cy={7} rx={28} ry={7} fill="#5C6970" fillOpacity="0.45" />
    {/* Cast-iron vertical stand & pump head */}
    <rect x={-8} y={-64} width={16} height={68} rx={2} fill="#4D6659" stroke="#1E2723" strokeWidth="2" />
    <path d="M-12 -66 L12 -66 L10 -96 L-10 -96 Z" fill="#5A7567" stroke="#1E2723" strokeWidth="2" />
    {/* Spout pointing left */}
    <path d="M-10 -68 L-34 -62 L-34 -54 L-10 -57 Z" fill="#465D51" stroke="#1E2723" strokeWidth="1.8" />
    {/* Pump handle extending right */}
    <path d="M6 -86 L48 -58 L44 -52 L4 -78 Z" fill="#3C4E45" stroke="#1E2723" strokeWidth="1.8" />
    <circle cx={4} cy={-82} r={4} fill="#2A342F" />
    {waterFlow && (
      <path d="M-32 -54 Q-36 -25 -30 6" stroke="#CFE3EC" strokeWidth="4" strokeOpacity="0.78" fill="none" />
    )}
  </g>
);

export const WallCalendarProp = WallCalendar;
export const HorlicksJar = RustyHorlicksJar;

/**
 * Hero Accent Prop: Brand-New Blue Wool Sweater (#2B5C8F — sole warm accent in the film)
 * Supports folded (shroud reveal / bazaar shelf) and hanging (cloth shop display).
 */
export const BlueWoolSweater: React.FC<{
  x: number;
  y: number;
  scale?: number;
  folded?: boolean;
}> = ({ x, y, scale = 1, folded = true }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {folded ? (
      <g>
        <rect x={-72} y={-48} width={144} height={96} rx={12} fill="#2B5C8F" stroke="#182C42" strokeWidth="2.8" />
        <rect x={-72} y={-48} width={144} height={96} rx={12} fill="url(#cottonWeaveTex)" />
        {/* Folded sleeves & knit rib lines */}
        <path d="M-72 -12 L72 -12 M-72 16 L72 16" stroke="#1E436B" strokeWidth="2.4" strokeOpacity="0.6" />
        <path d="M-36 -48 L-28 -22 Q0 -14 28 -22 L36 -48" fill="#1F456D" stroke="#182C42" strokeWidth="2.2" />
        <path d="M-54 32 L54 32" stroke="#5E8EC0" strokeWidth="2.2" strokeDasharray="6 5" />
      </g>
    ) : (
      <g>
        {/* Hanging sweater on bazaar hook */}
        <path
          d="M-34 -74 L34 -74 L86 -26 L64 -4 L38 -24 L42 78 L-42 78 L-38 -24 L-64 -4 L-86 -26 Z"
          fill="#2B5C8F"
          stroke="#182C42"
          strokeWidth="2.8"
        />
        <path
          d="M-34 -74 L34 -74 L86 -26 L64 -4 L38 -24 L42 78 L-42 78 L-38 -24 L-64 -4 L-86 -26 Z"
          fill="url(#cottonWeaveTex)"
        />
        <path d="M-20 -74 Q0 -56 20 -74" fill="#1B3C5E" stroke="#182C42" strokeWidth="2.2" />
        <rect x={-42} y={62} width={84} height={16} fill="#214870" stroke="#182C42" strokeWidth="2" />
      </g>
    )}
  </g>
);

