import React from "react";
import { interpolate } from "remotion";
import { HERO_COLORS } from "../styles/palette";
import {
  AluminumMug,
  AsthmaInhaler,
  BlueWoolSweater,
  ClothBundle,
  DentedTinPlate,
  HorlicksJar,
} from "../props/HeroProps";
import { BananaPlant, CoconutPalmRich } from "./BanglaWorldElements";

/**
 * 1. HAND IN COLD CHULA ASH MACRO (`S01_04`, `S10_04`)
 * Extreme close-up of elderly Ma's frail right hand buried inside dead grey wood-ash
 * beside the cracked mud chula rim, with drifting winter fog & moonlight.
 */
export const HandInAshMacro: React.FC<{ frame: number }> = ({ frame }) => {
  const mistShift = (frame * 0.7) % 1920;
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#141C24" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#earthCourtyardTex)" opacity={0.55} />
      {/* Curved cracked mud chula rim */}
      <ellipse cx={820} cy={640} rx={580} ry={340} fill="#36383B" stroke="#181C20" strokeWidth="6" />
      <ellipse cx={820} cy={660} rx={445} ry={245} fill="#25292E" stroke="#15191D" strokeWidth="4" />
      {/* Cold dead grey wood-ash bed + charred black embers */}
      <ellipse cx={810} cy={675} rx={390} ry={195} fill="#5E6369" />
      <ellipse cx={795} cy={685} rx={295} ry={135} fill="#767C82" opacity={0.72} />
      {[
        { x: 640, y: 690, r: 22 },
        { x: 735, y: 745, r: 16 },
        { x: 960, y: 645, r: 26 },
        { x: 1020, y: 715, r: 18 },
      ].map((c, i) => (
        <ellipse key={i} cx={c.x} cy={c.y} rx={c.r * 1.4} ry={c.r * 0.7} fill="#1D2024" transform={`rotate(${i * 22}, ${c.x}, ${c.y})`} />
      ))}

      {/* Damp white cotton sari sleeve entering from right */}
      <path
        d="M1920 390 C1660 440, 1460 515, 1260 590 L1320 755 C1540 705, 1740 660, 1920 630 Z"
        fill="#CBC6BC"
        stroke="#22262B"
        strokeWidth="4.5"
      />
      <path d="M1320 620 Q1580 545 1880 515" stroke="#857E73" strokeWidth="4" fill="none" />

      {/* Elderly frail hand & wrinkled fingers resting inside dead ash */}
      <g transform="translate(1060, 665)">
        <path
          d="M235 -48 C170 -35, 108 -18, 42 -6 C-12 2, -62 -10, -108 -2 C-124 2, -124 24, -102 28 C-62 34, -22 24, 10 26 C-45 38, -110 40, -138 52 C-152 60, -144 82, -122 80 C-74 74, -22 60, 22 58 C-28 74, -84 86, -112 104 C-124 114, -112 134, -90 126 C-42 108, 12 88, 62 82 C122 76, 185 88, 255 82 Z"
          fill="#AE8D7A"
          stroke="#221C18"
          strokeWidth="4"
        />
        {/* Knuckle age creases */}
        <path d="M22 14 Q44 6 58 22 M-18 48 Q4 44 16 58 M68 38 Q92 32 108 50" stroke="#7A5A48" strokeWidth="2.6" fill="none" />
        {/* Fine grey ash dusting clinging to fingertips */}
        <ellipse cx={-118} cy={58} rx={44} ry={22} fill="#868C94" fillOpacity="0.62" filter="url(#softMistBlur)" />
      </g>

      {/* Cold blue moonlight shaft & slow drifting Poush fog */}
      <polygon points="340,0 1040,0 1480,1080 540,1080" fill="#8BB5DA" fillOpacity="0.11" />
      <g opacity={0.28} filter="url(#softMistBlur)">
        <ellipse cx={(mistShift + 400) % 2100 - 150} cy={880} rx={520} ry={120} fill="#B8C8D6" />
      </g>
    </g>
  );
};

/**
 * 2. RIGID FINGERS CLUTCHING CLOTH BUNDLE WITH BLUE WOOL SWEATER GLIMPSE (`S01_05`, `S14_01`)
 */
export const RigidFingersSweaterMacro: React.FC<{ frame: number; progress: number }> = ({ frame, progress }) => {
  const partOpen = interpolate(progress, [0.15, 0.85], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#141C25" />
      {/* Damp pale sari backdrop */}
      <path d="M0 160 Q480 90 960 155 Q1440 210 1920 140 L1920 1080 L0 1080 Z" fill="#ABA69B" opacity={0.45} />

      {/* Knotted coarse cotton bundle centered */}
      <g transform="translate(960, 560)">
        <ellipse cx={0} cy={120} rx={460} ry={260} fill="#CFC6B4" stroke="#28231E" strokeWidth="5" />
        <ellipse cx={0} cy={120} rx={460} ry={260} fill="url(#plasterTex)" opacity={0.4} />

        {/* Parted fold revealing rich cable-knit blue wool sweater inside! */}
        <path
          d={`M${-160 - partOpen * 55} -20 Q0 ${-130 - partOpen * 45} ${160 + partOpen * 55} -20 Q0 ${145 + partOpen * 45} ${-160 - partOpen * 55} -20 Z`}
          fill="#2B5C8F"
          stroke="#142942"
          strokeWidth="4.5"
        />
        <path
          d={`M${-160 - partOpen * 55} -20 Q0 ${-130 - partOpen * 45} ${160 + partOpen * 55} -20 Q0 ${145 + partOpen * 45} ${-160 - partOpen * 55} -20 Z`}
          fill="url(#woolKnitTex)"
          opacity={0.9}
        />
        {/* Crisp outer cloth edges folded back */}
        <path
          d={`M-420 55 C-310 -120, -140 -150, ${-85 - partOpen * 35} -55 C-180 55, -240 160, -340 215 Z`}
          fill="#DDD5C5"
          stroke="#2A2520"
          strokeWidth="4"
        />
        <path
          d={`M420 55 C310 -120, 140 -150, ${85 + partOpen * 35} -55 C180 55, 240 160, 340 215 Z`}
          fill="#D6CEBE"
          stroke="#2A2520"
          strokeWidth="4"
        />

        {/* Elderly Ma's weathered fingers gripping tightly over left side of cloth fold */}
        <g transform={`translate(-225, -45) rotate(${Math.sin(frame * 0.06) * 0.8})`}>
          <path
            d="M-340 245 C-210 180, -110 120, -25 58 C25 22, 85 -8, 122 12 C136 22, 124 48, 96 58 C56 72, 18 88, -12 108 C42 92, 110 82, 142 104 C156 116, 142 142, 110 144 C56 146, 6 154, -26 168 C22 162, 84 166, 108 188 C118 202, 102 224, 72 222 C16 218, -42 212, -98 225 C-165 245, -255 295, -340 345 Z"
            fill="#B28E79"
            stroke="#221C18"
            strokeWidth="4"
          />
          <path d="M18 45 Q38 35 52 52 M36 112 Q58 104 70 122" stroke="#7A5A48" strokeWidth="2.6" fill="none" />
        </g>
      </g>
      <circle cx={960} cy={540} r={340} fill="#4F8AC4" fillOpacity="0.14" filter="url(#lampGlowBlur)" />
    </g>
  );
};

/**
 * 3. GOLD NOSE-PIN & SILVER BANGLES UNCLASPING MACRO (`S03_01`)
 */
export const JewelryUnclaspMacro: React.FC<{ progress: number }> = ({ progress }) => {
  const wrapFold = interpolate(progress, [0.55, 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const handOffset = interpolate(progress, [0, 0.5], [140, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#5C442E" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#bambooWeaveTex)" opacity={0.55} />
      <circle cx={960} cy={480} r={540} fill="#FFB954" fillOpacity="0.24" filter="url(#lampGlowBlur)" />

      {/* Folded old cotton cloth open on wooden/mat surface */}
      <g transform="translate(960, 560)">
        <path
          d={`M${-420 + wrapFold * 110} ${-240 + wrapFold * 60} L${420 - wrapFold * 110} ${-220 + wrapFold * 55} L${450 - wrapFold * 100} ${250 - wrapFold * 50} L${-440 + wrapFold * 100} ${240 - wrapFold * 50} Z`}
          fill="#E2D9C6"
          stroke="#3E352A"
          strokeWidth="4.5"
        />
        <path d="M-340 -160 Q0 -120 340 -160 M-360 150 Q0 190 360 150" stroke="#9A8E7A" strokeWidth="3" fill="none" />

        {/* Two gleaming heirloom silver bangles (রুপার বালা) */}
        <g transform="translate(-85, 25)">
          <circle cx={0} cy={0} r={108} fill="none" stroke="#C9CED2" strokeWidth="20" />
          <circle cx={0} cy={0} r={108} fill="none" stroke="#4D5359" strokeWidth="2.6" />
          <circle cx={0} cy={0} r={96} fill="none" stroke="#F4F8FA" strokeWidth="3" strokeDasharray="18 28" />
          <circle cx={75} cy={32} r={104} fill="none" stroke="#BCC2C7" strokeWidth="18" />
          <circle cx={75} cy={32} r={104} fill="none" stroke="#454A4F" strokeWidth="2.4" />
        </g>

        {/* Delicate traditional Bengali gold nose-pin (সোনার নাকফুল) */}
        <g transform={`translate(${185 + handOffset * 0.4}, ${-45 - handOffset * 0.3})`}>
          <circle cx={0} cy={0} r={34} fill="#E0B143" stroke="#5A4012" strokeWidth="3.2" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <circle
              key={a}
              cx={Math.cos((a * Math.PI) / 180) * 20}
              cy={Math.sin((a * Math.PI) / 180) * 20}
              r={7}
              fill="#F7D56C"
              stroke="#6E4E16"
              strokeWidth="1.6"
            />
          ))}
          <circle cx={0} cy={0} r={9} fill="#B8312F" stroke="#5A1A18" strokeWidth="2" />
        </g>

        {/* Ma's gentle hand setting the nose-pin onto the cloth */}
        <g transform={`translate(${245 + handOffset}, ${-25 - handOffset * 0.6})`}>
          <path
            d="M40 30 C120 -20, 250 -45, 420 -35 L420 115 C265 110, 145 105, 55 88 C-10 74, -22 36, 40 30 Z"
            fill="#C29270"
            stroke="#281E17"
            strokeWidth="3.8"
          />
        </g>
      </g>
    </g>
  );
};

/**
 * 4. REGISTRY THUMBPRINT ON LAND DEED MACRO (`S03_06`, `S14_01`)
 * Animates thumb dipping into blue-black ink pad -> pressing onto official Bengali stamp paper ->
 * lifting away to reveal dark thumbprint whorl!
 */
export const ThumbprintDeedMacro: React.FC<{ progress: number; inkThumbWalkMode?: boolean; frame?: number }> = ({
  progress,
  inkThumbWalkMode = false,
  frame = 0,
}) => {
  if (inkThumbWalkMode) {
    // Ma walking home along rural road staring down at the dark blue ink stain on her own right thumb!
    const bob = Math.sin(frame * 0.14) * 10;
    return (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#8D9996" />
        {/* Blurred earthen rural road & grass passing beneath */}
        <g filter="url(#bgDepthBlur)">
          <rect x={0} y={0} width={1920} height={1080} fill="#7B7568" />
          <path d="M-200 180 L2120 180 L2120 920 L-200 920 Z" fill="#9E9380" />
          <path d="M0 0 L1920 0 L1920 220 L0 220 Z" fill="#465A3D" />
          <path d="M0 880 L1920 880 L1920 1080 L0 1080 Z" fill="#43553A" />
        </g>
        {/* Ma's weathered right hand held up in foreground with unmistakable dark blue ink stain on thumb */}
        <g transform={`translate(960, ${610 + bob})`}>
          <path
            d="M-540 520 L-260 110 C-180 15, -90 -45, 20 -35 C120 -25, 195 35, 185 125 C175 210, 95 275, -15 310 L-190 520 Z"
            fill="#BA8E72"
            stroke="#241C17"
            strokeWidth="4.5"
          />
          {/* Extended wrinkled thumb raised in center frame */}
          <path
            d="M-35 -25 C-55 -165, -25 -295, 58 -310 C138 -324, 188 -230, 175 -115 C165 -35, 128 28, 70 55 Z"
            fill="#BA8E72"
            stroke="#241C17"
            strokeWidth="4.5"
          />
          {/* Dark blue-black registry ink stain coating the thumb pad */}
          <ellipse cx={68} cy={-188} rx={64} ry={88} fill="#1E2C5E" fillOpacity="0.88" />
          <ellipse cx={66} cy={-194} rx={44} ry={62} fill="#121C42" fillOpacity="0.72" />
          {[0, 1, 2, 3].map((i) => (
            <ellipse
              key={i}
              cx={66}
              cy={-194}
              rx={14 + i * 11}
              ry={22 + i * 15}
              fill="none"
              stroke="#3B4E8A"
              strokeOpacity="0.52"
              strokeWidth="2.4"
            />
          ))}
        </g>
      </g>
    );
  }

  // Animated stamping sequence: 0..0.35 approach -> 0.35..0.62 press -> 0.62..1.0 lift leaving thumbprint
  const thumbX = interpolate(progress, [0, 0.35, 0.62, 1], [1360, 960, 960, 1280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const thumbY = interpolate(progress, [0, 0.35, 0.62, 1], [690, 625, 625, 760], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stamped = progress >= 0.42;

  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#4D3725" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#woodGrainTex)" />

      {/* Open blue-black metal stamp ink pad on top-left */}
      <g transform="translate(320, 260)">
        <rect x={-125} y={-80} width={250} height={160} rx={16} fill="#252B34" stroke="#11151A" strokeWidth="4" />
        <rect x={-105} y={-62} width={210} height={124} rx={10} fill="#1A2652" />
      </g>

      {/* Official green-bordered Bengali Land Deed Stamp Paper (দলিল) */}
      <g transform="translate(960, 540)">
        <rect x={-460} y={-410} width={920} height={820} rx={6} fill="#EFE8D4" stroke="#352E24" strokeWidth="4.5" />
        <rect x={-420} y={-370} width={840} height={115} fill="#5B785A" stroke="#2D422C" strokeWidth="3" />
        <text x={0} y={-298} textAnchor="middle" fill="#F6F1E2" fontSize={40} fontWeight={700} fontFamily="Noto Sans Bengali, sans-serif">
          বসতভিটা বণ্টন দলিল
        </text>
        {/* Handwritten Bengali deed lines */}
        {[-195, -135, -75, -15, 45].map((ly, i) => (
          <line key={ly} x1={-370} y1={ly} x2={i === 4 ? 140 : 370} y2={ly} stroke="#5E5242" strokeWidth="4.5" strokeLinecap="round" />
        ))}

        {/* Signature / Thumbprint box */}
        <rect x={-130} y={125} width={260} height={195} rx={8} fill="#E6DEC8" stroke="#4D4438" strokeWidth="3" strokeDasharray="8 6" />
        <text x={0} y={358} textAnchor="middle" fill="#3C342B" fontSize={26} fontFamily="Noto Sans Bengali, sans-serif">
          দাতার স্বাক্ষর / টিপসই
        </text>

        {/* Crisp dark blue-black thumbprint left behind on deed */}
        {stamped && (
          <g transform="translate(0, 220)">
            <ellipse cx={0} cy={0} rx={48} ry={66} fill="#1D2C5E" fillOpacity="0.9" />
            {[0, 1, 2, 3].map((i) => (
              <ellipse
                key={i}
                cx={0}
                cy={0}
                rx={10 + i * 10}
                ry={15 + i * 13}
                fill="none"
                stroke="#EAE3CE"
                strokeOpacity="0.34"
                strokeWidth="2.4"
              />
            ))}
          </g>
        )}
      </g>

      {/* Elderly Ma's right hand & thumb pressing down onto deed box */}
      <g transform={`translate(${thumbX}, ${thumbY})`}>
        <path
          d="M-36 120 C-52 35, -48 -35, 0 -52 C48 -68, 86 -20, 96 42 L265 185 L220 345 L10 215 Z"
          fill="#BA8E72"
          stroke="#221C18"
          strokeWidth="4"
        />
        <ellipse cx={6} cy={-18} rx={36} ry={46} fill="#1D2C5E" fillOpacity="0.72" />
      </g>
    </g>
  );
};

/**
 * 5. FOUR POSSESSIONS MONTAGE (`S04_01`)
 * Cycles cleanly through elderly Ma's 4 possessions on her verandah corner bamboo chouki & cement floor:
 * (0) Dented tin plate -> (1) Aluminum mug -> (2) Rusty Horlicks jar -> (3) Knotted cotton bundle!
 */
export const FourPossessionsMontage: React.FC<{ progress: number }> = ({ progress }) => {
  const focusIdx = Math.min(3, Math.floor(progress * 4));
  const spots = [
    { x: 460, label: "পুরান টিনের থালা" },
    { x: 785, label: "অ্যালুমিনিয়ামের মগ" },
    { x: 1125, label: "মরচা ধরা হরলিকসের কৌটা" },
    { x: 1470, label: "কাপড়ের পুটলি" },
  ];
  return (
    <g>
      {/* Cement verandah floor & bamboo chouki edge */}
      <rect x={0} y={0} width={1920} height={440} fill="#B2ACA0" />
      <rect x={0} y={0} width={1920} height={440} fill="url(#plasterTex)" />
      <rect x={0} y={440} width={1920} height={640} fill="#88857D" />
      <rect x={0} y={440} width={1920} height={640} fill="url(#earthCourtyardTex)" opacity={0.35} />
      {/* Bamboo chouki edge above */}
      <rect x={160} y={245} width={1600} height={155} rx={6} fill="#A68B64" stroke="#2A2016" strokeWidth="4" />
      <rect x={160} y={245} width={1600} height={155} fill="url(#bambooWeaveTex)" opacity={0.7} />

      {/* Warm spotlight shifting cleanly to the narrated possession */}
      <circle
        cx={spots[focusIdx].x}
        cy={685}
        r={285}
        fill="#FFE6AE"
        fillOpacity="0.28"
        filter="url(#lampGlowBlur)"
      />

      {/* The 4 Hero Props rendered at rich close-up Tier-A scale */}
      <g opacity={focusIdx === 0 ? 1 : 0.65} transform={focusIdx === 0 ? "translate(460, 710) scale(1.12)" : "translate(460, 710)"}>
        <DentedTinPlate x={0} y={0} scale={1.95} />
      </g>
      <g opacity={focusIdx === 1 ? 1 : 0.65} transform={focusIdx === 1 ? "translate(785, 695) scale(1.12)" : "translate(785, 695)"}>
        <AluminumMug x={0} y={0} scale={2.15} />
      </g>
      <g opacity={focusIdx === 2 ? 1 : 0.65} transform={focusIdx === 2 ? "translate(1125, 685) scale(1.12)" : "translate(1125, 685)"}>
        <HorlicksJar x={0} y={0} scale={2.05} />
      </g>
      <g opacity={focusIdx === 3 ? 1 : 0.65} transform={focusIdx === 3 ? "translate(1470, 685) scale(1.12)" : "translate(1470, 685)"}>
        <ClothBundle x={0} y={0} scale={1.85} fuller={false} />
      </g>
    </g>
  );
};

/**
 * 6. WRIST GRAB & CHEWED FISH-BONES PLATE INSERT (`S05_03`, `S05_04`)
 * Mode "wrist_grab": Rasel's hand reaches for fish bhuna piece -> Runa's hand snaps over his wrist!
 * Mode "fish_bones": Ladle pours chewed fish-head bones & thin pot-rinse water onto Ma's dented tin plate!
 */
export const WristGrabAndFishPlateInsert: React.FC<{
  mode: "wrist_grab" | "fish_bones";
  progress: number;
  frame: number;
}> = ({ mode, progress, frame }) => {
  if (mode === "wrist_grab") {
    const grabP = interpolate(progress, [0.22, 0.55], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#6F4C30" />
        <rect x={0} y={0} width={1920} height={1080} fill="url(#woodGrainTex)" />
        <circle cx={960} cy={520} r={580} fill="#FFCB70" fillOpacity="0.28" filter="url(#lampGlowBlur)" />

        {/* Steaming white plate with golden-red Pangash fish bhuna pieces */}
        <g transform="translate(960, 565)">
          <ellipse cx={0} cy={0} rx={360} ry={225} fill="#ECE9E0" stroke="#36322C" strokeWidth="5" />
          <ellipse cx={0} cy={0} rx={290} ry={170} fill="#DFD9CC" />
          {/* Rich orange-red curry pool */}
          <ellipse cx={0} cy={12} rx={235} ry={125} fill="#B84B24" fillOpacity="0.88" />
          {/* 4 distinct meaty fish steak pieces */}
          {[
            { x: -110, y: -20, r: -14 },
            { x: 55, y: -40, r: 10 },
            { x: -45, y: 55, r: 6 },
            { x: 118, y: 40, r: -18 },
          ].map((f, i) => (
            <g key={i} transform={`translate(${f.x}, ${f.y}) rotate(${f.r})`}>
              <ellipse cx={0} cy={0} rx={68} ry={38} fill="#D68E4E" stroke="#4D2612" strokeWidth="3.5" />
              <ellipse cx={0} cy={0} rx={34} ry={16} fill="#F2DEC0" stroke="#7A4422" strokeWidth="2" />
            </g>
          ))}
        </g>

        {/* Rasel's right forearm & hand reaching from bottom-left toward a fish piece */}
        <g transform={`translate(${420 + (1 - grabP) * 165}, ${820 - (1 - grabP) * 120})`}>
          <path
            d="M-380 340 L-120 45 C-30 -25, 95 -85, 220 -115 C258 -124, 272 -92, 232 -76 L150 -35 C200 -45, 265 -42, 275 -16 C282 6, 238 22, 165 26 C115 34, 48 65, -20 120 L-220 380 Z"
            fill="#BE9275"
            stroke="#241C17"
            strokeWidth="4.2"
          />
        </g>

        {/* Runa's maroon-sleeved arm & hand snapping firmly onto Rasel's wrist from right! */}
        <g transform={`translate(${1240 - grabP * 545}, ${420 + grabP * 225})`}>
          <path
            d="M680 -120 L215 -10 L225 135 L680 90 Z"
            fill={HERO_COLORS.runaSari}
            stroke="#241518"
            strokeWidth="4.5"
          />
          <path d="M220 -10 L230 135" stroke="#C29B58" strokeWidth="14" />
          {/* Runa's fingers gripping Rasel's wrist tightly */}
          <path
            d="M220 5 C140 -12, 42 -22, -25 10 C-68 32, -74 96, -24 128 C38 164, 145 148, 228 128 Z"
            fill="#C79B7E"
            stroke="#241C17"
            strokeWidth="4.2"
          />
          <path d="M25 22 Q-20 45 10 85 M68 25 Q26 52 54 96 M112 30 Q74 58 98 102" stroke="#7A5440" strokeWidth="3.2" fill="none" />
        </g>
      </g>
    );
  }

  // Mode "fish_bones": pouring thin watery broth & chewed fish-head bones onto Ma's dented tin plate
  const pourSplash = Math.sin(frame * 0.45) * 8;
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#363C44" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#earthCourtyardTex)" opacity={0.45} />

      {/* Ma's battered dented tin plate with plain white rice & chewed fish-head bones */}
      <g transform="translate(960, 725)">
        <ellipse cx={0} cy={0} rx={440} ry={215} fill="#A9B0B6" stroke="#22262B" strokeWidth="5.5" />
        <ellipse cx={0} cy={0} rx={365} ry={165} fill="#949BA1" stroke="#5E656B" strokeWidth="3" />
        {/* Plain dry white rice mound left */}
        <path d="M-280 25 Q-140 -115 20 20 Q-120 95 -280 25 Z" fill="#EFECE3" stroke="#7A766C" strokeWidth="2.5" />
        {/* Thin watery pot-rinse broth pool */}
        <ellipse cx={125} cy={22} rx={175} ry={78} fill="#B88D56" fillOpacity="0.62" />
        {/* Chewed fish-head bones */}
        <g transform="translate(135, 18)">
          <path d="M-78 -14 Q-12 -52 68 -18 L88 18 Q10 48 -68 18 Z" fill="#C6B599" stroke="#3E3224" strokeWidth="3.2" />
          <line x1={-48} y1={-4} x2={42} y2={8} stroke="#6E5A42" strokeWidth="3.5" />
          <line x1={-15} y1={-28} x2={-4} y2={26} stroke="#6E5A42" strokeWidth="3" />
          <line x1={18} y1={-24} x2={26} y2={24} stroke="#6E5A42" strokeWidth="3" />
        </g>
      </g>

      {/* Tilted aluminum cooking pot rim pouring thin stream from upper-right */}
      <g transform="translate(1360, 260) rotate(-32)">
        <ellipse cx={0} cy={0} rx={190} ry={95} fill="#889198" stroke="#202428" strokeWidth="4.5" />
        <path d="M-190 0 L-160 175 C-90 225, 90 225, 160 175 L190 0 Z" fill="#727A82" stroke="#202428" strokeWidth="4.5" />
      </g>
      {/* Animated thin broth pour stream */}
      <path
        d={`M1225 365 Q${1145 + pourSplash} 525 1095 725`}
        stroke="#C49A5E"
        strokeOpacity="0.72"
        strokeWidth="22"
        fill="none"
        strokeLinecap="round"
      />
    </g>
  );
};

/**
 * 7. BATASHA SWEET FROM SARI ANCHAL KNOT (`S06_01`) — Upgraded tactile fingers & cotton knot folds!
 */
export const BatashaAnchalInsert: React.FC<{ progress: number }> = ({ progress }) => {
  const openP = interpolate(progress, [0.15, 0.75], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      {/* Warm blurred verandah plaster & courtyard backdrop */}
      <rect x={0} y={0} width={1920} height={1080} fill="#9C9586" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#plasterTex)" opacity={0.55} />
      <circle cx={960} cy={560} r={490} fill="#FFF2D6" fillOpacity="0.28" filter="url(#lampGlowBlur)" />

      {/* Ma's soft pleated white cotton sari lap & anchal knot opening */}
      <g transform="translate(960, 595)">
        <path
          d="M-660 480 C-540 120, -340 -140, -25 -155 C280 -160, 520 95, 680 480 Z"
          fill={HERO_COLORS.maSariBase}
          stroke="#2A2622"
          strokeWidth="4.2"
        />
        <path d="M-580 450 Q-160 -70 460 360" stroke={HERO_COLORS.maSariBorder} strokeWidth="16" fill="none" />
        <path d="M-420 420 Q-40 165 360 390" stroke="#9B9488" strokeWidth="4" fill="none" />

        {/* Left & Right wrinkled elderly hands parting the knotted cotton fold */}
        <path
          d={`M${-540 + openP * 20} 260 C-360 155, -245 75, ${-145 - openP * 45} 35 C${-95 - openP * 35} 18, ${-85 - openP * 25} 72, ${-130 - openP * 25} 102 C-215 155, -310 235, -430 340 Z`}
          fill="#BA8E72"
          stroke="#261D17"
          strokeWidth="4"
        />
        <path
          d={`M${540 - openP * 20} 260 C360 155, 245 75, ${145 + openP * 45} 35 C${95 + openP * 35} 18, ${85 + openP * 25} 72, ${130 + openP * 25} 102 C215 155, 310 235, 430 340 Z`}
          fill="#BA8E72"
          stroke="#261D17"
          strokeWidth="4"
        />

        {/* Soft open cloth pocket cradling two crisp white Bengali batasha sweets */}
        <ellipse cx={0} cy={125} rx={175 + openP * 55} ry={115 + openP * 22} fill="#CFC8BA" stroke="#4D473E" strokeWidth="3.5" />
        <g transform={`translate(-38, ${118 - openP * 12}) scale(${0.82 + openP * 0.24})`}>
          <ellipse cx={0} cy={0} rx={78} ry={52} fill="#FAF6EC" stroke="#7A7265" strokeWidth="3.5" />
          <ellipse cx={-10} cy={-8} rx={48} ry={24} fill="#FFFFFF" opacity={0.85} />
          <circle cx={24} cy={12} r={6} fill="#E4DCCB" />
        </g>
        <g transform={`translate(56, ${146 - openP * 8}) scale(${0.76 + openP * 0.22})`}>
          <ellipse cx={0} cy={0} rx={72} ry={48} fill="#F5F0E4" stroke="#7A7265" strokeWidth="3.2" />
          <ellipse cx={-8} cy={-8} rx={42} ry={20} fill="#FFFFFF" opacity={0.8} />
        </g>
      </g>
    </g>
  );
};

/**
 * 8. MONEY FOLDED INTO RUSTY HORLICKS JAR (`S07_01` — NO GOLDSMITH RECEIPT SPOILER!)
 */
export const MoneyFoldIntoJarInsert: React.FC<{ progress: number }> = ({ progress }) => {
  const dropY = interpolate(progress, [0.15, 0.72], [-220, 20], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#9C8768" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#bambooWeaveTex)" opacity={0.65} />
      <circle cx={960} cy={520} r={500} fill="#FFE2A8" fillOpacity="0.22" filter="url(#lampGlowBlur)" />

      {/* Open rusty Horlicks glass jar centered */}
      <g transform="translate(960, 650)">
        <ellipse cx={0} cy={195} rx={215} ry={46} fill="#2A2218" fillOpacity="0.35" />
        <rect x={-165} y={-210} width={330} height={385} rx={36} fill="#D5D2C6" fillOpacity="0.72" stroke="#36322C" strokeWidth="5" />
        {/* Already-saved folded 20/50/100 taka notes visible inside glass */}
        <rect x={-130} y={10} width={165} height={82} rx={6} fill="#7CA382" stroke="#2D4A32" strokeWidth="2.8" transform="rotate(-8, -45, 50)" />
        <rect x={-45} y={45} width={168} height={82} rx={6} fill="#C98A7E" stroke="#5A2F28" strokeWidth="2.8" transform="rotate(6, 35, 85)" />
        <rect x={-110} y={88} width={195} height={72} rx={6} fill="#88A4B8" stroke="#2A4052" strokeWidth="2.8" />
        {/* Faded vintage Horlicks paper label */}
        <rect x={-155} y={-55} width={310} height={115} fill="#C6A975" fillOpacity="0.88" stroke="#544226" strokeWidth="3" />
        <text x={0} y={12} textAnchor="middle" fill="#3D2B14" fontSize={44} fontWeight={700} fontFamily="Georgia, serif">
          HORLICKS
        </text>
        {/* Open rim & rusty metal lid resting right */}
        <ellipse cx={0} cy={-210} rx={138} ry={34} fill="#52483C" stroke="#26201A" strokeWidth="4.5" />
        <g transform="translate(360, 125)">
          <ellipse cx={0} cy={0} rx={130} ry={42} fill="#8B5A3C" stroke="#362014" strokeWidth="4" />
          <ellipse cx={-28} cy={-4} rx={45} ry={16} fill="#A86E48" opacity={0.65} />
        </g>

        {/* Animated folded 50-taka note tucked in by Ma's wrinkled fingers */}
        <g transform={`translate(0, ${-185 + dropY})`}>
          <rect x={-78} y={-44} width={156} height={88} rx={6} fill="#C98A7E" stroke="#5A2F28" strokeWidth="3.2" />
          <text x={0} y={14} textAnchor="middle" fill="#4A211A" fontSize={36} fontWeight={700} fontFamily="Noto Sans Bengali, sans-serif">
            ৫০
          </text>
          <path
            d="M45 -45 C95 -115, 195 -155, 340 -175 L350 -55 C220 -45, 130 -25, 55 12 Z"
            fill="#BA8E72"
            stroke="#241C17"
            strokeWidth="3.8"
          />
        </g>
      </g>
    </g>
  );
};

/**
 * 9. RASEL'S HOLLOW OFFICE DESK ON DEC 31 (`S09_07` 15:34–15:48!)
 */
export const OfficeDeskHollowSet: React.FC<{ frame: number; children?: React.ReactNode }> = ({ frame, children }) => {
  const fanAngle = (frame * 14) % 360;
  return (
    <g>
      {/* Muted Bangladeshi government/clerk office interior */}
      <rect x={0} y={0} width={1920} height={820} fill="#ABAFA8" />
      <rect x={0} y={0} width={1920} height={820} fill="url(#plasterTex)" opacity={0.65} />
      <rect x={0} y={820} width={1920} height={260} fill="#7B7E79" />

      {/* Tall steel file cabinet & ledgers left */}
      <g transform="translate(120, 210)">
        <rect x={0} y={0} width={340} height={610} fill="#5C686E" stroke="#242C30" strokeWidth="4" />
        {[20, 170, 320, 470].map((y, r) => (
          <g key={y}>
            <rect x={22} y={y} width={296} height={130} fill="#465056" />
            {[34, 118, 205].map((fx, c) => (
              <rect key={fx} x={fx} y={y + 26} width={74} height={104} fill={(r + c) % 2 === 0 ? "#8E7A5B" : "#5F7866"} stroke="#24201B" strokeWidth="2" />
            ))}
          </g>
        ))}
      </g>

      {/* Barred office window showing foggy Dec 31 sky right */}
      <g transform="translate(1360, 155)">
        <rect x={0} y={0} width={430} height={360} fill="#B8C5CE" stroke="#362C22" strokeWidth="6" />
        {[108, 216, 324].map((bx) => (
          <line key={bx} x1={bx} y1={0} x2={bx} y2={360} stroke="#1D2328" strokeWidth="6" />
        ))}
        <line x1={0} y1={180} x2={430} y2={180} stroke="#1D2328" strokeWidth="6" />
      </g>

      {/* Slow overhead ceiling fan */}
      <g transform="translate(960, 88)">
        <line x1={0} y1={-88} x2={0} y2={0} stroke="#2E3236" strokeWidth="6" />
        <g transform={`scale(1, 0.25) rotate(${fanAngle})`}>
          <rect x={-240} y={-14} width={480} height={28} rx={10} fill="#D5D2C8" stroke="#34383C" strokeWidth="3" />
          <rect x={-14} y={-240} width={28} height={480} rx={10} fill="#D5D2C8" stroke="#34383C" strokeWidth="3" />
        </g>
        <circle cx={0} cy={0} r={22} fill="#E4E1D6" stroke="#34383C" strokeWidth="3" />
      </g>

      {/* Seated Rasel behind office desk */}
      {children}

      {/* Heavy wooden office desk foreground + stacked ledgers + Dec 31 desk calendar + cold tea cup */}
      <polygon points="360,720 1560,720 1650,900 270,900" fill="#6D4E35" stroke="#22170F" strokeWidth="4" />
      <polygon points="360,720 1560,720 1650,900 270,900" fill="url(#woodGrainTex)" />
      <rect x={270} y={900} width={1380} height={180} fill="#4A3422" stroke="#1E140C" strokeWidth="4" />
      {/* Stacked account ledger books left */}
      <rect x={420} y={665} width={210} height={58} rx={4} fill="#7A3232" stroke="#261212" strokeWidth="3" />
      <rect x={440} y={625} width={190} height={44} rx={4} fill="#3E5C4A" stroke="#16241B" strokeWidth="3" />
      {/* Desk calendar showing 31 December */}
      <g transform="translate(1310, 665)">
        <polygon points="-70,65 70,65 55,-45 -55,-45" fill="#F2ECE0" stroke="#2E2A24" strokeWidth="3" />
        <rect x={-55} y={-45} width={110} height={26} fill="#942C2E" />
        <text x={0} y={36} textAnchor="middle" fill="#942C2E" fontSize={44} fontWeight={700} fontFamily="Noto Sans Bengali, sans-serif">
          ৩১
        </text>
      </g>
      {/* Untouched porcelain tea cup */}
      <g transform="translate(1135, 760)">
        <ellipse cx={0} cy={22} rx={42} ry={12} fill="#DEDAD0" stroke="#3A3630" strokeWidth="2.5" />
        <path d="M-26 -24 L26 -24 L18 18 L-18 18 Z" fill="#EFECE4" stroke="#3A3630" strokeWidth="2.5" />
      </g>
    </g>
  );
};

/**
 * 10. WRISTWATCH 12:30 AM JAN 1 + WARM ROTI PARCEL MACRO (`S10_01`)
 */
export const WristwatchAndRotiParcelInsert: React.FC<{ frame: number }> = ({ frame }) => {
  const secAngle = ((frame * 6) % 360) - 90;
  const steamLift = (frame * 1.4) % 90;
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#0F1824" />
      <circle cx={680} cy={540} r={420} fill="#FFE9A8" fillOpacity="0.16" filter="url(#lampGlowBlur)" />

      {/* LEFT: Rasel's wristwatch glowing faintly at 12:30 AM, date window showing "1" (Jan 1!) */}
      <g transform="translate(650, 540)">
        {/* Leather strap */}
        <rect x={-82} y={-440} width={164} height={880} rx={22} fill="#342419" stroke="#140D08" strokeWidth="5" />
        {/* Steel watch bezel */}
        <circle cx={0} cy={0} r={225} fill="#B8C0C6" stroke="#1C2228" strokeWidth="6" />
        <circle cx={0} cy={0} r={195} fill="#EFECE2" stroke="#363B40" strokeWidth="4" />
        {/* Hour tick marks */}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => (
          <line
            key={a}
            x1={Math.cos((a * Math.PI) / 180) * 160}
            y1={Math.sin((a * Math.PI) / 180) * 160}
            x2={Math.cos((a * Math.PI) / 180) * 182}
            y2={Math.sin((a * Math.PI) / 180) * 182}
            stroke="#22262A"
            strokeWidth={a % 90 === 0 ? "6" : "3"}
          />
        ))}
        {/* Date window showing "১" (1st January) */}
        <rect x={76} y={-24} width={54} height={48} rx={5} fill="#FFFFFF" stroke="#22262A" strokeWidth="3" />
        <text x={103} y={13} textAnchor="middle" fill="#A62B2D" fontSize={34} fontWeight={700} fontFamily="Noto Sans Bengali, sans-serif">
          ১
        </text>
        {/* Hands set to 12:30 */}
        <line x1={0} y1={0} x2={16} y2={-112} stroke="#1B1F24" strokeWidth="10" strokeLinecap="round" />
        <line x1={0} y1={0} x2={0} y2={148} stroke="#1B1F24" strokeWidth="7" strokeLinecap="round" />
        <line
          x1={0}
          y1={0}
          x2={Math.cos((secAngle * Math.PI) / 180) * 162}
          y2={Math.sin((secAngle * Math.PI) / 180) * 162}
          stroke="#A62B2D"
          strokeWidth="3"
        />
        <circle cx={0} cy={0} r={12} fill="#1B1F24" />
      </g>

      {/* RIGHT: Printed Bengali newspaper parcel wrapping 2 warm browned rotis peeking out + gentle steam */}
      <g transform="translate(1355, 580) rotate(-6)">
        <path
          d="M-255 -155 L255 -165 L285 165 L-235 185 Z"
          fill="#CBBFA6"
          stroke="#362D22"
          strokeWidth="5"
        />
        {/* Authentic Bengali newspaper masthead & printed columns (fixes #121 blank brown parcel!) */}
        <text x={-195} y={-110} fill="#3A342B" fontSize={32} fontWeight={800} fontFamily="Noto Serif Bengali, serif" opacity={0.78}>
          দৈনিক সংবাদ • পহেলা জানুয়ারি
        </text>
        <line x1={-205} y1={-92} x2={215} y2={-96} stroke="#3A342B" strokeWidth="3.5" opacity={0.68} />
        {[-62, -36, -10, 44, 72, 100, 128].map((ly) => (
          <g key={ly} opacity={0.42}>
            <line x1={-200} y1={ly} x2={-18} y2={ly - 2} stroke="#443D33" strokeWidth="5" />
            <line x1={28} y1={ly - 2} x2={215} y2={ly - 4} stroke="#443D33" strokeWidth="5" />
          </g>
        ))}
        {/* Folded corner opening slightly to reveal 2 freshly toasted warm rotis inside */}
        <path d="M95 -162 L255 -165 L268 -28 Q165 -64 95 -162 Z" fill="#B5A68A" stroke="#362D22" strokeWidth="3.5" />
        <ellipse cx={168} cy={-112} rx={72} ry={34} fill="#D8B37C" stroke="#5A3C1E" strokeWidth="3" transform="rotate(14, 168, -112)" />
        <ellipse cx={175} cy={-96} rx={68} ry={30} fill="#E2C08A" stroke="#5A3C1E" strokeWidth="2.8" transform="rotate(10, 175, -96)" />
        <circle cx={155} cy={-100} r={7} fill="#7B4B22" opacity={0.58} />
        <circle cx={194} cy={-90} r={6} fill="#7B4B22" opacity={0.52} />
        {/* Jute twine tying the hot roti parcel */}
        <line x1={-250} y1={14} x2={272} y2={-2} stroke="#7A5634" strokeWidth="7.5" />
        <line x1={10} y1={-160} x2={24} y2={175} stroke="#7A5634" strokeWidth="7.5" />
        {/* Warm translucent steam wisps rising from parcel */}
        <g opacity={0.42} filter="url(#softMistBlur)">
          <path d={`M90 ${-160 - steamLift} Q120 ${-225 - steamLift} 80 ${-280 - steamLift}`} stroke="#F4EFE4" strokeWidth="14" fill="none" />
          <path d={`M175 ${-170 - ((steamLift + 45) % 90)} Q205 ${-230 - ((steamLift + 45) % 90)} 165 ${-290 - ((steamLift + 45) % 90)}`} stroke="#F4EFE4" strokeWidth="12" fill="none" />
        </g>
      </g>
    </g>
  );
};

/**
 * 11. EMPTY BAMBOO CHOUKI & KAMAL'S PADLOCKED DOOR CUTAWAYS (`S10_02`)
 */
export const EmptyChoukiAndPadlockCut: React.FC<{ mode: "empty_chouki" | "padlock"; frame: number }> = ({ mode, frame }) => {
  const torchSway = Math.sin(frame * 0.08) * 65;
  if (mode === "padlock") {
    return (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#2A1D15" />
        <rect x={0} y={0} width={1920} height={1080} fill="url(#woodGrainTex)" />
        {/* Door seam & heavy iron hasp */}
        <line x1={960} y1={0} x2={960} y2={1080} stroke="#120C08" strokeWidth="14" />
        <rect x={720} y={420} width={480} height={68} rx={8} fill="#3A4046" stroke="#14181C" strokeWidth="5" />
        {/* Heavy brass/iron padlock hanging shut */}
        <g transform="translate(960, 560)">
          <path d="M-76 -115 C-76 -215, 76 -215, 76 -115 L76 -35 L42 -35 L42 -112 C42 -165, -42 -165, -42 -112 L-42 -35 L-76 -35 Z" fill="#7D868E" stroke="#181C20" strokeWidth="5" />
          <rect x={-118} y={-40} width={236} height={240} rx={22} fill="#8C6B3C" stroke="#22190D" strokeWidth="6" />
          <circle cx={0} cy={75} r={22} fill="#1C1610" />
          <rect x={-9} y={82} width={18} height={52} rx={4} fill="#1C1610" />
        </g>
        {/* Torchlight circular spotlight */}
        <circle cx={960 + torchSway} cy={560} r={420} fill="#FFF2BC" fillOpacity="0.22" filter="url(#lampGlowBlur)" />
      </g>
    );
  }

  // Torch sweeping onto completely empty bamboo chouki on Rasel's cold winter verandah
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#141C24" />
      <rect x={0} y={0} width={1920} height={660} fill="#2A333C" />
      <rect x={0} y={660} width={1920} height={420} fill="#1C232B" />
      {/* Empty bare bamboo chouki with lonely dented plate left behind */}
      <g transform="translate(960, 740)">
        <rect x={-520} y={-75} width={1040} height={85} rx={6} fill="#7C664A" stroke="#18140F" strokeWidth="5" />
        <rect x={-520} y={-75} width={1040} height={85} fill="url(#bambooWeaveTex)" opacity={0.65} />
        <rect x={-480} y={10} width={44} height={155} fill="#54422D" stroke="#18140F" strokeWidth="4" />
        <rect x={436} y={10} width={44} height={155} fill="#54422D" stroke="#18140F" strokeWidth="4" />
        <DentedTinPlate x={-260} y={150} scale={1.35} />
        <AluminumMug x={-85} y={145} scale={1.35} />
      </g>
      {/* Sweeping warm flashlight pool */}
      <circle cx={960 + torchSway * 2.2} cy={690} r={460} fill="#FFF0B8" fillOpacity="0.26" filter="url(#lampGlowBlur)" />
    </g>
  );
};

/**
 * 12. ANIMATED HORLICKS JAR SPILL PHYSICS (`S11_03`)
 * Real frame-driven gravity drop -> bounce -> lid popping off -> empty inhaler, notes & coins rolling out!
 */
export const AnimatedJarSpillPhysics: React.FC<{ progress: number }> = ({ progress }) => {
  // Drop & bounce 0..0.28 -> lid pops & contents spill clearly 0.28..0.84 -> settle 0.84..1.0
  // v6: Low-key damp winter courtyard earth + clear separated readable silhouette for jar, inhaler, notes, coins!
  const dropY = interpolate(progress, [0, 0.22, 0.29, 0.36], [-320, 0, -44, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const jarRot = interpolate(progress, [0, 0.22, 0.40], [10, 74, 86], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const spillP = interpolate(progress, [0.24, 0.82], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const dustOp = interpolate(progress, [0.20, 0.30, 0.56], [0, 0.48, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <g>
      <defs>
        <radialGradient id="spillDawnPool" cx="52%" cy="54%" r="54%">
          <stop offset="0%" stopColor="#857E72" stopOpacity={0.78} />
          <stop offset="65%" stopColor="#46433E" stopOpacity={0.94} />
          <stop offset="100%" stopColor="#26282C" stopOpacity={1} />
        </radialGradient>
      </defs>
      <rect x={0} y={0} width={1920} height={1080} fill="url(#spillDawnPool)" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#earthCourtyardTex)" opacity={0.55} />

      {/* Impact dust cloud */}
      {dustOp > 0.01 && (
        <ellipse cx={640} cy={640} rx={360 * (0.6 + spillP * 0.6)} ry={110} fill="#B8B2A4" opacity={dustOp} filter="url(#softMistBlur)" />
      )}

      {/* Ground contact shadows under every object so nothing floats! */}
      <ellipse cx={580 - spillP * 90} cy={670} rx={165} ry={44} fill="#141311" fillOpacity="0.42" />

      {/* Tumbling rusty Horlicks jar (left-center) */}
      <g transform={`translate(${580 - spillP * 90}, ${590 + dropY}) rotate(${jarRot})`}>
        <HorlicksJar x={0} y={0} scale={2.55} />
      </g>

      {/* Popped rusty metal lid spinning away top-right */}
      <g transform={`translate(${810 + spillP * 380}, ${430 - spillP * 130}) rotate(${spillP * 220})`}>
        <ellipse cx={6} cy={14} rx={86} ry={34} fill="#141311" fillOpacity="0.34" />
        <ellipse cx={0} cy={0} rx={84} ry={34} fill="#8C5B3C" stroke="#2C1B10" strokeWidth="4" />
        <ellipse cx={-16} cy={-4} rx={36} ry={12} fill="#B57A50" opacity={0.48} />
      </g>

      {/* Spilled empty blue inhaler sliding cleanly into clear foreground center-right */}
      {spillP > 0.02 && (
        <g transform={`translate(${760 + spillP * 355}, ${625 + spillP * 115}) rotate(${-12 + spillP * 48})`}>
          <ellipse cx={8} cy={42} rx={95} ry={28} fill="#141311" fillOpacity="0.38" />
          <AsthmaInhaler x={0} y={0} scale={2.45} mode="empty" />
        </g>
      )}

      {/* Unfolded damp polythene packet of 50 & 100 taka notes tumbling clearly upper-right */}
      {spillP > 0.05 && (
        <g transform={`translate(${760 + spillP * 515}, ${545 - spillP * 95}) rotate(${spillP * 20})`}>
          <ellipse cx={0} cy={55} rx={145} ry={36} fill="#141311" fillOpacity="0.32" />
          <path d="M-135 -75 L155 -65 L138 82 L-145 72 Z" fill="#DDE2E4" fillOpacity="0.46" stroke="#58646C" strokeWidth="3" />
          <rect x={-96} y={-44} width={168} height={82} rx={6} fill="#C98A7E" stroke="#4D2620" strokeWidth="3.2" transform="rotate(-7)" />
          <text x={-14} y={6} textAnchor="middle" fill="#421C16" fontSize={32} fontWeight={700} fontFamily="Noto Sans Bengali, sans-serif" transform="rotate(-7)">
            ৫০ টাকা
          </text>
          <rect x={-68} y={-18} width={168} height={82} rx={6} fill="#7CA382" stroke="#233D28" strokeWidth="3.2" transform="rotate(9)" />
          <text x={18} y={32} textAnchor="middle" fill="#19311D" fontSize={32} fontWeight={700} fontFamily="Noto Sans Bengali, sans-serif" transform="rotate(9)">
            ২০ টাকা
          </text>
        </g>
      )}

      {/* Gleaming rolling silver taka coins */}
      {spillP > 0.05 &&
        [
          { dx: 195, dy: -165, r: 26 },
          { dx: 295, dy: 215, r: 24 },
          { dx: 640, dy: 155, r: 22 },
          { dx: 510, dy: -185, r: 25 },
        ].map((c, i) => (
          <g key={i} transform={`translate(${740 + spillP * c.dx}, ${585 + spillP * c.dy})`}>
            <circle cx={4} cy={6} r={c.r} fill="#141311" fillOpacity="0.34" />
            <circle cx={0} cy={0} r={c.r} fill="#C7CDD2" stroke="#464D54" strokeWidth="3.2" />
            <circle cx={0} cy={0} r={c.r * 0.68} fill="none" stroke="#858E96" strokeWidth="1.8" />
          </g>
        ))}
    </g>
  );
};

/**
 * 13. GOLDSMITH RECEIPT, BROKEN SILVER EARRING & 2400 TAKA NOTES (`S11_05`)
 * v6: Regraded to atmospheric low-key dawn earth (NO luma=175 flashbang!) + gleaming broken silver earring!
 */
export const GoldsmithReceiptEarringInsert: React.FC<{ progress: number }> = ({ progress }) => {
  const revealReceipt = interpolate(progress, [0.15, 0.55], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      <defs>
        <radialGradient id="receiptEarthGrad" cx="50%" cy="52%" r="58%">
          <stop offset="0%" stopColor="#6D665A" />
          <stop offset="70%" stopColor="#45413A" />
          <stop offset="100%" stopColor="#262523" />
        </radialGradient>
      </defs>
      <rect x={0} y={0} width={1920} height={1080} fill="url(#receiptEarthGrad)" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#earthCourtyardTex)" opacity={0.52} />

      {/* Open damp polythene wrap */}
      <path d="M290 220 L1640 190 L1690 885 L240 865 Z" fill="#D4D8D8" fillOpacity="0.28" stroke="#6E7880" strokeWidth="3.2" />

      {/* Stack of crumpled 20 & 50 taka notes left */}
      <g transform="translate(595, 530)">
        {[
          { y: 40, rot: -10, col: "#7CA382", val: "২০" },
          { y: 12, rot: 7, col: "#C98A7E", val: "৫০" },
          { y: -16, rot: -4, col: "#88A4B8", val: "১০০" },
          { y: -44, rot: 3, col: "#C98A7E", val: "৫০" },
        ].map((n, i) => (
          <g key={i} transform={`translate(0, ${n.y}) rotate(${n.rot})`}>
            <rect x={-195} y={-88} width={390} height={176} rx={10} fill={n.col} stroke="#2E2A24" strokeWidth="3.8" />
            <text x={0} y={18} textAnchor="middle" fill="#2A1E1A" fontSize={54} fontWeight={700} fontFamily="Noto Sans Bengali, sans-serif">
              {n.val} টাকা
            </text>
          </g>
        ))}
        {/* Broken silver earring (ভাঙা রুপার মাকড়ি) gleaming poignantly beside the notes! */}
        <g transform="translate(20, 215) rotate(-18)">
          <ellipse cx={6} cy={14} rx={82} ry={28} fill="#141311" fillOpacity="0.38" />
          <path d="M-56 0 A56 56 0 1 1 42 36" fill="none" stroke="#D2D8DE" strokeWidth="14" strokeLinecap="round" />
          <path d="M-56 0 A56 56 0 1 1 42 36" fill="none" stroke="#4D545C" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx={-56} cy={0} r={12} fill="#BCC4CC" stroke="#363C42" strokeWidth="2.5" />
          {/* Broken clasp piece beside it */}
          <path d="M64 16 L88 38" stroke="#C8CFD6" strokeWidth="9" strokeLinecap="round" />
        </g>
      </g>

      {/* Authentic Bengali Goldsmith Receipt (স্বর্ণকারের রশিদ) right */}
      <g transform={`translate(${1265 + (1 - revealReceipt) * 140}, 530) rotate(3)`} opacity={0.3 + revealReceipt * 0.7}>
        <rect x={-255} y={-300} width={530} height={630} rx={8} fill="#141311" fillOpacity="0.36" />
        <rect x={-265} y={-315} width={530} height={630} rx={8} fill="#EAE1CE" stroke="#3D3428" strokeWidth="4.5" />
        <rect x={-240} y={-288} width={480} height={74} fill="#8C2C2E" />
        <text x={0} y={-236} textAnchor="middle" fill="#F8F3E6" fontSize={34} fontWeight={700} fontFamily="Noto Sans Bengali, sans-serif">
          বাজার স্বর্ণকার — রশিদ
        </text>
        <text x={-210} y={-140} fill="#3C3226" fontSize={28} fontFamily="Noto Sans Bengali, sans-serif">
          বিবরণ: পুরান রুপার মাকড়ি (ভাঙা)
        </text>
        <line x1={-215} y1={-95} x2={215} y2={-95} stroke="#7A6D5C" strokeWidth="2.5" />
        <text x={-210} y={-15} fill="#3C3226" fontSize={32} fontWeight={700} fontFamily="Noto Sans Bengali, sans-serif">
          মোট জমা: ২৪০০/- টাকা
        </text>
        <line x1={-215} y1={35} x2={215} y2={35} stroke="#7A6D5C" strokeWidth="2.5" />
        {/* Faint purple shop stamp */}
        <circle cx={115} cy={175} r={66} fill="none" stroke="#5A4A88" strokeOpacity="0.65" strokeWidth="4" />
        <text x={115} y={185} textAnchor="middle" fill="#5A4A88" fillOpacity="0.72" fontSize={24} fontWeight={700} fontFamily="Noto Sans Bengali, sans-serif">
          পরিশোধিত
        </text>
      </g>
    </g>
  );
};

/**
 * 14. MONSOON LEAKING TIN ROOF OVER KAMAL'S ROOM (`S11_07` Beat A — Richly dressed lived-in room!)
 */
export const LeakingTinRoofRainSet: React.FC<{ frame: number }> = ({ frame }) => {
  return (
    <g>
      {/* Moody monsoon brick-plaster interior + stormy rain outside window */}
      <rect x={0} y={0} width={1920} height={1080} fill="#2A323A" />
      <rect x={0} y={0} width={1920} height={760} fill="url(#plasterTex)" opacity={0.45} />
      <rect x={0} y={760} width={1920} height={320} fill="#44484C" />
      <rect x={0} y={760} width={1920} height={320} fill="url(#earthCourtyardTex)" opacity={0.45} />

      {/* Structural timber wall beam & hanging gamcha/shirt left */}
      <rect x={540} y={190} width={34} height={590} fill="#3C2B1E" stroke="#18120C" strokeWidth="3" />
      <path d="M558 360 L618 360 L612 525 L552 525 Z" fill="#8C423B" stroke="#261412" strokeWidth="2.6" />
      <path d="M558 415 L615 415 M556 468 L613 468" stroke="#D2B89A" strokeWidth="3" />

      {/* Kamal's pushed-aside wooden chouki bed with rolled kantha quilt on right */}
      <g transform="translate(1345, 595)">
        <rect x={0} y={0} width={520} height={185} rx={6} fill="#5B422D" stroke="#1C130C" strokeWidth="3.5" />
        <rect x={20} y={-28} width={480} height={108} rx={12} fill="#5C6C72" stroke="#1D262A" strokeWidth="2.8" />
        <rect x={345} y={-55} width={135} height={46} rx={14} fill="#CFCBC2" stroke="#36393C" strokeWidth="2.4" />
        <rect x={25} y={185} width={26} height={75} fill="#423020" />
        <rect x={465} y={185} width={26} height={75} fill="#423020" />
      </g>

      {/* Slanted rusted corrugated tin roof rafters overhead */}
      <polygon points="0,0 1920,0 1920,310 0,190" fill="#3B424A" stroke="#181C20" strokeWidth="5" />
      <polygon points="0,0 1920,0 1920,310 0,190" fill="url(#tinRoofTex)" />
      {/* Exposed bamboo roof purlins & rust patches */}
      <line x1={0} y1={145} x2={1920} y2={265} stroke="#4D3724" strokeWidth="14" />
      {[640, 960, 1210].map((hx) => (
        <g key={hx}>
          <ellipse cx={hx} cy={185 + (hx - 640) * 0.08} rx={44} ry={18} fill="#6E442D" fillOpacity="0.58" />
          <ellipse cx={hx} cy={185 + (hx - 640) * 0.08} rx={22} ry={8} fill="#9EB4C2" />
        </g>
      ))}

      {/* Rainy monsoon window back-left */}
      <g transform="translate(130, 310)">
        <rect x={0} y={0} width={350} height={310} fill="#5C7080" stroke="#221A14" strokeWidth="6" />
        {[0, 1, 2, 3, 4, 5, 6].map((r) => {
          const ry = ((frame * 15 + r * 48) % 280);
          return <line key={r} x1={40 + r * 46} y1={ry} x2={20 + r * 46} y2={ry + 36} stroke="#D4E4EE" strokeWidth="3.2" opacity={0.78} />;
        })}
        <line x1={175} y1={0} x2={175} y2={310} stroke="#1B2026" strokeWidth="6" />
        <line x1={0} y1={155} x2={350} y2={155} stroke="#1B2026" strokeWidth="6" />
      </g>

      {/* Animated falling leak droplets from rusted tin holes into aluminum bucket & brass bowl! */}
      {[640, 960, 1210].map((hx, i) => {
        const dropProgress = ((frame * 18 + i * 210) % 620);
        const splashPhase = (frame + i * 11) % 34;
        return (
          <g key={hx}>
            <ellipse cx={hx} cy={210 + dropProgress} rx={6} ry={18} fill="#C6E0F0" fillOpacity="0.9" />
            {splashPhase < 14 && (
              <ellipse
                cx={hx}
                cy={825}
                rx={16 + splashPhase * 4.8}
                ry={6 + splashPhase * 1.5}
                fill="none"
                stroke="#D8ECF8"
                strokeWidth="2.8"
                opacity={1 - splashPhase / 14}
              />
            )}
          </g>
        );
      })}

      {/* Aluminum water bucket catching leaks in center */}
      <g transform="translate(960, 815)">
        <ellipse cx={0} cy={138} rx={138} ry={22} fill="#181C20" fillOpacity="0.4" />
        <path d="M-145 -65 L145 -65 L112 135 L-112 135 Z" fill="#9DA7AE" stroke="#22272C" strokeWidth="4.5" />
        <ellipse cx={0} cy={-65} rx={145} ry={34} fill="#6F899C" stroke="#22272C" strokeWidth="4" />
      </g>
      {/* Secondary brass dekchi pot catching left leak */}
      <g transform="translate(640, 845)">
        <ellipse cx={0} cy={44} rx={78} ry={16} fill="#181C20" fillOpacity="0.38" />
        <path d="M-76 -20 L76 -20 L62 42 L-62 42 Z" fill="#8C6B3B" stroke="#24190C" strokeWidth="3.5" />
        <ellipse cx={0} cy={-20} rx={76} ry={18} fill="#5E7A8E" stroke="#24190C" strokeWidth="3" />
      </g>

      {/* Rain puddles glistening on floor */}
      <ellipse cx={1210} cy={842} rx={125} ry={30} fill="#7694A8" fillOpacity="0.58" />
    </g>
  );
};

/**
 * 15. RASEL CYCLING IN WINTER POUSH FOG IN THIN SHIRT (`S11_07` Beat B — WAS MISSING BICYCLE!)
 */
export const RaselWinterBicycleSet: React.FC<{ frame: number }> = ({ frame }) => {
  const wheelRot = (frame * 16) % 360;
  const pedalRad = (frame * 16 * Math.PI) / 180;
  const bgScroll = (frame * 9) % 1920;
  const shiverY = Math.sin(frame * 1.4) * 2.2;

  return (
    <g>
      {/* Cold misty Poush winter morning sky */}
      <defs>
        <linearGradient id="bikeFogSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6E7F8C" />
          <stop offset="65%" stopColor="#B8C5CE" />
          <stop offset="100%" stopColor="#CFD8DE" />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1920} height={1080} fill="url(#bikeFogSky)" />

      {/* Scrolling parallax rural Bangladeshi palms & bamboo groves in fog */}
      <g opacity={0.62}>
        {[0, 1, 2, 3, 4].map((i) => {
          const px = ((i * 460 - bgScroll * 0.45 + 2300) % 2300) - 180;
          return <CoconutPalmRich key={i} x={px} y={705} scale={0.78 + (i % 2) * 0.14} frame={frame} lean={i % 2 === 0 ? 16 : -14} />;
        })}
        {[0, 1, 2, 3].map((i) => {
          const bx = ((i * 580 - bgScroll * 0.7 + 2320) % 2320) - 200;
          return <BananaPlant key={i} x={bx} y={765} scale={0.9} frame={frame} seed={i + 5} />;
        })}
      </g>

      {/* Rural brick-edged village road */}
      <rect x={0} y={745} width={1920} height={335} fill="#76736A" />
      <rect x={0} y={745} width={1920} height={335} fill="url(#earthCourtyardTex)" opacity={0.55} />
      <line x1={0} y1={745} x2={1920} y2={745} stroke="#4C5646" strokeWidth="14" />

      {/* HERO CLASSIC BLACK RURAL BICYCLE + RASEL ACTIVELY PEDALING IN THIN WHITE SHIRT */}
      <g transform={`translate(950, ${775 + shiverY})`}>
        <ellipse cx={0} cy={120} rx={270} ry={28} fill="#1E242B" fillOpacity="0.34" />

        {/* Rear & Front spoked wheels rotating deterministically */}
        {[-175, 175].map((wx) => (
          <g key={wx} transform={`translate(${wx}, 12)`}>
            <circle cx={0} cy={0} r={102} fill="none" stroke="#181C20" strokeWidth="14" />
            <circle cx={0} cy={0} r={90} fill="none" stroke="#9AA3AB" strokeWidth="4" />
            <g transform={`rotate(${wheelRot})`}>
              {[0, 45, 90, 135].map((a) => (
                <line
                  key={a}
                  x1={Math.cos((a * Math.PI) / 180) * -88}
                  y1={Math.sin((a * Math.PI) / 180) * -88}
                  x2={Math.cos((a * Math.PI) / 180) * 88}
                  y2={Math.sin((a * Math.PI) / 180) * 88}
                  stroke="#BCC4CC"
                  strokeWidth="2.5"
                />
              ))}
            </g>
            <circle cx={0} cy={0} r={12} fill="#2A3036" />
          </g>
        ))}

        {/* Classic tubular black diamond bicycle frame */}
        <path
          d="M-175 12 L-15 12 L105 -125 L-85 -125 Z M-85 -125 L-15 12 M105 -125 L175 12 M-105 -158 L-65 -158 M105 -125 L92 -182 L145 -188"
          fill="none"
          stroke="#1C2228"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Leather saddle */}
        <ellipse cx={-88} cy={-162} rx={36} ry={12} fill="#3A281C" stroke="#16100B" strokeWidth="3" />

        {/* Animated crank & pedals */}
        <line
          x1={-15}
          y1={12}
          x2={-15 + Math.cos(pedalRad) * 44}
          y2={12 + Math.sin(pedalRad) * 44}
          stroke="#2E343B"
          strokeWidth="7"
          strokeLinecap="round"
        />

        {/* Rasel hunched forward against freezing winter wind in thin white cotton shirt — sculpted anatomical rider! */}
        <g transform="translate(-75, -165)">
          {/* Far pedaling leg */}
          <path
            d={`M-18 14 L${36 - Math.cos(pedalRad) * 18} ${84 - Math.sin(pedalRad) * 14} L${56 - Math.cos(pedalRad) * 44} ${176 - Math.sin(pedalRad) * 44}`}
            fill="none"
            stroke="#22272E"
            strokeWidth="24"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Near pedaling trousers leg + winter sandal on pedal */}
          <path
            d={`M-12 14 L${48 + Math.cos(pedalRad) * 18} ${86 + Math.sin(pedalRad) * 14} L${60 + Math.cos(pedalRad) * 44} ${176 + Math.sin(pedalRad) * 44}`}
            fill="none"
            stroke="#363E4A"
            strokeWidth="26"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <ellipse cx={68 + Math.cos(pedalRad) * 44} cy={180 + Math.sin(pedalRad) * 44} rx={18} ry={8} fill="#2A2018" />

          {/* Sculpted thin cotton office shirt torso with natural shoulder & tucked waist */}
          <path
            d="M-32 16 C-28 -55, 6 -125, 58 -144 C82 -152, 102 -136, 98 -108 C92 -66, 62 -18, 22 22 Z"
            fill="#E0DDD5"
            stroke="#1E2024"
            strokeWidth="3.4"
          />
          <path d="M52 -142 L78 -118 L58 -96" fill="none" stroke="#8C877E" strokeWidth="2.8" />
          {/* Natural bent elbow & forearm gripping bicycle handlebar */}
          <path
            d="M68 -124 L132 -70 L206 -24"
            fill="none"
            stroke="#DCD9D0"
            strokeWidth="22"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M68 -124 L132 -70 L206 -24"
            fill="none"
            stroke="#1E2024"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={208} cy={-24} r={13} fill="#BE9275" stroke="#221C18" strokeWidth="2.5" />

          {/* Neck & Sculpted Bengali side-profile head */}
          <rect x={64} y={-166} width={24} height={30} rx={8} fill="#B88B6E" stroke="#221C18" strokeWidth="2.6" />
          <g transform="translate(86, -190)">
            {/* Face profile with nose bridge & chin */}
            <path
              d="M-28 -8 C-30 -36, -10 -46, 12 -44 C32 -42, 42 -24, 38 -4 L44 8 L36 14 C34 28, 20 38, 2 38 C-18 38, -28 20, -28 -8 Z"
              fill="#BE9275"
              stroke="#221C18"
              strokeWidth="3.2"
            />
            {/* Textured Bengali dark hair & ear */}
            <path d="M-30 -6 C-34 -42, 4 -54, 32 -42 C42 -36, 42 -22, 34 -18 C18 -30, -8 -28, -16 -6 L-24 6 Z" fill="#1C1715" />
            <ellipse cx={-12} cy={4} rx={7} ry={11} fill="#BE9275" stroke="#221C18" strokeWidth="2.2" />
            {/* Expressive almond eye & brow looking ahead */}
            <path d="M12 -14 Q22 -18 30 -14" stroke="#1E1815" strokeWidth="2.6" fill="none" strokeLinecap="round" />
            <ellipse cx={22} cy={-6} rx={6} ry={4} fill="#F5F2EB" stroke="#1C1614" strokeWidth="1.6" />
            <circle cx={24} cy={-6} r={2.8} fill="#140E0C" />
            <circle cx={23} cy={-7} r={1.0} fill="#FFFFFF" />
            <path d="M22 18 Q28 16 32 19" stroke="#6E3F38" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          </g>
          {/* Shivering cold breath vapor trail */}
          <ellipse cx={162 + (frame % 36)} cy={-172} rx={26} ry={13} fill="#EBF4FA" fillOpacity="0.45" filter="url(#softMistBlur)" />
        </g>
      </g>

      {/* Sweeping foreground Poush winter mist */}
      <g opacity={0.34} filter="url(#softMistBlur)">
        <ellipse cx={((960 - bgScroll * 0.9) % 2100 + 2100) % 2100 - 100} cy={920} rx={680} ry={135} fill="#DCE6EE" />
      </g>
    </g>
  );
};

/**
 * 16. DIGNIFIED CONTOURED SHROUDED FORM ON BAMBOO KHATIA (`S11_01`, `S12_03`)
 * Replaces the flat cardboard white rectangle with an authentic, respectful contoured white kafon drape!
 */
export const ContouredShroudKhatia: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <ellipse cx={0} cy={22} rx={192} ry={22} fill="#14181E" fillOpacity="0.34" />
    {/* Woven bamboo charpai / khatia frame */}
    <rect x={-180} y={-2} width={360} height={18} rx={4} fill="#8C6E48" stroke="#281E14" strokeWidth="2.5" />
    <rect x={-165} y={14} width={16} height={22} fill="#664E32" stroke="#281E14" strokeWidth="2" />
    <rect x={149} y={14} width={16} height={22} fill="#664E32" stroke="#281E14" strokeWidth="2" />
    {/* Soft sculpted white cotton kafon shroud with natural head, shoulder & folded-cloth contour */}
    <path
      d="M-158 -2 C-152 -24, -126 -38, -96 -36 C-72 -35, -52 -46, -10 -46 C45 -46, 98 -34, 146 -18 C162 -12, 168 -4, 162 -2 Z"
      fill="#EFECE4"
      stroke="#383A3E"
      strokeWidth="2.6"
    />
    {/* Delicate cloth ties & natural fabric drape lines */}
    <path d="M-112 -34 L-112 -2 M-18 -46 L-18 -2 M105 -28 L105 -2" stroke="#BDB8AD" strokeWidth="2.4" />
    <path d="M-142 -12 Q-40 -26 142 -10" stroke="#C8C3B8" strokeWidth="2" fill="none" />
  </g>
);

/**
 * 17. ARTICULATED HAND & FALLING TEARDROPS ON BLUE WOOL SWEATER (`S12_01`, `S12_02`)
 * v6 Rebuild (Fixes #135 luma=200 flashbang & #142 flat sweater!):
 * Low-key dawn courtyard wood/earth surround (`luma ~88`), softly shaded folded cotton cloth,
 * warm motivated spotlight on the hand-knitted blue wool sweater + two tiny knit caps, and
 * gracefully sculpted trembling human hand & glistening tears!
 */
export const ArticulatedSweaterReveal: React.FC<{
  revealProgress: number;
  showRaselHand?: boolean;
  frame?: number;
}> = ({ revealProgress, showRaselHand = false, frame = 0 }) => {
  const open = Math.max(0, Math.min(1, revealProgress));
  const handTremble = Math.sin(frame * 0.45) * 3.2;
  const tearY = (frame * 5.2) % 340;
  const reachP = Math.min(1, open);

  return (
    <g>
      <defs>
        <radialGradient id="sweaterLowKeyBg" cx="50%" cy="50%" r="58%">
          <stop offset="0%" stopColor="#464B52" />
          <stop offset="68%" stopColor="#262B32" />
          <stop offset="100%" stopColor="#14181E" />
        </radialGradient>
        <radialGradient id="sweaterClothPool" cx="50%" cy="48%" r="52%">
          <stop offset="0%" stopColor="#D6D1C6" />
          <stop offset="72%" stopColor="#B8B2A6" />
          <stop offset="100%" stopColor="#8E897E" />
        </radialGradient>
      </defs>
      {/* Low-key atmospheric dawn courtyard surface — ZERO blinding white flashbang! */}
      <rect x={0} y={0} width={1920} height={1080} fill="url(#sweaterLowKeyBg)" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#earthCourtyardTex)" opacity={0.44} />

      {/* Center unfolded damp cotton bundle cradling Hero Blue Cable-Knit Wool Sweater + Two Tiny Winter Knit Caps */}
      <g transform="translate(960, 540)">
        <ellipse cx={12} cy={32} rx={570} ry={345} fill="#0D1014" fillOpacity="0.48" />
        <path
          d="M-540 20 C-510 -220, -260 -325, 0 -315 C260 -325, 510 -215, 545 15 C515 240, 265 340, 0 330 C-265 340, -515 235, -540 20 Z"
          fill="url(#sweaterClothPool)"
          stroke="#4E4A42"
          strokeWidth="4.2"
        />
        <path d="M-470 -30 Q0 -80 475 -20 M-450 130 Q0 185 450 120" stroke="#857F73" strokeOpacity="0.48" strokeWidth="4" fill="none" />
        {/* Warm emotional pool honoring Ma's love */}
        <circle cx={0} cy={0} r={340} fill="#467BB2" fillOpacity="0.18" filter="url(#lampGlowBlur)" />

        <BlueWoolSweater x={0} y={0} scale={2.48} folded={false} />
        {/* Two tiny winter knit caps (নাতিদের দুটো ছোট টুপি) flanking the blue wool sweater */}
        <g transform="translate(-285, 118)">
          <ellipse cx={4} cy={38} rx={72} ry={18} fill="#14181E" fillOpacity="0.32" />
          <path d="M-66 28 C-62 -46, 62 -46, 66 28 Z" fill="#9A723C" stroke="#2C2010" strokeWidth="3.2" />
          <path d="M-48 16 Q0 -14 48 16" stroke="#785629" strokeWidth="3" fill="none" />
          <rect x={-72} y={16} width={144} height={24} rx={8} fill="#825E2E" stroke="#2C2010" strokeWidth="2.8" />
          <circle cx={0} cy={-38} r={14} fill="#C8A262" stroke="#2C2010" strokeWidth="2.4" />
        </g>
        <g transform="translate(285, 118)">
          <ellipse cx={4} cy={38} rx={72} ry={18} fill="#14181E" fillOpacity="0.32" />
          <path d="M-66 28 C-62 -46, 62 -46, 66 28 Z" fill="#823A3E" stroke="#2C1214" strokeWidth="3.2" />
          <path d="M-48 16 Q0 -14 48 16" stroke="#61282B" strokeWidth="3" fill="none" />
          <rect x={-72} y={16} width={144} height={24} rx={8} fill="#6B2D31" stroke="#2C1214" strokeWidth="2.8" />
          <circle cx={0} cy={-38} r={14} fill="#B86266" stroke="#2C1214" strokeWidth="2.4" />
        </g>

        {/* Unfolding cotton flaps parting smoothly during S12_01 */}
        {open < 0.99 && (
          <g>
            <path
              d={`M${-490 - open * 420} -310 L${-open * 420} -310 L${-open * 420} 310 L${-490 - open * 420} 310 Z`}
              fill="#B9B3A7"
              stroke="#5A554C"
              strokeWidth="4"
            />
            <path
              d={`M${open * 420} -310 L${490 + open * 420} -310 L${490 + open * 420} 310 L${open * 420} 310 Z`}
              fill="#AFA99D"
              stroke="#5A554C"
              strokeWidth="4"
            />
          </g>
        )}
      </g>

      {/* Glistening teardrop falling onto the crisp blue wool */}
      {showRaselHand && (
        <g>
          <g transform={`translate(${1420 - reachP * 145 + handTremble}, ${740 - reachP * 80}) rotate(-18)`}>
            {/* White panjabi cuff */}
            <path d="M210 60 L560 155 L525 320 L165 205 Z" fill="#C9C6BE" stroke="#282622" strokeWidth="4" />
            {/* Sculpted palm & gentle curled fingers */}
            <path
              d="M215 72 C142 42, 68 18, -12 8 C-58 2, -108 16, -124 38 C-136 56, -110 74, -68 68 L-12 58 C-62 72, -122 84, -135 108 C-144 128, -116 142, -72 130 L-10 112 C-52 130, -102 146, -108 168 C-112 186, -82 194, -42 180 L28 158 C88 152, 148 182, 185 198 Z"
              fill="#B68B6E"
              stroke="#241C17"
              strokeWidth="3.8"
            />
            <path d="M-24 44 Q-5 36 10 52 M-22 104 Q-4 98 10 114" stroke="#855E47" strokeWidth="2.4" fill="none" />
          </g>
          <ellipse cx={1045} cy={220 + tearY} rx={5.5} ry={10} fill="#D8EEFC" fillOpacity={tearY > 290 ? 0.25 : 0.78} />
          {tearY > 280 && (
            <ellipse cx={1045} cy={560} rx={(tearY - 280) * 0.9} ry={(tearY - 280) * 0.35} fill="#143252" fillOpacity="0.45" />
          )}
        </g>
      )}
    </g>
  );
};

/**
 * 18. CRACKED HEELS + WARM MUSTARD OIL & SALT BY KUPI LAMP (`S02_05`, L016)
 * "রাইতে পায়ের ফাটায় সরিষার তেল আর লবণ ডইল্যা চুপ কইরা চাপা গোঙানি দিত..."
 */
export const CrackedHeelsOilInsert: React.FC<{ frame: number }> = ({ frame }) => {
  const flicker = 0.88 + Math.sin(frame * 0.34) * 0.12;
  const rubX = Math.sin(frame * 0.12) * 18;
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#2A1D13" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#earthCourtyardTex)" opacity={0.55} />
      {/* Flickering earthen kupi oil lamp glow top-left */}
      <g transform="translate(360, 320)">
        <ellipse cx={0} cy={125} rx={72} ry={22} fill="#1A110B" fillOpacity="0.55" />
        <path d="M-46 115 L-28 24 L28 24 L46 115 Z" fill="#8C593A" stroke="#22140B" strokeWidth="3.5" />
        <rect x={-16} y={4} width={32} height={24} rx={4} fill="#5C4430" />
        <path
          d={`M0 2 C-16 -24, -14 -58, 0 ${-82 * flicker} C14 -58, 16 -24, 0 2 Z`}
          fill="#FFC858"
        />
        <path d={`M0 0 C-8 -16, -7 -36, 0 ${-50 * flicker} C7 -36, 8 -16, 0 0 Z`} fill="#FFF4C4" />
        <circle cx={0} cy={-35} r={420 * flicker} fill="#FFAE3C" fillOpacity="0.24" filter="url(#lampGlowBlur)" />
      </g>

      {/* Small earthen bowl of golden mustard oil (সরিষার তেল) + coarse salt pinch on floor */}
      <g transform="translate(1410, 690)">
        <ellipse cx={0} cy={52} rx={118} ry={34} fill="#140C07" fillOpacity="0.5" />
        <path d="M-112 0 C-102 68, 102 68, 112 0 Z" fill="#8A4D2F" stroke="#24130B" strokeWidth="4" />
        <ellipse cx={0} cy={0} rx={112} ry={34} fill="#C98D26" stroke="#24130B" strokeWidth="3.5" />
        <ellipse cx={-26} cy={-6} rx={36} ry={10} fill="#F5D376" fillOpacity="0.45" />
        {/* Pinch of coarse white sea-salt beside bowl */}
        <path d="M-190 58 Q-155 24 -120 58 Z" fill="#ECE6DA" stroke="#7A7060" strokeWidth="2.5" />
      </g>

      {/* Young widow Ma's tired bare foot & deep cracked heel resting on woven floor mat */}
      <g transform="translate(860, 620)">
        {/* Cotton sari hem draping down ankle */}
        <path d="M-560 -240 L-120 -180 L-85 45 L-560 95 Z" fill="#DFDACF" stroke="#2A221B" strokeWidth="4" />
        {/* Ankle & weathered bare foot with visibly cracked dry heel */}
        <path
          d="M-135 -125 C-65 -95, 18 -65, 95 -28 C165 6, 255 32, 315 62 C348 80, 338 134, 282 146 C185 168, 52 178, -68 175 C-152 172, -195 128, -195 56 C-195 -18, -172 -85, -135 -125 Z"
          fill="#B68562"
          stroke="#241912"
          strokeWidth="4.2"
        />
        {/* Deep painful heel fissures */}
        <g stroke="#5A2F1F" strokeWidth="3.4" strokeLinecap="round" fill="none">
          <path d="M-168 78 Q-132 94 -102 82" />
          <path d="M-156 114 Q-118 128 -86 112" />
          <path d="M-138 144 Q-102 152 -74 138" />
          <path d="M-118 96 L-108 136" />
        </g>
        {/* Glistening mustard oil sheen on heel */}
        <ellipse cx={-122} cy={106} rx={58} ry={44} fill="#E5AE40" fillOpacity="0.28" />
      </g>

      {/* Ma's gentle hand rubbing oil & salt onto her own cracked heel */}
      <g transform={`translate(${755 + rubX}, ${715 + Math.abs(rubX) * 0.25})`}>
        <path
          d="M360 365 L125 95 C72 35, 12 12, -38 22 C-74 30, -76 68, -42 88 L22 120 C-24 114, -68 134, -56 164 C-42 188, 12 186, 68 188 L215 365 Z"
          fill="#C2906C"
          stroke="#241912"
          strokeWidth="4"
        />
      </g>
    </g>
  );
};

/**
 * 19. STEAMING CLAY SORA WITH RICE-STARCH (মাটির সরায় ভাতের মাড় আর লবণ) (`S02_06`, L017–L020)
 */
export const ClaySoraRiceStarchInsert: React.FC<{ frame: number; progress: number }> = ({ frame, progress }) => {
  const saltDrop = interpolate(progress, [0.25, 0.72], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const steam = (frame * 1.8) % 140;
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#362518" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#bambooWeaveTex)" opacity={0.48} />
      <circle cx={960} cy={520} r={540} fill="#FFB954" fillOpacity="0.24" filter="url(#lampGlowBlur)" />

      {/* Rustic terracotta clay sora (মাটির সরা) centered */}
      <g transform="translate(960, 645)">
        <ellipse cx={0} cy={135} rx={360} ry={95} fill="#180E08" fillOpacity="0.48" />
        <path d="M-345 -18 C-315 155, 315 155, 345 -18 Z" fill="#9A5434" stroke="#28150C" strokeWidth="5.5" />
        <ellipse cx={0} cy={-18} rx={345} ry={112} fill="#7B4026" stroke="#28150C" strokeWidth="5" />
        {/* Warm milky white rice-starch broth (ভাতের মাড়) inside sora */}
        <ellipse cx={0} cy={-6} rx={296} ry={88} fill="#EAE3D3" stroke="#9A8C76" strokeWidth="3" />
        <ellipse cx={-45} cy={-14} rx={125} ry={34} fill="#F7F3EA" fillOpacity="0.62" />
        {/* Gentle floating white rice grains */}
        {[-120, -45, 30, 115, 65, -80].map((gx, i) => (
          <ellipse key={i} cx={gx} cy={(i % 3) * 18 - 18} rx={10} ry={4.5} fill="#FFFDF7" transform={`rotate(${i * 35}, ${gx}, ${(i % 3) * 18 - 18})`} />
        ))}
        {/* Rising translucent steam curls */}
        <g stroke="#FAF4E8" strokeOpacity="0.42" strokeWidth="14" fill="none" strokeLinecap="round" filter="url(#softMistBlur)">
          <path d={`M-110 ${-70 - steam} Q-145 ${-150 - steam} -95 ${-235 - steam}`} />
          <path d={`M15 ${-85 - ((steam + 48) % 140)} Q55 ${-170 - ((steam + 48) % 140)} 5 ${-260 - ((steam + 48) % 140)}`} />
          <path d={`M125 ${-65 - ((steam + 92) % 140)} Q90 ${-145 - ((steam + 92) % 140)} 140 ${-225 - ((steam + 92) % 140)}`} />
        </g>
      </g>

      {/* Ma's pinched fingers sprinkling a pinch of coarse white salt (এক চিমটি লবণ) into the rice-starch */}
      <g transform="translate(1060, 290)">
        <path
          d="M380 -195 L95 -20 C35 12, -25 22, -62 45 C-82 58, -68 88, -36 86 L45 78 C5 102, -32 118, -14 138 C8 154, 72 132, 138 102 L420 12 Z"
          fill="#C2906C"
          stroke="#261A12"
          strokeWidth="4"
        />
        {/* Falling white salt crystals */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <circle
            key={i}
            cx={-58 + (i % 3) * 14 - 14}
            cy={95 + saltDrop * 245 + i * 16}
            r={4.2}
            fill="#FAF8F2"
            opacity={saltDrop > 0.05 && saltDrop < 0.92 ? 0.9 : 0}
          />
        ))}
      </g>
    </g>
  );
};

/**
 * 20. TODDLER FINGER COUNTING 28, 29, 30 ON WALL CALENDAR (`S08_01`, L099)
 */
export const FingerCountingCalendarInsert: React.FC<{ progress: number }> = ({ progress }) => {
  // Toddler's tiny index finger taps across 28 -> 29 -> 30 (and hesitates before blank 31!)
  const tapX = interpolate(progress, [0, 0.35, 0.7, 1], [635, 845, 1055, 1265], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tapY = interpolate(progress, [0, 0.35, 0.7, 1], [595, 595, 595, 608], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cells = [
    { x: 635, label: "২৮", crossed: true },
    { x: 845, label: "২৯", crossed: true },
    { x: 1055, label: "৩০", crossed: true },
    { x: 1265, label: "৩১", crossed: false },
  ];
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#B2ABA0" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#plasterTex)" opacity={0.6} />

      {/* Close-up of December / Poush wall calendar bottom row */}
      <g transform="translate(960, 495)">
        <rect x={-560} y={-390} width={1120} height={740} rx={8} fill="#F2ECE0" stroke="#2D2620" strokeWidth="5" />
        <rect x={-560} y={-390} width={1120} height={135} fill="#8F342C" />
        <text x={0} y={-304} textAnchor="middle" fill="#FAF4E8" fontSize={56} fontWeight={700} fontFamily="Noto Serif Bengali, serif">
          ডিসেম্বর • পৌষ
        </text>
        {/* Previous week hint row */}
        {["২১", "২২", "২৩", "২৪", "২৫", "২৬", "২৭"].map((d, i) => (
          <g key={d} transform={`translate(${-450 + i * 150}, -145)`} opacity={0.55}>
            <text x={0} y={14} textAnchor="middle" fill="#3C352E" fontSize={40} fontWeight={600} fontFamily="Noto Sans Bengali, sans-serif">
              {d}
            </text>
            <path d="M-34 -24 L34 26 M34 -24 L-34 26" stroke="#B62D24" strokeWidth="6" strokeLinecap="round" />
          </g>
        ))}
      </g>

      {/* Hero bottom row cells: ২৮, ২৯, ৩০ (red crossed) & ৩১ (stark empty white box!) */}
      {cells.map((c) => (
        <g key={c.label} transform={`translate(${c.x}, 540)`}>
          <rect
            x={-90}
            y={-88}
            width={180}
            height={176}
            rx={6}
            fill={c.crossed ? "#EFE9DC" : "#FFFDF8"}
            stroke={c.crossed ? "#BFB6A5" : "#A62822"}
            strokeWidth={c.crossed ? "3.5" : "7"}
          />
          <text
            x={0}
            y={22}
            textAnchor="middle"
            fill={c.crossed ? "#2E2822" : "#9E221C"}
            fontSize={74}
            fontWeight={800}
            fontFamily="Noto Sans Bengali, sans-serif"
          >
            {c.label}
          </text>
          {c.crossed && (
            <path d="M-56 -52 L56 54 M56 -52 L-56 54" stroke="#B82C23" strokeWidth="11" strokeLinecap="round" strokeOpacity="0.88" />
          )}
        </g>
      ))}

      {/* 4-year-old grandson's tiny chubby hand & pointing index finger tapping across the dates */}
      <g transform={`translate(${tapX}, ${tapY})`}>
        <path
          d="M-24 490 L-46 165 C-54 115, -32 72, -16 32 C-12 -18, 22 -18, 24 32 L32 82 C68 62, 114 96, 102 152 L96 490 Z"
          fill="#D1A280"
          stroke="#261C15"
          strokeWidth="4.2"
        />
        {/* Matching orange-striped jersey cuff peeking at bottom */}
        <rect x={-52} y={395} width={166} height={115} rx={12} fill="#C98A54" stroke="#261C15" strokeWidth="4" />
        <line x1={-48} y1={445} x2={110} y2={445} stroke="#EFE6D5" strokeWidth="16" />
      </g>
    </g>
  );
};

/**
 * 21. SECRET 20/50 TAKA NOTE SLIPPED INTO MA'S TREMBLING PALM (`S06_04` / `S09_07`, L078 / L131)
 */
export const SecretTakaSlipInsert: React.FC<{ progress: number; isWinterFog?: boolean }> = ({
  progress,
  isWinterFog = false,
}) => {
  const slipP = interpolate(progress, [0.15, 0.78], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill={isWinterFog ? "#2C3844" : "#6A6358"} />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#plasterTex)" opacity={0.45} />
      {isWinterFog && <ellipse cx={960} cy={540} rx={980} ry={460} fill="#B8CAD6" opacity={0.22} filter="url(#softMistBlur)" />}

      {/* Ma's upturned frail wrinkled left palm waiting below */}
      <g transform="translate(860, 685)">
        <path d="M-860 110 L-220 40 L-195 225 L-860 320 Z" fill={HERO_COLORS.maSariBase} stroke="#24201C" strokeWidth="4.5" />
        <path
          d="M-220 48 C-110 22, 18 14, 150 28 C235 38, 295 72, 275 112 C255 148, 165 158, 75 162 C-45 166, -155 182, -210 205 Z"
          fill="#BA9177"
          stroke="#241C17"
          strokeWidth="4.2"
        />
        <path d="M-40 78 Q45 96 140 82 M10 116 Q88 124 172 108" stroke="#7E5B45" strokeWidth="2.8" fill="none" />
      </g>

      {/* Folded Bangladeshi 20-taka / 50-taka green-peach note pressed gently into Ma's palm */}
      <g transform={`translate(${1080 - slipP * 145}, ${480 + slipP * 165}) rotate(${-14 + slipP * 10})`}>
        <rect x={-135} y={-68} width={270} height={136} rx={8} fill="#7CA382" stroke="#243C29" strokeWidth="4" />
        <rect x={-112} y={-48} width={224} height={96} rx={4} fill="none" stroke="#4D7053" strokeWidth="2.5" />
        <text x={0} y={18} textAnchor="middle" fill="#1C3120" fontSize={48} fontWeight={800} fontFamily="Noto Sans Bengali, sans-serif">
          ২০ টাকা
        </text>
      </g>

      {/* Rasel's adult hand sliding from right to discreetly press the note into Ma's hand */}
      <g transform={`translate(${1210 - slipP * 145}, ${380 + slipP * 145})`}>
        <path d="M240 -60 L780 -210 L820 20 L265 120 Z" fill="#DDDAD1" stroke="#24201C" strokeWidth="4.5" />
        <path
          d="M250 -48 C145 -32, 42 -22, -48 16 C-92 34, -82 88, -32 94 L62 86 C25 112, 12 142, 62 148 C135 154, 210 132, 265 110 Z"
          fill="#C29475"
          stroke="#241C17"
          strokeWidth="4.2"
        />
      </g>
    </g>
  );
};

/**
 * 22. HALF-OPEN CLOUDY EYE REFLECTING THE TWO SHUT DOORS (`S10_05`, L151–L154)
 * "অর্ধেক খোলা চোখে তাকাইয়া আছে আমাদের বন্ধ দরজার দিকে..."
 */
export const HalfOpenEyeReflectionInsert: React.FC<{ frame: number }> = ({ frame }) => {
  const glint = 0.72 + Math.sin(frame * 0.05) * 0.14;
  return (
    <g>
      {/* Extreme Close-Up of Elderly Ma's weathered aged skin & drooping brow in cold dawn blue */}
      <rect x={0} y={0} width={1920} height={1080} fill="#9A7864" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#plasterTex)" opacity={0.28} />
      {/* Deep elderly skin creases around eye */}
      <g stroke="#5F4334" strokeOpacity="0.55" strokeWidth="5" fill="none" strokeLinecap="round">
        <path d="M220 265 Q960 155 1700 285" />
        <path d="M280 825 Q960 925 1660 805" />
        <path d="M1480 480 Q1640 430 1760 445" />
        <path d="M1500 570 Q1660 585 1780 630" />
      </g>
      {/* Thin grey elderly eyebrow across top */}
      <path d="M240 215 Q940 85 1680 220" stroke="#7A7670" strokeWidth="38" strokeLinecap="round" fill="none" opacity={0.82} />

      <defs>
        <clipPath id="maDeadEyeAperture">
          <path d="M360 560 Q960 325 1560 560 Q960 735 360 560 Z" />
        </clipPath>
      </defs>

      {/* Half-open pale sclera */}
      <path d="M360 560 Q960 325 1560 560 Q960 735 360 560 Z" fill="#DFE3E4" stroke="#2A201C" strokeWidth="10" />

      {/* CLIPPED CLOUDY IRIS WITH REFLECTION OF THE TWO SHUT DOORS! */}
      <g clipPath="url(#maDeadEyeAperture)">
        <circle cx={960} cy={555} r={215} fill="#1E1815" />
        <circle cx={960} cy={555} r={185} fill="#463C38" />
        {/* Soft milky cataract ring */}
        <circle cx={960} cy={555} r={168} fill="none" stroke="#B6C6D2" strokeOpacity="0.48" strokeWidth="26" />
        {/* Deep still black pupil */}
        <circle cx={960} cy={555} r={96} fill="#0A0B0D" />

        {/* HAUNTING ORGANIC REFLECTION INSIDE THE GLOSSY CORNEA: RASEL'S SILHOUETTE & GOLDEN TORCHLIGHT! */}
        <g transform="translate(960, 545)" opacity={glint}>
          {/* Soft misty dawn sky crescent reflected on upper dome of eye */}
          <path d="M-150 -80 Q0 -150 150 -80 Q75 -20 -150 -80 Z" fill="#C4DAE8" fillOpacity="0.45" />
          {/* Soft golden torchlight halo reflected in the center-left */}
          <circle cx={-56} cy={-38} r={46} fill="#FFE9A8" fillOpacity="0.52" filter="url(#softMistBlur)" />
          {/* Organic kneeling silhouette of Rasel bending over her in the reflection */}
          <path
            d="M-64 95 C-56 36, -24 14, 18 14 C56 14, 86 42, 92 95 Z"
            fill="#14181E"
            fillOpacity="0.72"
          />
          <ellipse cx={16} cy={-18} rx={26} ry={30} fill="#14181E" fillOpacity="0.72" />
          {/* Crisp glassy specular highlight dot on cornea */}
          <ellipse cx={-64} cy={-54} rx={22} ry={13} fill="#FFFFFF" fillOpacity="0.86" transform="rotate(-24, -64, -54)" />
          <circle cx={68} cy={44} r={7} fill="#DCECF8" fillOpacity="0.55" />
        </g>

        {/* Heavy upper eyelid cast shadow */}
        <path d="M320 300 L1600 300 L1600 475 Q960 405 320 475 Z" fill="#181210" fillOpacity="0.34" />
      </g>

      {/* Upper & lower lid lines + single frozen tear pooled at inner corner */}
      <path d="M348 560 Q960 315 1572 560" stroke="#1D1614" strokeWidth="16" fill="none" strokeLinecap="round" />
      <path d="M370 562 Q960 738 1550 562" stroke="#4D372E" strokeWidth="8" fill="none" strokeLinecap="round" />
      <ellipse cx={455} cy={590} rx={36} ry={18} fill="#E2F1FA" fillOpacity="0.78" />

      {/* Cold Poush blue dawn atmospheric wash */}
      <rect x={0} y={0} width={1920} height={1080} fill="#1A2C40" fillOpacity="0.30" />
    </g>
  );
};

/**
 * 23. TWO STEAMING RICE PLATES, TWO WHOLE FISH HEADS & EMPTY INHALER IN RASEL'S FIST (`S13_03`, L197–L200)
 * "টেবিলে ধোঁয়া ওঠা ভাত আর দুইটা আস্ত মাছের মাথা... আমার হাতে তখন মায়ের সেই খালি ইনহেলারটা..."
 */
export const TwoWholeFishHeadsTableInsert: React.FC<{ frame: number; progress: number }> = ({ frame, progress }) => {
  const s1 = (frame * 1.5) % 130;
  const fistTremble = Math.sin(frame * 0.42) * 3;
  const gripReveal = interpolate(progress, [0.35, 0.7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      {/* Warm wooden dining table surface with plank seams & soft overhead lamp pool */}
      <rect x={0} y={0} width={1920} height={1080} fill="#5C3E26" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#woodGrainTex)" />
      <g stroke="#342012" strokeOpacity="0.48" strokeWidth="4">
        <line x1={0} y1={215} x2={1920} y2={215} />
        <line x1={0} y1={485} x2={1920} y2={485} />
        <line x1={0} y1={765} x2={1920} y2={765} />
      </g>
      <circle cx={960} cy={460} r={680} fill="#FFD384" fillOpacity="0.22" filter="url(#lampGlowBlur)" />

      {/* Center table condiments: ceramic bowl of golden dal, steel ladle, two water glasses, lemon & green chili */}
      <g transform="translate(960, 265)">
        <ellipse cx={6} cy={12} rx={96} ry={66} fill="#1A1008" fillOpacity="0.34" />
        <ellipse cx={0} cy={0} rx={96} ry={66} fill="#E5DFD2" stroke="#2D2824" strokeWidth="4.5" />
        <ellipse cx={0} cy={4} rx={76} ry={48} fill="#C68E28" stroke="#8C5F12" strokeWidth="2.5" />
        <path d="M35 -18 L112 -74" stroke="#B6C0C6" strokeWidth="12" strokeLinecap="round" />
      </g>
      {/* Two steel water glasses beside the plates */}
      {[215, 1705].map((gx) => (
        <g key={gx} transform={`translate(${gx}, 355)`}>
          <ellipse cx={8} cy={14} rx={54} ry={44} fill="#1A1008" fillOpacity="0.32" />
          <ellipse cx={0} cy={0} rx={52} ry={42} fill="#C5CDD2" stroke="#2A3036" strokeWidth="4" />
          <ellipse cx={0} cy={2} rx={40} ry={30} fill="#9AB9CE" fillOpacity="0.72" />
        </g>
      ))}
      {/* Small side plate with lime wedge & green chilis */}
      <g transform="translate(960, 520)">
        <ellipse cx={0} cy={0} rx={68} ry={44} fill="#E6E1D6" stroke="#36312C" strokeWidth="3.5" />
        <path d="M-28 8 Q-4 -14 26 2" stroke="#3D7A36" strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M-14 20 Q12 6 34 18" stroke="#4D8F44" strokeWidth="9.5" strokeLinecap="round" fill="none" />
        <path d="M-38 -12 A24 24 0 0 1 -6 -12 Z" fill="#D4C256" stroke="#5E521C" strokeWidth="2.5" />
      </g>

      {/* TWO UNTOUCHED STEEL PLATES OF STEAMING WHITE RICE (Left & Right, asymmetrical natural orientation!) */}
      {[535, 1385].map((px, idx) => (
        <g key={px} transform={`translate(${px}, ${idx === 0 ? 485 : 445}) rotate(${idx === 0 ? -4 : 5})`}>
          <ellipse cx={8} cy={22} rx={268} ry={162} fill="#1A1008" fillOpacity="0.36" />
          <ellipse cx={0} cy={0} rx={268} ry={162} fill="#C4CCD2" stroke="#2D3338" strokeWidth="5.5" />
          <ellipse cx={0} cy={0} rx={212} ry={124} fill="#D5DCE0" stroke="#7A8288" strokeWidth="2.5" />
          {/* Fluffy mound of steaming white rice */}
          <path d="M-162 28 C-145 -82, 58 -88, 128 24 C58 78, -92 84, -162 28 Z" fill="#F4EFE4" stroke="#9A9282" strokeWidth="2.8" />
          {/* ONE WHOLE COOKED ROHU FISH HEAD (আস্ত মাছের মাথা) — same natural orientation so ZERO eye-pareidolia! */}
          <g transform="translate(64, 14) rotate(-8)">
            <ellipse cx={0} cy={14} rx={112} ry={62} fill="#A94722" fillOpacity="0.88" />
            <path
              d="M-88 6 C-68 -42, 16 -54, 76 -26 C100 -12, 104 16, 80 34 C26 56, -54 52, -88 6 Z"
              fill="#8C512D"
              stroke="#2C160A"
              strokeWidth="4"
            />
            <path d="M18 -38 C36 -10, 36 18, 12 44" stroke="#361A0C" strokeWidth="3.5" fill="none" />
            <ellipse cx={-32} cy={-8} rx={15} ry={13} fill="#EFE8D8" stroke="#2E1A0E" strokeWidth="2.8" />
            <circle cx={-34} cy={-8} r={6.5} fill="#1C1410" />
            <path d="M-88 6 Q-62 18 -38 12" stroke="#2C160A" strokeWidth="3.5" fill="none" />
          </g>
          {/* Rising steam ribbons */}
          <g stroke="#FFF8EC" strokeOpacity="0.42" strokeWidth="14" fill="none" strokeLinecap="round" filter="url(#softMistBlur)">
            <path d={`M-45 ${-65 - s1} Q-85 ${-155 - s1} -35 ${-240 - s1}`} />
            <path d={`M55 ${-55 - ((s1 + 58) % 130)} Q95 ${-145 - ((s1 + 58) % 130)} 45 ${-225 - ((s1 + 58) % 130)}`} />
          </g>
        </g>
      ))}

      {/* FOREGROUND CENTER: RASEL'S TREMBLING FIST CLUTCHING MA'S EMPTY BLUE INHALER! */}
      <g transform={`translate(960, ${845 + (1 - gripReveal) * 140})`}>
        {/* Blue wool sweater cuff (Ma's sweater!) */}
        <path d="M-125 250 L-95 75 L95 75 L125 250 Z" fill="#2B5C8F" stroke="#142942" strokeWidth="5" />
        <path d="M-125 250 L-95 75 L95 75 L125 250 Z" fill="url(#woolKnitTex)" opacity={0.85} />
        {/* Empty blue inhaler gripped tightly in Rasel's fist */}
        <g transform={`translate(${fistTremble}, -42) rotate(-14)`}>
          <AsthmaInhaler x={0} y={0} scale={2.5} mode="empty" />
        </g>
        {/* Clenched curled fingers wrapped over inhaler body */}
        <g transform={`translate(${fistTremble}, 0)`}>
          <path
            d="M-96 86 C-118 20, -104 -54, -56 -66 C-16 -74, 18 -46, 26 -18 C52 -46, 98 -32, 104 22 C110 74, 72 112, 0 112 C-58 112, -88 104, -96 86 Z"
            fill="#BE9173"
            stroke="#241C17"
            strokeWidth="4.5"
          />
          <path d="M-46 -32 L-40 48 M-4 -38 L0 52 M42 -26 L44 50" stroke="#7A543E" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
};

/**
 * 24. POETIC FINAL CALENDAR WHERE EVERY DATE BECOMES "৩১" (`S14_03`, L208–L210)
 * "কোনো মাসের ৩১ তারিখ আর কোনোদিন কলমের দাগে কাটা পড়বে না। কারণ... সব তারিখই একত্রিশ তারিখ হইয়া যায়..."
 * v6 Rebuild (Fixes #048, #128, #136):
 * - Warm poetic dusk plaster (`#524E47`, ZERO luma=160 flashbang!).
 * - `cleanUncrossed=true` renders a CLEAN UN-CROSSED calendar (NO red X pen marks!) whose dates softly
 *   dissolve into crimson-gold "৩১" matching L209–L210 verbatim!
 */
export const AllThirtyOneCalendarInsert: React.FC<{ progress: number; frame: number; cleanUncrossed?: boolean }> = ({
  progress,
  frame,
  cleanUncrossed = true,
}) => {
  const morphP = interpolate(progress, [0.22, 0.78], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sway = Math.sin(frame * 0.045) * 1.4;
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const BN = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  const bn = (n: number) =>
    String(n)
      .split("")
      .map((c) => BN[Number(c)] ?? c)
      .join("");

  return (
    <g>
      <defs>
        <radialGradient id="finalCalWallGrad" cx="50%" cy="46%" r="60%">
          <stop offset="0%" stopColor="#6D6960" />
          <stop offset="68%" stopColor="#46433E" />
          <stop offset="100%" stopColor="#262522" />
        </radialGradient>
      </defs>
      <rect x={0} y={0} width={1920} height={1080} fill="url(#finalCalWallGrad)" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#plasterTex)" opacity={0.48} />
      {/* Soft Poush morning beam falling across empty verandah wall */}
      <polygon points="0,0 780,0 1380,1080 0,1080" fill="#DDE6EE" fillOpacity="0.11" />

      <g transform={`translate(960, 545) rotate(${sway}, 0, -420)`}>
        <circle cx={0} cy={-440} r={12} fill="#2A2622" />
        <path d="M-110 -360 L0 -440 L110 -360" stroke="#3D362E" strokeWidth="5" fill="none" />
        <rect x={-356} y={-348} width={736} height={810} rx={10} fill="#0E1116" fillOpacity="0.38" />
        <rect x={-370} y={-365} width={740} height={810} rx={8} fill="#E7E0D0" stroke="#2A241F" strokeWidth="5.5" />
        <rect x={-370} y={-365} width={740} height={125} fill="#822A28" />
        <text x={0} y={-284} textAnchor="middle" fill="#FAF4E8" fontSize={54} fontWeight={700} fontFamily="Noto Serif Bengali, serif">
          ডিসেম্বর • পৌষ
        </text>

        {days.map((d) => {
          const idx = d - 1;
          const col = idx % 7;
          const row = Math.floor(idx / 7);
          const cx = -288 + col * 96;
          const cy = -165 + row * 116;
          const cellThreshold = idx / 30;
          const turned31 = d === 31 || morphP > cellThreshold;
          const isCrossed = !cleanUncrossed && !turned31 && d <= 30;

          return (
            <g key={d} transform={`translate(${cx}, ${cy})`}>
              <rect
                x={-44}
                y={-48}
                width={88}
                height={96}
                rx={4}
                fill={turned31 ? "#F6F1E5" : "none"}
                stroke={turned31 ? "#992A24" : "#BFB6A4"}
                strokeWidth={turned31 ? "3.2" : "1.8"}
              />
              <text
                x={0}
                y={16}
                textAnchor="middle"
                fill={turned31 ? "#96221C" : "#2D2723"}
                fontSize={turned31 ? 42 : 36}
                fontWeight={turned31 ? 800 : 600}
                fontFamily="Noto Sans Bengali, sans-serif"
              >
                {bn(turned31 ? 31 : d)}
              </text>
              {isCrossed && (
                <path d="M-28 -28 L28 30 M28 -28 L-28 30" stroke="#B62D24" strokeWidth="5.5" strokeLinecap="round" strokeOpacity="0.82" />
              )}
            </g>
          );
        })}
      </g>
    </g>
  );
};

/**
 * 26. COLD WINTER NIGHT EAVES + WARM DUCK-CURRY WINDOW + BOLT (`S10_02`, L137–L140!)
 * Visualizes the haunting 4-beat contrast of Dec 31 midnight:
 * - "tin_eaves": Dew/fog dripping off tin roof eaves in freezing darkness while warm duck-curry light glows behind closed window
 * - "bolt_shut": Heavy iron wooden door bolt (খিল) locked tightly from inside while icy fog swirls outside!
 */
export const WinterMidnightContrastInsert: React.FC<{ mode: "duck_window" | "bolt_shut"; frame: number }> = ({
  mode,
  frame,
}) => {
  if (mode === "bolt_shut") {
    return (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#1E1712" />
        <rect x={0} y={0} width={1920} height={1080} fill="url(#woodGrainTex)" opacity={0.75} />
        {/* Heavy wooden door seam */}
        <line x1={960} y1={0} x2={960} y2={1080} stroke="#0C0907" strokeWidth="14" />
        {/* Thin freezing blue fog sliver seeping under door crack */}
        <rect x={954} y={0} width={12} height={1080} fill="#88B2D4" fillOpacity={0.14} filter="url(#softMistBlur)" />
        {/* Heavy wrought-iron sliding door bolt (খিল) slammed firmly shut */}
        <g transform="translate(960, 540)">
          <rect x={-460} y={-58} width={920} height={116} rx={12} fill="#2C3136" stroke="#0E1114" strokeWidth="6" />
          <rect x={-380} y={-22} width={760} height={44} rx={16} fill="#505860" stroke="#14181C" strokeWidth="4" />
          <circle cx={-320} cy={0} r={34} fill="#3E454C" stroke="#14181C" strokeWidth="4" />
          <rect x={165} y={-44} width={78} height={88} rx={8} fill="#363D44" stroke="#101418" strokeWidth="4" />
        </g>
        <circle cx={960} cy={540} r={480} fill="#FFD58A" fillOpacity={0.12} filter="url(#lampGlowBlur)" />
      </g>
    );
  }
  const dripY = (frame * 12) % 440;
  const steam = (frame * 1.4) % 100;
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#121B26" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#plasterTex)" opacity={0.28} />
      {/* Corrugated tin eave overhang along top dripping cold winter dew */}
      <polygon points="0,0 1920,0 1920,170 0,210" fill="#252D36" stroke="#0E1318" strokeWidth="5" />
      {[280, 610, 1280, 1610].map((dx, i) => (
        <ellipse key={dx} cx={dx} cy={195 + ((dripY + i * 115) % 440)} rx={5} ry={14} fill="#A6C8E2" fillOpacity={0.75} />
      ))}
      {/* Warm golden-lit barred kitchen/dining window centered showing cozy family feast silhouette & curry steam! */}
      <g transform="translate(960, 560)">
        <circle cx={0} cy={0} r={540} fill="#FFB954" fillOpacity={0.22} filter="url(#lampGlowBlur)" />
        <rect x={-320} y={-230} width={640} height={460} fill="#DDA04E" stroke="#241910" strokeWidth="12" />
        {/* Warm steaming clay duck-curry pot silhouette inside window */}
        <ellipse cx={-30} cy={165} rx={135} ry={58} fill="#5C3216" />
        <path d={`M-60 ${105 - steam} Q-25 ${45 - steam} -70 ${-15 - steam}`} stroke="#FFF2CC" strokeOpacity={0.5} strokeWidth="14" fill="none" filter="url(#softMistBlur)" />
        <path d={`M25 ${110 - ((steam + 45) % 100)} Q60 ${50 - ((steam + 45) % 100)} 15 ${-10 - ((steam + 45) % 100)}`} stroke="#FFF2CC" strokeOpacity={0.45} strokeWidth="12" fill="none" filter="url(#softMistBlur)" />
        {/* Dark wrought-iron bars separating outside freezing night from warm inside */}
        {[-160, 0, 160].map((bx) => (
          <rect key={bx} x={bx - 8} y={-230} width={16} height={460} fill="#161C22" />
        ))}
        <rect x={-320} y={-8} width={640} height={16} fill="#161C22" />
      </g>
    </g>
  );
};

/**
 * 27. COLD RICE & EMPTY BARRED WINDOW TABLE INSERT (`S13_04`, L201–L203!)
 * Fixes #046/#047 (removed misplaced AllThirtyOneCalendar from S13_04!):
 * Shows untouched cold rice & whole fish heads under empty barred window where Ma used to look in!
 */
export const ColdRiceEmptyBarsInsert: React.FC<{ frame: number }> = ({ frame }) => {
  const mist = (frame * 0.9) % 1920;
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#252C34" />
      <rect x={0} y={0} width={1920} height={680} fill="url(#plasterTex)" opacity={0.35} />
      {/* Empty barred dining window in upper background — NOBODY peering in anymore! */}
      <g transform="translate(960, 290)">
        <rect x={-340} y={-190} width={680} height={380} fill="#465868" stroke="#1E1712" strokeWidth="12" />
        <ellipse cx={-120 + (mist * 0.15) % 240} cy={40} rx={240} ry={75} fill="#B8C8D4" fillOpacity={0.28} filter="url(#softMistBlur)" />
        {[-210, -70, 70, 210].map((bx) => (
          <rect key={bx} x={bx - 8} y={-190} width={16} height={380} fill="#14191F" />
        ))}
      </g>
      {/* Cold dark wooden dining table foreground */}
      <polygon points="120,640 1800,640 1920,1080 0,1080" fill="#463120" stroke="#1A110A" strokeWidth="5" />
      <polygon points="120,640 1800,640 1920,1080 0,1080" fill="url(#woodGrainTex)" opacity={0.75} />
      {/* Untouched gone-cold plate of rice + whole fish head (NO steam anymore!) */}
      <g transform="translate(960, 825)">
        <ellipse cx={10} cy={22} rx={275} ry={138} fill="#120C08" fillOpacity="0.45" />
        <ellipse cx={0} cy={0} rx={270} ry={134} fill="#ABB3B9" stroke="#262B30" strokeWidth="5" />
        <ellipse cx={0} cy={0} rx={216} ry={102} fill="#BAC2C8" />
        <path d="M-158 22 C-135 -68, 55 -72, 122 18 C52 62, -92 68, -158 22 Z" fill="#DCD8CE" stroke="#858075" strokeWidth="2.5" />
        <g transform="translate(68, 10) rotate(-6)">
          <ellipse cx={0} cy={12} rx={98} ry={48} fill="#8C4226" fillOpacity="0.82" />
          <path d="M-76 4 C-58 -34, 14 -44, 66 -20 C86 -8, 88 14, 68 28 C22 46, -46 42, -76 4 Z" fill="#784628" stroke="#28140A" strokeWidth="3.5" />
          <ellipse cx={-28} cy={-6} rx={12} ry={10} fill="#E2DCD0" stroke="#2A180D" strokeWidth="2.4" />
          <circle cx={-30} cy={-6} r={5} fill="#1A1310" />
        </g>
      </g>
    </g>
  );
};

/**
 * 25. TIN SHEETS & TWO TINY KNIT CAPS MEMORY INSERT (`S11_07`, L172–L175)
 * Visualizes Imam reading Ma's letter: "কামালের ঘরের টিন কিনার টাকা, নাতিদের দুইটা টুপি, আর রাসেলের নীল সোয়েটার"
 */
export const LetterGiftMemoryInsert: React.FC<{ mode: "tin_sheets" | "knit_caps"; frame: number }> = ({
  mode,
  frame,
}) => {
  const glow = 0.85 + Math.sin(frame * 0.08) * 0.12;
  if (mode === "tin_sheets") {
    return (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#46382B" />
        <rect x={0} y={0} width={1920} height={1080} fill="url(#plasterTex)" opacity={0.35} />
        <circle cx={960} cy={520} r={620} fill="#FFE2A4" fillOpacity={0.22 * glow} filter="url(#lampGlowBlur)" />
        {/* Two shiny new stacked bundles of corrugated tin roof sheets (দুই বান্ডিল নতুন ঢেউটিন) */}
        <g transform="translate(960, 610)">
          <polygon points="-580,145 -320,-135 580,-135 420,145" fill="#9AA8B2" stroke="#242C32" strokeWidth="5" />
          <polygon points="-580,145 -320,-135 580,-135 420,145" fill="url(#tinRoofTex)" />
          <polygon points="-580,145 420,145 420,235 -580,235" fill="#6F7C86" stroke="#242C32" strokeWidth="5" />
          {/* Steel strapping bands tying the 2 bundles */}
          <path d="M-240 -135 L-380 145 L-380 235 M220 -135 L110 145 L110 235" stroke="#2A2622" strokeWidth="14" fill="none" />
        </g>
        <text x={960} y={240} textAnchor="middle" fill="#F2E8D5" fontSize={44} fontWeight={700} fontFamily="Noto Serif Bengali, serif" opacity={0.85}>
          কামালের চালের জন্য দুই বান্ডিল নতুন টিন
        </text>
      </g>
    );
  }
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#5E4632" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#bambooWeaveTex)" opacity={0.42} />
      <circle cx={960} cy={540} r={540} fill="#FFD98E" fillOpacity={0.28 * glow} filter="url(#lampGlowBlur)" />
      {/* Crisp white shroud cloth cradling two warm toddler winter knit caps */}
      <ellipse cx={960} cy={580} rx={580} ry={290} fill="#EFECE2" stroke="#5A5246" strokeWidth="5" />
      <g transform="translate(720, 560) rotate(-10)">
        <path d="M-135 65 C-125 -95, 125 -95, 135 65 Z" fill="#A67E44" stroke="#2A1E0E" strokeWidth="5" />
        <rect x={-148} y={35} width={296} height={54} rx={14} fill="#8C6734" stroke="#2A1E0E" strokeWidth="4.5" />
        <circle cx={0} cy={-82} r={28} fill="#D4AE6E" stroke="#2A1E0E" strokeWidth="4" />
      </g>
      <g transform="translate(1200, 565) rotate(10)">
        <path d="M-135 65 C-125 -95, 125 -95, 135 65 Z" fill="#8E4246" stroke="#2A1214" strokeWidth="5" />
        <rect x={-148} y={35} width={296} height={54} rx={14} fill="#723236" stroke="#2A1214" strokeWidth="4.5" />
        <circle cx={0} cy={-82} r={28} fill="#C26A6E" stroke="#2A1214" strokeWidth="4" />
      </g>
    </g>
  );
};

