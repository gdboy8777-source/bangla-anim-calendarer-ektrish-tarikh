import React from "react";
import { MoodPreset, SCENE_PALETTES } from "../styles/palette";
import { BambooChouki, TubeWellProp, WallCalendar } from "../props/HeroProps";

export type CourtyardTwoHousesProps = {
  mood?: MoodPreset;
  /** Frame number for subtle deterministic fog drift & foliage sway */
  frame?: number;
  /** Optional warm interior light states */
  kamalLightOn?: boolean;
  raselLightOn?: boolean;
  kamalDoorOpen?: boolean;
  raselDoorOpen?: boolean;
  calendarCrossedUntil?: number;
  /** Render characters inside the midground depth layer */
  children?: React.ReactNode;
};

/**
 * MASTER LOCKED GEOGRAPHY SET:
 * - Kamal's brick house: LEFT
 * - Rasel's brick house: RIGHT
 * - Shared 20-haat earthen courtyard: CENTER
 * - Broken dhekighor (slanted tin roof, mud chula): BACK-LEFT-CENTER CORNER
 * - Tube-well (কলের পাড়): MID-RIGHT near Rasel's verandah edge
 */
export const CourtyardTwoHouses: React.FC<CourtyardTwoHousesProps> = ({
  mood = "poush_fog_morning",
  frame = 0,
  kamalLightOn = false,
  raselLightOn = false,
  kamalDoorOpen = false,
  raselDoorOpen = false,
  calendarCrossedUntil = 30,
  children,
}) => {
  const p = SCENE_PALETTES[mood];
  const fogDrift1 = Math.sin(frame * 0.012) * 34;
  const fogDrift2 = Math.cos(frame * 0.009) * 28;
  const palmSway = Math.sin(frame * 0.025) * 3.5;

  return (
    <g>
      {/* LAYER 1: SKY & ATMOSPHERIC HORIZON */}
      <defs>
        <linearGradient id={`sky_${mood}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.skyTop} />
          <stop offset="56%" stopColor={p.skyMid} />
          <stop offset="100%" stopColor={p.skyHorizon} />
        </linearGradient>
        <linearGradient id={`ground_${mood}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.groundFar} />
          <stop offset="100%" stopColor={p.groundNear} />
        </linearGradient>
        <linearGradient id={`fogBand_${mood}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.fogColor} stopOpacity="0" />
          <stop offset="45%" stopColor={p.fogColor} stopOpacity={p.fogOpacity} />
          <stop offset="100%" stopColor={p.fogColor} stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect x={0} y={0} width={1920} height={640} fill={`url(#sky_${mood})`} />

      {/* Distant rural Bangladesh treeline (layered organic canopy, betel-nut crowns & bamboo) */}
      <g opacity={0.82}>
        <path
          d="M0 595 Q160 470 360 525 T760 495 T1180 515 T1640 480 L1920 530 L1920 640 L0 640 Z"
          fill={p.distantTrees}
        />
        <path
          d="M460 615 C510 515, 620 490, 720 545 C810 470, 960 465, 1080 535 C1160 485, 1300 495, 1410 615 Z"
          fill={p.midTrees}
          opacity={0.78}
        />
        {/* Slender betel-nut (সুপারি) tree silhouettes with layered feathered fronds */}
        {[610, 658, 742, 1175, 1230, 1318].map((tx, idx) => (
          <g key={tx} transform={`translate(${tx}, 590) rotate(${palmSway * (idx % 2 === 0 ? 1 : -0.7)})`}>
            <path d="M0 0 Q5 -115 11 -225" stroke={p.midTrees} strokeWidth="5.2" fill="none" />
            <ellipse cx={11} cy={-228} rx={36} ry={16} fill={p.midTrees} opacity={0.62} />
            <path
              d="M11 -228 Q-18 -244 -36 -222 M11 -228 Q-10 -256 8 -258 M11 -228 Q34 -248 48 -224 M11 -228 Q28 -220 38 -204 M11 -228 Q-16 -220 -28 -204"
              stroke={p.midTrees}
              strokeWidth="4.2"
              fill="none"
              strokeLinecap="round"
            />
          </g>
        ))}
      </g>

      {/* Back atmospheric mist layer */}
      <rect
        x={-80 + fogDrift1}
        y={420}
        width={2080}
        height={240}
        fill={`url(#fogBand_${mood})`}
        filter="url(#softMistBlur)"
      />

      {/* LAYER 2: 20-HAAT EARTHEN COURTYARD GROUND PLANE */}
      <rect x={0} y={595} width={1920} height={485} fill={`url(#ground_${mood})`} />
      <rect x={0} y={595} width={1920} height={485} fill="url(#earthCourtyardTex)" />

      {/* Subtle courtyard perspective sweep lines & yard boundary */}
      <path
        d="M520 620 L240 1080 M1400 620 L1680 1080"
        stroke={p.shadowTint}
        strokeOpacity="0.12"
        strokeWidth="2"
      />

      {/* BACK-CENTER CORNER: BROKEN DHEKIGHOR (LOCKED LANDMARK) */}
      <g transform="translate(835, 500)">
        {/* Contact shadow */}
        <ellipse cx={120} cy={126} rx={155} ry={18} fill={p.shadowTint} fillOpacity={p.shadowOpacity} />
        {/* Cracked mud back wall */}
        <rect x={28} y={36} width={186} height={86} fill={p.plasterShadow} stroke={p.inkLine} strokeWidth="2" />
        {/* Dark cavernous interior opening */}
        <rect x={46} y={48} width={150} height={74} fill="#171B20" fillOpacity="0.72" />
        {/* Tiny silhouette of broken dheki & cold chula inside */}
        <path d="M62 114 L152 96 L156 104 L64 122 Z" fill="#3B312B" />
        <ellipse cx={172} cy={116} rx={16} ry={7} fill="#4E5358" />
        {/* Bamboo support posts */}
        <rect x={16} y={24} width={9} height={102} fill="#66533B" stroke={p.inkLine} strokeWidth="1.6" />
        <rect x={212} y={32} width={9} height={94} fill="#66533B" stroke={p.inkLine} strokeWidth="1.6" />
        {/* Slanted weathered corrugated tin roof */}
        <path
          d="M-6 26 L236 14 L244 40 L-10 46 Z"
          fill={p.tinRoof}
          stroke={p.inkLine}
          strokeWidth="2.2"
        />
        <path d="M-6 26 L236 14 L244 40 L-10 46 Z" fill="url(#tinRoofTex)" />
      </g>

      {/* LEFT HOUSE: KAMAL'S BRICK HOUSE (LOCKED LEFT) */}
      <g>
        {/* Ground shadow cast into courtyard */}
        <polygon
          points="0,785 520,765 595,820 0,880"
          fill={p.shadowTint}
          fillOpacity={p.shadowOpacity * 0.75}
        />
        {/* Main brick facade */}
        <polygon
          points="0,235 450,275 450,765 0,795"
          fill={p.brickBase}
          stroke={p.inkLine}
          strokeWidth="2.5"
        />
        <polygon points="0,235 450,275 450,765 0,795" fill="url(#brickWallTex)" />
        {/* Courtyard-facing side elevation (perspective depth) */}
        <polygon
          points="450,275 565,320 565,715 450,765"
          fill={p.brickShadow}
          stroke={p.inkLine}
          strokeWidth="2.4"
        />
        <polygon points="450,275 565,320 565,715 450,765" fill="url(#brickWallTex)" />
        {/* Concrete roof slab / parapet */}
        <polygon
          points="0,210 464,254 580,304 565,324 450,275 0,235"
          fill={p.plasterShadow}
          stroke={p.inkLine}
          strokeWidth="2.4"
        />
        {/* Verandah plinth & step */}
        <polygon
          points="0,750 475,725 572,692 572,724 475,765 0,795"
          fill={p.plasterBase}
          stroke={p.inkLine}
          strokeWidth="2.2"
        />
        {/* Verandah pillars */}
        <rect x={28} y={325} width={28} height={435} fill={p.plasterBase} stroke={p.inkLine} strokeWidth="2.2" />
        <rect x={422} y={345} width={26} height={415} fill={p.plasterBase} stroke={p.inkLine} strokeWidth="2.2" />

        {/* Kamal's front door */}
        <g>
          <rect
            x={120}
            y={442}
            width={106}
            height={284}
            fill={kamalDoorOpen ? "#221D19" : p.woodDark}
            stroke={p.inkLine}
            strokeWidth="2.4"
          />
          {!kamalDoorOpen && (
            <g stroke="#18120F" strokeWidth="1.6" fill="none">
              <rect x={132} y={460} width={82} height={104} fill={p.woodMid} fillOpacity="0.4" />
              <rect x={132} y={582} width={82} height={116} fill={p.woodMid} fillOpacity="0.35" />
              <circle cx={208} cy={580} r={4.5} fill="#857B6B" />
            </g>
          )}
          {kamalLightOn && (
            <rect x={122} y={444} width={102} height={280} fill={p.practicalWarm} fillOpacity={p.practicalGlowOpacity * 0.45} />
          )}
        </g>

        {/* Kamal's wooden shutter window (Boro Bhabi slams this in S09_05) */}
        <g>
          <rect
            x={276}
            y={465}
            width={98}
            height={118}
            fill={kamalLightOn ? p.practicalWarm : "#1B2127"}
            fillOpacity={kamalLightOn ? 0.72 : 0.9}
            stroke={p.inkLine}
            strokeWidth="2.4"
          />
          {/* Iron vertical bars */}
          {[298, 325, 352].map((bx) => (
            <line key={bx} x1={bx} y1={465} x2={bx} y2={583} stroke="#1B1A19" strokeWidth="2.4" />
          ))}
          {/* Wooden shutters */}
          <rect x={252} y={465} width={24} height={118} fill={p.woodMid} stroke={p.inkLine} strokeWidth="2" />
          <rect x={374} y={465} width={24} height={118} fill={p.woodMid} stroke={p.inkLine} strokeWidth="2" />
        </g>
      </g>

      {/* RIGHT HOUSE: RASEL'S BRICK HOUSE (LOCKED RIGHT) */}
      <g>
        {/* Cast courtyard shadow */}
        <polygon
          points="1920,785 1400,765 1320,825 1920,885"
          fill={p.shadowTint}
          fillOpacity={p.shadowOpacity * 0.75}
        />
        {/* Side courtyard elevation */}
        <polygon
          points="1470,275 1355,320 1355,715 1470,765"
          fill={p.brickShadow}
          stroke={p.inkLine}
          strokeWidth="2.4"
        />
        <polygon points="1470,275 1355,320 1355,715 1470,765" fill="url(#brickWallTex)" />
        {/* Main plastered brick facade */}
        <polygon
          points="1920,235 1470,275 1470,765 1920,795"
          fill={p.plasterBase}
          stroke={p.inkLine}
          strokeWidth="2.5"
        />
        <polygon points="1920,235 1470,275 1470,765 1920,795" fill="url(#plasterTex)" />
        {/* Roof slab */}
        <polygon
          points="1920,210 1456,254 1340,304 1355,324 1470,275 1920,235"
          fill={p.plasterShadow}
          stroke={p.inkLine}
          strokeWidth="2.4"
        />
        {/* Verandah plinth & step */}
        <polygon
          points="1920,750 1445,725 1348,692 1348,724 1445,765 1920,795"
          fill={p.plasterShadow}
          stroke={p.inkLine}
          strokeWidth="2.2"
        />
        {/* Verandah pillars */}
        <rect x={1472} y={345} width={26} height={415} fill={p.plasterBase} stroke={p.inkLine} strokeWidth="2.2" />
        <rect x={1864} y={325} width={28} height={435} fill={p.plasterBase} stroke={p.inkLine} strokeWidth="2.2" />

        {/* Rasel's front door */}
        <g>
          <rect
            x={1710}
            y={442}
            width={106}
            height={284}
            fill={raselDoorOpen ? "#221D19" : p.woodDark}
            stroke={p.inkLine}
            strokeWidth="2.4"
          />
          {!raselDoorOpen && (
            <g stroke="#18120F" strokeWidth="1.6" fill="none">
              <rect x={1722} y={460} width={82} height={104} fill={p.woodMid} fillOpacity="0.4" />
              <rect x={1722} y={582} width={82} height={116} fill={p.woodMid} fillOpacity="0.35" />
              <circle cx={1732} cy={580} r={4.5} fill="#857B6B" />
            </g>
          )}
          {raselLightOn && (
            <rect x={1712} y={444} width={102} height={280} fill={p.practicalWarm} fillOpacity={p.practicalGlowOpacity * 0.45} />
          )}
        </g>

        {/* Rasel's barred dining window */}
        <g>
          <rect
            x={1548}
            y={465}
            width={100}
            height={116}
            fill={raselLightOn ? p.practicalWarm : "#192026"}
            fillOpacity={raselLightOn ? 0.78 : 0.88}
            stroke={p.inkLine}
            strokeWidth="2.4"
          />
          {[1572, 1598, 1624].map((bx) => (
            <line key={bx} x1={bx} y1={465} x2={bx} y2={581} stroke="#1B1A19" strokeWidth="2.4" />
          ))}
        </g>

        {/* Hanging wall calendar on Rasel's verandah wall */}
        <WallCalendar x={1676} y={528} scale={0.44} crossedUntil={calendarCrossedUntil} />

        {/* Ma's bamboo chouki in Rasel's open verandah corner */}
        <BambooChouki x={1594} y={718} width={170} scale={0.78} />
      </g>

      {/* Tube-well (কলের পাড়) near Rasel's courtyard corner */}
      <TubeWellProp x={1272} y={726} scale={0.78} />

      {/* Warm verandah bulb glow when night/practical */}
      {raselLightOn && (
        <circle
          cx={1670}
          cy={385}
          r={130}
          fill={p.practicalWarm}
          fillOpacity={p.practicalGlowOpacity * 0.34}
          filter="url(#lampGlowBlur)"
        />
      )}
      {kamalLightOn && (
        <circle
          cx={235}
          cy={385}
          r={130}
          fill={p.practicalWarm}
          fillOpacity={p.practicalGlowOpacity * 0.34}
          filter="url(#lampGlowBlur)"
        />
      )}

      {/* MIDGROUND CHARACTERS & ACTION SLOT */}
      {children}

      {/* LAYER 3: FOREGROUND POUSH WINTER MIST & AMBIENT TINT */}
      {p.fogOpacity > 0.25 && (
        <g pointerEvents="none" opacity={p.fogOpacity * 0.65}>
          <ellipse
            cx={480 + fogDrift2}
            cy={930}
            rx={620}
            ry={115}
            fill={p.fogColor}
            filter="url(#softMistBlur)"
          />
          <ellipse
            cx={1460 - fogDrift1 * 0.8}
            cy={960}
            rx={650}
            ry={125}
            fill={p.fogColor}
            filter="url(#softMistBlur)"
          />
        </g>
      )}

      {/* Cohesive ambient atmosphere wash */}
      <rect
        x={0}
        y={0}
        width={1920}
        height={1080}
        fill={p.ambientCoolOverlay}
        fillOpacity={p.ambientCoolOpacity}
        pointerEvents="none"
      />
    </g>
  );
};
