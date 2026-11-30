import React from "react";

/**
 * Studio-Grade Seamless 2D Animation Hand & Foot Library (v8)
 *
 * CRITICAL ART-DIRECTION RULE (Fixes "angul kemon kata kata moto"):
 * NEVER assemble a hand from separate closed finger capsules pasted onto a separate palm shape
 * with black outline seams cutting across every knuckle base and wrist!
 * Every hand & foot below is drawn as a SINGLE CONTINUOUS UNIFIED ORGANIC SILHOUETTE <path>
 * combining forearm -> wrist -> palm -> all visible fingers seamlessly, with soft subtle interior
 * skin-crease curves, gentle tonal gradients, and natural low-contrast fingernails.
 */

export const HAND_PALETTES = {
  agedWarm: {
    base: "#C89B7C",
    highlight: "#DAB396",
    shadow: "#A27457",
    crease: "#7D543C",
    outline: "#2B1E17",
    nail: "#E5CEC0",
    nailLine: "#8F6A56",
  },
  coldDead: {
    base: "#B9C0C7",
    highlight: "#CDD4DA",
    shadow: "#919BA5",
    crease: "#697480",
    outline: "#222932",
    nail: "#D5DDE4",
    nailLine: "#6C7783",
  },
  adultMale: {
    base: "#C69573",
    highlight: "#D7AC8C",
    shadow: "#9E6E4E",
    crease: "#7A5036",
    outline: "#281C15",
    nail: "#E4CCB9",
    nailLine: "#8C644C",
  },
  adultFemale: {
    base: "#D4A789",
    highlight: "#E4BE9F",
    shadow: "#AF8063",
    crease: "#8A5E45",
    outline: "#2A1D16",
    nail: "#EFE0D6",
    nailLine: "#9C745D",
  },
};

export type HandPaletteKey = keyof typeof HAND_PALETTES;

/**
 * 1. SEAMLESS COLD ELDERLY HAND (HandInAshMacro & RigidFingersSweaterMacro)
 * ONE continuous flowing silhouette from wrist through dorsal palm into all 5 tapered fingers!
 * Zero black seam lines across finger bases or wrist!
 */
export const ColdElderlyHand: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
  gripMode?: "resting_ash" | "gripping_cloth";
  mode?: "ash_rest" | "cloth_grip" | "resting_in_ash" | "gripping_cloth";
  palette?: HandPaletteKey;
  showSariCuff?: boolean;
}> = ({
  x = 0,
  y = 0,
  scale = 1,
  rotation = 0,
  gripMode,
  mode,
  palette = "coldDead",
  showSariCuff = true,
}) => {
  const p = HAND_PALETTES[palette];
  const resolvedGrip =
    gripMode ?? (mode === "cloth_grip" || mode === "gripping_cloth" ? "gripping_cloth" : "resting_ash");
  const uid = `coldHand_${resolvedGrip}_${palette}`;

  // Slightly more curled graceful fingers when clutching sweater cloth vs relaxed splayed on ash
  const isGrip = resolvedGrip === "gripping_cloth";

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}>
      <defs>
        <linearGradient id={`${uid}_grad`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={p.highlight} />
          <stop offset="55%" stopColor={p.base} />
          <stop offset="100%" stopColor={p.shadow} />
        </linearGradient>
      </defs>

      {/* Soft grounded cast shadow beneath hand */}
      <ellipse cx={68} cy={46} rx={165} ry={42} fill="#0D1218" fillOpacity={0.28} />

      {/* SINGLE UNIFIED CONTINUOUS SILHOUETTE: wrist -> back of hand -> thumb -> index -> middle -> ring -> pinky -> palm heel! */}
      {isGrip ? (
        <path
          d="M-192 -28
             C-142 -36, -98 -44, -62 -52
             C-32 -60, 4 -78, 38 -88
             C66 -96, 94 -94, 102 -80
             C109 -68, 92 -52, 64 -44
             C52 -41, 44 -39, 44 -37
             C82 -44, 134 -46, 174 -36
             C194 -31, 204 -20, 198 -10
             C192 0, 170 4, 132 0
             C114 -2, 102 -2, 100 0
             C144 4, 188 12, 212 24
             C226 31, 228 43, 218 50
             C207 58, 178 55, 134 44
             C114 39, 102 36, 98 38
             C138 48, 174 58, 192 70
             C204 78, 202 89, 190 94
             C176 99, 144 91, 102 78
             C88 73, 76 70, 72 72
             C106 83, 134 94, 148 104
             C158 112, 155 122, 142 125
             C124 128, 86 113, 38 96
             C-10 79, -56 68, -104 62
             C-138 58, -168 56, -196 54 Z"
          fill={`url(#${uid}_grad)`}
          stroke={p.outline}
          strokeWidth="2.8"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M-196 -28
             C-144 -34, -96 -42, -56 -50
             C-20 -58, 20 -82, 58 -94
             C86 -103, 114 -98, 120 -84
             C125 -71, 104 -55, 72 -45
             C56 -40, 44 -37, 44 -35
             C90 -44, 154 -52, 204 -46
             C224 -43, 234 -32, 230 -21
             C226 -10, 202 -4, 154 -4
             C130 -4, 114 -4, 110 -2
             C162 -3, 218 0, 250 10
             C268 15, 274 26, 266 36
             C258 46, 228 47, 174 41
             C144 38, 124 36, 118 38
             C166 45, 212 54, 236 66
             C250 73, 252 84, 242 91
             C230 98, 196 93, 144 82
             C120 77, 102 74, 96 76
             C134 86, 168 97, 186 108
             C198 116, 198 126, 186 131
             C170 136, 128 123, 72 106
             C16 89, -42 74, -98 66
             C-138 60, -168 58, -198 56 Z"
          fill={`url(#${uid}_grad)`}
          stroke={p.outline}
          strokeWidth="2.8"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      )}

      {/* Subtle dorsal tendons & soft open knuckle shading — NO harsh dark box seams! */}
      <path
        d={
          isGrip
            ? "M-78 -14 Q-16 -22 36 -20 M-76 6 Q-12 4 46 12 M-74 26 Q-16 32 42 42 M-64 44 Q-14 54 32 66"
            : "M-82 -14 Q-14 -24 52 -24 M-80 6 Q-10 4 62 12 M-78 26 Q-12 32 58 44 M-68 44 Q-12 56 46 68"
        }
        stroke={p.crease}
        strokeOpacity={0.42}
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Delicate open inter-finger fold curves & soft joint lines */}
      <path
        d={
          isGrip
            ? "M88 -26 Q98 -22 104 -14 M114 8 Q122 14 124 22 M104 42 Q112 48 112 56 M80 74 Q88 80 86 88"
            : "M108 -30 Q116 -24 118 -14 M134 4 Q142 12 140 22 M122 44 Q130 52 126 60 M96 78 Q104 86 100 94"
        }
        stroke={p.crease}
        strokeOpacity={0.38}
        strokeWidth="1.7"
        strokeLinecap="round"
        fill="none"
      />
      {/* Subtle pale oval fingernails (soft low-contrast, zero heavy rings!) */}
      {(isGrip
        ? [
            { cx: 88, cy: -79, rx: 10, ry: 6, r: -16 },
            { cx: 184, cy: -18, rx: 11, ry: 6.5, r: 10 },
            { cx: 205, cy: 36, rx: 11.5, ry: 6.8, r: 16 },
            { cx: 181, cy: 81, rx: 10.5, ry: 6.2, r: 22 },
            { cx: 136, cy: 114, rx: 9, ry: 5.2, r: 26 },
          ]
        : [
            { cx: 104, cy: -83, rx: 10.5, ry: 6.5, r: -18 },
            { cx: 214, cy: -27, rx: 11.5, ry: 6.8, r: 6 },
            { cx: 251, cy: 23, rx: 12, ry: 7.2, r: 12 },
            { cx: 229, cy: 78, rx: 11, ry: 6.5, r: 18 },
            { cx: 176, cy: 119, rx: 9.5, ry: 5.6, r: 24 },
          ]
      ).map((n, i) => (
        <ellipse
          key={i}
          cx={n.cx}
          cy={n.cy}
          rx={n.rx}
          ry={n.ry}
          transform={`rotate(${n.r}, ${n.cx}, ${n.cy})`}
          fill={p.nail}
          fillOpacity={0.72}
          stroke={p.nailLine}
          strokeOpacity={0.62}
          strokeWidth="1.2"
        />
      ))}

      {/* Soft draped cotton sari sleeve cuff cleanly overlapping forearm */}
      {showSariCuff && (
        <g>
          <path
            d="M-430 -24 L-184 -42 L-172 68 L-430 88 Z"
            fill={palette === "coldDead" ? "#C2C8CE" : "#EAE4D8"}
            stroke={p.outline}
            strokeWidth="2.8"
          />
          <line x1={-194} y1={-40} x2={-183} y2={66} stroke={palette === "coldDead" ? "#8E969E" : "#B8B0A0"} strokeWidth="5.5" />
        </g>
      )}
    </g>
  );
};

/**
 * 2. SEAMLESS AGED PINCHING HAND (MoneyFoldIntoJarInsert, ClaySoraRiceStarchInsert, JewelryUnclaspMacro, SecretTakaSlipInsert)
 * ONE continuous side-3/4 graceful pinching silhouette with curled background fingers softly tucked behind!
 */
export const AgedPinchingHand: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
  flipX?: boolean;
  palette?: HandPaletteKey;
  showSariCuff?: boolean;
  sleeveColor?: string;
  children?: React.ReactNode;
}> = ({
  x = 0,
  y = 0,
  scale = 1,
  rotation = 0,
  flipX = false,
  palette = "agedWarm",
  showSariCuff = true,
  sleeveColor,
}) => {
  const p = HAND_PALETTES[palette];
  const uid = `pinch_${palette}`;
  const sx = flipX ? -scale : scale;
  const cuffFill = sleeveColor ?? (palette === "agedWarm" ? "#EAE4D6" : "#E4E6E8");

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${sx}, ${scale})`}>
      <defs>
        <linearGradient id={`${uid}_grad`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={p.highlight} />
          <stop offset="62%" stopColor={p.base} />
          <stop offset="100%" stopColor={p.shadow} />
        </linearGradient>
      </defs>

      {/* Softly tucked middle/ring/pinky fingers peeking gracefully beneath index finger (single curved organic form) */}
      <path
        d="M-24 22 C-58 26, -74 44, -56 58 C-40 70, -10 64, 18 52 C-12 66, -34 78, -16 88 C6 96, 36 80, 56 62 L52 16 Z"
        fill={p.shadow}
        stroke={p.outline}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M-46 52 Q-14 54 22 44 M-22 76 Q10 74 38 60" stroke={p.outline} strokeOpacity={0.55} strokeWidth="1.9" fill="none" strokeLinecap="round" />

      {/* SINGLE CONTINUOUS UNIFIED SILHOUETTE: forearm -> wrist -> palm -> curved pinching index finger -> thumb! */}
      <path
        d="M210 -42
           C154 -44, 102 -46, 56 -48
           C14 -50, -32 -44, -74 -28
           C-104 -16, -128 -2, -134 12
           C-138 22, -126 31, -108 26
           C-86 20, -64 6, -38 -2
           C-28 -5, -20 -4, -18 0
           C-46 14, -78 24, -100 32
           C-118 39, -124 51, -114 60
           C-104 68, -76 66, -42 54
           C-4 40, 38 38, 76 34
           C124 29, 168 24, 212 22 Z"
        fill={`url(#${uid}_grad)`}
        stroke={p.outline}
        strokeWidth="2.8"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* Soft natural skin creases & subtle fingernails (ZERO chopped knuckle boxes!) */}
      <path
        d="M-64 -16 Q-56 -8 -58 2 M-32 -24 Q-22 -14 -24 -4 M-52 38 Q-44 46 -48 54 M20 -18 Q56 -16 94 -18 M28 4 Q62 2 96 0"
        stroke={p.crease}
        strokeOpacity={0.44}
        strokeWidth="1.9"
        strokeLinecap="round"
        fill="none"
      />
      {/* Delicate fingernails on index & thumb tips */}
      <ellipse cx={-120} cy={12} rx={10} ry={5.5} transform="rotate(-22, -120, 12)" fill={p.nail} fillOpacity={0.78} stroke={p.nailLine} strokeWidth="1.1" />
      <ellipse cx={-105} cy={46} rx={10.5} ry={6} transform="rotate(-14, -105, 46)" fill={p.nail} fillOpacity={0.78} stroke={p.nailLine} strokeWidth="1.1" />

      {/* Crisp cotton sleeve cuff seamlessly meeting forearm */}
      {showSariCuff && (
        <g>
          <path d="M188 -54 L410 -70 L418 46 L196 34 Z" fill={cuffFill} stroke={p.outline} strokeWidth="2.8" />
          <line x1={202} y1={-52} x2={209} y2={33} stroke="#ABA396" strokeWidth="5.5" />
        </g>
      )}
    </g>
  );
};

/**
 * 3. SEAMLESS STAMPING THUMB HAND (ThumbprintDeedMacro — S03_06 & S14_01)
 * ONE continuous organic profile hand pressing her inked thumb smoothly onto the land deed!
 */
export const StampingThumbHand: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
  inkOnThumb?: boolean;
  inked?: boolean;
}> = ({ x = 0, y = 0, scale = 1, rotation = 0, inkOnThumb, inked }) => {
  const showInk = inkOnThumb ?? inked ?? true;
  const p = HAND_PALETTES.agedWarm;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}>
      <defs>
        <linearGradient id="stampHandGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.highlight} />
          <stop offset="65%" stopColor={p.base} />
          <stop offset="100%" stopColor={p.shadow} />
        </linearGradient>
      </defs>

      {/* Soft grounded hand shadow on deed paper */}
      <ellipse cx={-48} cy={42} rx={124} ry={34} fill="#1E1812" fillOpacity={0.18} />

      {/* Gently curled background fingers tucked behind the pressing thumb (smooth unified organic contour) */}
      <path
        d="M-32 -52
           C-74 -64, -112 -52, -108 -34
           C-106 -24, -92 -18, -76 -18
           C-96 -14, -104 0, -92 12
           C-78 24, -44 26, -12 22
           L46 18 L40 -42 Z"
        fill={p.shadow}
        stroke={p.outline}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M-92 -24 Q-62 -20 -26 -24 M-84 2 Q-52 6 -16 2" stroke={p.outline} strokeOpacity={0.55} strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* SINGLE CONTINUOUS UNIFIED SILHOUETTE: wrist -> dorsal hand -> extended pressing thumb! */}
      <path
        d="M210 -46
           C154 -44, 102 -42, 54 -36
           C16 -32, -14 -16, -42 -4
           C-76 10, -118 14, -156 18
           C-178 20, -194 34, -192 49
           C-190 66, -166 76, -132 74
           C-90 72, -46 64, -4 62
           C46 60, 118 54, 212 48 Z"
        fill="url(#stampHandGrad)"
        stroke={p.outline}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />

      {/* Natural thumb knuckle crease & soft skin lines */}
      <path
        d="M-96 22 Q-88 44 -94 64 M-52 14 Q-44 38 -50 58 M16 -10 Q56 -12 96 -10 M24 18 Q64 16 104 14"
        stroke={p.crease}
        strokeOpacity={0.44}
        strokeWidth="1.9"
        strokeLinecap="round"
        fill="none"
      />
      {/* Delicate thumbnail on upper tip */}
      <path
        d="M-182 32 C-170 24, -152 24, -146 34 C-146 42, -160 46, -180 42 Z"
        fill={p.nail}
        fillOpacity={0.78}
        stroke={p.nailLine}
        strokeWidth="1.3"
      />
      {/* Rich indigo ink smudge along lower pad of pressing thumb */}
      {showInk && (
        <ellipse cx={-162} cy={62} rx={22} ry={10} transform="rotate(-6, -162, 62)" fill="#24306B" fillOpacity={0.82} />
      )}

      {/* White cotton widow's sari sleeve cuff extending cleanly off right edge */}
      <path d="M188 -62 L760 -116 L770 42 L196 62 Z" fill="#EAE4D6" stroke={p.outline} strokeWidth="2.8" />
      <line x1={202} y1={-60} x2={209} y2={60} stroke="#ABA396" strokeWidth="5.5" />
    </g>
  );
};

/**
 * 4. SEAMLESS OPEN INKED PALM HAND (S03_06 walk home: Ma staring at her indigo-stained thumb)
 * ONE continuous flowing silhouette: forearm -> wrist -> palm -> thumb + ALL 4 fingers!
 * ZERO black seams across wrist or finger bases, ZERO dark-brown mismatched pinky!
 */
export const OpenInkedPalmHand: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
}> = ({ x = 0, y = 0, scale = 1, rotation = 0 }) => {
  const p = HAND_PALETTES.agedWarm;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}>
      <defs>
        <linearGradient id="openPalmGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={p.highlight} />
          <stop offset="58%" stopColor={p.base} />
          <stop offset="100%" stopColor={p.shadow} />
        </linearGradient>
      </defs>

      {/* SINGLE CONTINUOUS UNIFIED SILHOUETTE: forearm -> wrist -> thumb -> index -> middle -> ring -> pinky -> palm -> wrist! */}
      <path
        d="M-64 250
           L-58 104
           C-74 86, -98 62, -124 38
           C-152 12, -172 -14, -174 -36
           C-176 -58, -160 -74, -140 -72
           C-120 -70, -100 -44, -84 -16
           C-76 -2, -70 8, -68 6
           C-74 -36, -82 -98, -82 -148
           C-82 -172, -70 -186, -56 -186
           C-42 -186, -32 -170, -30 -142
           C-28 -110, -25 -78, -23 -66
           C-22 -114, -22 -174, -18 -210
           C-16 -232, -4 -244, 10 -244
           C24 -244, 34 -230, 34 -204
           C34 -166, 31 -112, 30 -68
           C34 -108, 42 -162, 50 -192
           C56 -212, 68 -222, 80 -219
           C92 -216, 100 -202, 96 -176
           C92 -144, 82 -94, 76 -58
           C86 -88, 102 -128, 114 -150
           C123 -166, 136 -172, 146 -166
           C156 -160, 158 -144, 150 -122
           C138 -88, 118 -34, 108 14
           C98 64, 84 96, 62 114
           L66 250 Z"
        fill="url(#openPalmGrad)"
        stroke={p.outline}
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* Natural soft palm & finger crease lines (NO harsh dark base lines!) */}
      <path
        d="M-54 16 C-28 42, -16 74, -18 106 M-42 -22 C-2 -26, 46 -22, 84 -6 M-32 4 C8 4, 48 14, 78 30"
        stroke={p.crease}
        strokeOpacity={0.48}
        strokeWidth="2.3"
        strokeLinecap="round"
        fill="none"
      />
      {/* Delicate soft joint creases inside fingers */}
      <path
        d="M-70 -128 Q-56 -132 -42 -128 M-66 -88 Q-52 -92 -38 -88 M-12 -168 Q6 -172 22 -168 M-10 -122 Q6 -126 22 -122 M54 -148 Q70 -150 84 -144 M50 -106 Q66 -108 80 -102 M114 -104 Q128 -104 140 -96 M102 -68 Q116 -68 128 -60 M-142 -18 Q-128 -26 -116 -22"
        stroke={p.crease}
        strokeOpacity={0.36}
        strokeWidth="1.7"
        strokeLinecap="round"
        fill="none"
      />

      {/* Organic smudged indigo ink blotch on thumb pad (the emotional focal point!) */}
      <g transform="translate(-146, -42) rotate(-26)">
        <ellipse cx={0} cy={0} rx={24} ry={30} fill="#253370" fillOpacity={0.86} />
        <path d="M-12 -8 Q0 -16 12 -8 M-14 2 Q0 -6 14 2 M-10 12 Q0 5 10 12" stroke="#4F60A8" strokeOpacity={0.62} strokeWidth="2.1" fill="none" strokeLinecap="round" />
      </g>

      {/* Draped white sari sleeve cuff */}
      <path d="M-84 226 L88 214 L106 390 L-96 390 Z" fill="#EAE4D6" stroke={p.outline} strokeWidth="3" />
      <line x1={-82} y1={240} x2={86} y2={228} stroke="#ACA496" strokeWidth="6" />
    </g>
  );
};

/**
 * 5. SEAMLESS DEAD FINGERTIPS NAIL RHYME (S11_02: dried hearth-soil under nails + indigo ink on thumb!)
 * ONE continuous flowing silhouette — ZERO chopped dark knuckle lines, ZERO mismatched dark pinky!
 */
export const DeadFingertipsNailRhyme: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  inkEchoOpacity?: number;
}> = ({ x = 0, y = 0, scale = 1, inkEchoOpacity = 0.76 }) => {
  const p = HAND_PALETTES.coldDead;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <linearGradient id="deadNailHandGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={p.highlight} />
          <stop offset="56%" stopColor={p.base} />
          <stop offset="100%" stopColor={p.shadow} />
        </linearGradient>
      </defs>

      {/* Soft grounded shadow on white burial shroud */}
      <ellipse cx={45} cy={92} rx={275} ry={58} fill="#7B828A" fillOpacity={0.22} />

      {/* SINGLE CONTINUOUS UNIFIED SILHOUETTE: wrist -> palm -> thumb -> index -> middle -> ring -> pinky! */}
      <path
        d="M-430 62
           C-340 28, -245 -22, -162 -52
           C-118 -68, -76 -84, -36 -108
           C16 -140, 74 -172, 118 -176
           C148 -178, 168 -160, 164 -136
           C160 -114, 132 -90, 84 -70
           C58 -60, 38 -52, 36 -48
           C102 -64, 198 -78, 268 -78
           C304 -78, 326 -62, 324 -42
           C322 -22, 294 -8, 224 -4
           C182 -2, 154 -2, 146 2
           C218 0, 306 2, 358 14
           C392 22, 408 38, 400 58
           C392 76, 354 82, 274 74
           C222 69, 184 65, 174 68
           C236 78, 304 92, 344 108
           C374 120, 384 136, 372 152
           C360 168, 316 168, 240 152
           C196 143, 162 136, 152 138
           C204 152, 256 168, 286 184
           C308 196, 312 212, 298 224
           C282 236, 232 226, 150 202
           C68 178, -22 156, -124 152
           C-220 148, -328 188, -430 226 Z"
        fill="url(#deadNailHandGrad)"
        stroke={p.outline}
        strokeWidth="3.2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* Soft dorsal hand veins & delicate joint creases (NO chopped black finger seams!) */}
      <path
        d="M-158 14 Q-68 -14 26 -18 M-148 48 Q-58 34 38 38 M-136 82 Q-52 82 42 96 M-118 112 Q-42 124 38 148"
        stroke={p.crease}
        strokeOpacity={0.38}
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M178 -56 Q188 -42 184 -24 M218 20 Q228 36 222 54 M206 96 Q216 112 208 128 M172 158 Q182 174 174 188 M44 -128 Q56 -116 54 -102"
        stroke={p.crease}
        strokeOpacity={0.36}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Poetic indigo thumbprint stain on thumb tip */}
      <g transform="translate(120, -142) rotate(-20)" opacity={inkEchoOpacity / 0.76}>
        <ellipse cx={0} cy={0} rx={32} ry={21} fill="#253472" fillOpacity={0.76} />
        <path d="M-16 -4 Q0 -11 16 -4 M-18 4 Q0 -2 18 4" stroke="#5E6EB2" strokeOpacity={0.6} strokeWidth="2.1" fill="none" />
      </g>

      {/* Curved pale fingernails with dark dried hearth-soil crescent ("আঙুলের নখের নিচে শুকনা মাটির দাগ") */}
      {[
        { cx: 292, cy: -44, rx: 24, ry: 17, rot: 2 },
        { cx: 366, cy: 46, rx: 26, ry: 18, rot: 10 },
        { cx: 342, cy: 136, rx: 24, ry: 17, rot: 16 },
        { cx: 274, cy: 204, rx: 20, ry: 14, rot: 22 },
      ].map((n, idx) => (
        <g key={idx} transform={`translate(${n.cx}, ${n.cy}) rotate(${n.rot})`}>
          <ellipse cx={0} cy={0} rx={n.rx} ry={n.ry} fill={p.nail} stroke={p.nailLine} strokeWidth="1.8" />
          {/* Dark dried hearth-earth rim right under the free edge of each fingernail */}
          <path
            d={`M${n.rx * 0.42} ${-n.ry * 0.78} C${n.rx * 1.05} ${-n.ry * 0.35}, ${n.rx * 1.05} ${n.ry * 0.35}, ${n.rx * 0.42} ${n.ry * 0.78} C${n.rx * 0.74} ${n.ry * 0.32}, ${n.rx * 0.74} ${-n.ry * 0.32}, ${n.rx * 0.42} ${-n.ry * 0.78} Z`}
            fill="#3B2B22"
          />
        </g>
      ))}
    </g>
  );
};

/**
 * 6. SEAMLESS REACHING MALE HAND (Rasel reaching for fish in S05_03 or sweater in S12_01/S12_02)
 * ONE continuous flowing organic silhouette from forearm -> wrist -> palm -> all 5 natural fingers!
 * ZERO circle-pasted wrist, ZERO chopped black finger bases!
 */
export const ReachingMaleHand: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
  flipX?: boolean;
  sleeveColor?: string;
}> = ({ x = 0, y = 0, scale = 1, rotation = 0, flipX = false, sleeveColor = "#DCE0E4" }) => {
  const p = HAND_PALETTES.adultMale;
  const sx = flipX ? -scale : scale;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${sx}, ${scale})`}>
      <defs>
        <linearGradient id="maleReachGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={p.highlight} />
          <stop offset="58%" stopColor={p.base} />
          <stop offset="100%" stopColor={p.shadow} />
        </linearGradient>
      </defs>

      {/* SINGLE CONTINUOUS UNIFIED SILHOUETTE: forearm -> wrist -> thumb -> index -> middle -> ring -> pinky -> palm! */}
      <path
        d="M-210 -32
           C-152 -36, -98 -42, -52 -50
           C-16 -56, 22 -84, 58 -96
           C84 -105, 110 -98, 114 -84
           C118 -70, 96 -54, 62 -44
           C48 -40, 38 -37, 38 -35
           C84 -45, 148 -52, 196 -46
           C216 -43, 226 -32, 222 -21
           C218 -10, 194 -4, 146 -4
           C124 -4, 110 -4, 106 -2
           C156 -3, 210 0, 240 10
           C258 16, 262 28, 254 38
           C246 47, 216 48, 164 41
           C136 37, 118 35, 112 37
           C158 44, 202 53, 226 65
           C240 72, 242 83, 232 90
           C220 97, 186 92, 134 80
           C112 75, 96 72, 90 74
           C126 84, 158 95, 174 106
           C186 114, 184 124, 172 128
           C156 133, 116 120, 62 103
           C8 86, -46 72, -104 65
           C-144 60, -176 58, -212 56 Z"
        fill="url(#maleReachGrad)"
        stroke={p.outline}
        strokeWidth="2.8"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* Soft natural tendons & subtle fingernails */}
      <path
        d="M-76 -12 Q-14 -20 46 -20 M-74 10 Q-12 8 56 14 M-70 32 Q-12 36 52 46"
        stroke={p.crease}
        strokeOpacity={0.36}
        strokeWidth="2.1"
        strokeLinecap="round"
        fill="none"
      />
      {[
        { cx: 100, cy: -84, rx: 10, ry: 6, r: -16 },
        { cx: 206, cy: -27, rx: 11, ry: 6.5, r: 6 },
        { cx: 240, cy: 24, rx: 11.5, ry: 6.8, r: 12 },
        { cx: 218, cy: 77, rx: 10.5, ry: 6.2, r: 18 },
        { cx: 164, cy: 116, rx: 9, ry: 5.2, r: 24 },
      ].map((n, i) => (
        <ellipse
          key={i}
          cx={n.cx}
          cy={n.cy}
          rx={n.rx}
          ry={n.ry}
          transform={`rotate(${n.r}, ${n.cx}, ${n.cy})`}
          fill={p.nail}
          fillOpacity={0.72}
          stroke={p.nailLine}
          strokeOpacity={0.58}
          strokeWidth="1.2"
        />
      ))}

      {/* Crisp shirt sleeve cuff */}
      <path d="M-430 -32 L-194 -46 L-184 68 L-430 82 Z" fill={sleeveColor} stroke={p.outline} strokeWidth="2.8" />
    </g>
  );
};

/**
 * 7. SEAMLESS WRIST-GRABBING FEMALE HAND (Runa in S05_03 with red & gold churi bangles!)
 * ONE continuous flowing silhouette gripping smoothly — ZERO chopped finger rectangles!
 */
export const WristGrabbingFemaleHand: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
  bangleColors?: string[];
}> = ({ x = 0, y = 0, scale = 1, rotation = 0, bangleColors = ["#9E2A3A", "#E5BD52", "#9E2A3A", "#E5BD52"] }) => {
  const p = HAND_PALETTES.adultFemale;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}>
      <defs>
        <linearGradient id="runaGrabGrad" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.highlight} />
          <stop offset="58%" stopColor={p.base} />
          <stop offset="100%" stopColor={p.shadow} />
        </linearGradient>
      </defs>

      {/* SINGLE CONTINUOUS UNIFIED SILHOUETTE: wrist -> back of hand -> curved gripping thumb + 4 curled fingers! */}
      <path
        d="M205 -46
           C150 -48, 96 -50, 50 -52
           C10 -54, -36 -74, -74 -72
           C-98 -70, -112 -56, -104 -42
           C-96 -30, -68 -26, -34 -24
           C-74 -28, -124 -24, -156 -12
           C-174 -5, -180 8, -172 18
           C-164 28, -138 28, -96 22
           C-132 28, -162 36, -172 48
           C-180 58, -174 70, -160 74
           C-144 79, -112 72, -74 62
           C-108 72, -134 82, -142 94
           C-148 104, -140 114, -124 116
           C-104 118, -72 104, -36 90
           C-62 102, -82 114, -84 124
           C-86 134, -74 142, -56 138
           C-26 132, 22 102, 68 84
           C114 66, 162 56, 208 50 Z"
        fill="url(#runaGrabGrad)"
        stroke={p.outline}
        strokeWidth="2.8"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* Soft subtle finger fold lines & manicured pale nails */}
      <path
        d="M-66 -46 Q-58 -36 -60 -28 M-96 2 Q-88 12 -92 22 M-90 48 Q-84 56 -88 64 M-64 90 Q-58 98 -62 106"
        stroke={p.crease}
        strokeOpacity={0.4}
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      {[
        { cx: -158, cy: 6, rx: 10, ry: 5.5, r: -14 },
        { cx: -158, cy: 58, rx: 10, ry: 5.5, r: -8 },
        { cx: -126, cy: 103, rx: 9.5, ry: 5.2, r: -4 },
        { cx: -68, cy: 127, rx: 8.5, ry: 4.8, r: 4 },
      ].map((n, i) => (
        <ellipse
          key={i}
          cx={n.cx}
          cy={n.cy}
          rx={n.rx}
          ry={n.ry}
          transform={`rotate(${n.r}, ${n.cx}, ${n.cy})`}
          fill={p.nail}
          fillOpacity={0.78}
          stroke={p.nailLine}
          strokeWidth="1.1"
        />
      ))}

      {/* Traditional Bengali maroon & gold glass bangles (চুড়ি) hugging wrist cleanly */}
      {bangleColors.map((col, idx) => (
        <path
          key={idx}
          d={`M${116 + idx * 12} -56 Q${106 + idx * 12} 4 ${118 + idx * 12} 66`}
          stroke={col}
          strokeWidth="8.5"
          strokeLinecap="round"
          fill="none"
        />
      ))}

      {/* Maroon blouse sleeve extending cleanly off bottom-right frame edge */}
      <path d="M188 -64 L780 -124 L792 48 L194 64 Z" fill="#822938" stroke={p.outline} strokeWidth="2.8" />
    </g>
  );
};

/**
 * 8. SEAMLESS ANATOMICAL BARE FOOT & ANKLE (CrackedHeelsOilInsert — S02_05!)
 * Replaces the giant smooth beige cone/triangle foot ("pa er o ekta") with a REAL human
 * side-profile bare foot: slender ankle + Achilles tendon + rounded calloused cracked heel
 * + sculpted sole arch + instep + natural toes!
 */
export const AnatomicalBareFoot: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  showHeelCracks?: boolean;
  oilShimmer?: number;
}> = ({ x = 0, y = 0, scale = 1, showHeelCracks = true, oilShimmer = 0.6 }) => {
  const p = HAND_PALETTES.agedWarm;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <linearGradient id="bareFootGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={p.highlight} />
          <stop offset="58%" stopColor={p.base} />
          <stop offset="100%" stopColor={p.shadow} />
        </linearGradient>
      </defs>

      {/* Soft cast shadow on mud hut floor */}
      <ellipse cx={60} cy={132} rx={235} ry={34} fill="#100A06" fillOpacity={0.44} />

      {/* SINGLE CONTINUOUS UNIFIED ANATOMICAL FOOT: slender ankle -> Achilles tendon -> rounded heel -> concave arch -> ball of foot -> big toe & tucked smaller toes! */}
      <path
        d="M-142 -180
           C-134 -104, -140 -36, -152 4
           C-164 42, -162 84, -132 108
           C-104 130, -56 130, -12 118
           C32 106, 78 102, 128 112
           C168 120, 212 122, 248 112
           C276 104, 294 88, 292 70
           C290 54, 270 42, 238 40
           C222 39, 206 38, 190 34
           C146 22, 102 -8, 56 -44
           C18 -74, -14 -112, -32 -185 Z"
        fill="url(#bareFootGrad)"
        stroke={p.outline}
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Draped white widow's sari hem falling naturally DOWN from upper calf over the ankle! */}
      <path
        d="M-194 -460 L-2 -460 L-16 -142 C-66 -124, -124 -124, -162 -142 Z"
        fill="#E6DFD2"
        stroke={p.outline}
        strokeWidth="3"
      />
      <path d="M-160 -154 C-122 -136, -66 -136, -18 -154" stroke="#ACA392" strokeWidth="6" fill="none" />

      {/* Subtle ankle bone (malleolus), Achilles tendon shadow & instep contour */}
      <ellipse cx={-82} cy={-26} rx={24} ry={18} fill={p.highlight} fillOpacity={0.42} stroke={p.crease} strokeOpacity={0.35} strokeWidth="1.6" />
      <path
        d="M-132 -106 C-128 -52, -134 -6, -142 28 M10 -68 C46 -26, 98 10, 158 32 M-18 106 C28 92, 76 90, 124 100"
        stroke={p.crease}
        strokeOpacity={0.44}
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Natural big toenail & subtle tucked second/third toe contours */}
      <ellipse cx={268} cy={66} rx={17} ry={10} transform="rotate(14, 268, 66)" fill={p.nail} fillOpacity={0.78} stroke={p.nailLine} strokeWidth="1.4" />
      <path d="M222 86 C236 92, 250 92, 260 88 M208 98 C222 104, 236 105, 246 101" stroke={p.crease} strokeOpacity={0.45} strokeWidth="1.8" strokeLinecap="round" fill="none" />

      {/* Painful winter cracked heel callous & fine dry red-brown fissures (ফাটা গোড়ালি!) */}
      {showHeelCracks && (
        <g>
          {/* Rough dry thickened heel skin patch */}
          <path
            d="M-150 42 C-158 78, -134 114, -84 120 C-56 122, -46 102, -62 78 C-82 52, -124 32, -150 42 Z"
            fill="#B58364"
            fillOpacity={0.62}
          />
          {/* Cracked winter fissures */}
          <path
            d="M-142 62 Q-118 74 -92 68 M-136 84 Q-108 92 -78 84 M-118 98 Q-96 108 -72 104 M-116 64 L-106 96 M-92 72 L-86 102"
            stroke="#5C261A"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
          {/* Subtle glistening warm mustard oil sheen over the cracks */}
          <ellipse cx={-106} cy={84} rx={36} ry={22} fill="#E6B238" fillOpacity={0.22 + oilShimmer * 0.14} />
        </g>
      )}
    </g>
  );
};
