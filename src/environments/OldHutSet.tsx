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
 * Key Environment 4: Old Thatched Hut Interior (Warm Memory Palette — SEQ 02 Childhood)
 * Woven bamboo walls, mud floor, flickering warm kupi kerosene lamp, clay sora & rice plates.
 */
export const OldHutSet: React.FC<OldHutSetProps> = ({ frame = 0, children }) => {
  const p = SCENE_PALETTES.memory_warm;
  const flicker = 1 + Math.sin(frame * 0.35) * 0.04 + Math.cos(frame * 0.21) * 0.03;

  return (
    <g>
      <defs>
        <radialGradient id="kupiRoomGlow" cx="46%" cy="62%" r="62%">
          <stop offset="0%" stopColor="#FFC76E" stopOpacity={0.55 * flicker} />
          <stop offset="45%" stopColor="#B86F35" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#1D140F" stopOpacity="0.82" />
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
        <rect x={0} y={0} width={210} height={195} fill="#364050" stroke="#241810" strokeWidth="3" />
        <line x1={70} y1={0} x2={70} y2={195} stroke="#2A1D14" strokeWidth="6" />
        <line x1={140} y1={0} x2={140} y2={195} stroke="#2A1D14" strokeWidth="6" />
      </g>

      {/* Hand-swept earthen mud floor */}
      <rect x={0} y={730} width={1920} height={350} fill="#6F563E" stroke="#241810" strokeWidth="2.5" />
      <rect x={0} y={730} width={1920} height={350} fill="url(#earthCourtyardTex)" />

      {/* Woven pati / hogla floor mat (পাটি) */}
      <polygon
        points="420,830 1510,830 1630,1040 300,1040"
        fill="#A98B5E"
        stroke="#3C2D1B"
        strokeWidth="2.4"
      />
      <polygon points="420,830 1510,830 1630,1040 300,1040" fill="url(#bambooWeaveTex)" />

      {/* Clay shelf pots in background left */}
      <g transform="translate(310, 678)">
        <ellipse cx={0} cy={42} rx={58} ry={48} fill="#7B4D36" stroke="#261710" strokeWidth="2.2" />
        <ellipse cx={0} cy={-4} rx={26} ry={10} fill="#5C3725" stroke="#261710" strokeWidth="2" />
        <ellipse cx={96} cy={52} rx={44} ry={38} fill="#885940" stroke="#261710" strokeWidth="2.2" />
      </g>

      {/* MIDGROUND CHARACTERS (Young widow Ma, 7yo Rasel, 11yo Kamal) */}
      {children}

      {/* Foreground dining props: two rice plates & Ma's clay sora (মাটির সরা) of warm rice starch */}
      <g transform="translate(950, 918)">
        {/* Ma's clay sora with warm rice starch */}
        <ellipse cx={-125} cy={12} rx={44} ry={16} fill="#7C4B34" stroke="#241610" strokeWidth="2" />
        <ellipse cx={-125} cy={8} rx={36} ry={11} fill="#E4DCC8" />
        {/* Boys' rice plates */}
        <ellipse cx={68} cy={16} rx={48} ry={15} fill="#B8B6AC" stroke="#2B2825" strokeWidth="2" />
        <ellipse cx={68} cy={12} rx={34} ry={10} fill="#F2EDE1" />
        <ellipse cx={210} cy={16} rx={48} ry={15} fill="#B8B6AC" stroke="#2B2825" strokeWidth="2" />
        <ellipse cx={210} cy={12} rx={34} ry={10} fill="#F2EDE1" />
      </g>

      {/* Traditional tin kupi kerosene lamp (কুপি বাতি) */}
      <g transform="translate(882, 868)">
        <ellipse cx={0} cy={22} rx={24} ry={7} fill="#1E130B" fillOpacity="0.45" />
        <path d="M-16 18 L-12 -14 L12 -14 L16 18 Z" fill="#686058" stroke="#1E1610" strokeWidth="2" />
        <rect x={-4} y={-24} width={8} height={10} fill="#36302B" />
        {/* Warm teardrop flame */}
        <path
          d={`M0 ${-54 * flicker} C10 -38, 9 -24, 0 -22 C-9 -24, -10 -38, 0 ${-54 * flicker} Z`}
          fill="#FFBF47"
        />
        <path d="M0 -42 C5 -34, 4 -26, 0 -25 C-4 -26, -5 -34, 0 -42 Z" fill="#FFF3C4" />
        {/* Soft lamp halo */}
        <circle
          cx={0}
          cy={-36}
          r={130 * flicker}
          fill={p.practicalWarm}
          fillOpacity="0.28"
          filter="url(#lampGlowBlur)"
        />
      </g>

      {/* Warm enveloping kupi lighting & vignette */}
      <rect x={0} y={0} width={1920} height={1080} fill="url(#kupiRoomGlow)" pointerEvents="none" />
    </g>
  );
};
