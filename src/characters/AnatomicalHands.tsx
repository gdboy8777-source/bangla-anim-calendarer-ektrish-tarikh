import React from "react";

/**
 * Studio-Grade 5-Fingered Anatomical Hand & Forearm Library (`v7`)
 * Replaces all primitive mitten/claw/banana/sausage hand inserts across the film.
 * Every hand includes: forearm/wrist join, anatomical palm/back-of-hand, opposable thumb,
 * 4 individually tapered articulated fingers, knuckle creases, fingernails, and rim shading.
 */

type SkinPalette = {
  base: string;
  light: string;
  shadow: string;
  line: string;
  nail: string;
  nailShadow: string;
  vein: string;
};

export const HAND_PALETTES: Record<"elderly_warm" | "elderly_cold" | "male_warm" | "female_warm", SkinPalette> = {
  elderly_warm: {
    base: "#BA8C6D",
    light: "#D1A688",
    shadow: "#875D44",
    line: "#2A1D16",
    nail: "#DCC8B8",
    nailShadow: "#9E8270",
    vein: "#7B6155",
  },
  elderly_cold: {
    base: "#9FA0A6",
    light: "#BCC1C9",
    shadow: "#666C78",
    line: "#1A2029",
    nail: "#C6CCD6",
    nailShadow: "#697180",
    vein: "#59687B",
  },
  male_warm: {
    base: "#C49574",
    light: "#DAB090",
    shadow: "#91654A",
    line: "#241913",
    nail: "#E0C9B8",
    nailShadow: "#A58572",
    vein: "#886452",
  },
  female_warm: {
    base: "#CFA182",
    light: "#E4BCA0",
    shadow: "#9C6F54",
    line: "#281A14",
    nail: "#EBD5C8",
    nailShadow: "#B68F7E",
    vein: "#9C7564",
  },
};

/**
 * 1. Aged 5-fingered hand pinching a folded Bangladeshi taka note (for S07_01 MoneyFoldIntoJarInsert).
 * Origin (0, 0) = exact pinch point between thumb tip and index fingertip!
 */
export const AgedPinchingHand: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotation?: number;
}> = ({ x, y, scale = 1, rotation = 0 }) => {
  const p = HAND_PALETTES.elderly_warm;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}>
      {/* Back curled ring & pinky fingers tucked gracefully behind the pinch */}
      <path
        d="M52 -32 C76 -26, 98 -10, 96 14 C94 34, 72 44, 52 36 C44 32, 42 22, 48 14 C58 14, 68 8, 66 -2 C64 -10, 52 -16, 44 -20 Z"
        fill={p.shadow}
        stroke={p.line}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M44 -48 C78 -44, 108 -22, 104 6 C102 22, 82 32, 62 24 C54 20, 52 10, 58 2 C68 2, 76 -6, 74 -16 C70 -24, 54 -30, 40 -34 Z"
        fill={p.base}
        stroke={p.line}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />

      {/* Index finger curving down from right-top to meet thumb at (0, 0) */}
      <path
        d="M12 -14 C18 -46, 48 -68, 92 -72 C112 -74, 128 -68, 138 -56 L124 -24 C98 -32, 68 -30, 44 -14 C32 -6, 22 4, 8 2 C0 0, 2 -10, 12 -14 Z"
        fill={p.base}
        stroke={p.line}
        strokeWidth="3.4"
        strokeLinejoin="round"
      />
      {/* Index knuckle creases & fingernail */}
      <path d="M46 -44 Q52 -34 50 -24 M78 -56 Q84 -44 82 -34" stroke={p.shadow} strokeWidth="2.4" fill="none" />
      <path d="M5 -8 C10 -12, 17 -10, 18 -4 C14 -1, 8 -1, 5 -8 Z" fill={p.nail} stroke={p.nailShadow} strokeWidth="1.6" />

      {/* Forearm & bony back-of-hand entering smoothly from right-top */}
      <path
        d="M84 -74 C126 -88, 178 -108, 260 -138 L302 -42 C226 -10, 172 14, 122 18 C98 20, 82 4, 78 -22 C74 -44, 76 -64, 84 -74 Z"
        fill={p.base}
        stroke={p.line}
        strokeWidth="3.6"
        strokeLinejoin="round"
      />
      {/* Soft top highlight & elderly hand tendons/veins */}
      <path d="M98 -64 C146 -80, 198 -98, 252 -120" stroke={p.light} strokeWidth="7" strokeLinecap="round" opacity={0.42} fill="none" />
      <path d="M116 -38 Q154 -52 194 -66 M128 -18 Q166 -32 204 -46 M142 -4 Q174 -16 208 -26" stroke={p.vein} strokeWidth="2.4" fill="none" opacity={0.45} />
      {/* White cotton sari cuff sleeve on wrist */}
      <path
        d="M214 -132 L344 -178 L392 -66 L262 -16 C244 -48, 228 -88, 214 -132 Z"
        fill="#DDD8CB"
        stroke="#221D1A"
        strokeWidth="3.6"
      />
      <path d="M224 -126 C238 -86, 252 -50, 268 -20" stroke="#7A6B5C" strokeWidth="6.5" fill="none" />
      <path d="M250 -106 Q304 -124 356 -142 M268 -66 Q320 -82 372 -100" stroke="#B6AFA0" strokeWidth="3" fill="none" />

      {/* Opposable thumb in foreground curving down to pinch note cleanly against index */}
      <path
        d="M98 -12 C84 18, 56 36, 20 32 C4 30, -10 20, -8 8 C-6 -4, 10 -6, 24 0 C44 6, 62 -4, 72 -24 Z"
        fill={p.light}
        stroke={p.line}
        strokeWidth="3.4"
        strokeLinejoin="round"
      />
      {/* Thumb pad shadow, joint wrinkle & realistic thumbnail */}
      <path d="M24 22 C44 26, 64 18, 78 4" stroke={p.shadow} strokeWidth="3" fill="none" opacity={0.55} />
      <path d="M36 6 Q38 16 32 24" stroke={p.shadow} strokeWidth="2.2" fill="none" />
      <path d="M-4 8 C0 2, 11 2, 14 10 C11 16, 1 16, -4 8 Z" fill={p.nail} stroke={p.nailShadow} strokeWidth="1.7" />
    </g>
  );
};

/**
 * 2. Adult Male 5-Fingered Reaching Hand (Rasel reaching toward the Rohu fish head in S05_03).
 * Origin (0, 0) = center of wrist so Runa's grabbing hand wraps around exact (0, 0)!
 */
export const ReachingMaleHand: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotation?: number;
}> = ({ x, y, scale = 1, rotation = 0 }) => {
  const p = HAND_PALETTES.male_warm;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}>
      {/* Shirt cuff & forearm entering from bottom-left */}
      <path
        d="M-240 120 L-126 42 L-76 112 L-190 194 Z"
        fill="#D5D9DA"
        stroke="#1C2024"
        strokeWidth="3.6"
      />
      <path d="M-126 42 L-76 112" stroke="#858E94" strokeWidth="5" />
      {/* Muscular male forearm + wrist */}
      <path
        d="M-116 52 L-22 -14 C-4 -24, 16 -24, 32 -14 L64 46 C44 62, 16 68, -10 62 L-82 104 Z"
        fill={p.base}
        stroke={p.line}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path d="M-100 62 L-12 0" stroke={p.light} strokeWidth="6" opacity={0.35} strokeLinecap="round" />

      {/* Back of palm */}
      <path
        d="M16 -22 C44 -36, 86 -38, 120 -26 C138 -18, 148 4, 138 28 C126 52, 86 64, 46 58 C24 54, 10 38, 8 14 C6 -4, 8 -16, 16 -22 Z"
        fill={p.base}
        stroke={p.line}
        strokeWidth="3.5"
      />

      {/* 4 Tapered articulated fingers reaching slightly curved toward plate */}
      {/* Pinky */}
      <path
        d="M114 34 C144 36, 174 34, 194 26 C204 22, 206 34, 196 42 C174 52, 140 54, 108 50 Z"
        fill={p.shadow}
        stroke={p.line}
        strokeWidth="3.2"
      />
      {/* Ring finger */}
      <path
        d="M124 14 C162 12, 198 6, 224 -4 C236 -8, 240 6, 228 14 C202 24, 164 30, 120 32 Z"
        fill={p.base}
        stroke={p.line}
        strokeWidth="3.2"
      />
      {/* Middle finger (longest) */}
      <path
        d="M126 -8 C170 -14, 212 -22, 242 -32 C254 -36, 258 -22, 246 -14 C216 -2, 174 6, 124 12 Z"
        fill={p.base}
        stroke={p.line}
        strokeWidth="3.2"
      />
      {/* Index finger (leading) */}
      <path
        d="M114 -28 C158 -40, 198 -50, 228 -60 C240 -64, 244 -50, 232 -42 C202 -30, 162 -18, 118 -8 Z"
        fill={p.light}
        stroke={p.line}
        strokeWidth="3.3"
      />

      {/* Opposable thumb extending along upper edge */}
      <path
        d="M52 -32 C74 -58, 102 -80, 132 -92 C144 -96, 152 -84, 142 -72 C120 -54, 96 -36, 76 -22 Z"
        fill={p.light}
        stroke={p.line}
        strokeWidth="3.3"
      />

      {/* Knuckle ridges & curved fingernails */}
      <g stroke={p.shadow} strokeWidth="2.4" fill="none" opacity={0.75}>
        <path d="M108 -20 Q114 -12 110 -4 M118 0 Q122 8 118 16 M114 20 Q118 28 112 36" />
        <path d="M168 -38 Q172 -30 168 -24 M184 -16 Q188 -8 184 -2 M176 8 Q178 16 174 22" />
      </g>
      <g fill={p.nail} stroke={p.nailShadow} strokeWidth="1.5">
        <ellipse cx={136} cy={-84} rx={8} ry={5} transform="rotate(-34, 136, -84)" />
        <ellipse cx={228} cy={-53} rx={9} ry={5} transform="rotate(-20, 228, -53)" />
        <ellipse cx={242} cy={-24} rx={9} ry={5} transform="rotate(-18, 242, -24)" />
        <ellipse cx={224} cy={4} rx={8.5} ry={4.6} transform="rotate(-14, 224, 4)" />
        <ellipse cx={192} cy={33} rx={7} ry={4} transform="rotate(-10, 192, 33)" />
      </g>
    </g>
  );
};

/**
 * 3. Female Hand with Bengali Red & Gold Glass Bangles (চুড়ি) firmly grabbing Rasel's wrist (S05_03).
 * Origin (0, 0) = center of gripped wrist!
 */
export const WristGrabbingFemaleHand: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotation?: number;
}> = ({ x, y, scale = 1, rotation = 0 }) => {
  const p = HAND_PALETTES.female_warm;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}>
      {/* Forearm coming in sharply from right */}
      <path
        d="M54 -36 L260 -122 L292 -34 L82 48 C62 54, 44 46, 36 28 C28 6, 36 -24, 54 -36 Z"
        fill={p.base}
        stroke={p.line}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path d="M74 -24 L252 -100" stroke={p.light} strokeWidth="7" opacity={0.38} strokeLinecap="round" />

      {/* Maroon sari sleeve edge + authentic Bengali glass & gold bangles (চুড়ি) around Runa's wrist! */}
      <path
        d="M174 -96 L312 -152 L348 -54 L208 2 Z"
        fill="#7E3543"
        stroke="#241518"
        strokeWidth="3.6"
      />
      <path d="M180 -92 L212 0" stroke="#C9A15A" strokeWidth="8" />
      <g fill="none" strokeLinecap="round">
        <path d="M138 -76 C144 -42, 156 -12, 174 16" stroke="#D5A64A" strokeWidth="7.5" />
        <path d="M148 -80 C154 -46, 166 -16, 184 12" stroke="#9B2335" strokeWidth="6.5" />
        <path d="M158 -84 C164 -50, 176 -20, 194 8" stroke="#E0B85C" strokeWidth="6" />
        <path d="M168 -88 C174 -54, 186 -24, 204 4" stroke="#7E1B2B" strokeWidth="5.5" />
      </g>

      {/* 4 Gripping fingers wrapping tightly over the top of Rasel's wrist */}
      {/* Index finger */}
      <path
        d="M44 -34 C18 -46, -16 -46, -42 -30 C-52 -24, -48 -8, -34 -8 C-14 -14, 14 -12, 36 -4 Z"
        fill={p.light}
        stroke={p.line}
        strokeWidth="3.2"
      />
      {/* Middle finger */}
      <path
        d="M46 -12 C18 -20, -18 -18, -46 -4 C-56 2, -52 18, -36 16 C-14 10, 16 12, 40 16 Z"
        fill={p.base}
        stroke={p.line}
        strokeWidth="3.2"
      />
      {/* Ring finger */}
      <path
        d="M48 12 C22 6, -12 8, -38 22 C-48 28, -44 42, -28 40 C-8 34, 18 34, 42 36 Z"
        fill={p.base}
        stroke={p.line}
        strokeWidth="3.2"
      />
      {/* Pinky */}
      <path
        d="M52 34 C30 32, 2 34, -22 46 C-32 52, -26 64, -12 60 C8 54, 30 52, 50 52 Z"
        fill={p.shadow}
        stroke={p.line}
        strokeWidth="3.2"
      />

      {/* Thumb pressing firmly along lower side of wrist */}
      <path
        d="M68 -38 C46 -64, 14 -72, -16 -64 C-28 -60, -26 -44, -12 -42 C10 -44, 34 -34, 52 -16 Z"
        fill={p.light}
        stroke={p.line}
        strokeWidth="3.3"
      />
      {/* Fingernails digging into grip */}
      <g fill={p.nail} stroke={p.nailShadow} strokeWidth="1.4">
        <ellipse cx={-38} cy={-18} rx={7} ry={4.6} transform="rotate(14, -38, -18)" />
        <ellipse cx={-42} cy={7} rx={7.5} ry={4.6} transform="rotate(10, -42, 7)" />
        <ellipse cx={-34} cy={31} rx={7} ry={4.3} transform="rotate(8, -34, 31)" />
        <ellipse cx={-19} cy={53} rx={6} ry={3.8} transform="rotate(6, -19, 53)" />
      </g>
      {/* Knuckle tension lines */}
      <path d="M6 -34 Q10 -24 6 -16 M8 -10 Q12 0 8 8 M12 16 Q14 24 10 32" stroke={p.shadow} strokeWidth="2.2" fill="none" />
    </g>
  );
};

/**
 * 4. Full 5-Fingered Hand Stamping Thumbprint onto Bangladeshi Deed (S03_06).
 * Origin (0, 0) = exact center of thumbprint pad touching the stamp paper!
 */
export const StampingThumbHand: React.FC<{
  x: number;
  y: number;
  scale?: number;
  inked?: boolean;
}> = ({ x, y, scale = 1, inked = true }) => {
  const p = HAND_PALETTES.elderly_warm;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Forearm + white cotton sari cuff entering smoothly from right */}
      <path
        d="M174 -96 C236 -112, 310 -128, 410 -150 L440 -18 C340 4, 260 22, 190 24 C156 26, 134 4, 132 -28 C130 -60, 146 -86, 174 -96 Z"
        fill={p.base}
        stroke={p.line}
        strokeWidth="3.8"
      />
      <path
        d="M276 -136 L448 -174 L484 -16 L310 20 C294 -32, 284 -84, 276 -136 Z"
        fill="#DDD8CB"
        stroke="#221D1A"
        strokeWidth="3.8"
      />
      <path d="M286 -132 C298 -80, 308 -30, 320 16" stroke="#7A6B5C" strokeWidth="7" fill="none" />

      {/* 4 Curled fingers tucked naturally beneath palm (real anatomy, NOT a potato!) */}
      <path
        d="M140 -92 C110 -116, 66 -122, 38 -104 C22 -94, 26 -72, 46 -68 C74 -64, 108 -58, 132 -48 Z"
        fill={p.base}
        stroke={p.line}
        strokeWidth="3.4"
      />
      <path
        d="M138 -62 C104 -80, 62 -82, 42 -66 C30 -56, 36 -38, 56 -36 C82 -34, 110 -30, 134 -24 Z"
        fill={p.shadow}
        stroke={p.line}
        strokeWidth="3.3"
      />
      <path
        d="M142 -32 C114 -44, 78 -44, 62 -30 C52 -20, 58 -6, 76 -4 C100 -4, 122 -2, 142 2 Z"
        fill={p.shadow}
        stroke={p.line}
        strokeWidth="3.2"
      />
      <path
        d="M150 -4 C128 -12, 98 -10, 86 2 C78 12, 86 24, 104 22 C124 22, 142 20, 158 18 Z"
        fill={p.shadow}
        stroke={p.line}
        strokeWidth="3.1"
      />

      {/* Articulated thumb extending forward to press pad cleanly at (0, 0) */}
      <path
        d="M168 -46 C132 -54, 88 -54, 48 -42 C18 -34, -18 -26, -34 -12 C-44 -2, -40 16, -24 22 C-4 28, 30 22, 62 12 C98 2, 136 6, 174 8 Z"
        fill={p.light}
        stroke={p.line}
        strokeWidth="3.8"
        strokeLinejoin="round"
      />
      {/* Subtle shading along lower thumb pad & joint creases */}
      <path d="M-24 18 C4 24, 38 18, 72 6 C104 -4, 136 -2, 166 2" stroke={p.shadow} strokeWidth="4" fill="none" opacity={0.55} />
      <path d="M56 -36 Q62 -16 54 6 M112 -42 Q118 -18 110 4" stroke={p.shadow} strokeWidth="2.6" fill="none" />
      {/* Realistic curved thumbnail on top side of thumb */}
      <path
        d="M-30 -10 C-20 -20, -4 -22, 12 -18 C14 -10, 8 -2, -6 0 C-18 0, -28 -3, -30 -10 Z"
        fill={p.nail}
        stroke={p.nailShadow}
        strokeWidth="2"
      />
      {/* Organic smudged indigo registry ink stain on underside of thumb pad */}
      {inked && (
        <ellipse cx={-12} cy={14} rx={22} ry={8.5} fill="#25356B" opacity={0.72} />
      )}
    </g>
  );
};

/**
 * 5. Full Weathered Open 5-Fingered Palm Raised Gently in Foreground (S03_06 Walk Home after Registry).
 * Origin (0, 0) = center of palm. Shows organic smudged indigo ink on thumb pad (ZERO bullseye!).
 */
export const OpenInkedPalmHand: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotation?: number;
}> = ({ x, y, scale = 1, rotation = 0 }) => {
  const p = HAND_PALETTES.elderly_warm;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}>
      {/* Wrist & draped cotton sari cuff entering from bottom */}
      <path
        d="M-54 114 L-68 290 L76 290 L58 114 Z"
        fill={p.base}
        stroke={p.line}
        strokeWidth="3.8"
      />
      <path
        d="M-84 202 L92 194 L112 340 L-104 340 Z"
        fill="#DDD8CB"
        stroke="#221D1A"
        strokeWidth="3.8"
      />
      <path d="M-82 212 Q4 202 92 204" stroke="#7A6B5C" strokeWidth="7" fill="none" />

      {/* 4 Gently curved upright fingers (index, middle, ring, pinky) */}
      {/* Index */}
      <path
        d="M-64 -58 C-74 -118, -76 -178, -66 -222 C-60 -240, -38 -240, -34 -220 C-30 -174, -26 -116, -24 -64 Z"
        fill={p.base}
        stroke={p.line}
        strokeWidth="3.6"
      />
      {/* Middle */}
      <path
        d="M-24 -68 C-26 -134, -22 -198, -12 -246 C-6 -264, 18 -262, 20 -242 C24 -192, 22 -130, 20 -66 Z"
        fill={p.light}
        stroke={p.line}
        strokeWidth="3.6"
      />
      {/* Ring */}
      <path
        d="M20 -64 C28 -126, 38 -184, 52 -226 C58 -242, 80 -238, 80 -218 C78 -172, 68 -116, 58 -56 Z"
        fill={p.base}
        stroke={p.line}
        strokeWidth="3.6"
      />
      {/* Pinky */}
      <path
        d="M58 -52 C74 -100, 90 -144, 108 -176 C116 -190, 134 -182, 130 -164 C122 -128, 106 -84, 88 -34 Z"
        fill={p.shadow}
        stroke={p.line}
        strokeWidth="3.5"
      />

      {/* Sculpted Palm */}
      <path
        d="M-68 -60 C-34 -74, 42 -72, 86 -42 C104 -18, 102 44, 80 86 C64 114, 34 128, -4 126 C-48 124, -76 96, -82 54 C-86 14, -80 -34, -68 -60 Z"
        fill={p.base}
        stroke={p.line}
        strokeWidth="3.8"
      />

      {/* Opposable Thumb curving out to left showing subtle organic indigo ink stain */}
      <path
        d="M-74 72 C-112 52, -148 16, -168 -24 C-180 -48, -164 -76, -140 -68 C-114 -58, -88 -26, -68 6 C-60 22, -56 50, -74 72 Z"
        fill={p.light}
        stroke={p.line}
        strokeWidth="3.8"
        strokeLinejoin="round"
      />
      {/* Organic smudged indigo ink stain on thumb pad (soft layered washes — ZERO bullseye!) */}
      <g opacity={0.78}>
        <ellipse cx={-146} cy={-38} rx={22} ry={28} transform="rotate(-24, -146, -38)" fill="#243366" />
        <ellipse cx={-142} cy={-34} rx={15} ry={20} transform="rotate(-24, -142, -34)" fill="#18234C" opacity={0.68} />
        <path
          d="M-156 -48 Q-144 -54 -134 -42 M-158 -36 Q-144 -42 -132 -28 M-152 -24 Q-142 -28 -134 -18"
          stroke="#40569C"
          strokeWidth="1.8"
          fill="none"
          opacity={0.55}
        />
      </g>

      {/* Natural weathered palm life-lines & finger joint creases */}
      <g stroke={p.shadow} strokeWidth="2.4" fill="none" opacity={0.65} strokeLinecap="round">
        <path d="M-66 16 C-34 20, -10 52, -4 96" />
        <path d="M-56 -20 C-14 -14, 34 -4, 72 16" />
        <path d="M-14 -42 C22 -40, 56 -32, 82 -16" />
        <path d="M-66 -124 Q-50 -128 -32 -124 M-64 -176 Q-50 -180 -36 -176" />
        <path d="M-20 -138 Q0 -142 18 -138 M-16 -196 Q2 -200 18 -196" />
        <path d="M30 -126 Q48 -128 66 -122 M40 -178 Q56 -180 72 -174" />
        <path d="M74 -96 Q90 -96 106 -90 M88 -138 Q104 -138 118 -132" />
        <path d="M-130 -6 Q-114 -14 -102 -26" />
      </g>
    </g>
  );
};

/**
 * 6. Gaunt Veined Cold-Pale Elderly 5-Fingered Hand (S01_04, S01_05, S10_04).
 * Two anatomical modes:
 *  - "gripping_cloth": frost-stiffened fingers clenched rigidly onto cotton cloth bundle!
 *  - "resting_in_ash": frail pale open fingers lying half-buried in cold wood ash!
 */
export const ColdElderlyHand: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotation?: number;
  mode: "gripping_cloth" | "resting_in_ash";
}> = ({ x, y, scale = 1, rotation = 0, mode }) => {
  const p = HAND_PALETTES.elderly_cold;

  if (mode === "gripping_cloth") {
    return (
      <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}>
        {/* Frail forearm & damp cotton sari sleeve entering from bottom-left */}
        <path
          d="M-360 150 L-136 42 L-90 124 L-318 242 Z"
          fill="#AEB6C2"
          stroke="#19202A"
          strokeWidth="3.8"
        />
        <path d="M-134 44 L-90 124" stroke="#5A6472" strokeWidth="7" />
        {/* Thin bony wrist & veined back-of-hand */}
        <path
          d="M-128 54 L-36 -8 C0 -28, 52 -32, 92 -18 C114 -8, 126 16, 114 44 C98 74, 54 88, 10 82 L-82 118 Z"
          fill={p.base}
          stroke={p.line}
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        {/* Pronounced aged tendons & winter blue-grey veins */}
        <g stroke={p.vein} strokeWidth="2.8" fill="none" opacity={0.62} strokeLinecap="round">
          <path d="M-64 56 Q-10 22 64 0" />
          <path d="M-54 74 Q6 42 78 24" />
          <path d="M-40 86 Q18 62 76 48" />
        </g>

        {/* 4 Rigidly clenched bony fingers hooking tightly into cloth folds */}
        {/* Index finger (top) */}
        <path
          d="M78 -22 C122 -34, 168 -30, 198 -10 C210 0, 206 18, 188 18 C164 12, 136 4, 102 6 Z"
          fill={p.light}
          stroke={p.line}
          strokeWidth="3.6"
        />
        {/* Middle finger */}
        <path
          d="M94 -2 C142 -10, 188 -4, 214 18 C224 28, 218 44, 198 42 C172 34, 142 26, 106 26 Z"
          fill={p.base}
          stroke={p.line}
          strokeWidth="3.6"
        />
        {/* Ring finger */}
        <path
          d="M94 24 C136 22, 178 28, 198 48 C206 58, 198 72, 180 68 C156 58, 128 50, 96 48 Z"
          fill={p.base}
          stroke={p.line}
          strokeWidth="3.5"
        />
        {/* Pinky finger */}
        <path
          d="M84 48 C118 50, 152 58, 168 74 C174 84, 166 94, 150 90 C130 80, 106 72, 78 68 Z"
          fill={p.shadow}
          stroke={p.line}
          strokeWidth="3.4"
        />
        {/* Opposable thumb locking down against upper cloth fold */}
        <path
          d="M28 -26 C58 -58, 100 -72, 134 -64 C148 -60, 148 -42, 132 -38 C106 -38, 82 -26, 62 -10 Z"
          fill={p.light}
          stroke={p.line}
          strokeWidth="3.6"
        />
        {/* Pronounced bony knuckles & pale cold fingernails */}
        <g stroke={p.shadow} strokeWidth="2.6" fill="none">
          <path d="M132 -24 Q138 -12 132 -2 M146 -4 Q152 8 146 18 M138 24 Q142 36 136 44" />
        </g>
        <g fill={p.nail} stroke={p.nailShadow} strokeWidth="1.6">
          <ellipse cx={132} cy={-54} rx={9} ry={5} transform="rotate(14, 132, -54)" />
          <ellipse cx={194} cy={4} rx={9.5} ry={5.2} transform="rotate(26, 194, 4)" />
          <ellipse cx={208} cy={30} rx={9.5} ry={5} transform="rotate(28, 208, 30)" />
          <ellipse cx={190} cy={58} rx={8.5} ry={4.6} transform="rotate(28, 190, 58)" />
          <ellipse cx={160} cy={82} rx={7.5} ry={4} transform="rotate(24, 160, 82)" />
        </g>
      </g>
    );
  }

  // mode === "resting_in_ash": frail pale open elderly hand resting half-buried in cold grey wood ash
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}>
      {/* Damp sari sleeve + thin bony forearm from left */}
      <path
        d="M-420 56 L-156 -8 L-134 74 L-394 146 Z"
        fill="#A9B3BE"
        stroke="#182028"
        strokeWidth="3.8"
      />
      <path d="M-154 -6 L-134 74" stroke="#5D6774" strokeWidth="7" />
      <path
        d="M-144 4 L-26 -24 C22 -34, 72 -26, 108 -8 C126 4, 128 32, 112 52 C88 76, 36 82, -16 74 L-124 68 Z"
        fill={p.base}
        stroke={p.line}
        strokeWidth="3.8"
      />
      {/* Moonlight rim & aged veins */}
      <path d="M-118 12 Q-20 -12 88 -4" stroke="#DCE7F5" strokeWidth="5" opacity={0.42} fill="none" strokeLinecap="round" />
      <path d="M-74 34 Q-12 20 62 16 M-62 52 Q-2 42 74 38" stroke={p.vein} strokeWidth="2.5" fill="none" opacity={0.55} />

      {/* 5 Gently splayed frail fingers half-sunk in wood ash */}
      {/* Thumb (upper) */}
      <path
        d="M28 -26 C64 -56, 112 -72, 152 -66 C166 -62, 168 -46, 154 -40 C122 -36, 88 -24, 62 -8 Z"
        fill={p.light}
        stroke={p.line}
        strokeWidth="3.5"
      />
      {/* Index */}
      <path
        d="M94 -18 C144 -30, 198 -32, 242 -26 C256 -24, 258 -8, 242 -4 C198 -4, 146 -2, 102 4 Z"
        fill={p.light}
        stroke={p.line}
        strokeWidth="3.5"
      />
      {/* Middle */}
      <path
        d="M108 6 C164 4, 224 8, 268 16 C282 20, 280 36, 264 38 C218 34, 160 28, 108 26 Z"
        fill={p.base}
        stroke={p.line}
        strokeWidth="3.5"
      />
      {/* Ring */}
      <path
        d="M104 28 C154 32, 206 42, 242 54 C256 60, 250 74, 234 72 C196 64, 148 54, 98 48 Z"
        fill={p.base}
        stroke={p.line}
        strokeWidth="3.4"
      />
      {/* Pinky */}
      <path
        d="M88 50 C130 58, 170 72, 198 86 C210 92, 202 104, 186 100 C158 88, 122 76, 80 68 Z"
        fill={p.shadow}
        stroke={p.line}
        strokeWidth="3.3"
      />
      {/* Fingernails with ash dust smudges */}
      <g fill={p.nail} stroke={p.nailShadow} strokeWidth="1.5">
        <ellipse cx={152} cy={-55} rx={9} ry={5} transform="rotate(8, 152, -55)" />
        <ellipse cx={242} cy={-16} rx={10} ry={5.2} transform="rotate(4, 242, -16)" />
        <ellipse cx={266} cy={27} rx={10} ry={5.2} transform="rotate(8, 266, 27)" />
        <ellipse cx={238} cy={62} rx={9} ry={4.8} transform="rotate(14, 238, 62)" />
        <ellipse cx={192} cy={92} rx={8} ry={4.2} transform="rotate(18, 192, 92)" />
      </g>
      {/* Powdery grey ash clinging along lower finger edges */}
      <g fill="#7C838C" opacity={0.58}>
        <ellipse cx={234} cy={-4} rx={22} ry={5} />
        <ellipse cx={250} cy={38} rx={26} ry={6} />
        <ellipse cx={216} cy={70} rx={24} ry={6} />
        <ellipse cx={166} cy={96} rx={20} ry={5} />
      </g>
    </g>
  );
};

/**
 * 7. High-Detail Macro of Ma's Upturned Dead Fingertips & Thumb on White Kafan Cotton (S11_02).
 * Clearly shows curved fingernails with dark dried hearth-soil/ash wedged under the nail beds
 * AND optional ghostly indigo registry ink rhyme on the thumb!
 */
export const DeadFingertipsNailRhyme: React.FC<{
  x: number;
  y: number;
  scale?: number;
  inkEchoOpacity?: number;
}> = ({ x, y, scale = 1, inkEchoOpacity = 0 }) => {
  const p = HAND_PALETTES.elderly_cold;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Soft cast shadow on white shroud cloth */}
      <ellipse cx={24} cy={148} rx={280} ry={56} fill="#161D26" opacity={0.18} />

      {/* Aged wrist & upturned lower palm resting limp */}
      <path
        d="M-380 140 L-168 38 C-118 12, -52 10, 4 24 C42 36, 62 72, 46 112 C28 154, -40 174, -126 168 L-340 248 Z"
        fill={p.base}
        stroke={p.line}
        strokeWidth="3.8"
      />
      <path d="M-126 74 Q-44 62 18 82 M-104 114 Q-32 106 16 124" stroke={p.shadow} strokeWidth="2.8" fill="none" opacity={0.55} />

      {/* Thumb (top foreground) showing nail & ghostly indigo ink rhyme! */}
      <g>
        <path
          d="M-68 18 C-16 -24, 54 -56, 128 -68 C156 -72, 174 -52, 164 -26 C152 -2, 92 22, 24 38 Z"
          fill={p.light}
          stroke={p.line}
          strokeWidth="3.8"
        />
        {/* Thumb joint wrinkles */}
        <path d="M46 -32 Q58 -12 52 12 M96 -46 Q106 -28 100 -8" stroke={p.shadow} strokeWidth="2.4" fill="none" opacity={0.65} />
        {/* Sculpted thumbnail with dark dried hearth-soil crescent under free edge! */}
        <path
          d="M114 -56 C132 -60, 152 -56, 160 -42 C162 -28, 146 -18, 124 -22 C110 -26, 106 -44, 114 -56 Z"
          fill={p.nail}
          stroke={p.nailShadow}
          strokeWidth="2.2"
        />
        {/* Dark dried mud/ash rim wedged tightly beneath thumbnail */}
        <path
          d="M150 -52 C161 -44, 162 -30, 148 -21 C154 -30, 154 -42, 146 -49 Z"
          fill="#26201D"
        />
        {/* Poetic memory-echo of registry office indigo ink on the exact same thumb */}
        {inkEchoOpacity > 0.02 && (
          <g opacity={inkEchoOpacity}>
            <ellipse cx={128} cy={-38} rx={36} ry={22} transform="rotate(-14, 128, -38)" fill="#24356E" opacity={0.65} />
            <path
              d="M106 -44 Q126 -52 146 -38 M108 -34 Q128 -40 144 -28"
              stroke="#4863B8"
              strokeWidth="2.2"
              fill="none"
            />
          </g>
        )}
      </g>

      {/* Index finger */}
      <g>
        <path
          d="M28 24 C106 0, 196 -12, 272 -8 C298 -6, 306 20, 286 34 C248 52, 142 54, 42 56 Z"
          fill={p.light}
          stroke={p.line}
          strokeWidth="3.8"
        />
        <path d="M138 6 Q144 26 138 46 M206 0 Q212 20 206 40" stroke={p.shadow} strokeWidth="2.4" fill="none" opacity={0.65} />
        <path
          d="M250 -2 C270 -6, 288 -2, 294 12 C294 24, 278 32, 256 28 C244 24, 242 8, 250 -2 Z"
          fill={p.nail}
          stroke={p.nailShadow}
          strokeWidth="2.2"
        />
        <path d="M284 0 C295 8, 295 22, 281 28 C288 20, 288 8, 280 2 Z" fill="#26201D" />
      </g>

      {/* Middle finger (longest) */}
      <g>
        <path
          d="M36 56 C122 50, 220 48, 302 58 C326 62, 330 88, 308 100 C264 114, 152 104, 38 94 Z"
          fill={p.base}
          stroke={p.line}
          strokeWidth="3.8"
        />
        <path d="M154 56 Q158 76 150 96 M228 58 Q232 78 224 98" stroke={p.shadow} strokeWidth="2.4" fill="none" opacity={0.65} />
        <path
          d="M276 62 C296 60, 314 66, 318 80 C316 92, 298 98, 278 92 C266 86, 266 70, 276 62 Z"
          fill={p.nail}
          stroke={p.nailShadow}
          strokeWidth="2.2"
        />
        <path d="M308 66 C318 74, 317 88, 302 94 C310 86, 311 75, 304 68 Z" fill="#26201D" />
      </g>

      {/* Ring finger */}
      <g>
        <path
          d="M26 94 C104 98, 192 108, 260 124 C282 130, 282 152, 260 160 C216 168, 120 148, 18 130 Z"
          fill={p.base}
          stroke={p.line}
          strokeWidth="3.6"
        />
        <path d="M134 106 Q136 124 128 140 M198 116 Q200 134 192 150" stroke={p.shadow} strokeWidth="2.3" fill="none" opacity={0.65} />
        <path
          d="M236 126 C254 126, 270 134, 272 146 C268 156, 252 160, 234 152 C224 146, 226 132, 236 126 Z"
          fill={p.nail}
          stroke={p.nailShadow}
          strokeWidth="2.1"
        />
        <path d="M264 132 C273 140, 270 152, 256 156 C264 149, 266 140, 260 134 Z" fill="#26201D" />
      </g>

      {/* Pinky finger */}
      <g>
        <path
          d="M6 128 C72 138, 140 156, 190 174 C208 182, 206 200, 186 204 C146 206, 74 182, -8 160 Z"
          fill={p.shadow}
          stroke={p.line}
          strokeWidth="3.5"
        />
        <path
          d="M170 174 C184 176, 196 184, 196 194 C192 202, 178 204, 166 196 C158 190, 160 178, 170 174 Z"
          fill={p.nail}
          stroke={p.nailShadow}
          strokeWidth="1.9"
        />
        <path d="M190 180 C197 186, 195 196, 184 200 C190 194, 191 187, 187 182 Z" fill="#26201D" />
      </g>
    </g>
  );
};
