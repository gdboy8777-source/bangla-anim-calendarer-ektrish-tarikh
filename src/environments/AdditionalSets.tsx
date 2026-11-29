import React from "react";
import { MoodPreset, SCENE_PALETTES } from "../styles/palette";
import {
  AsthmaInhaler,
  BengaliDiningSpread,
  BlueSweaterRevealProp,
  BlueWoolSweater,
  DetailedRohuFish,
  FishBasket,
  HorlicksJar,
  WallCalendar,
} from "../props/HeroProps";
import {
  AmbientLifeLayer,
  BananaPlant,
  BambooGrove,
  CoconutPalmRich,
  FlyingBirdsFlock,
  ForegroundFoliageFrame,
} from "./BanglaWorldElements";

export const BazaarStallSet: React.FC<{
  mode: "fish" | "cloth" | "grocery";
  frame?: number;
  mood?: MoodPreset;
  showHeroSweater?: boolean;
  showHangingSweater?: boolean;
  children?: React.ReactNode;
}> = ({ mode, frame = 0, mood = "day_muted", showHeroSweater = true, showHangingSweater, children }) => {
  const showSweater = showHangingSweater !== undefined ? showHangingSweater : showHeroSweater;
  const p = SCENE_PALETTES[mood];
  const bulbGlow = 0.88 + Math.sin(frame * 0.16) * 0.08;

  const clothColors = [
    ["#6B3232", "#7C5432", "#345944", "#4D3B60", "#723D4B", "#2A4E68", "#745B30", "#592B3A", "#3E5B40"],
    ["#2D4962", "#6F4353", "#64412D", "#305B52", "#6A3333", "#48543F", "#6B552F", "#38445E", "#5E3942"],
    ["#5C392E", "#3B5247", "#725734", "#4F3B52", "#314E5F", "#6C3838", "#4A573B", "#664932", "#3A4352"],
    ["#6A402E", "#375557", "#5A3642", "#775C34", "#2E465E", "#4D5A38", "#6B3844", "#464C59", "#624730"],
  ];

  return (
    <g>
      <defs>
        <linearGradient id={`bazSky_${mode}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={mode === "cloth" ? "#3A2D24" : p.skyTop} />
          <stop offset="100%" stopColor={mode === "cloth" ? "#5A4434" : p.skyHorizon} />
        </linearGradient>
      </defs>

      {/* Atmospheric background bazaar / shop interior */}
      <rect x={0} y={0} width={1920} height={1080} fill={`url(#bazSky_${mode})`} />

      {/* Hazy background bazaar lane stalls & distant shoppers (for open-air fish & grocery markets) */}
      {mode !== "cloth" && (
        <g opacity={0.55}>
          <rect x={0} y={320} width={1920} height={440} fill="#464E54" />
          {[90, 420, 780, 1180, 1520].map((bx, idx) => (
            <g key={bx} transform={`translate(${bx}, 395)`}>
              <polygon points="-30,0 260,0 280,44 -50,44" fill={idx % 2 === 0 ? "#4D5A62" : "#5D5248"} />
              <rect x={0} y={44} width={220} height={240} fill="#363D42" />
              <circle cx={110} cy={76} r={10} fill="#FFCC70" fillOpacity="0.65" />
            </g>
          ))}
        </g>
      )}

      {/* Corrugated rusted tin market awning overhead with bamboo rafters */}
      <polygon points="0,0 1920,0 1920,170 0,218" fill="#3B4248" stroke="#181C20" strokeWidth="3.2" />
      <polygon points="0,0 1920,0 1920,170 0,218" fill="url(#tinRoofTex)" />
      {[120, 620, 1300, 1790].map((px) => (
        <rect key={px} x={px} y={145} width={28} height={820} fill="#4E3824" stroke="#1E150E" strokeWidth="2.4" />
      ))}

      {/* Glowing hanging bare market tungsten bulbs (authentic Bangladeshi haat-bazaar lighting!) */}
      {[520, 1020, 1490].map((lx, idx) => (
        <g key={lx} transform={`translate(${lx}, ${175 + (idx === 1 ? 12 : 0)})`}>
          <line x1={0} y1={-32} x2={0} y2={24} stroke="#1B1F23" strokeWidth="2.5" />
          <path d="M-16 24 L16 24 L10 38 L-10 38 Z" fill="#2B3238" />
          <circle cx={0} cy={46} r={11} fill="#FFF2BA" />
          <circle cx={0} cy={52} r={160 * bulbGlow} fill="#FFBE5C" fillOpacity={mode === "cloth" ? 0.28 : 0.22} filter="url(#lampGlowBlur)" />
        </g>
      ))}

      {/* ======================== MODE 1: STOCKED RURAL CLOTH SHOP ======================== */}
      {mode === "cloth" && (
        <g>
          {/* Deep wooden back shelving cabinet filling the entire shop wall */}
          <rect x={148} y={196} width={1640} height={585} fill="#463324" stroke="#1D140D" strokeWidth="3" />
          <rect x={148} y={196} width={1640} height={585} fill="url(#woodGrainTex)" />
          {/* 4 richly stocked tiers of folded colorful saris, checkered lungis, gamchas & shawls */}
          {[225, 360, 495, 625].map((sy, rowIdx) => (
            <g key={sy}>
              {/* Wooden shelf plank */}
              <rect x={156} y={sy + 104} width={1624} height={15} fill="#5E442F" stroke="#22170E" strokeWidth="2" />
              {/* Vertical cubby dividers */}
              {[510, 875, 1245, 1595].map((dx) => (
                <rect key={dx} x={dx} y={sy - 12} width={12} height={122} fill="#3A281B" />
              ))}
              {/* 9 densely stacked cloth stacks per shelf (36 stacks!) */}
              {clothColors[rowIdx].map((col, colIdx) => {
                const bx = 182 + colIdx * 174;
                const stackH = 74 + ((rowIdx * 3 + colIdx * 7) % 24);
                return (
                  <g key={colIdx} transform={`translate(${bx}, ${sy + 104 - stackH})`}>
                    {/* Stack of 4-5 folded cloth bolts */}
                    {[0, 1, 2, 3].map((layer) => {
                      const ly = (layer * stackH) / 4;
                      const lh = stackH / 4 - 2;
                      return (
                        <g key={layer}>
                          <rect
                            x={(layer % 2) * 3}
                            y={ly}
                            width={142}
                            height={lh}
                            rx={6}
                            fill={layer % 2 === 0 ? col : "#8B8172"}
                            stroke="#1D1712"
                            strokeOpacity="0.65"
                            strokeWidth="1.4"
                          />
                          {/* Soft horizontal fold shading & subtle weave texture (NO Lego blocks!) */}
                          <rect
                            x={(layer % 2) * 3}
                            y={ly}
                            width={142}
                            height={lh}
                            rx={6}
                            fill={colIdx % 3 === 0 ? "url(#gamchaCheckTex)" : "url(#lungiCheckTex)"}
                            opacity={0.28}
                          />
                          <line x1={10} y1={ly + lh - 2} x2={136} y2={ly + lh - 2} stroke="#140F0B" strokeOpacity="0.38" strokeWidth="2.4" />
                        </g>
                      );
                    })}
                  </g>
                );
              })}
            </g>
          ))}

          {/* Overhead hanging winter display rod with sweaters & shawls + HERO BLUE WOOL SWEATER */}
          <line x1={155} y1={232} x2={1785} y2={232} stroke="#221D1A" strokeWidth="5" />
          {/* Secondary background hanging garments left & right so shop looks genuinely full */}
          <g transform="translate(360, 295) scale(0.88)" opacity={0.92}>
            <path d="M-38 -30 L38 -30 L48 75 L-48 75 Z" fill="#7D3B3B" stroke="#1E1414" strokeWidth="2.4" />
            <path d="M-38 -30 L38 -30 L48 75 L-48 75 Z" fill="url(#woolKnitTex)" />
          </g>
          <g transform="translate(540, 295) scale(0.86)" opacity={0.92}>
            <path d="M-36 -30 L36 -30 L44 75 L-44 75 Z" fill="#5D6B4C" stroke="#191E16" strokeWidth="2.4" />
            <path d="M-36 -30 L36 -30 L44 75 L-44 75 Z" fill="url(#woolKnitTex)" />
          </g>
          <g transform="translate(1395, 295) scale(0.88)" opacity={0.92}>
            <path d="M-36 -30 L36 -30 L46 75 L-46 75 Z" fill="#8C6743" stroke="#221A12" strokeWidth="2.4" />
            <path d="M-36 -30 L36 -30 L46 75 L-46 75 Z" fill="url(#woolKnitTex)" />
          </g>
          {showSweater && <BlueWoolSweater x={965} y={325} scale={1.58} hanging={true} />}
        </g>
      )}

      {/* ======================== MODE 2: STOCKED VILLAGE GROCERY SHOP ======================== */}
      {mode === "grocery" && (
        <g>
          <rect x={148} y={196} width={1640} height={585} fill="#503B2A" stroke="#1D140D" strokeWidth="3" />
          <rect x={148} y={196} width={1640} height={585} fill="url(#woodGrainTex)" />
          {[250, 395, 540].map((sy, r) => (
            <g key={sy}>
              <rect x={156} y={sy + 94} width={1624} height={14} fill="#664A32" stroke="#20160E" strokeWidth="2" />
              {Array.from({ length: 12 }).map((_, c) => {
                const jx = 195 + c * 130;
                const fillCols = ["#C7973C", "#A84A32", "#7E8C4A", "#C4B18D", "#8A5638", "#C27C3A"];
                const col = fillCols[(r * 5 + c) % fillCols.length];
                return (
                  <g key={c} transform={`translate(${jx}, ${sy + 14})`}>
                    <rect x={0} y={16} width={68} height={64} rx={8} fill="#D9D5C7" fillOpacity="0.32" stroke="#241C16" strokeWidth="2" />
                    <rect x={5} y={34} width={58} height={42} rx={5} fill={col} />
                    <rect x={10} y={4} width={48} height={14} rx={3} fill={c % 2 === 0 ? "#8E382D" : "#345973"} stroke="#1C1612" strokeWidth="1.6" />
                  </g>
                );
              })}
            </g>
          ))}
          {/* Open burlap rice/dal/potato sacks along lower shelf */}
          {[320, 560, 800, 1140, 1400, 1620].map((sx, idx) => (
            <g key={sx} transform={`translate(${sx}, 660)`}>
              <path d="M-65 110 C-74 42, -55 -22, 0 -22 C55 -22, 74 42, 65 110 Z" fill="#9E8259" stroke="#281E12" strokeWidth="2.4" />
              <ellipse cx={0} cy={-16} rx={48} ry={16} fill={idx % 2 === 0 ? "#E6DEC8" : "#C98D3A"} stroke="#382A1A" strokeWidth="1.8" />
            </g>
          ))}
        </g>
      )}

      {/* MIDGROUND CHARACTERS BEHIND / BESIDE COUNTER */}
      {children}

      {/* ======================== FOREGROUND MARKET COUNTER & HERO PROPS ======================== */}
      <g>
        {/* Weathered timber counter top & front planks */}
        <polygon points="0,786 1920,786 1920,852 0,852" fill={mode === "fish" ? "#5A4738" : "#6D5037"} stroke="#1C140E" strokeWidth="2.8" />
        <rect x={0} y={852} width={1920} height={228} fill="#463324" stroke="#1A120C" strokeWidth="3" />
        <rect x={0} y={852} width={1920} height={228} fill="url(#woodGrainTex)" />

        {/* MODE 3: OVERFLOWING BANGLADESHI FISH MARKET COUNTER */}
        {mode === "fish" && (
          <g>
            {/* Fresh glossy green banana leaves spread across the wet counter */}
            {[290, 740, 1210, 1620].map((lx, idx) => (
              <path
                key={lx}
                d={`M${lx - 210} 832 Q${lx} ${784 - (idx % 2) * 10} ${lx + 210} 832 Q${lx} 866 ${lx - 210} 832 Z`}
                fill="#3E6E3B"
                stroke="#182C16"
                strokeWidth="2"
              />
            ))}

            {/* 3 Woven Bamboo FishBaskets brimming with realistically scaled silver Rohu fish (fixes #141 whale fish!) */}
            <FishBasket x={380} y={822} scale={0.86} />
            <FishBasket x={1540} y={824} scale={0.84} />

            {/* Natural-sized Bengali Rohu Fish (বড় রুই মাছ — proportionate to hands & baskets!) */}
            <DetailedRohuFish x={885} y={818} scale={0.78} flipX={false} />
            <DetailedRohuFish x={1155} y={826} scale={0.68} flipX={true} />

            {/* Curved traditional Bengali iron boti fish-cutter (বঁটি) on wooden base right */}
            <g transform="translate(1335, 818)">
              <rect x={-55} y={14} width={110} height={14} rx={3} fill="#5C4028" stroke="#1E140C" strokeWidth="2" />
              <path d="M-12 14 C-18 -36, 18 -72, 48 -68 C32 -40, 26 -10, 28 14 Z" fill="#9BA6AE" stroke="#1E252A" strokeWidth="2.2" />
            </g>

            {/* Hanging brass market balance scale (দাঁড়িপাল্লা) suspended cleanly between Rasel & Fishmonger */}
            <g transform="translate(955, 415)">
              <line x1={0} y1={-320} x2={0} y2={0} stroke="#2A241E" strokeWidth="4" />
              <line x1={-110} y1={0} x2={110} y2={0} stroke="#8A6D3B" strokeWidth="6" strokeLinecap="round" />
              <line x1={-105} y1={0} x2={-130} y2={112} stroke="#443828" strokeWidth="2" />
              <line x1={-105} y1={0} x2={-80} y2={112} stroke="#443828" strokeWidth="2" />
              <path d="M-142 112 Q-105 138 -68 112 Z" fill="#A88848" stroke="#281F12" strokeWidth="2" />
              <line x1={105} y1={0} x2={80} y2={112} stroke="#443828" strokeWidth="2" />
              <line x1={105} y1={0} x2={130} y2={112} stroke="#443828" strokeWidth="2" />
              <path d="M68 112 Q105 138 142 112 Z" fill="#A88848" stroke="#281F12" strokeWidth="2" />
            </g>
          </g>
        )}

        {/* CLOTH SHOP FOREGROUND COUNTER DETAILS: folded saris, wooden yardstick & ledger */}
        {mode === "cloth" && (
          <g>
            <rect x={280} y={796} width={220} height={36} rx={4} fill="#A64444" stroke="#221414" strokeWidth="2" />
            <rect x={290} y={774} width={200} height={26} rx={4} fill="#D9B98A" stroke="#221414" strokeWidth="2" />
            {/* Wooden yardstick (গজকাঠি) */}
            <rect x={680} y={818} width={310} height={11} rx={2} fill="#C9A86A" stroke="#302412" strokeWidth="1.6" />
            <rect x={1410} y={792} width={240} height={38} rx={4} fill="#355C7D" stroke="#162230" strokeWidth="2" />
            <rect x={1420} y={772} width={220} height={24} rx={4} fill="#8C583A" stroke="#20150E" strokeWidth="2" />
          </g>
        )}
      </g>

      <AmbientLifeLayer frame={frame} mode={mode === "cloth" ? "memory_warm" : "day_muted"} bulbPos={{ x: 1020, y: 230 }} />
      <rect x={0} y={0} width={1920} height={1080} fill={p.ambientCoolOverlay} fillOpacity={p.ambientCoolOpacity * 0.62} pointerEvents="none" />
    </g>
  );
};

/**
 * 2. SUB-REGISTRY OFFICE SET (`S03_06` — FIXED 3/4 PERSPECTIVE DESK!)
 * Fixes the v2 screenshot bug where deed & inkpad were glued vertically to the desk front!
 * Now features a true 3/4 trapezoidal horizontal tabletop with flat perspective deed paper,
 * open blue inkpad, brass paperweight, fountain pen, tied red-cloth legal ledgers (লাল শালু),
 * tall wooden record shelves & barred daylight window!
 */
export const RegistryOfficeSet: React.FC<{
  mood?: MoodPreset;
  frame?: number;
  thumbStamped?: boolean;
  children?: React.ReactNode;
}> = ({ thumbStamped = true, children }) => {
  return (
    <g>
      {/* Government office off-white lime plaster wall with lower green-grey dado */}
      <rect x={0} y={0} width={1920} height={745} fill="#C6C2B5" />
      <rect x={0} y={0} width={1920} height={745} fill="url(#plasterTex)" />
      <rect x={0} y={565} width={1920} height={180} fill="#8F948D" />
      <line x1={0} y1={565} x2={1920} y2={565} stroke="#4C524E" strokeWidth="4" />

      {/* Floor tiles */}
      <rect x={0} y={745} width={1920} height={335} fill="#7A766F" />
      <rect x={0} y={745} width={1920} height={335} fill="url(#plasterTex)" />

      {/* Tall wooden government record shelves left with tied red-cloth deed bundles (লাল শালু বাঁধা দলিল) */}
      <g transform="translate(80, 120)">
        <rect x={0} y={0} width={480} height={615} fill="#5C422E" stroke="#22170E" strokeWidth="3" />
        <rect x={0} y={0} width={480} height={615} fill="url(#woodGrainTex)" />
        {[120, 260, 400, 540].map((sy) => (
          <g key={sy}>
            <rect x={14} y={sy} width={452} height={14} fill="#3F2C1E" />
            {/* Red cloth legal bundles + yellowing bound registers */}
            <rect x={30} y={sy - 86} width={125} height={86} rx={12} fill="#8C3434" stroke="#261010" strokeWidth="2" />
            <line x1={30} y1={sy - 44} x2={155} y2={sy - 44} stroke="#E8DFC8" strokeWidth="3.5" />
            <rect x={175} y={sy - 96} width={28} height={96} fill="#36485E" stroke="#18202A" strokeWidth="1.6" />
            <rect x={208} y={sy - 92} width={26} height={92} fill="#5E4D36" stroke="#1E1710" strokeWidth="1.6" />
            <rect x={240} y={sy - 98} width={30} height={98} fill="#7A3C3C" stroke="#241212" strokeWidth="1.6" />
            <rect x={295} y={sy - 78} width={145} height={78} rx={10} fill="#963939" stroke="#261010" strokeWidth="2" />
            <line x1={295} y1={sy - 38} x2={440} y2={sy - 38} stroke="#E8DFC8" strokeWidth="3" />
          </g>
        ))}
      </g>

      {/* Vintage round office wall clock & faded Bengali office signboard */}
      <g transform="translate(960, 165)">
        <rect x={-210} y={-22} width={420} height={54} rx={4} fill="#3B4A54" stroke="#1D2429" strokeWidth="2.4" />
        <line x1={-150} y1={5} x2={150} y2={5} stroke="#DCE4E8" strokeWidth="5" strokeDasharray="36 14 54 12" />
      </g>

      {/* Barred daylight office window right casting soft diagonal daylight */}
      <g transform="translate(1480, 125)">
        <rect x={0} y={0} width={330} height={340} fill="#CBD6DC" stroke="#2B241E" strokeWidth="5" />
        {[82, 165, 248].map((bx) => (
          <line key={bx} x1={bx} y1={0} x2={bx} y2={340} stroke="#2B241E" strokeWidth="5" />
        ))}
        <line x1={0} y1={170} x2={330} y2={170} stroke="#2B241E" strokeWidth="5" />
      </g>
      <polygon points="1480,125 1810,465 1120,1080 650,1080" fill="#F2F0E4" fillOpacity="0.14" pointerEvents="none" />

      {/* CHARACTERS BEHIND / BESIDE REGISTRY DESK */}
      {children}

      {/* FOREGROUND 3/4 PERSPECTIVE SUB-REGISTRY DESK (Horizontal tabletop + vertical front apron!) */}
      <g>
        {/* Horizontal wooden tabletop in perspective */}
        <polygon points="240,680 1680,680 1795,845 125,845" fill="#7D5A3D" stroke="#22170E" strokeWidth="3" />
        <polygon points="240,680 1680,680 1795,845 125,845" fill="url(#woodGrainTex)" />
        {/* Vertical front desk fascia panel */}
        <rect x={125} y={845} width={1670} height={235} fill="#543B27" stroke="#1E140C" strokeWidth="3.2" />
        <rect x={125} y={845} width={1670} height={235} fill="url(#woodGrainTex)" />
        <rect x={175} y={875} width={1570} height={175} fill="none" stroke="#382618" strokeWidth="3" />

        {/* FLAT-ON-TABLETOP LAND DEED PAPER (in true 3/4 perspective!) */}
        <g transform="translate(965, 762)">
          {/* Soft paper shadow */}
          <polygon points="-175,-54 165,-54 205,54 -205,54" fill="#2A1E14" fillOpacity="0.34" transform="translate(8, 7)" />
          {/* Official cream stamp-paper land deed (দলিল) */}
          <polygon points="-175,-54 165,-54 205,54 -205,54" fill="#EFE7D1" stroke="#3E362A" strokeWidth="2.4" />
          {/* Green government revenue stamp header strip */}
          <polygon points="-162,-44 152,-44 162,-18 -172,-18" fill="#5D8266" fillOpacity="0.68" />
          {/* Typed deed lines in perspective */}
          <line x1={-155} y1={-4} x2={152} y2={-4} stroke="#504A42" strokeWidth="2.2" />
          <line x1={-162} y1={12} x2={160} y2={12} stroke="#504A42" strokeWidth="2.2" />
          <line x1={-168} y1={28} x2={75} y2={28} stroke="#504A42" strokeWidth="2.2" />
          {/* Fresh violet-blue thumbprint smudge at bottom-right signature spot */}
          {thumbStamped && <ellipse cx={125} cy={30} rx={16} ry={10} fill="#2A3E68" fillOpacity="0.86" />}
        </g>

        {/* Open blue metal inkpad (টিপসই প্যাড) resting flat on tabletop right of deed */}
        <g transform="translate(1255, 756)">
          <polygon points="-44,-22 44,-22 54,18 -54,18" fill="#283546" stroke="#141B24" strokeWidth="2.2" />
          <polygon points="-36,-15 36,-15 44,11 -44,11" fill="#1F3E7A" />
          {/* Hinged open metal lid behind pad */}
          <polygon points="-44,-22 44,-22 40,-54 -40,-54" fill="#3B4D63" stroke="#141B24" strokeWidth="2" />
        </g>

        {/* Thick bound registry ledger book + fountain pen left of deed */}
        <g transform="translate(560, 742)">
          <polygon points="-115,-34 115,-34 135,34 -135,34" fill="#6E2E2E" stroke="#221010" strokeWidth="2.4" />
          <polygon points="-102,-24 102,-24 118,22 -118,22" fill="#E6DEC8" stroke="#423A2E" strokeWidth="1.6" />
          <line x1={0} y1={-24} x2={0} y2={22} stroke="#544C40" strokeWidth="2" />
        </g>
      </g>
    </g>
  );
};

/**
 * 3. DINING ROOM WINDOW SET (`S05_02`–`S05_05` — Warm Dining Interior vs Cold Night Outside)
 * Upgraded with rich Bengali dining room details & `BengaliDiningSpread` (Rohu fish-head curry, rice, dal, warm bulb with moths)
 */
export const DiningWindowSet: React.FC<{
  view?: "split" | "inside_dining" | "outside_watching";
  frame?: number;
  showSteam?: boolean;
  children?: React.ReactNode;
}> = ({ view = "split", frame = 0, showSteam = true, children }) => {
  if (view === "split") {
    return (
      <g>
        <defs>
          <radialGradient id="splitDiningGlow" cx="74%" cy="32%" r="52%">
            <stop offset="0%" stopColor="#FFE19E" stopOpacity="0.46" />
            <stop offset="56%" stopColor="#D69445" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#121C29" stopOpacity="0.34" />
          </radialGradient>
        </defs>
        {/* LEFT HALF: Cold dark winter verandah exterior outside the barred window */}
        <rect x={0} y={0} width={860} height={825} fill="#252E38" />
        <rect x={0} y={0} width={860} height={825} fill="url(#brickWallTex)" opacity={0.48} />
        <rect x={0} y={645} width={860} height={180} fill="url(#mossWallBaseGrad)" />
        <rect x={0} y={825} width={860} height={255} fill="#1E252D" />
        <BananaPlant x={110} y={830} scale={0.86} frame={frame} night={true} seed={2} />

        {/* RIGHT HALF: Warm tungsten-lit middle-class Bengali dining room interior */}
        <rect x={860} y={0} width={1060} height={825} fill="#CFC2A8" />
        <rect x={860} y={0} width={1060} height={825} fill="url(#plasterTex)" />
        <rect x={860} y={825} width={1060} height={255} fill="#8C8376" />
        {/* Wall spice shelf & steel jars inside dining room */}
        <g transform="translate(1480, 215)">
          <rect x={0} y={0} width={320} height={18} fill="#5C422E" stroke="#22170E" strokeWidth="2" />
          {[32, 102, 178, 250].map((jx, idx) => (
            <rect key={jx} x={jx} y={-62 + (idx % 2) * 8} width={48} height={62 - (idx % 2) * 8} rx={4} fill={idx % 2 === 0 ? "#B8C0C4" : "#8C583A"} stroke="#242220" strokeWidth="1.8" />
          ))}
        </g>
        {/* Hanging warm tungsten bulb */}
        <g transform="translate(1360, 0)">
          <line x1={0} y1={0} x2={0} y2={125} stroke="#241E1A" strokeWidth="3.5" />
          <path d="M-24 125 L24 125 L16 142 L-16 142 Z" fill="#3B4248" />
          <circle cx={0} cy={150} r={13} fill="#FFF3C4" />
          <circle cx={0} cy={156} r={185} fill="#FFC663" fillOpacity="0.34" filter="url(#lampGlowBlur)" />
        </g>

        {/* Dividing wall & iron-barred window frame */}
        <rect x={838} y={0} width={44} height={1080} fill="#4A3A2E" stroke="#1A1410" strokeWidth="3" />
        <rect x={695} y={185} width={165} height={410} fill="#E6B260" fillOpacity="0.16" stroke="#1E1813" strokeWidth="4" />
        {[735, 775, 815].map((bx) => (
          <line key={bx} x1={bx} y1={185} x2={bx} y2={595} stroke="#181C20" strokeWidth="5.5" />
        ))}
        <line x1={695} y1={390} x2={860} y2={390} stroke="#181C20" strokeWidth="5" />

        {/* CHARACTERS (Ma outside LEFT, Rasel & Runa inside RIGHT) */}
        {children}

        {/* Foreground timber dining table + BengaliDiningSpread on RIGHT half */}
        <polygon points="940,762 1840,762 1920,930 882,930" fill="#7D583A" stroke="#24170E" strokeWidth="3" />
        <polygon points="940,762 1840,762 1920,930 882,930" fill="url(#woodGrainTex)" />
        <rect x={882} y={930} width={1038} height={150} fill="#4D3523" stroke="#1C120B" strokeWidth="3" />
        <BengaliDiningSpread x={1380} y={845} scale={0.95} frame={showSteam ? frame : 0} />

        <AmbientLifeLayer frame={frame} mode="winter_night" bulbPos={{ x: 1360, y: 152 }} />
        <rect x={0} y={0} width={1920} height={1080} fill="url(#splitDiningGlow)" pointerEvents="none" />
      </g>
    );
  }
  if (view === "inside_dining") {
    return (
      <g>
        <defs>
          <radialGradient id="diningWarmGlow" cx="50%" cy="22%" r="68%">
            <stop offset="0%" stopColor="#FFE19E" stopOpacity="0.46" />
            <stop offset="55%" stopColor="#D69445" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#261C14" stopOpacity="0.32" />
          </radialGradient>
        </defs>
        {/* Warm lime-cream middle-class Bengali dining room back wall */}
        <rect x={0} y={0} width={1920} height={825} fill="#CFC2A8" />
        <rect x={0} y={0} width={1920} height={825} fill="url(#plasterTex)" />
        <rect x={0} y={825} width={1920} height={255} fill="#8C8376" />

        {/* Wall cupboard / shelf with steel spice jars & framed Bengali wall calendar */}
        <g transform="translate(115, 225)">
          <rect x={0} y={0} width={360} height={22} fill="#5C422E" stroke="#22170E" strokeWidth="2.2" />
          {[35, 110, 190, 270].map((jx, idx) => (
            <rect key={jx} x={jx} y={-68 + (idx % 2) * 10} width={52} height={68 - (idx % 2) * 10} rx={5} fill={idx % 2 === 0 ? "#B8C0C4" : "#8C583A"} stroke="#242220" strokeWidth="2" />
          ))}
        </g>

        {/* Dark winter night barred window center-right (looking out toward verandah where Ma waits) */}
        <g transform="translate(1250, 145)">
          <rect x={0} y={0} width={460} height={365} fill="#141E2B" stroke="#2A2018" strokeWidth="6" />
          {[92, 184, 276, 368].map((bx) => (
            <line key={bx} x1={bx} y1={0} x2={bx} y2={365} stroke="#1B2128" strokeWidth="6" />
          ))}
          <line x1={0} y1={182} x2={460} y2={182} stroke="#1B2128" strokeWidth="6" />
        </g>

        {/* Hanging warm tungsten bulb overhead */}
        <g transform="translate(880, 0)">
          <line x1={0} y1={0} x2={0} y2={120} stroke="#241E1A" strokeWidth="3.5" />
          <path d="M-26 120 L26 120 L18 138 L-18 138 Z" fill="#3B4248" />
          <circle cx={0} cy={148} r={14} fill="#FFF3C4" />
          <circle cx={0} cy={156} r={175} fill="#FFC663" fillOpacity="0.34" filter="url(#lampGlowBlur)" />
        </g>

        {/* MIDGROUND FAMILY MEMBERS SEATED AROUND TABLE */}
        {children}

        {/* Foreground timber Bengali dining table + rich BengaliDiningSpread */}
        <polygon points="150,740 1770,740 1890,940 30,940" fill="#7D583A" stroke="#24170E" strokeWidth="3.2" />
        <polygon points="150,740 1770,740 1890,940 30,940" fill="url(#woodGrainTex)" />
        <rect x={30} y={940} width={1860} height={140} fill="#4D3523" stroke="#1C120B" strokeWidth="3" />
        <BengaliDiningSpread x={945} y={832} scale={1.16} frame={frame} />

        <AmbientLifeLayer frame={frame} mode="memory_warm" bulbPos={{ x: 880, y: 148 }} />
        <rect x={0} y={0} width={1920} height={1080} fill="url(#diningWarmGlow)" pointerEvents="none" />
      </g>
    );
  }

  return (
    <g>
      {/* Cold dark winter exterior verandah wall */}
      <rect x={0} y={0} width={1920} height={1080} fill="#18222E" />
      <rect x={0} y={0} width={1920} height={825} fill="#343B44" />
      <rect x={0} y={0} width={1920} height={825} fill="url(#brickWallTex)" opacity={0.45} />
      <rect x={0} y={640} width={1920} height={185} fill="url(#mossWallBaseGrad)" />
      <rect x={0} y={825} width={1920} height={255} fill="#252B33" />

      {/* Warm glowing iron-barred dining window spilling golden light across the freezing winter night */}
      <g transform="translate(880, 145)">
        <rect x={0} y={0} width={670} height={470} fill="#E6B260" stroke="#1B1917" strokeWidth="6" />
        {/* Warm silhouette of dining table & family inside */}
        <rect x={50} y={345} width={570} height={125} fill="#6E4424" />
        <ellipse cx={210} cy={270} rx={58} ry={78} fill="#4A2E1B" opacity={0.75} />
        <ellipse cx={455} cy={285} rx={52} ry={68} fill="#4A2E1B" opacity={0.75} />
        {/* Heavy dark iron security bars */}
        {[110, 222, 335, 448, 560].map((bx) => (
          <line key={bx} x1={bx} y1={0} x2={bx} y2={470} stroke="#161A1E" strokeWidth="10" />
        ))}
        <line x1={0} y1={235} x2={670} y2={235} stroke="#161A1E" strokeWidth="8" />
        {/* Warm glow spilling onto wall & verandah */}
        <ellipse cx={335} cy={255} rx={480} ry={340} fill="#FFB954" fillOpacity="0.24" filter="url(#lampGlowBlur)" />
      </g>

      {/* Midground Ma watching quietly in the cold blue shadow */}
      {children}

      <AmbientLifeLayer frame={frame} mode="winter_night" bulbPos={{ x: 1215, y: 360 }} />
      <rect x={0} y={0} width={1920} height={1080} fill="#0F1C2C" fillOpacity="0.32" pointerEvents="none" />
    </g>
  );
};

/**
 * 4. KAMAL'S CLOSED DOOR & IRON-BARRED WINDOW (`S09_05` — PERMANENT `<clipPath>` WINDOW FIX!)
 * Fixes the v2 screenshot bug where Boro Bhabi floated across the solid brick wall!
 * Now Boro Bhabi (`windowCharacter`) is clipped strictly inside `<clipPath id="kamalWindowAperture">`
 * AND rendered BEHIND the iron grille bars!
 */
export const KamalDoorWindowSet: React.FC<{
  mood?: MoodPreset;
  frame?: number;
  windowOpen?: boolean;
  shutterOpen?: boolean;
  shutterCloseProgress?: number;
  /** Character rendered strictly INSIDE the barred window opening (clipped + behind bars!) */
  windowCharacter?: React.ReactNode;
  children?: React.ReactNode;
}> = ({ mood = "winter_dawn", frame = 0, windowOpen = true, shutterOpen, shutterCloseProgress = 0, windowCharacter, children }) => {
  const isOpen = shutterOpen !== undefined ? shutterOpen : windowOpen;
  const closeP = Math.max(0, Math.min(1, shutterCloseProgress));
  const isNight = mood === "winter_night";
  return (
    <g>
      <defs>
        {/* STRICT CLIP PATH matching the exact interior of Kamal's window frame */}
        <clipPath id="kamalWindowAperture">
          <rect x={1156} y={286} width={358} height={318} />
        </clipPath>
      </defs>

      {/* Weathered exposed red-brick house exterior wall with monsoon moss base */}
      <rect x={0} y={0} width={1920} height={830} fill="#6F4C3D" />
      <rect x={0} y={0} width={1920} height={830} fill="url(#brickWallTex)" />
      <rect x={0} y={645} width={1920} height={185} fill="url(#mossWallBaseGrad)" />

      {/* Rusted corrugated tin eave overhead */}
      <polygon points="0,0 1920,0 1920,104 0,136" fill="#2A333C" stroke="#11161B" strokeWidth="3" />
      <polygon points="0,0 1920,0 1920,104 0,136" fill="url(#tinRoofTex)" />

      {/* Concrete verandah step & damp earthen courtyard foreground */}
      <rect x={0} y={808} width={1920} height={36} fill="#767A7C" stroke="#22262A" strokeWidth="2.4" />
      <rect x={0} y={844} width={1920} height={236} fill="#464E54" />
      <rect x={0} y={844} width={1920} height={236} fill="url(#earthCourtyardTex)" />

      {/* Swaying banana plant silhouette at far left edge for authentic rural depth */}
      <BananaPlant x={95} y={850} scale={0.95} frame={frame} night={true} seed={3} />

      {/* Kamal's deeply recessed heavy locked wooden front door left (v6: true architectural jamb depth — fixes #100!) */}
      <g transform="translate(275, 224)">
        {/* Deep concrete lintel + cast drop shadow onto top of door frame */}
        <rect x={-26} y={-28} width={432} height={28} fill="#7A7872" stroke="#1E2024" strokeWidth="2.6" />
        <rect x={-16} y={0} width={412} height={18} fill="#120E0B" fillOpacity="0.45" />
        {/* Recessed masonry doorway reveal & thick timber door jamb */}
        <rect x={-18} y={0} width={416} height={588} fill="#2A1D15" stroke="#140E0A" strokeWidth="3.5" />
        <rect x={0} y={8} width={380} height={580} fill="#463022" stroke="#18120E" strokeWidth="3.6" />
        <rect x={0} y={8} width={380} height={580} fill="url(#woodGrainTex)" />
        {/* Inner cast shadow along left jamb & threshold showing real 3D architectural recess */}
        <rect x={0} y={8} width={22} height={580} fill="#120C08" fillOpacity="0.46" />
        <rect x={0} y={8} width={380} height={16} fill="#120C08" fillOpacity="0.42" />
        {/* Vertical weathered plank seams & molded double door panels */}
        <line x1={190} y1={8} x2={190} y2={588} stroke="#1B120C" strokeWidth="4" />
        <rect x={30} y={48} width={132} height={224} fill="#3C281C" stroke="#24170F" strokeWidth="3" />
        <rect x={218} y={48} width={132} height={224} fill="#3C281C" stroke="#24170F" strokeWidth="3" />
        <rect x={30} y={310} width={132} height={232} fill="#3C281C" stroke="#24170F" strokeWidth="3" />
        <rect x={218} y={310} width={132} height={232} fill="#3C281C" stroke="#24170F" strokeWidth="3" />
        {/* Heavy iron hinges on left & right + locked brass padlock hasp in center */}
        <rect x={2} y={96} width={28} height={14} rx={2} fill="#252A2F" />
        <rect x={2} y={448} width={28} height={14} rx={2} fill="#252A2F" />
        <rect x={162} y={292} width={56} height={18} rx={3} fill="#252A2F" stroke="#101316" strokeWidth="2" />
        <rect x={178} y={308} width={24} height={28} rx={4} fill="#8C6B3C" stroke="#1E160C" strokeWidth="2" />
        {/* Raised concrete threshold step */}
        <rect x={-26} y={584} width={432} height={26} fill="#6B6E72" stroke="#1C2024" strokeWidth="2.5" />
      </g>

      {/* Kamal's iron-barred wooden window right with CLIPPED interior character */}
      <g>
        {/* Concrete lintel & windowsill */}
        <rect x={1132} y={258} width={406} height={24} fill="#8C8982" stroke="#202326" strokeWidth="2.4" />
        {/* Window interior backdrop */}
        <rect x={1150} y={282} width={370} height={326} fill={isOpen ? "#2D3842" : "#4E3626"} stroke="#1A1512" strokeWidth="5" />
        {isOpen && (
          <rect x={1156} y={286} width={358} height={318} fill="#E6B260" fillOpacity="0.16" />
        )}

        {/* CLIPPED INTERIOR CHARACTER (Boro Bhabi strictly inside aperture!) */}
        {isOpen && windowCharacter && (
          <g clipPath="url(#kamalWindowAperture)">
            {windowCharacter}
          </g>
        )}

        {/* Iron grille bars rendered IN FRONT OF clipped character */}
        {isOpen && (
          <g>
            {[1222, 1296, 1370, 1444].map((bx) => (
              <line key={bx} x1={bx} y1={282} x2={bx} y2={608} stroke="#14181C" strokeWidth="6.5" />
            ))}
            <line x1={1150} y1={445} x2={1520} y2={445} stroke="#14181C" strokeWidth="6" />
          </g>
        )}

        {/* Animated slamming wooden shutter leaves */}
        {closeP > 0.02 && (
          <g>
            <rect x={1150} y={282} width={185 * closeP} height={326} fill="#523928" stroke="#18120E" strokeWidth="3" />
            <rect x={1520 - 185 * closeP} y={282} width={185 * closeP} height={326} fill="#523928" stroke="#18120E" strokeWidth="3" />
          </g>
        )}

        {/* Open hinged wooden shutter leaves flanking the window */}
        {isOpen && closeP < 0.85 && (
          <g>
            <rect x={1074} y={282} width={76 * (1 - closeP * 0.7)} height={326} fill="#5C412E" stroke="#1C140E" strokeWidth="3" />
            <rect x={1520} y={282} width={76 * (1 - closeP * 0.7)} height={326} fill="#5C412E" stroke="#1C140E" strokeWidth="3" />
          </g>
        )}
        <rect x={1134} y={608} width={402} height={20} fill="#8C8982" stroke="#202326" strokeWidth="2.4" />
      </g>

      {/* Courtyard foreground characters (Ma waiting outside Kamal's closed door) */}
      {children}

      <AmbientLifeLayer frame={frame} mode={isNight ? "winter_night" : "winter_dawn"} />
      <rect
        x={0}
        y={0}
        width={1920}
        height={1080}
        fill={isNight ? "#142334" : "#9AAEB8"}
        fillOpacity={isNight ? 0.32 : 0.16}
        pointerEvents="none"
      />
    </g>
  );
};

/**
 * 5. VILLAGE ROAD NIGHT SET (`S09_01`, `S10_01` — Deep Atmospheric Night/Dawn Rural Path)
 * Layered dark Bangladeshi bamboo groves, banana plants, winding dirt path (মেঠো পথ),
 * shimmering night puddles, distant warm lit village hut windows, drifting fog & fireflies!
 */
export const VillageRoadNightSet: React.FC<{
  mood?: MoodPreset;
  frame?: number;
  showFlashlight?: boolean;
  flashlightOrigin?: { x: number; y: number };
  children?: React.ReactNode;
}> = ({ mood = "winter_night", frame = 0, showFlashlight = false, flashlightOrigin, children }) => {
  const isDawn = mood === "winter_dawn" || mood === "poush_fog_morning";
  const p = SCENE_PALETTES[mood];
  return (
    <g>
      <defs>
        <linearGradient id={`nightRoadSky_${isDawn ? "dawn" : "night"}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isDawn ? p.skyTop : "#08101A"} />
          <stop offset="60%" stopColor={isDawn ? p.skyMid : "#162638"} />
          <stop offset="100%" stopColor={isDawn ? p.skyHorizon : "#263B50"} />
        </linearGradient>
      </defs>

      <rect x={0} y={0} width={1920} height={630} fill={`url(#nightRoadSky_${isDawn ? "dawn" : "night"})`} />
      {/* Pale crescent moon & halo at night */}
      {!isDawn && (
        <g>
          <circle cx={1485} cy={156} r={24} fill="#E4EEF5" opacity={0.84} />
          <circle cx={1485} cy={156} r={75} fill="#8FB3CF" fillOpacity="0.22" filter="url(#softMistBlur)" />
        </g>
      )}
      {isDawn && <FlyingBirdsFlock frame={frame} y={195} count={5} night={false} />}

      {/* Distant misty rural tree silhouettes & glowing faraway village hut window */}
      <path d="M0 575 Q360 440 780 510 T1520 475 T1920 535 L1920 635 L0 635 Z" fill={isDawn ? "#5E6E75" : "#0E1924"} />
      <g transform="translate(880, 562)">
        <polygon points="-45,15 0,-18 45,15" fill={isDawn ? "#4B5459" : "#121B24"} />
        <rect x={-36} y={15} width={72} height={38} fill={isDawn ? "#555E63" : "#151F29"} />
        {!isDawn && (
          <>
            <rect x={-10} y={24} width={18} height={14} fill="#F2B95E" />
            <circle cx={-1} cy={31} r={34} fill="#F2B95E" fillOpacity="0.28" filter="url(#lampGlowBlur)" />
          </>
        )}
      </g>

      {/* Lush night/dawn bamboo groves & palms flanking the winding village road */}
      <BambooGrove x={165} y={660} scale={1.15} frame={frame} night={!isDawn} seed={1} />
      <CoconutPalmRich x={395} y={640} scale={0.96} frame={frame} night={!isDawn} lean={-18} />
      <CoconutPalmRich x={1560} y={645} scale={0.98} frame={frame} night={!isDawn} lean={22} />
      <BambooGrove x={1755} y={665} scale={1.18} frame={frame} night={!isDawn} seed={4} />
      <BananaPlant x={340} y={765} scale={1.06} frame={frame} night={!isDawn} seed={2} />
      <BananaPlant x={1580} y={760} scale={1.04} frame={frame} night={!isDawn} seed={5} />

      {/* Rural embankments & winding Bangladeshi dirt road (মেঠো পথ) */}
      <rect x={0} y={625} width={1920} height={455} fill={isDawn ? "#5B6463" : "#16212C"} />
      <path
        d="M840 625 C800 715, 620 820, 420 1080 L1520 1080 C1300 830, 1080 715, 1020 625 Z"
        fill={isDawn ? "#7C7568" : "#2C353E"}
        stroke={isDawn ? "#3E4345" : "#121920"}
        strokeWidth="2.5"
      />
      <path
        d="M840 625 C800 715, 620 820, 420 1080 L1520 1080 C1300 830, 1080 715, 1020 625 Z"
        fill="url(#earthCourtyardTex)"
      />
      <ellipse cx={1120} cy={918} rx={92} ry={16} fill="#6F94B4" fillOpacity="0.22" />

      {/* Optional anchored ground light splash if showFlashlight is explicitly passed */}
      {showFlashlight && flashlightOrigin && (
        <polygon
          points={`${flashlightOrigin.x},${flashlightOrigin.y} ${flashlightOrigin.x + 480},${flashlightOrigin.y - 105} ${flashlightOrigin.x + 480},${flashlightOrigin.y + 150}`}
          fill="#FFF2BE"
          fillOpacity="0.2"
          filter="url(#softMistBlur)"
        />
      )}

      {/* MIDGROUND WALKING CHARACTERS */}
      {children}

      {/* Glowing rural fireflies / drifting cold mist & blurred FG foliage */}
      <AmbientLifeLayer frame={frame} mode={isDawn ? "winter_dawn" : "winter_night"} />
      <ForegroundFoliageFrame frame={frame} night={!isDawn} side="both" />
      <rect x={0} y={0} width={1920} height={1080} fill={p.ambientCoolOverlay} fillOpacity={p.ambientCoolOpacity * 0.65} pointerEvents="none" />
    </g>
  );
};

/**
 * 6. VILLAGE GRAVEYARD AT GOLDEN WINTER DAWN (`S13_01` — Poignant Farewell)
 */
export const GraveyardSet: React.FC<{ frame?: number; children?: React.ReactNode }> = ({
  frame = 0,
  children,
}) => {
  return (
    <g>
      <defs>
        <linearGradient id="graveSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6D8090" />
          <stop offset="56%" stopColor="#BAC6CC" />
          <stop offset="100%" stopColor="#EAD6B4" />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1920} height={635} fill="url(#graveSky)" />
      {/* Low golden winter dawn sun */}
      <circle cx={1425} cy={435} r={54} fill="#FFF2CE" opacity={0.86} />
      <circle cx={1425} cy={435} r={210} fill="#F5C97B" fillOpacity="0.28" filter="url(#softMistBlur)" />
      <FlyingBirdsFlock frame={frame} y={210} count={6} night={false} />

      {/* Distant misty rural treelines & palms */}
      <path d="M0 570 Q320 475 700 528 T1480 495 T1920 540 L1920 640 L0 640 Z" fill="#5D6B68" opacity={0.62} />
      <CoconutPalmRich x={290} y={635} scale={0.88} frame={frame} lean={-18} />
      <BambooGrove x={1650} y={645} scale={0.98} frame={frame} seed={3} />

      {/* Dewy winter grass ground */}
      <rect x={0} y={625} width={1920} height={455} fill="#5E6957" />
      <rect x={0} y={625} width={1920} height={455} fill="url(#earthCourtyardTex)" />

      {/* Older weathered background graves */}
      <ellipse cx={460} cy={795} rx={115} ry={28} fill="#4D5748" opacity={0.7} />
      <ellipse cx={1485} cy={785} rx={125} ry={30} fill="#4D5748" opacity={0.7} />

      {/* HERO FRESH EARTHEN GRAVE MOUND (নতুন মাটির কবর) with bamboo protective fence & wild winter grass */}
      <g transform="translate(960, 868)">
        <ellipse cx={0} cy={42} rx={295} ry={48} fill="#252B22" fillOpacity="0.34" />
        {/* Fresh dark upturned earth mound */}
        <path d="M-248 28 C-215 -56, 215 -56, 248 28 C165 62, -165 62, -248 28 Z" fill="#6E523A" stroke="#281C13" strokeWidth="3" />
        <path d="M-248 28 C-215 -56, 215 -56, 248 28 C165 62, -165 62, -248 28 Z" fill="url(#earthCourtyardTex)" />
        {/* Traditional rural bamboo sticks enclosing the fresh grave */}
        {[-255, -135, 0, 135, 255].map((gx) => (
          <rect key={gx} x={gx - 5} y={-55} width={10} height={95} fill="#7B623F" stroke="#2B2012" strokeWidth="1.8" />
        ))}
        <line x1={-255} y1={-32} x2={255} y2={-32} stroke="#8A7048" strokeWidth="6" />
        <line x1={-255} y1={-2} x2={255} y2={-2} stroke="#7B623F" strokeWidth="5.5" />
      </g>

      {children}

      <AmbientLifeLayer frame={frame} mode="winter_dawn" />
      <ForegroundFoliageFrame frame={frame} night={false} side="both" />
    </g>
  );
};

/**
 * 7. HERO WALL CALENDAR CLOSE-UP SET (`S01_01`, `S08_04`, `S13_01`, `S14_01`)
 * Rich weathered rural brick-and-plaster verandah wall with exposed damp plaster cracks,
 * volumetric winter moonlight / dawn shaft, fluttering calendar page shadow & dramatic red-cross motif.
 */
export const WallCalendarCloseUpSet: React.FC<{
  mood?: MoodPreset;
  frame?: number;
  crossedUntil?: number;
  highlightDay31?: boolean;
  monthMode?: "december" | "january";
  fadeCrossesProgress?: number;
}> = ({
  mood = "winter_night",
  frame = 0,
  crossedUntil = 30,
  highlightDay31 = true,
  monthMode = "december",
  fadeCrossesProgress = 0,
}) => {
  const p = SCENE_PALETTES[mood];
  const isNight = mood === "winter_night";
  const pageSway = Math.sin(frame * 0.05) * 1.4;
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill={isNight ? "#2B333B" : p.plasterWall} />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#plasterTex)" />
      {/* Exposed brick corner patch & monsoon wall stain */}
      <path d="M0 0 L480 0 L380 340 L0 420 Z" fill={p.brickWarm} opacity={isNight ? 0.24 : 0.36} />
      <path d="M0 0 L480 0 L380 340 L0 420 Z" fill="url(#brickWallTex)" opacity={0.45} />
      <rect x={0} y={820} width={1920} height={260} fill="url(#mossWallBaseGrad)" opacity={0.65} />

      {/* Volumetric diagonal moonlight or misty dawn light shaft illuminating the calendar */}
      <polygon
        points="220,0 1320,0 1740,1080 560,1080"
        fill={isNight ? "#8AB2D4" : "#FFF1D4"}
        fillOpacity={isNight ? 0.14 : 0.22}
        filter="url(#softMistBlur)"
      />

      {/* Rust nail & soft wall cast shadow beneath calendar */}
      <rect x={718} y={142} width={520} height={790} rx={8} fill="#0A0F14" fillOpacity={0.34} filter="url(#softMistBlur)" />
      <g transform={`rotate(${pageSway * 0.35}, 960, 145)`}>
        <WallCalendar
          x={960}
          y={530}
          scale={2.95}
          crossedUntil={monthMode === "january" ? 0 : Math.round(crossedUntil * (1 - fadeCrossesProgress))}
          highlight31={monthMode === "december" && highlightDay31}
          monthLabel={monthMode === "january" ? "জানুয়ারি" : undefined}
        />
      </g>

      <AmbientLifeLayer frame={frame} mode={isNight ? "winter_night" : "winter_dawn"} />
      <rect x={0} y={0} width={1920} height={1080} fill={p.ambientCoolOverlay} fillOpacity={p.ambientCoolOpacity * 0.72} pointerEvents="none" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#cinemaVignette)" pointerEvents="none" />
    </g>
  );
};

/**
 * 8. SIMPLE ROOM SET (`S03_03` Dhaka Student Mess & `S09_03` Rasel's Winter Bedroom)
 * Upgraded per V4.2.0 Playbook 19: rich three-plane interior dressing, zero empty walls!
 */
export const SimpleRoomSet: React.FC<{
  mode: "mess" | "bedroom";
  mood?: MoodPreset;
  frame?: number;
  children?: React.ReactNode;
}> = ({ mode, mood = "day_muted", frame = 0, children }) => {
  const p = SCENE_PALETTES[mood];
  const isMess = mode === "mess";
  const fanRot = (frame * 12) % 360;
  return (
    <g>
      <rect x={0} y={0} width={1920} height={810} fill={isMess ? "#B8A994" : "#8F9AA3"} />
      <rect x={0} y={0} width={1920} height={810} fill="url(#plasterTex)" />
      {/* Lower wall dado band + skirting for authentic Bangladeshi plaster room */}
      <rect x={0} y={640} width={1920} height={170} fill={isMess ? "#A3937D" : "#7B8690"} opacity={0.45} />
      <rect x={0} y={810} width={1920} height={270} fill={isMess ? "#7A6D5E" : "#5F666C"} />
      <rect x={0} y={810} width={1920} height={270} fill="url(#earthCourtyardTex)" opacity={0.28} />

      {/* Overhead spinning ceiling fan */}
      <g transform="translate(960, 82)">
        <line x1={0} y1={-82} x2={0} y2={0} stroke="#2E3236" strokeWidth="5" />
        <g transform={`scale(1, 0.24) rotate(${fanRot})`}>
          <rect x={-210} y={-12} width={420} height={24} rx={8} fill="#DEDAD0" stroke="#34383C" strokeWidth="2.5" />
          <rect x={-12} y={-210} width={24} height={420} rx={8} fill="#DEDAD0" stroke="#34383C" strokeWidth="2.5" />
        </g>
        <circle cx={0} cy={0} r={20} fill="#EAE6DC" stroke="#34383C" strokeWidth="2.5" />
      </g>

      {/* Window right letting in warm afternoon light (mess) or cold winter dawn fog (bedroom) */}
      <g transform="translate(1320, 155)">
        <rect x={0} y={0} width={390} height={330} fill={isMess ? "#E8CCA0" : "#B8C7D2"} stroke="#282018" strokeWidth="5" />
        {/* Swaying tree foliage silhouette visible outside window */}
        <path d="M220 330 Q260 220 340 160 Q310 245 360 330 Z" fill={isMess ? "#4D6242" : "#5B6D72"} opacity={0.55} />
        {[98, 195, 292].map((bx) => (
          <line key={bx} x1={bx} y1={0} x2={bx} y2={330} stroke="#282018" strokeWidth="5" />
        ))}
        <line x1={0} y1={165} x2={390} y2={165} stroke="#282018" strokeWidth="5" />
        {/* Tied side curtains */}
        <path d="M-12 -10 L76 -10 L42 340 L-12 340 Z" fill={isMess ? "#7C6450" : "#546674"} opacity={0.78} />
        <path d="M402 -10 L314 -10 L348 340 L402 340 Z" fill={isMess ? "#7C6450" : "#546674"} opacity={0.78} />
      </g>
      <polygon
        points="1320,155 1710,485 1120,1080 580,1080"
        fill={isMess ? "#FFE6B5" : "#DAE8F2"}
        fillOpacity={0.18}
        pointerEvents="none"
      />

      {isMess ? (
        <g>
          {/* Hanging student timetable & wall bookshelf above desk */}
          <rect x={235} y={195} width={450} height={24} fill="#5A402A" stroke="#22170F" strokeWidth="2.4" />
          {[250, 295, 336, 392, 434, 480, 528, 575].map((bx, i) => (
            <rect
              key={bx}
              x={bx}
              y={112 + (i % 3) * 14}
              width={32 + (i % 2) * 8}
              height={83 - (i % 3) * 14}
              fill={["#3D5A76", "#8A463B", "#5A7350", "#7C6848", "#4D5566"][i % 5]}
              stroke="#1E1915"
              strokeWidth="1.8"
            />
          ))}
          <rect x={805} y={185} width={165} height={210} rx={4} fill="#EFE7D2" stroke="#4D4334" strokeWidth="2.4" />
          {[218, 250, 282, 314, 346].map((ly) => (
            <line key={ly} x1={825} y1={ly} x2={948} y2={ly} stroke="#6E6250" strokeWidth="2.5" />
          ))}

          {/* Narrow mess iron cot with rolled mosquito net on right side */}
          <g transform="translate(1150, 625)">
            <rect x={0} y={0} width={660} height={185} rx={6} fill="#5E6870" stroke="#1E2428" strokeWidth="3" />
            <rect x={16} y={-24} width={628} height={95} rx={10} fill="#B89B7A" stroke="#362A1E" strokeWidth="2.4" />
            <rect x={495} y={-50} width={135} height={46} rx={16} fill="#E6E2D8" stroke="#3E3B35" strokeWidth="2.2" />
            <path d="M12 -24 Q190 -90 365 -24" fill="#E8ECEF" fillOpacity="0.65" stroke="#8C969E" strokeWidth="2" />
          </g>

          {/* Wooden student study desk, glowing brass table lamp, open textbook & chair */}
          <rect x={210} y={585} width={580} height={26} fill="#6B4D33" stroke="#24190F" strokeWidth="2.6" />
          <rect x={240} y={611} width={22} height={225} fill="#523A25" />
          <rect x={740} y={611} width={22} height={225} fill="#523A25" />
          {/* Warm desk lamp glowing on open notebook */}
          <circle cx={340} cy={520} r={165} fill="#FFD27A" fillOpacity="0.26" filter="url(#lampGlowBlur)" />
          <path d="M292 585 L314 585 L306 512 L348 485" stroke="#2D2620" strokeWidth="5" fill="none" />
          <polygon points="328,486 376,472 388,504 334,510" fill="#B88E46" stroke="#2D2212" strokeWidth="2.4" />
          {/* Stacked college textbooks & open notebook */}
          <rect x={605} y={548} width={145} height={18} fill="#3F5C78" stroke="#18232E" strokeWidth="1.8" />
          <rect x={615} y={530} width={130} height={18} fill="#8C483B" stroke="#261411" strokeWidth="1.8" />
          <rect x={621} y={514} width={118} height={16} fill="#5C7352" stroke="#1A2416" strokeWidth="1.8" />
          <path d="M395 582 L475 568 L560 582 L555 552 L475 544 L400 552 Z" fill="#F2ECE0" stroke="#363026" strokeWidth="2.2" />
        </g>
      ) : (
        <g>
          {/* Wall clock showing 8:00 AM + framed family wall mirror */}
          <g transform="translate(880, 225)">
            <circle cx={0} cy={0} r={52} fill="#EFECE4" stroke="#342A22" strokeWidth="5" />
            <line x1={0} y1={0} x2={-26} y2={14} stroke="#1E1C1A" strokeWidth="4" strokeLinecap="round" />
            <line x1={0} y1={0} x2={0} y2={-34} stroke="#1E1C1A" strokeWidth="3" strokeLinecap="round" />
          </g>
          {/* Steel almirah wardrobe on far-left */}
          <g transform="translate(70, 235)">
            <rect x={0} y={0} width={220} height={595} fill="#52646E" stroke="#1D262B" strokeWidth="3.5" />
            <line x1={110} y1={0} x2={110} y2={595} stroke="#1D262B" strokeWidth="3" />
            <rect x={92} y={260} width={10} height={58} rx={3} fill="#C6C2B8" />
            <rect x={118} y={260} width={10} height={58} rx={3} fill="#C6C2B8" />
          </g>
          {/* Rasel's wooden khat bed & folded warm winter blanket (কম্বল) */}
          <rect x={325} y={625} width={715} height={195} rx={8} fill="#5A402B" stroke="#1E140D" strokeWidth="3" />
          <rect x={350} y={592} width={665} height={125} rx={12} fill="#6E4E56" stroke="#26191D" strokeWidth="2.4" />
          <rect x={365} y={562} width={165} height={58} rx={18} fill="#D8D4CC" stroke="#3A3C40" strokeWidth="2.2" />
          {/* Wooden wall alna clothes rack + hanging office shoulder bag */}
          <rect x={1085} y={420} width={18} height={410} fill="#4D3725" />
          <rect x={1255} y={420} width={18} height={410} fill="#4D3725" />
          <line x1={1085} y1={480} x2={1273} y2={480} stroke="#4D3725" strokeWidth="10" />
          <rect x={1120} y={480} width={110} height={165} rx={4} fill="#53687A" stroke="#1B252E" strokeWidth="2" />
          <rect x={1225} y={525} width={64} height={74} rx={8} fill="#3E3228" stroke="#18120E" strokeWidth="2.4" />
        </g>
      )}

      {children}

      <AmbientLifeLayer frame={frame} mode={isMess ? "memory_warm" : "winter_dawn"} />
      <rect x={0} y={0} width={1920} height={1080} fill={p.ambientCoolOverlay} fillOpacity={p.ambientCoolOpacity * 0.68} pointerEvents="none" />
    </g>
  );
};

/**
 * 9. SHROUD REVEAL & MACRO INSERT SET (`S07_01`, `S11_02`, `S11_03`, `S11_05`, `S12_01`, `S12_02`)
 * Deeply emotional, painterly tactile close-up inserts on cotton/earthen/shroud surfaces.
 */
export const ShroudRevealSet: React.FC<{
  mode: "notes_receipt" | "nail_thumb_rhyme" | "jar_spill" | "sweater_reveal";
  revealProgress?: number;
  flashThumbRhyme?: boolean;
  showRaselHand?: boolean;
}> = ({ mode, revealProgress = 1, flashThumbRhyme = false, showRaselHand = false }) => {
  return (
    <g>
      {/* Rich woven fabric / courtyard shroud backdrop */}
      <rect x={0} y={0} width={1920} height={1080} fill={mode === "sweater_reveal" ? "#DCE1E3" : "#CFC7B8"} />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#plasterTex)" />
      {/* Subtle organic cloth drapery folds */}
      <path d="M0 240 Q480 185 960 250 T1920 215" stroke="#8C9396" strokeOpacity="0.24" strokeWidth="12" fill="none" />
      <path d="M0 780 Q520 845 1040 770 T1920 825" stroke="#8C9396" strokeOpacity="0.22" strokeWidth="14" fill="none" />

      {mode === "notes_receipt" && (
        <g transform="translate(960, 540)">
          {/* Unfolded worn faded cotton bundle cloth */}
          <path d="M-470 -260 Q0 -310 470 -240 L490 270 Q0 315 -490 255 Z" fill="#C4B69F" stroke="#4D4235" strokeWidth="3.2" />
          <path d="M-470 -260 Q0 -310 470 -240 L490 270 Q0 315 -490 255 Z" fill="url(#bambooWeaveTex)" opacity={0.18} />
          {/* Crumpled old Bangladeshi 10, 20 & 50 taka notes tied carefully in a corner */}
          <g transform="translate(-140, -25) rotate(-8)">
            <rect x={-145} y={-72} width={290} height={144} rx={5} fill="#8FA88E" stroke="#2D3D2C" strokeWidth="2.5" />
            <rect x={-125} y={-54} width={250} height={108} fill="none" stroke="#4A6349" strokeWidth="1.8" strokeDasharray="6 4" />
            <circle cx={0} cy={0} r={34} fill="#6F8A6E" fillOpacity="0.55" />
          </g>
          <g transform="translate(-75, 22) rotate(5)">
            <rect x={-145} y={-72} width={290} height={144} rx={5} fill="#C79E9E" stroke="#4F2E2E" strokeWidth="2.5" />
            <rect x={-125} y={-54} width={250} height={108} fill="none" stroke="#784C4C" strokeWidth="1.8" />
            <circle cx={0} cy={0} r={34} fill="#9E6E6E" fillOpacity="0.55" />
          </g>
          {/* Folded shopkeeper receipt & hand-dictated letter slip right */}
          <g transform="translate(220, 15) rotate(7)">
            <rect x={-155} y={-205} width={310} height={410} rx={4} fill="#EFE6CE" stroke="#4A4131" strokeWidth="2.6" />
            {[-145, -105, -65, -25, 15, 55, 95, 135].map((ly) => (
              <line key={ly} x1={-115} y1={ly} x2={115} y2={ly} stroke="#4C4952" strokeOpacity="0.65" strokeWidth="3.2" />
            ))}
            <ellipse cx={75} cy={160} rx={24} ry={15} fill="#2B3E68" fillOpacity="0.72" />
          </g>
        </g>
      )}

      {mode === "nail_thumb_rhyme" && (
        <g transform="translate(960, 540)">
          {flashThumbRhyme ? (
            <g>
              {/* Visual rhyme flash: old blue-inked thumb pressing onto land deed */}
              <rect x={-420} y={-270} width={840} height={540} rx={8} fill="#EFE6D0" stroke="#3E3629" strokeWidth="3" />
              <rect x={-380} y={-230} width={760} height={68} fill="#5C8265" fillOpacity="0.6" />
              <ellipse cx={60} cy={85} rx={68} ry={46} fill="#213D75" fillOpacity="0.82" />
              <path d="M-420 140 C-260 80, -100 40, 35 72 C95 85, 110 145, 50 175 C-70 215, -260 245, -420 260 Z" fill="#C49675" stroke="#2D2016" strokeWidth="3.2" />
            </g>
          ) : (
            <g>
              {/* Aged frail fingers & cracked nails gripping the faded bundle knot tightly */}
              <ellipse cx={0} cy={45} rx={260} ry={175} fill="#C2B39C" stroke="#453C31" strokeWidth="3" />
              <path d="M-240 160 C-185 35, -95 -30, 15 -22 C72 -18, 95 25, 58 64 C28 96, -55 125, -130 185 Z" fill="#C29676" stroke="#2C2017" strokeWidth="3.2" />
              <path d="M-165 185 C-110 75, -15 25, 85 34 C135 40, 152 80, 115 112 C62 152, -25 178, -95 225 Z" fill="#BC8E6E" stroke="#2C2017" strokeWidth="3" />
              {/* Subtle blue ink trace remaining under thumbnail */}
              <ellipse cx={38} cy={12} rx={24} ry={14} fill="#364C78" fillOpacity="0.58" />
            </g>
          )}
        </g>
      )}

      {mode === "jar_spill" && (
        <g transform="translate(960, 540)">
          {/* Overturned rusty Horlicks jar with scattered 1/2/5 taka coins & empty asthma inhaler */}
          <g transform="translate(-260, -10) rotate(-78)">
            <HorlicksJar x={0} y={0} scale={3.6} openWithMoney={true} />
          </g>
          {[
            [60, -70, 24], [140, -15, 22], [210, 45, 25], [85, 85, 21], [275, -45, 23], [335, 35, 20],
          ].map(([cx, cy, r], i) => (
            <g key={i} transform={`translate(${cx}, ${cy})`}>
              <circle cx={0} cy={0} r={r} fill={i % 2 === 0 ? "#B8BCC0" : "#C4A662"} stroke="#36383B" strokeWidth="2.4" />
              <circle cx={0} cy={0} r={r * 0.68} fill="none" stroke="#52565A" strokeWidth="1.4" />
            </g>
          ))}
          <AsthmaInhaler x={225} y={185} scale={2.4} mode="empty" />
        </g>
      )}

      {mode === "sweater_reveal" && (
        <g>
          {/* THE CLIMAX REVEAL: Brand-new Blue Wool Sweater (#2B5C8F) unfolding from the shabby cloth bundle on white shroud! */}
          <BlueSweaterRevealProp x={960} y={540} scale={2.2 + revealProgress * 0.45} withShroud={true} withCaps={true} />
          {/* Parting shabby cotton bundle flaps retracting smoothly as revealProgress goes 0 -> 1 */}
          {revealProgress < 0.96 && (
            <g opacity={1 - revealProgress * 0.92}>
              <path
                d={`M${960 - revealProgress * 390} 260 L960 260 L960 830 L${960 - revealProgress * 410} 830 Z`}
                fill="#C4B69F"
                stroke="#4D4235"
                strokeWidth="3"
              />
              <path
                d={`M960 260 L${960 + revealProgress * 390} 260 L${960 + revealProgress * 410} 830 L960 830 Z`}
                fill="#BBAE97"
                stroke="#4D4235"
                strokeWidth="3"
              />
            </g>
          )}
          {showRaselHand && (
            <g transform="translate(1245, 650)">
              {/* Rasel's trembling hand touching the knitted blue wool sweater */}
              <path
                d="M360 220 C220 140, 120 75, 10 22 C-55 -10, -110 -5, -120 26 C-128 54, -80 86, -24 108 C45 142, 165 225, 290 315 Z"
                fill="#C49370"
                stroke="#291E15"
                strokeWidth="3.5"
              />
              {/* Tear drop glistening on the blue knit fabric */}
              <path d="M-195 -40 C-185 -20, -182 2, -195 10 C-208 2, -205 -20, -195 -40 Z" fill="#B5D8F2" fillOpacity="0.84" />
            </g>
          )}
        </g>
      )}

      <rect x={0} y={0} width={1920} height={1080} fill="url(#cinemaVignette)" pointerEvents="none" />
    </g>
  );
};

