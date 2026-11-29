import React from "react";
import { SCENE_PALETTES } from "../styles/palette";

export type OldHutSetProps = {
  frame?: number;
  variant?: "interior" | "exterior";
  mood?: string;
  showKupiLamp?: boolean;
  children?: React.ReactNode;
};

/**
 * Key Environment 4: Old Thatched Homestead (Warm Memory Palette — SEQ 02 Childhood)
 * Supports BOTH:
 * - variant="exterior": Weathered thatched roof hut, earthen 20-haat courtyard, bamboo fence, clay pots & rural skyline (S02_01, S02_03)
 * - variant="interior": Woven bamboo walls, mud floor, pati mat, flickering kupi lamp (S02_02, S02_05, S02_06, S03_01)
 */
export const OldHutSet: React.FC<OldHutSetProps> = ({
  frame = 0,
  variant = "interior",
  showKupiLamp = true,
  children,
}) => {
  const p = SCENE_PALETTES.memory_warm;
  const flicker = 1 + Math.sin(frame * 0.35) * 0.04 + Math.cos(frame * 0.21) * 0.03;

  if (variant === "exterior") {
    const cloudDrift = Math.sin(frame * 0.008) * 28;
    return (
      <g>
        <defs>
          <linearGradient id="oldHutExtSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={p.skyTop} />
            <stop offset="55%" stopColor={p.skyMid} />
            <stop offset="100%" stopColor={p.skyHorizon} />
          </linearGradient>
        </defs>
        {/* Warm nostalgic rural sky */}
        <rect x={0} y={0} width={1920} height={600} fill="url(#oldHutExtSky)" />
        {/* Soft distant warm mist & palm grove skyline */}
        <g transform={`translate(${cloudDrift}, 0)`}>
          <path d="M0 540 Q320 420 680 485 T1420 450 T1920 500 L1920 610 L0 610 Z" fill={p.distantTrees} />
          {[220, 310, 1520, 1630, 1740].map((tx, idx) => (
            <g key={idx} transform={`translate(${tx}, 445)`}>
              <path d="M0 120 Q4 55 8 0" stroke="#3E3228" strokeWidth="9" fill="none" />
              <path d="M8 0 Q-32 -14 -58 14 M8 0 Q-18 -34 -36 -46 M8 0 Q38 -22 62 6 M8 0 Q26 -38 42 -48" stroke="#362C22" strokeWidth="6" fill="none" strokeLinecap="round" />
            </g>
          ))}
        </g>

        {/* Earthen 20-haat courtyard ground */}
        <rect x={0} y={590} width={1920} height={490} fill={p.groundNear} />
        <rect x={0} y={590} width={1920} height={490} fill="url(#earthCourtyardTex)" />

        {/* Low bamboo boundary fence across far courtyard */}
        <line x1={120} y1={635} x2={1800} y2={635} stroke="#634C36" strokeWidth="7" />
        <line x1={120} y1={670} x2={1800} y2={670} stroke="#5A4430" strokeWidth="6" />
        {[180, 420, 660, 1340, 1580, 1780].map((fx) => (
          <rect key={fx} x={fx} y={605} width={14} height={95} fill="#523E2B" stroke="#241910" strokeWidth="1.8" />
        ))}

        {/* Old weathered thatched village hut (ছনের ভাঙা ঘর) center-left */}
        <g transform="translate(960, 560)">
          {/* Raised mud plinth (মাটির ভিটা) */}
          <polygon points="-440,175 440,175 475,215 -475,215" fill="#7C6348" stroke="#2A1E15" strokeWidth="2.8" />
          {/* Woven bamboo walls */}
          <rect x={-390} y={-25} width={780} height={200} fill="#8D7153" stroke="#2A1E15" strokeWidth="2.8" />
          <rect x={-390} y={-25} width={780} height={200} fill="url(#bambooWeaveTex)" />
          {/* Low wooden doorway */}
          <rect x={-72} y={18} width={144} height={157} fill="#31241A" stroke="#1E150F" strokeWidth="3" />
          {/* Small bamboo-barred window */}
          <rect x={160} y={32} width={125} height={85} fill="#382B20" stroke="#1E150F" strokeWidth="2.6" />
          {/* Weathered pitched thatched roof (খড়ের চাল) */}
          <polygon points="-470,12 -335,-165 335,-165 470,12" fill="#7A6142" stroke="#261B12" strokeWidth="3.2" />
          <polygon points="-470,12 -335,-165 335,-165 470,12" fill="url(#bambooWeaveTex)" opacity={0.65} />
          <line x1={-335} y1={-165} x2={335} y2={-165} stroke="#4A3825" strokeWidth="8" />
          {/* Clay water pots beside verandah */}
          <ellipse cx={-295} cy={168} rx={36} ry={28} fill="#8C543A" stroke="#261710" strokeWidth="2.2" />
          <ellipse cx={-232} cy={176} rx={26} ry={22} fill="#986145" stroke="#261710" strokeWidth="2" />
        </g>

        {/* Midground characters */}
        {children}

        {/* Warm nostalgic sunlight overlay */}
        <rect x={0} y={0} width={1920} height={1080} fill={p.ambientCoolOverlay} fillOpacity={p.ambientCoolOpacity} pointerEvents="none" />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <radialGradient id="kupiRoomGlow" cx="46%" cy="62%" r="62%">
          <stop offset="0%" stopColor="#FFC76E" stopOpacity={showKupiLamp ? 0.55 * flicker : 0.16} />
          <stop offset="45%" stopColor="#B86F35" stopOpacity={showKupiLamp ? 0.22 : 0.08} />
          <stop offset="100%" stopColor="#1D140F" stopOpacity={showKupiLamp ? 0.82 : 0.36} />
        </radialGradient>
      </defs>

      {/* Woven bamboo hut back wall */}
      <rect x={0} y={0} width={1920} height={740} fill="#6C523B" />
      <rect x={0} y={0} width={1920} height={740} fill="url(#bambooWeaveTex)" />

      {/* Vertical structural bamboo posts */}
      {[180, 740, 1290, 1780].map((px) => (
        <rect key={px} x={px} y={0} width={28} height={750} fill="#4D3725" stroke="#241810" strokeWidth="2.4" />
      ))}

      {/* Sloped thatched eaves top */}
      <polygon points="0,0 1920,0 1920,125 0,165" fill="#3D2B1E" stroke="#1E140D" strokeWidth="2.5" />

      {/* Small wooden window shutter showing dusk rural sky */}
      <g transform="translate(1420, 210)">
        <rect x={0} y={0} width={210} height={195} fill={showKupiLamp ? "#364050" : "#9AA8B2"} stroke="#241810" strokeWidth="3" />
        <line x1={70} y1={0} x2={70} y2={195} stroke="#2A1D14" strokeWidth="6" />
        <line x1={140} y1={0} x2={140} y2={195} stroke="#2A1D14" strokeWidth="6" />
      </g>

      {/* Hand-swept earthen mud floor */}
      <rect x={0} y={730} width={1920} height={350} fill="#6F563E" stroke="#241810" strokeWidth="2.5" />
      <rect x={0} y={730} width={1920} height={350} fill="url(#earthCourtyardTex)" />

      {/* Woven pati / hogla floor mat (পাটি) */}
      <polygon points="420,830 1510,830 1630,1040 300,1040" fill="#A98B5E" stroke="#3C2D1B" strokeWidth="2.4" />
      <polygon points="420,830 1510,830 1630,1040 300,1040" fill="url(#bambooWeaveTex)" />

      {/* Clay shelf pots in background left */}
      <g transform="translate(310, 678)">
        <ellipse cx={0} cy={42} rx={58} ry={48} fill="#7B4D36" stroke="#261710" strokeWidth="2.2" />
        <ellipse cx={0} cy={-4} rx={26} ry={10} fill="#5C3725" stroke="#261710" strokeWidth="2" />
        <ellipse cx={96} cy={52} rx={44} ry={38} fill="#885940" stroke="#261710" strokeWidth="2.2" />
      </g>

      {/* MIDGROUND CHARACTERS (Young widow Ma, 7yo Rasel, 11yo Kamal) */}
      {children}

      {/* Foreground dining props & kupi lamp when lit */}
      {showKupiLamp && (
        <g>
          <g transform="translate(950, 918)">
            <ellipse cx={-125} cy={12} rx={44} ry={16} fill="#7C4B34" stroke="#241610" strokeWidth="2" />
            <ellipse cx={-125} cy={8} rx={36} ry={11} fill="#E4DCC8" />
            <ellipse cx={68} cy={16} rx={48} ry={15} fill="#B8B6AC" stroke="#2B2825" strokeWidth="2" />
            <ellipse cx={68} cy={12} rx={34} ry={10} fill="#F2EDE1" />
            <ellipse cx={210} cy={16} rx={48} ry={15} fill="#B8B6AC" stroke="#2B2825" strokeWidth="2" />
            <ellipse cx={210} cy={12} rx={34} ry={10} fill="#F2EDE1" />
          </g>
          <g transform="translate(882, 868)">
            <ellipse cx={0} cy={22} rx={24} ry={7} fill="#1E130B" fillOpacity="0.45" />
            <path d="M-16 18 L-12 -14 L12 -14 L16 18 Z" fill="#686058" stroke="#1E1610" strokeWidth="2" />
            <rect x={-4} y={-24} width={8} height={10} fill="#36302B" />
            <path d={`M0 ${-54 * flicker} C10 -38, 9 -24, 0 -22 C-9 -24, -10 -38, 0 ${-54 * flicker} Z`} fill="#FFBF47" />
            <path d="M0 -42 C5 -34, 4 -26, 0 -25 C-4 -26, -5 -34, 0 -42 Z" fill="#FFF3C4" />
            <circle cx={0} cy={-36} r={130 * flicker} fill={p.practicalWarm} fillOpacity="0.28" filter="url(#lampGlowBlur)" />
          </g>
        </g>
      )}

      {/* Enveloping lighting & vignette */}
      <rect x={0} y={0} width={1920} height={1080} fill="url(#kupiRoomGlow)" pointerEvents="none" />
    </g>
  );
};
