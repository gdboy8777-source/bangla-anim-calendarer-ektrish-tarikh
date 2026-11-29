import React from "react";
import { SCENE_PALETTES } from "../styles/palette";

export type DhekighorSetProps = {
  frame?: number;
  mood?: "winter_night" | "winter_dawn" | string;
  showTorchCone?: boolean;
  showTorchBeam?: boolean;
  /** Tilt angle in degrees for wooden dheki beam rocking around fulcrum (S02_04 paddy husking) */
  dhekiTiltDeg?: number;
  children?: React.ReactNode;
};

/**
 * Key Environment 3: Broken Dhekighor & Cold Mud Hearth (Winter Night — SEQ 01, SEQ 10, SEQ 13; Winter Dawn — SEQ 02)
 * Slanted rusted tin roof, old wooden dheki beam (pivots around fulcrum), cracked mud wall, cold ash in mud chula.
 */
export const DhekighorSet: React.FC<DhekighorSetProps> = ({
  frame = 0,
  mood = "winter_night",
  showTorchCone: rawTorchCone = false,
  showTorchBeam = false,
  dhekiTiltDeg = 0,
  children,
}) => {
  const showTorchCone = rawTorchCone || showTorchBeam;
  const isDawn = mood === "winter_dawn";
  const p = isDawn ? SCENE_PALETTES.winter_dawn : SCENE_PALETTES.winter_night;
  const mistShift = Math.sin(frame * 0.015) * 24;

  return (
    <g>
      {/* Sky through broken gap on left (winter dawn mist OR cold indigo night) */}
      <defs>
        <linearGradient id={`dhekiSky_${isDawn ? "dawn" : "night"}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isDawn ? "#697B8C" : "#0B131E"} />
          <stop offset="100%" stopColor={isDawn ? "#BCC6CC" : "#233447"} />
        </linearGradient>
        <radialGradient id="coldMoonPool" cx="35%" cy="55%" r="55%">
          <stop offset="0%" stopColor={isDawn ? "#DCE6EC" : "#89A9C5"} stopOpacity={isDawn ? 0.34 : 0.22} />
          <stop offset="100%" stopColor={isDawn ? "#6A7885" : "#0C141E"} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="torchBeamGrad" x1="0" y1="0.2" x2="1" y2="0.8">
          <stop offset="0%" stopColor="#F8E7BF" stopOpacity="0.48" />
          <stop offset="65%" stopColor="#E6CF9E" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#E6CF9E" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect x={0} y={0} width={1920} height={1080} fill={`url(#dhekiSky_${isDawn ? "dawn" : "night"})`} />

      {/* Distant courtyard & faint structures */}
      <rect x={0} y={540} width={520} height={240} fill={isDawn ? "#6D7678" : "#18222D"} />
      <rect x={72} y={405} width={175} height={195} fill={isDawn ? "#5E5A54" : "#252226"} stroke="#0D1218" strokeWidth="2" />
      <rect x={125} y={470} width={34} height={42} fill="#C58E49" fillOpacity={isDawn ? 0.1 : 0.25} />
      <rect x={305} y={425} width={160} height={175} fill={isDawn ? "#5A6267" : "#222931"} stroke="#0D1218" strokeWidth="2" />

      {/* Cracked mud-plaster back wall of broken dhekighor */}
      <polygon
        points="440,145 1920,70 1920,760 440,760"
        fill={isDawn ? "#5E5A54" : "#2A2B2E"}
        stroke="#0E1217"
        strokeWidth="3"
      />
      <polygon points="440,145 1920,70 1920,760 440,760" fill="url(#plasterTex)" />
      {/* Subtle damp wall base & organic mud plaster flaking */}
      <rect x={440} y={620} width={1480} height={140} fill="#191B1E" fillOpacity={isDawn ? 0.22 : 0.45} />
      <path
        d="M680 250 L712 340 L696 420 L710 470 M1420 220 L1390 310 L1412 410 M1030 310 L1052 385"
        stroke="#15171A"
        strokeWidth="2.8"
        fill="none"
      />
      {/* Slanted dawn fog / cold moonlight beam streaming through doorway */}
      <polygon
        points="0,240 440,210 1240,940 380,980 0,880"
        fill={isDawn ? "#DCE4EA" : "#7DA2C2"}
        fillOpacity={isDawn ? 0.24 : 0.11}
        filter="url(#softMistBlur)"
      />

      {/* Slanted corroded corrugated tin roof overhead */}
      <polygon points="0,0 1920,0 1920,120 420,210 0,130" fill={isDawn ? "#434E56" : "#1F2831"} stroke="#0B1015" strokeWidth="3" />
      <polygon points="0,0 1920,0 1920,120 420,210 0,130" fill="url(#tinRoofTex)" />

      {/* Weathered bamboo support posts */}
      <rect x={422} y={140} width={30} height={635} fill={isDawn ? "#594836" : "#362C22"} stroke="#0E1217" strokeWidth="2.5" />
      <rect x={1820} y={70} width={34} height={710} fill={isDawn ? "#4E3F30" : "#2F261E"} stroke="#0E1217" strokeWidth="2.5" />

      {/* Damp earthen mud floor */}
      <polygon points="0,730 440,750 1920,750 1920,1080 0,1080" fill={isDawn ? "#5E584E" : "#232528"} stroke="#0D1014" strokeWidth="2.5" />
      <polygon points="0,730 440,750 1920,750 1920,1080 0,1080" fill="url(#earthCourtyardTex)" />

      {/* Wooden dheki (ঢেঁকি) — pivots cleanly around fulcrum when husking paddy in S02_04! */}
      <g transform="translate(1150, 565)">
        {/* Fulcrum timber posts */}
        <rect x={320} y={96} width={28} height={110} fill={isDawn ? "#5C4736" : "#3A2D22"} stroke="#111418" strokeWidth="2.2" />
        {/* Stone mortar pit (গর্ত) */}
        <ellipse cx={-181} cy={210} rx={38} ry={12} fill="#16181C" stroke="#3A3C40" strokeWidth="2" />
        {/* Articulated heavy horizontal timber beam + pounder head */}
        <g transform={`rotate(${dhekiTiltDeg}, 334, 108)`}>
          <polygon points="-240,122 520,62 524,96 -236,162" fill={isDawn ? "#6B543E" : "#46372A"} stroke="#111418" strokeWidth="2.6" />
          <rect x={-195} y={140} width={28} height={68} rx={4} fill={isDawn ? "#5E4834" : "#3E3024"} stroke="#111418" strokeWidth="2.2" />
        </g>
      </g>

      {/* HERO PROP: Cold earthen mud chula (মাটির চুলা) with dead grey-white ash */}
      <g transform="translate(650, 825)">
        <ellipse cx={0} cy={52} rx={148} ry={34} fill="#0D1014" fillOpacity="0.65" />
        {/* Raised mud stove rim */}
        <path
          d="M-128 24 C-124 -36, -68 -56, 0 -56 C68 -56, 124 -36, 128 24 C104 54, -104 54, -128 24 Z"
          fill="#3E3A36"
          stroke="#121417"
          strokeWidth="2.8"
        />
        {/* Stove mouth opening */}
        <path
          d="M-64 38 C-56 -8, 56 -8, 64 38 C28 50, -28 50, -64 38 Z"
          fill="#1B1D20"
          stroke="#111316"
          strokeWidth="2"
        />
        {/* Cold dead ash heap spilling slightly out front */}
        <ellipse cx={4} cy={36} rx={72} ry={21} fill="#5C6268" />
        <ellipse cx={16} cy={40} rx={48} ry={13} fill="#727A82" fillOpacity="0.72" />
        {/* Charred unlit wood stub */}
        <path d="M-42 36 L14 26 L18 33 L-38 43 Z" fill="#1E1F22" />
      </g>

      {/* MIDGROUND CHARACTERS (Ma curled beside chula, or Rasel & Kamal 3 years later) */}
      {children}

      {/* Cold Poush mist drifting through broken doorway */}
      <ellipse
        cx={360 + mistShift}
        cy={660}
        rx={420}
        ry={160}
        fill={p.fogColor}
        fillOpacity="0.24"
        filter="url(#softMistBlur)"
        pointerEvents="none"
      />
      {/* Cold moonlit pool */}
      <rect x={0} y={0} width={1920} height={1080} fill="url(#coldMoonPool)" pointerEvents="none" />

      {/* Optional flashlight cone (SEQ 10 midnight discovery) */}
      {showTorchCone && (
        <polygon
          points="0,320 1420,660 1120,1080 0,880"
          fill="url(#torchBeamGrad)"
          pointerEvents="none"
        />
      )}
    </g>
  );
};
