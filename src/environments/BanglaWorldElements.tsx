import React from "react";

/**
 * Rich, Culturally Authentic Rural Bangladeshi World Elements:
 * - Animated botanicals (banana plants / কলাগাছ, bamboo groves / বাঁশঝাড়, feathered coconut palms,
 *   gnarled mango canopies, village ponds, haystacks, billowing clotheslines, clay kolshi clusters)
 * - Living rural creatures (flocking flying birds, pecking courtyard chickens, waddling ducks,
 *   grazing goats, sleeping village dogs, glowing fireflies, moths around bulbs, drifting winter fog,
 *   butterflies, warm dust motes, cold breath vapor)
 * - True 3-plane cinema depth (out-of-focus foreground foliage framing silhouettes)
 * 100% deterministic frame-driven pure-2D SVG.
 */

export const BananaPlant: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame?: number;
  night?: boolean;
  seed?: number;
}> = ({ x, y, scale = 1, frame = 0, night = false, seed = 1 }) => {
  const sway = Math.sin(frame * 0.032 + seed * 1.9) * 3.8;
  const stemFill = night ? "#223426" : "#4E703E";
  const leafDark = night ? "#17271C" : "#2F5428";
  const leafMid = night ? "#1F3626" : "#447335";
  const leafHi = night ? "#2B4935" : "#5F9246";
  const rib = night ? "#33523D" : "#7CAA59";

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Ground contact shadow */}
      <ellipse cx={0} cy={4} rx={48} ry={11} fill="#0C110C" fillOpacity="0.34" />
      {/* Thick fibrous banana pseudo-stem */}
      <path
        d="M-12 0 C-14 -54, -10 -108, -6 -150 L8 -150 C11 -106, 15 -52, 13 0 Z"
        fill={stemFill}
        stroke="#152014"
        strokeWidth="2"
      />
      <path d="M-4 -4 L-2 -148 M4 -4 L5 -148" stroke="#1E301B" strokeOpacity="0.45" strokeWidth="1.6" />
      {/* Side offshoot sucker */}
      <path d="M11 0 C18 -26, 24 -50, 26 -72 L32 -70 C30 -44, 24 -20, 18 0 Z" fill={leafDark} stroke="#152014" strokeWidth="1.6" />

      {/* Sweeping glossy banana leaves with wind sway & natural split edges */}
      <g transform={`translate(0, -148) rotate(${sway * 0.6})`}>
        {/* Back far-left leaf */}
        <path
          d="M-4 0 C-48 -46, -106 -44, -142 -6 C-110 -12, -74 -4, -36 16 Z"
          fill={leafDark}
          stroke="#131F13"
          strokeWidth="1.8"
        />
        {/* Back far-right leaf */}
        <path
          d="M4 0 C54 -48, 114 -40, 146 2 C110 -10, 72 -2, 34 18 Z"
          fill={leafDark}
          stroke="#131F13"
          strokeWidth="1.8"
        />
        {/* Upper arching left leaf */}
        <g transform={`rotate(${sway * 0.9})`}>
          <path
            d="M-3 -4 C-32 -72, -96 -96, -138 -56 C-112 -52, -94 -46, -86 -36 L-92 -28 C-62 -26, -34 -14, -10 6 Z"
            fill={leafMid}
            stroke="#131F13"
            strokeWidth="1.9"
          />
          <path d="M-4 -4 C-46 -54, -92 -66, -132 -54" stroke={rib} strokeWidth="2.4" fill="none" />
        </g>
        {/* Upper arching right leaf */}
        <g transform={`rotate(${-sway * 0.8})`}>
          <path
            d="M3 -4 C38 -76, 102 -92, 140 -48 C114 -46, 94 -38, 84 -28 L94 -20 C62 -20, 32 -10, 8 6 Z"
            fill={leafHi}
            stroke="#131F13"
            strokeWidth="1.9"
          />
          <path d="M4 -4 C48 -54, 96 -62, 134 -46" stroke={rib} strokeWidth="2.4" fill="none" />
        </g>
        {/* Central upright young leaf */}
        <g transform={`rotate(${sway * 1.1})`}>
          <path d="M0 -6 C-18 -64, -10 -104, 6 -120 C22 -96, 20 -52, 6 -4 Z" fill={leafHi} stroke="#131F13" strokeWidth="1.8" />
          <path d="M2 -6 C2 -56, 4 -90, 6 -116" stroke={rib} strokeWidth="2" fill="none" />
        </g>
        {/* Hanging maroon banana blossom (মোচা) & green fruit cluster */}
        <g transform="translate(18, 12)">
          <path d="M0 0 C6 12, 8 24, 6 36" stroke="#364C28" strokeWidth="3.5" fill="none" />
          <ellipse cx={6} cy={22} rx={12} ry={8} fill={night ? "#2D4226" : "#6D8E42"} stroke="#162112" strokeWidth="1.4" />
          <path d="M6 34 C12 42, 11 52, 6 58 C1 52, 0 42, 6 34 Z" fill={night ? "#3B1E24" : "#6E2832"} stroke="#1C0E11" strokeWidth="1.4" />
        </g>
      </g>
    </g>
  );
};

export const BambooGrove: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame?: number;
  night?: boolean;
  seed?: number;
}> = ({ x, y, scale = 1, frame = 0, night = false, seed = 2 }) => {
  const sway = Math.sin(frame * 0.026 + seed) * 2.8;
  const culm = night ? "#223026" : "#627A48";
  const culmDark = night ? "#16201A" : "#3E522E";
  const leaf = night ? "#1C2E22" : "#446436";

  const stalks = [
    { dx: -44, h: 280, lean: -14 + sway * 1.1, w: 7 },
    { dx: -22, h: 330, lean: -6 + sway * 0.9, w: 8 },
    { dx: 0, h: 360, lean: 4 + sway * 1.0, w: 9 },
    { dx: 24, h: 315, lean: 14 + sway * 1.2, w: 7.5 },
    { dx: 46, h: 265, lean: 24 + sway * 1.3, w: 6.5 },
  ];

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {stalks.map((s, idx) => {
        const tx = s.dx + s.lean * 2.4;
        const ty = -s.h;
        return (
          <g key={idx}>
            <path
              d={`M${s.dx} 0 Q${s.dx + s.lean * 0.8} ${-s.h * 0.5} ${tx} ${ty}`}
              stroke={idx % 2 === 0 ? culm : culmDark}
              strokeWidth={s.w}
              strokeLinecap="round"
              fill="none"
            />
            {/* Bamboo culm nodes */}
            {[0.25, 0.5, 0.75].map((f) => {
              const nx = s.dx + s.lean * f * 1.8;
              const ny = -s.h * f;
              return (
                <line
                  key={f}
                  x1={nx - s.w * 0.65}
                  y1={ny}
                  x2={nx + s.w * 0.65}
                  y2={ny}
                  stroke="#1B2618"
                  strokeWidth="2"
                />
              );
            })}
            {/* Feathered bamboo leaf sprays */}
            {[0.58, 0.82, 0.98].map((f, li) => {
              const lx = s.dx + s.lean * f * 2.2;
              const ly = -s.h * f;
              const dir = (idx + li) % 2 === 0 ? 1 : -1;
              return (
                <g key={li} transform={`translate(${lx}, ${ly}) rotate(${sway * 1.6 + dir * 12})`}>
                  <path d={`M0 0 Q${dir * 26} -8 ${dir * 46} 6 Q${dir * 24} 6 0 0 Z`} fill={leaf} opacity={0.9} />
                  <path d={`M0 0 Q${dir * 22} -20 ${dir * 38} -14 Q${dir * 18} -4 0 0 Z`} fill={leaf} opacity={0.85} />
                  <path d={`M0 2 Q${dir * 18} 10 ${dir * 34} 20 Q${dir * 14} 12 0 2 Z`} fill={culmDark} opacity={0.8} />
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
};

export const CoconutPalmRich: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame?: number;
  night?: boolean;
  lean?: number;
}> = ({ x, y, scale = 1, frame = 0, night = false, lean = 18 }) => {
  const sway = Math.sin(frame * 0.024 + x * 0.01) * 3.4;
  const trunkColor = night ? "#1D2429" : "#564A3E";
  const frondDark = night ? "#15211D" : "#354F32";
  const frondLight = night ? "#1F3029" : "#4A6D41";
  const topX = lean + sway * 1.5;
  const topY = -285;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Curved tapering ringed palm trunk */}
      <path
        d={`M-10 0 Q${lean * 0.35} -145 ${topX - 4} ${topY} L${topX + 5} ${topY} Q${lean * 0.35 + 11} -145 10 0 Z`}
        fill={trunkColor}
        stroke="#15191A"
        strokeWidth="1.6"
      />
      {/* Feathered palm fronds radiating organically */}
      <g transform={`translate(${topX}, ${topY}) rotate(${sway * 0.7})`}>
        {[
          { rot: -158, len: 92, c: frondDark },
          { rot: -122, len: 108, c: frondLight },
          { rot: -74, len: 96, c: frondLight },
          { rot: -26, len: 106, c: frondLight },
          { rot: 14, len: 98, c: frondDark },
          { rot: 148, len: 86, c: frondDark },
        ].map((f, i) => (
          <g key={i} transform={`rotate(${f.rot + Math.sin(frame * 0.03 + i) * 2})`}>
            <path
              d={`M0 0 Q${f.len * 0.45} -22 ${f.len} 8 Q${f.len * 0.65} 2 ${f.len * 0.55} 12 Q${f.len * 0.4} 0 ${f.len * 0.3} 10 Q${f.len * 0.16} -2 0 4 Z`}
              fill={f.c}
            />
          </g>
        ))}
        {/* Cluster of green coconuts */}
        <circle cx={-5} cy={9} r={6.5} fill={night ? "#1C2B1E" : "#5B7338"} />
        <circle cx={6} cy={11} r={6.5} fill={night ? "#18251A" : "#4D632F"} />
        <circle cx={0} cy={15} r={6} fill={night ? "#1E2D20" : "#627A3E"} />
      </g>
    </g>
  );
};

export const MangoTreeRich: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame?: number;
  night?: boolean;
}> = ({ x, y, scale = 1, frame = 0, night = false }) => {
  const sway = Math.sin(frame * 0.02 + x * 0.01) * 2.2;
  const bark = night ? "#1D1B1A" : "#4E3C2D";
  const c1 = night ? "#15211D" : "#2D4B2B";
  const c2 = night ? "#1D2E27" : "#3E6637";
  const c3 = night ? "#253A32" : "#557D44";

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={5} rx={85} ry={16} fill="#0D120E" fillOpacity="0.32" />
      <path d="M-24 0 C-18 -65, -20 -130, -34 -185 L-14 -195 L6 -145 L28 -195 L42 -185 C22 -125, 20 -65, 26 0 Z" fill={bark} stroke="#14110E" strokeWidth="2.2" />
      <g transform={`translate(${sway}, 0)`}>
        <ellipse cx={-68} cy={-215} rx={78} ry={58} fill={c1} />
        <ellipse cx={64} cy={-220} rx={82} ry={60} fill={c1} />
        <ellipse cx={0} cy={-265} rx={96} ry={68} fill={c2} />
        <ellipse cx={-34} cy={-255} rx={58} ry={42} fill={c3} opacity={0.85} />
        <ellipse cx={46} cy={-248} rx={52} ry={38} fill={c3} opacity={0.75} />
      </g>
    </g>
  );
};

export const HaystackProp: React.FC<{ x: number; y: number; scale?: number; night?: boolean }> = ({
  x,
  y,
  scale = 1,
  night = false,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <ellipse cx={0} cy={4} rx={78} ry={16} fill="#10130E" fillOpacity="0.34" />
    {/* Central bamboo pole */}
    <rect x={-4} y={-148} width={8} height={54} fill={night ? "#2D2922" : "#6D5B41"} stroke="#1C1711" strokeWidth="1.6" />
    {/* Layered conical paddy-straw stack (খড়ের গাদা) */}
    <path
      d="M-68 0 C-74 -48, -52 -96, 0 -122 C52 -96, 74 -48, 68 0 Z"
      fill={night ? "#464236" : "#A9925D"}
      stroke="#231E15"
      strokeWidth="2.2"
    />
    <path
      d="M-68 0 C-74 -48, -52 -96, 0 -122 C52 -96, 74 -48, 68 0 Z"
      fill="url(#thatchRoofTex)"
      opacity={0.75}
    />
    <path d="M-58 -24 Q0 -12 58 -24 M-48 -56 Q0 -44 48 -56" stroke="#2D2417" strokeOpacity="0.4" strokeWidth="2" fill="none" />
  </g>
);

export const ClotheslineProp: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  frame?: number;
  night?: boolean;
}> = ({ x1, y1, x2, y2, frame = 0, night = false }) => {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + 18;
  const billow1 = Math.sin(frame * 0.055) * 9;
  const billow2 = Math.cos(frame * 0.048 + 1.2) * 11;

  return (
    <g opacity={night ? 0.72 : 0.96}>
      <path d={`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`} stroke="#2C2722" strokeWidth="2.2" fill="none" />
      {/* Hanging red-green checkered Bengali gamcha (গামছা) */}
      <path
        d={`M${x1 + (x2 - x1) * 0.24} ${y1 + 9} L${x1 + (x2 - x1) * 0.42} ${y1 + 13} Q${x1 + (x2 - x1) * 0.42 + billow1} ${y1 + 48} ${x1 + (x2 - x1) * 0.4 + billow1 * 1.4} ${y1 + 82} L${x1 + (x2 - x1) * 0.22 + billow1} ${y1 + 78} Z`}
        fill="url(#gamchaCheckTex)"
        stroke="#2C1B17"
        strokeWidth="1.6"
      />
      {/* Hanging faded cotton sari / shawl */}
      <path
        d={`M${x1 + (x2 - x1) * 0.56} ${y1 + 14} L${x1 + (x2 - x1) * 0.79} ${y1 + 9} Q${x1 + (x2 - x1) * 0.8 + billow2} ${y1 + 52} ${x1 + (x2 - x1) * 0.77 + billow2 * 1.3} ${y1 + 94} L${x1 + (x2 - x1) * 0.54 + billow2 * 0.9} ${y1 + 96} Z`}
        fill={night ? "#5F666C" : "#C9C0B0"}
        stroke="#2E2A25"
        strokeWidth="1.6"
      />
    </g>
  );
};

export const ClayKolshiCluster: React.FC<{ x: number; y: number; scale?: number; night?: boolean }> = ({
  x,
  y,
  scale = 1,
  night = false,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <ellipse cx={16} cy={4} rx={48} ry={10} fill="#0E1214" fillOpacity="0.32" />
    {/* Terracotta clay water kolshi (মাটির কলসি) */}
    <ellipse cx={0} cy={-24} rx={22} ry={25} fill={night ? "#4B332A" : "#9E5B3E"} stroke="#23140E" strokeWidth="2" />
    <ellipse cx={-6} cy={-30} rx={7} ry={10} fill="#D58E6A" fillOpacity={night ? 0.1 : 0.28} />
    <path d="M-9 -47 Q0 -52 9 -47 L11 -56 Q0 -59 -11 -56 Z" fill={night ? "#3E2922" : "#8A4C32"} stroke="#23140E" strokeWidth="1.8" />
    {/* Woven bamboo dala/kula leaning beside it */}
    <ellipse cx={36} cy={-16} rx={22} ry={13} fill={night ? "#4D4232" : "#B69663"} stroke="#281E12" strokeWidth="1.8" transform="rotate(-18 36 -16)" />
    <ellipse cx={36} cy={-16} rx={16} ry={9} fill="url(#bambooWeaveTex)" transform="rotate(-18 36 -16)" />
  </g>
);

export const FlyingBirdsFlock: React.FC<{
  frame?: number;
  y?: number;
  count?: number;
  night?: boolean;
  direction?: 1 | -1;
}> = ({ frame = 0, y = 175, count = 6, night = false, direction = 1 }) => {
  const color = night ? "#192533" : "#3E4A54";
  const baseX = ((frame * 1.65 * direction) % 2300 + 2300) % 2300 - 200;

  return (
    <g opacity={night ? 0.55 : 0.78}>
      {Array.from({ length: count }).map((_, i) => {
        const bx = baseX - i * 44 * direction;
        const by = y + Math.sin(i * 1.4 + frame * 0.04) * 22 + (i % 3) * 14;
        const flap = Math.sin(frame * 0.28 + i * 1.1) * 8;
        const s = 0.75 + (i % 3) * 0.16;
        return (
          <path
            key={i}
            d={`M${bx - 16 * s} ${by + flap * s} Q${bx - 7 * s} ${by - 7 * s} ${bx} ${by} Q${bx + 7 * s} ${by - 7 * s} ${bx + 16 * s} ${by + flap * s}`}
            stroke={color}
            strokeWidth={2.2 * s}
            strokeLinecap="round"
            fill="none"
          />
        );
      })}
    </g>
  );
};

export const CourtyardChicken: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame?: number;
  facing?: "left" | "right";
  color?: string;
  seed?: number;
}> = ({ x, y, scale = 1, frame = 0, facing = "right", color = "#8E5233", seed = 0 }) => {
  const dir = facing === "right" ? 1 : -1;
  const walkX = Math.sin(frame * 0.02 + seed * 2) * 28;
  const peckCycle = (frame + seed * 37) % 110;
  const peck = peckCycle < 14 ? Math.sin((peckCycle / 14) * Math.PI) : 0;
  const step = Math.sin(frame * 0.24 + seed) * 4;

  return (
    <g transform={`translate(${x + walkX}, ${y}) scale(${scale * dir}, ${scale})`}>
      <ellipse cx={0} cy={3} rx={16} ry={4.5} fill="#14181A" fillOpacity="0.28" />
      {/* Thin animated chicken legs */}
      <path d={`M-4 -10 L${-6 + step} 2 M4 -10 L${6 - step} 2`} stroke="#C59244" strokeWidth="2.2" strokeLinecap="round" />
      {/* Plump feathered body tilting down when pecking */}
      <g transform={`rotate(${peck * 34}, 0, -14)`}>
        <path
          d="M-18 -18 C-26 -28, -28 -36, -16 -30 C-8 -30, 8 -28, 16 -20 C18 -10, 8 -6, -6 -6 C-16 -6, -20 -12, -18 -18 Z"
          fill={color}
          stroke="#231710"
          strokeWidth="1.6"
        />
        {/* Wing feather detail */}
        <path d="M-8 -18 Q2 -10 10 -16" stroke="#3B2316" strokeOpacity="0.55" strokeWidth="1.6" fill="none" />
        {/* Head, red comb & sharp yellow beak */}
        <circle cx={16} cy={-25} r={6.2} fill={color} stroke="#231710" strokeWidth="1.5" />
        <path d="M14 -31 C15 -36, 18 -35, 19 -31 C21 -34, 23 -31, 20 -28 Z" fill="#B5382E" />
        <polygon points="21,-26 28,-24 21,-22" fill="#D8A236" stroke="#231710" strokeWidth="1" />
        <circle cx={18} cy={-26} r={1.2} fill="#141414" />
      </g>
    </g>
  );
};

export const VillageGoat: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame?: number;
  facing?: "left" | "right";
}> = ({ x, y, scale = 1, frame = 0, facing = "right" }) => {
  const dir = facing === "right" ? 1 : -1;
  const graze = Math.sin(frame * 0.045) * 8;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * dir}, ${scale})`}>
      <ellipse cx={0} cy={4} rx={34} ry={8} fill="#121614" fillOpacity="0.28" />
      {/* 4 slender legs */}
      <path d="M-20 -24 L-22 2 M-12 -24 L-10 2 M12 -24 L14 2 M20 -24 L24 2" stroke="#36322D" strokeWidth="4.2" strokeLinecap="round" />
      {/* Body */}
      <ellipse cx={0} cy={-36} rx={28} ry={16} fill="#D8D1C4" stroke="#28241F" strokeWidth="2" />
      <ellipse cx={-8} cy={-38} rx={12} ry={9} fill="#5C4E42" fillOpacity="0.65" />
      {/* Little upright tail */}
      <path d="M-26 -42 L-34 -50" stroke="#3B342D" strokeWidth="4" strokeLinecap="round" />
      {/* Grazing neck & head */}
      <g transform={`translate(22, -40) rotate(${18 + graze})`}>
        <path d="M0 0 L18 -8 L24 4 L6 10 Z" fill="#D8D1C4" stroke="#28241F" strokeWidth="1.8" />
        <ellipse cx={22} cy={-4} rx={10} ry={6.5} fill="#CFC6B8" stroke="#28241F" strokeWidth="1.8" />
        <path d="M16 -9 L10 -18 M20 -9 L16 -17" stroke="#574A3E" strokeWidth="2.2" strokeLinecap="round" />
        <ellipse cx={16} cy={0} rx={3} ry={7} fill="#B8AF9F" stroke="#28241F" strokeWidth="1.2" />
        <circle cx={25} cy={-6} r={1.5} fill="#181818" />
      </g>
    </g>
  );
};

export const CourtyardDog: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame?: number;
  night?: boolean;
}> = ({ x, y, scale = 1, frame = 0, night = false }) => {
  const breath = Math.sin(frame * 0.08) * 1.4;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={4} rx={36} ry={9} fill="#0D1114" fillOpacity="0.38" />
      {/* Curled sleeping village pariah dog */}
      <ellipse cx={0} cy={-10 - breath * 0.5} rx={32} ry={15 + breath * 0.4} fill={night ? "#5A4B3B" : "#9E784F"} stroke="#221912" strokeWidth="2" />
      <path d="M18 -4 C30 -8, 34 0, 22 4" fill="none" stroke={night ? "#4C3E30" : "#876540"} strokeWidth="5.5" strokeLinecap="round" />
      {/* Resting head on paws */}
      <ellipse cx={-20} cy={-8} rx={13} ry={9} fill={night ? "#655442" : "#AA8358"} stroke="#221912" strokeWidth="1.8" />
      <polygon points="-24,-15 -31,-22 -18,-17" fill={night ? "#4E3F30" : "#805D38"} stroke="#221912" strokeWidth="1.4" />
      <circle cx={-31} cy={-6} r={2.4} fill="#1B1612" />
    </g>
  );
};

/**
 * Ambient Atmospheric Life: drifting fog layers, winter night fireflies, moths around warm bulbs,
 * golden afternoon dust motes, and fluttering village butterflies.
 */
export const AmbientLifeLayer: React.FC<{
  frame?: number;
  mode: "winter_night" | "winter_dawn" | "day_muted" | "memory_warm";
  bulbPos?: { x: number; y: number };
}> = ({ frame = 0, mode, bulbPos }) => {
  const isNight = mode === "winter_night";
  const isDawn = mode === "winter_dawn";
  const isWarm = mode === "memory_warm";

  return (
    <g pointerEvents="none">
      {/* Layered rolling winter fog ribbons */}
      {(isNight || isDawn) && (
        <g opacity={isDawn ? 0.46 : 0.28}>
          <ellipse
            cx={((frame * 0.9) % 2400) - 240}
            cy={810}
            rx={680}
            ry={85}
            fill={isDawn ? "#DCE5EB" : "#8AA8C4"}
            filter="url(#softMistBlur)"
          />
          <ellipse
            cx={((frame * 0.55 + 1050) % 2500) - 280}
            cy={730}
            rx={560}
            ry={70}
            fill={isDawn ? "#E6EEF2" : "#7E9AB8"}
            filter="url(#softMistBlur)"
          />
        </g>
      )}

      {/* Glowing winter night fireflies (জোনাকি) drifting softly near foliage */}
      {isNight && (
        <g>
          {[
            { bx: 240, by: 640, spd: 0.04, ph: 0 },
            { bx: 390, by: 560, spd: 0.05, ph: 1.7 },
            { bx: 1580, by: 620, spd: 0.038, ph: 2.9 },
            { bx: 1740, by: 540, spd: 0.045, ph: 4.1 },
            { bx: 780, by: 590, spd: 0.042, ph: 5.2 },
          ].map((f, i) => {
            const fx = f.bx + Math.sin(frame * f.spd + f.ph) * 44;
            const fy = f.by + Math.cos(frame * f.spd * 1.3 + f.ph) * 26;
            const pulse = 0.25 + Math.max(0, Math.sin(frame * 0.14 + f.ph * 2)) * 0.75;
            return (
              <g key={i} opacity={pulse}>
                <circle cx={fx} cy={fy} r={8} fill="#D4F07C" fillOpacity="0.32" />
                <circle cx={fx} cy={fy} r={2.4} fill="#F4FFBE" />
              </g>
            );
          })}
        </g>
      )}

      {/* Moths circling hanging warm light bulb */}
      {bulbPos && (
        <g>
          {[0, 1, 2].map((i) => {
            const ang = frame * (0.12 + i * 0.03) + i * 2.1;
            const rad = 28 + i * 16;
            const mx = bulbPos.x + Math.cos(ang) * rad;
            const my = bulbPos.y + Math.sin(ang) * (rad * 0.55);
            return <ellipse key={i} cx={mx} cy={my} rx={3.2} ry={1.8} fill="#F2E2BC" opacity={0.75} />;
          })}
        </g>
      )}

      {/* Drifting golden dust motes & gentle butterfly in warm memory / daytime shots */}
      {(isWarm || mode === "day_muted") && (
        <g>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const dx = (i * 270 + frame * (0.35 + (i % 3) * 0.15)) % 1920;
            const dy = 240 + (i * 97) % 520 + Math.sin(frame * 0.03 + i) * 18;
            return (
              <circle
                key={i}
                cx={dx}
                cy={dy}
                r={isWarm ? 2.6 : 1.9}
                fill={isWarm ? "#FFE0A3" : "#E8EDF0"}
                opacity={isWarm ? 0.42 : 0.22}
              />
            );
          })}
          {isWarm && (
            <g
              transform={`translate(${((frame * 2.1 + 320) % 2100) - 90}, ${420 + Math.sin(frame * 0.08) * 48})`}
            >
              <ellipse
                cx={-4}
                cy={0}
                rx={6}
                ry={Math.max(1.5, Math.abs(Math.sin(frame * 0.42)) * 7)}
                fill="#E8B84B"
                stroke="#3A280E"
                strokeWidth="0.9"
              />
              <ellipse
                cx={4}
                cy={0}
                rx={6}
                ry={Math.max(1.5, Math.abs(Math.sin(frame * 0.42)) * 7)}
                fill="#F0C75E"
                stroke="#3A280E"
                strokeWidth="0.9"
              />
            </g>
          )}
        </g>
      )}
    </g>
  );
};

/**
 * Out-of-focus foreground foliage parallax frame (creates instant 3-plane cinema depth!).
 */
export const ForegroundFoliageFrame: React.FC<{
  frame?: number;
  night?: boolean;
  side?: "both" | "left" | "right";
}> = ({ frame = 0, night = false, side = "both" }) => {
  const sway = Math.sin(frame * 0.028) * 8;
  const fill = night ? "#0A1210" : "#1D2C1A";

  return (
    <g pointerEvents="none" filter="url(#fgDepthBlur)" opacity={night ? 0.62 : 0.46}>
      {(side === "both" || side === "left") && (
        <g transform={`translate(${-25 + sway * 0.6}, -15) rotate(${sway * 0.2})`}>
          <path d="M-20 -20 C120 15, 220 90, 290 190 C190 140, 85 110, -20 120 Z" fill={fill} />
          <path d="M-20 80 C85 110, 170 185, 210 275 C115 215, 40 190, -20 195 Z" fill={fill} />
        </g>
      )}
      {(side === "both" || side === "right") && (
        <g transform={`translate(${1945 - sway * 0.6}, -10) scale(-1, 1) rotate(${sway * 0.2})`}>
          <path d="M-20 -20 C125 25, 235 105, 305 210 C195 150, 85 120, -20 125 Z" fill={fill} />
          <path d="M-20 95 C90 120, 165 190, 200 265 C105 210, 35 185, -20 195 Z" fill={fill} />
        </g>
      )}
    </g>
  );
};
