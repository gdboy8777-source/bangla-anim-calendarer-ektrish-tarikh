import React from "react";
import { SCENE_PALETTES } from "../styles/palette";
import {
  AmbientLifeLayer,
  BananaPlant,
  BambooGrove,
  ClayKolshiCluster,
  CoconutPalmRich,
  CourtyardChicken,
  FlyingBirdsFlock,
  ForegroundFoliageFrame,
  HaystackProp,
  MangoTreeRich,
  VillageGoat,
} from "./BanglaWorldElements";

export type OldHutSetProps = {
  frame?: number;
  variant?: "interior" | "exterior";
  mood?: string;
  showKupiLamp?: boolean;
  children?: React.ReactNode;
};

/**
 * Key Environment 4: Old Thatched Rural Bangladeshi Homestead (Warm Nostalgic Memory Palette — SEQ 02)
 * - variant="exterior": Golden misty rural village inspired by authentic Bangladesh photography —
 *   layered misty ridges, shimmering canal/pond, layered straw-thatched hut with bamboo verandah,
 *   lush banana plants, bamboo grove, feathered coconut palms, haystack, pecking chickens, grazing goat, birds!
 * - variant="interior": Warm woven bamboo hut with hanging jute sika clay pots, wooden shelf with spice jars &
 *   folded kantha quilts, misty twilight window, hogla pati mat, steaming clay sora & brass rice plates, flickering kupi lamp!
 */
export const OldHutSet: React.FC<OldHutSetProps> = ({
  frame = 0,
  variant = "interior",
  showKupiLamp = true,
  children,
}) => {
  const p = SCENE_PALETTES.memory_warm;
  const flicker = 1 + Math.sin(frame * 0.35) * 0.045 + Math.cos(frame * 0.21) * 0.03;

  if (variant === "exterior") {
    return (
      <g>
        <defs>
          <linearGradient id="oldHutExtSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#634B39" />
            <stop offset="45%" stopColor="#B88754" />
            <stop offset="100%" stopColor="#E6C28A" />
          </linearGradient>
          <radialGradient id="goldenSunGlow" cx="76%" cy="32%" r="38%">
            <stop offset="0%" stopColor="#FFF0C4" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#EAB163" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#8C5B34" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Golden nostalgic Bangladeshi village sky & low afternoon sun glow */}
        <rect x={0} y={0} width={1920} height={600} fill="url(#oldHutExtSky)" />
        <rect x={0} y={0} width={1920} height={600} fill="url(#goldenSunGlow)" />
        <FlyingBirdsFlock frame={frame} y={165} count={7} night={false} direction={-1} />

        {/* Layered misty horizon & lush distant rural tree silhouettes */}
        <path d="M0 530 Q300 415 650 478 T1380 442 T1920 492 L1920 605 L0 605 Z" fill="#5A4A3B" opacity={0.55} />
        <path d="M0 562 Q380 468 780 518 T1520 488 T1920 532 L1920 615 L0 615 Z" fill="#463D30" opacity={0.85} />
        {/* Low golden valley mist ribbon */}
        <ellipse cx={960} cy={560} rx={1150} ry={65} fill="#F2D7A4" fillOpacity="0.34" filter="url(#softMistBlur)" />

        {/* Lush authentic village flora framing the homestead */}
        <BambooGrove x={165} y={625} scale={1.08} frame={frame} seed={1} />
        <CoconutPalmRich x={320} y={615} scale={0.95} frame={frame} lean={-24} />
        <MangoTreeRich x={1560} y={618} scale={0.94} frame={frame} />
        <CoconutPalmRich x={1740} y={622} scale={1.02} frame={frame} lean={22} />
        <CoconutPalmRich x={1830} y={628} scale={0.84} frame={frame} lean={-12} />

        {/* Hand-swept earthen rural homestead courtyard & grassy field border */}
        <rect x={0} y={592} width={1920} height={488} fill="#8D7150" />
        <rect x={0} y={592} width={1920} height={488} fill="url(#earthCourtyardTex)" />
        {/* Shimmering village pond edge on far left catching golden sky */}
        <path d="M0 645 Q175 630 295 670 Q210 705 0 698 Z" fill="#C9A875" stroke="#4D4230" strokeWidth="2" />
        <path d="M25 664 Q120 656 220 668" stroke="#FFF2CE" strokeOpacity="0.52" strokeWidth="2.5" fill="none" />

        {/* Bamboo homestead boundary fence */}
        <g>
          <line x1={80} y1={648} x2={1840} y2={648} stroke="#634B32" strokeWidth="6" />
          <line x1={80} y1={680} x2={1840} y2={680} stroke="#57412B" strokeWidth="5.5" />
          {[140, 340, 1440, 1640, 1810].map((fx) => (
            <rect key={fx} x={fx} y={618} width={13} height={92} fill="#4D3925" stroke="#24190F" strokeWidth="1.8" />
          ))}
        </g>

        {/* Haystack & Banana Plant beside old thatched hut */}
        <HaystackProp x={1445} y={728} scale={0.95} />
        <BananaPlant x={450} y={745} scale={1.06} frame={frame} seed={2} />
        <BananaPlant x={1355} y={735} scale={0.88} frame={frame} seed={5} />

        {/* HERO OLD THATCHED RURAL HUT (ছনের ভাঙা ঘর) with deep overhanging straw roof & verandah */}
        <g transform="translate(930, 560)">
          <ellipse cx={0} cy={222} rx={510} ry={34} fill="#21160D" fillOpacity="0.34" />
          {/* Raised hand-plastered mud plinth (মাটির ভিটা) */}
          <polygon points="-450,178 450,178 492,226 -492,226" fill="#7D6245" stroke="#281C13" strokeWidth="3" />
          {/* Woven bamboo hut walls */}
          <rect x={-400} y={-24} width={800} height={202} fill="#8E7253" stroke="#281C13" strokeWidth="3" />
          <rect x={-400} y={-24} width={800} height={202} fill="url(#bambooWeaveTex)" />
          {/* Structural bamboo posts & verandah shade */}
          {[-400, -195, 195, 400].map((px) => (
            <rect key={px} x={px - 9} y={-20} width={18} height={202} fill="#4E3824" stroke="#20150D" strokeWidth="2" />
          ))}
          <rect x={-400} y={-24} width={800} height={42} fill="#1E140C" fillOpacity="0.35" />
          {/* Low wooden doorway with warm shadow depth */}
          <rect x={-76} y={14} width={152} height={164} fill="#2B1F16" stroke="#1C130C" strokeWidth="3.2" />
          {/* Wooden slatted shutter window */}
          <rect x={165} y={34} width={132} height={92} fill="#34261B" stroke="#1C130C" strokeWidth="2.8" />
          <rect x={297} y={34} width={38} height={92} fill="#664B32" stroke="#1C130C" strokeWidth="2.2" />
          {/* Thick pitched layered straw-thatch roof (খড়ের চাল) with weathered bamboo ridge */}
          <polygon points="-495,18 -342,-176 342,-176 495,18" fill="#7C6342" stroke="#261B11" strokeWidth="3.4" />
          <polygon points="-495,18 -342,-176 342,-176 495,18" fill="url(#thatchRoofTex)" />
          <polygon points="-495,18 -342,-176 342,-176 495,18" fill="url(#bambooWeaveTex)" opacity={0.32} />
          {/* Stepped thatch courses & bamboo ridge cap */}
          <path d="M-450 -34 L450 -34 M-400 -94 L400 -94 M-365 -140 L365 -140" stroke="#362717" strokeOpacity="0.45" strokeWidth="3" />
          <rect x={-350} y={-184} width={700} height={14} rx={5} fill="#544029" stroke="#22170E" strokeWidth="2.2" />
          {/* Clay water kolshis & wicker baskets on mud verandah */}
          <ClayKolshiCluster x={-315} y={196} scale={1.08} />
        </g>

        {/* Living rural creatures: pecking chickens & grazing village goat */}
        <CourtyardChicken x={625} y={890} scale={0.92} frame={frame} facing="right" color="#9E5734" seed={2} />
        <CourtyardChicken x={1270} y={872} scale={0.85} frame={frame} facing="left" color="#DFCBB0" seed={6} />
        <VillageGoat x={1635} y={830} scale={1.15} frame={frame} facing="left" />

        {/* Midground characters */}
        {children}

        {/* Warm nostalgic sunlight, butterflies, golden dust motes & foreground foliage depth */}
        <AmbientLifeLayer frame={frame} mode="memory_warm" />
        <ForegroundFoliageFrame frame={frame} night={false} side="both" />
        <rect x={0} y={0} width={1920} height={1080} fill={p.ambientCoolOverlay} fillOpacity={p.ambientCoolOpacity} pointerEvents="none" />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <radialGradient id="kupiRoomGlow" cx="46%" cy="66%" r="60%">
          <stop offset="0%" stopColor="#FFCA70" stopOpacity={showKupiLamp ? 0.52 * flicker : 0.14} />
          <stop offset="48%" stopColor="#B86B2E" stopOpacity={showKupiLamp ? 0.24 : 0.08} />
          <stop offset="100%" stopColor="#19100B" stopOpacity={showKupiLamp ? 0.84 : 0.36} />
        </radialGradient>
      </defs>

      {/* Rich woven bamboo hut back wall */}
      <rect x={0} y={0} width={1920} height={740} fill="#6A4E36" />
      <rect x={0} y={0} width={1920} height={740} fill="url(#bambooWeaveTex)" />

      {/* Structural bamboo rafters & vertical posts */}
      {[180, 740, 1290, 1780].map((px) => (
        <rect key={px} x={px} y={0} width={30} height={750} fill="#4A3422" stroke="#22160E" strokeWidth="2.4" />
      ))}
      <polygon points="0,0 1920,0 1920,128 0,168" fill="#362519" stroke="#1C120B" strokeWidth="2.8" />
      <polygon points="0,0 1920,0 1920,128 0,168" fill="url(#thatchRoofTex)" opacity={0.5} />

      {/* Hanging braided jute sika (শিকা) holding earthen clay pot on left */}
      <g transform="translate(465, 145)">
        <line x1={0} y1={0} x2={-28} y2={155} stroke="#B89B6D" strokeWidth="2.5" />
        <line x1={0} y1={0} x2={28} y2={155} stroke="#B89B6D" strokeWidth="2.5" />
        <line x1={0} y1={0} x2={0} y2={165} stroke="#B89B6D" strokeWidth="2.2" />
        <ellipse cx={0} cy={156} rx={38} ry={30} fill="#854D34" stroke="#26160E" strokeWidth="2.2" />
        <ellipse cx={0} cy={130} rx={24} ry={7} fill="#5C3422" stroke="#26160E" strokeWidth="1.8" />
      </g>

      {/* Wooden wall shelf with spice jars, folded cotton kantha & lantern oil bottle */}
      <g transform="translate(830, 310)">
        <rect x={0} y={64} width={340} height={16} rx={3} fill="#4D3724" stroke="#1F150D" strokeWidth="2.2" />
        {/* Folded colorful rural kantha stack */}
        <rect x={18} y={32} width={115} height={32} rx={6} fill="#9C6450" stroke="#281812" strokeWidth="2" />
        <rect x={24} y={14} width={104} height={20} rx={5} fill="#B38E5D" stroke="#281812" strokeWidth="1.8" />
        {/* Glass oil bottle & tin spice jars */}
        <rect x={165} y={18} width={28} height={46} rx={5} fill="#5C7066" stroke="#1F2622" strokeWidth="2" />
        <rect x={212} y={26} width={34} height={38} rx={4} fill="#8A6E4D" stroke="#261D13" strokeWidth="2" />
        <rect x={262} y={22} width={38} height={42} rx={4} fill="#7A5A46" stroke="#261A13" strokeWidth="2" />
      </g>

      {/* Wooden window showing misty rural twilight & palm silhouettes */}
      <g transform="translate(1410, 200)">
        <rect x={0} y={0} width={220} height={205} fill={showKupiLamp ? "#253142" : "#97A8B3"} stroke="#22160E" strokeWidth="3.2" />
        <path d="M0 165 Q65 125 135 155 T220 140 L220 205 L0 205 Z" fill="#18222D" opacity={0.75} />
        <line x1={74} y1={0} x2={74} y2={205} stroke="#2A1D14" strokeWidth="7" />
        <line x1={148} y1={0} x2={148} y2={205} stroke="#2A1D14" strokeWidth="7" />
        <rect x={-10} y={200} width={240} height={14} fill="#4D3724" stroke="#20150D" strokeWidth="2" />
      </g>

      {/* Hand-swept earthen mud floor & woven hogla pati floor mat (পাটি) */}
      <rect x={0} y={730} width={1920} height={350} fill="#6E543B" stroke="#22160E" strokeWidth="2.5" />
      <rect x={0} y={730} width={1920} height={350} fill="url(#earthCourtyardTex)" />
      <polygon points="410,828 1520,828 1645,1045 285,1045" fill="#AC8E60" stroke="#3A2B18" strokeWidth="2.6" />
      <polygon points="410,828 1520,828 1645,1045 285,1045" fill="url(#bambooWeaveTex)" />

      {/* Clay storage pots & woven dala in left corner */}
      <ClayKolshiCluster x={315} y={752} scale={1.35} />

      {/* MIDGROUND CHARACTERS */}
      {children}

      {/* Foreground steaming clay sora, brass rice plates & flickering kupi kerosene lamp */}
      {showKupiLamp && (
        <g>
          <g transform="translate(955, 922)">
            {/* Ma's clay sora of warm rice starch */}
            <ellipse cx={-125} cy={14} rx={48} ry={17} fill="#7D4B33" stroke="#24150E" strokeWidth="2.2" />
            <ellipse cx={-125} cy={9} rx={38} ry={11} fill="#E6DEC8" />
            {/* Boys' gleaming brass/steel plates piled with steaming rice */}
            {[72, 224].map((px) => (
              <g key={px} transform={`translate(${px}, 16)`}>
                <ellipse cx={0} cy={0} rx={52} ry={16} fill="#C2BEB2" stroke="#2A2622" strokeWidth="2.2" />
                <path d="M-32 -2 C-24 -16, 18 -18, 32 -2 Z" fill="#F2EDE1" stroke="#8C8474" strokeWidth="1.2" />
                <ellipse cx={16} cy={-2} rx={12} ry={5} fill="#A3522D" />
              </g>
            ))}
          </g>
          {/* Traditional tin kupi kerosene lamp (কুপি বাতি) */}
          <g transform="translate(882, 872)">
            <ellipse cx={0} cy={22} rx={26} ry={7.5} fill="#1A1008" fillOpacity="0.48" />
            <path d="M-17 18 L-12 -14 L12 -14 L17 18 Z" fill="#6E665E" stroke="#1E1610" strokeWidth="2.2" />
            <rect x={-4} y={-24} width={8} height={10} fill="#36302B" />
            <path d={`M0 ${-58 * flicker} C11 -40, 10 -24, 0 -22 C-10 -24, -11 -40, 0 ${-58 * flicker} Z`} fill="#FFBF47" />
            <path d="M0 -44 C5 -35, 4 -26, 0 -25 C-4 -26, -5 -35, 0 -44 Z" fill="#FFF4C8" />
            <circle cx={0} cy={-38} r={145 * flicker} fill={p.practicalWarm} fillOpacity="0.32" filter="url(#lampGlowBlur)" />
          </g>
          <AmbientLifeLayer frame={frame} mode="memory_warm" bulbPos={{ x: 882, y: 834 }} />
        </g>
      )}

      {/* Enveloping kupi chiaroscuro vignette */}
      <rect x={0} y={0} width={1920} height={1080} fill="url(#kupiRoomGlow)" pointerEvents="none" />
    </g>
  );
};
