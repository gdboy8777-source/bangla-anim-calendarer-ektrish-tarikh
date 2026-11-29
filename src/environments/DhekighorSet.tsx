import React from "react";
import { SCENE_PALETTES } from "../styles/palette";
import { AmbientLifeLayer, BananaPlant, BambooGrove, ClayKolshiCluster } from "./BanglaWorldElements";

export type DhekighorSetProps = {
  frame?: number;
  mood?: "winter_night" | "winter_dawn" | string;
  showTorchCone?: boolean;
  showTorchBeam?: boolean;
  /** Tilt angle in degrees for wooden dheki beam rocking around fulcrum (S02_04 paddy husking) */
  dhekiTiltDeg?: number;
  /** Show active paddy-husking props (burlap paddy sack, golden paddy mound, bamboo kula & grab-rail) for S02_04 */
  showHuskingProps?: boolean;
  children?: React.ReactNode;
};

/**
 * Key Environment 3: Authentic Rural Bangladeshi Dhekighor & Mud Hearth
 * Rebuilt from authentic Bangladeshi dheki visual references:
 * - Weathered corrugated tin & cracked mud walls with monsoon moss base
 * - Heavy chamfered wooden dheki beam pivoting cleanly around twin timber fulcrum posts
 * - Bamboo grab-rail crossbar (ধরার বাঁশ) that Young Widow Ma grips while pedaling in S02_04
 * - Burlap paddy sack (চটের বস্তা), golden paddy mound, woven bamboo kula, terracotta pot & mud chula with charred wood
 * - Lush bamboo grove & banana leaves visible outside doorway + volumetric dawn/moonlight dust shafts!
 */
export const DhekighorSet: React.FC<DhekighorSetProps> = ({
  frame = 0,
  mood = "winter_night",
  showTorchCone: rawTorchCone = false,
  showTorchBeam = false,
  dhekiTiltDeg = 0,
  showHuskingProps = false,
  children,
}) => {
  const showTorchCone = rawTorchCone || showTorchBeam;
  const isDawn = mood === "winter_dawn";
  const p = isDawn ? SCENE_PALETTES.winter_dawn : SCENE_PALETTES.winter_night;
  const huskGlow = showHuskingProps ? Math.abs(Math.sin(frame * 0.16)) : 0;

  return (
    <g>
      <defs>
        <linearGradient id={`dhekiSky_${isDawn ? "dawn" : "night"}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isDawn ? "#697E90" : "#0A121D"} />
          <stop offset="100%" stopColor={isDawn ? "#D4DFE4" : "#223447"} />
        </linearGradient>
        <linearGradient id="torchBeamGrad" x1="0" y1="0.2" x2="1" y2="0.8">
          <stop offset="0%" stopColor="#FAF0CC" stopOpacity="0.52" />
          <stop offset="65%" stopColor="#E6CF9E" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#E6CF9E" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Sky & rural foliage visible through broken doorway left */}
      <rect x={0} y={0} width={1920} height={1080} fill={`url(#dhekiSky_${isDawn ? "dawn" : "night"})`} />
      <BambooGrove x={125} y={640} scale={0.95} frame={frame} night={!isDawn} seed={2} />
      <BananaPlant x={315} y={690} scale={0.95} frame={frame} night={!isDawn} seed={4} />
      <rect x={0} y={600} width={480} height={220} fill={isDawn ? "#6B7474" : "#15202B"} opacity={0.7} />

      {/* Weathered corrugated tin & cracked mud-plaster back wall */}
      <polygon
        points="430,140 1920,66 1920,765 430,765"
        fill={isDawn ? "#625D56" : "#2A2B2F"}
        stroke="#0E1217"
        strokeWidth="3"
      />
      <polygon points="430,140 1920,66 1920,765 430,765" fill="url(#tinRoofTex)" opacity={0.45} />
      <polygon points="430,140 1920,66 1920,765 430,765" fill="url(#plasterTex)" />
      {/* Authentic lower damp moss & mud plinth */}
      <rect x={430} y={595} width={1490} height={170} fill="url(#mossWallBaseGrad)" />
      <path
        d="M680 250 L712 340 L696 420 M1420 220 L1390 310 L1412 410"
        stroke="#15171A"
        strokeOpacity="0.55"
        strokeWidth="2.5"
        fill="none"
      />

      {/* Volumetric cold moonlight OR misty winter dawn sunbeam streaming through doorway */}
      <polygon
        points="0,200 430,175 1380,960 360,990 0,880"
        fill={isDawn ? "#EEF4F8" : "#80A6C8"}
        fillOpacity={isDawn ? 0.28 : 0.14}
        filter="url(#softMistBlur)"
      />

      {/* Slanted corroded corrugated tin roof overhead with exposed bamboo rafters */}
      <polygon points="0,0 1920,0 1920,120 420,208 0,130" fill={isDawn ? "#434E56" : "#1E2730"} stroke="#0B1015" strokeWidth="3" />
      <polygon points="0,0 1920,0 1920,120 420,208 0,130" fill="url(#tinRoofTex)" />

      {/* Structural bamboo posts */}
      <rect x={416} y={136} width={32} height={645} fill={isDawn ? "#5E4B37" : "#362C22"} stroke="#0E1217" strokeWidth="2.5" />
      <rect x={1820} y={66} width={34} height={715} fill={isDawn ? "#524130" : "#2E251D"} stroke="#0E1217" strokeWidth="2.5" />

      {/* Damp hand-packed earthen mud floor */}
      <polygon points="0,730 430,750 1920,750 1920,1080 0,1080" fill={isDawn ? "#6B5E4E" : "#232528"} stroke="#0D1014" strokeWidth="2.5" />
      <polygon points="0,730 430,750 1920,750 1920,1080 0,1080" fill="url(#earthCourtyardTex)" />

      {/* Authentic wooden Dheki (ঢেঁকি) with twin fulcrum posts, mortar pit & bamboo grab-rail (ধরার বাঁশ) */}
      <g transform="translate(1150, 565)">
        {/* Bamboo support crossbar grab-rail on right where woman holds while pedaling */}
        {showHuskingProps && (
          <g>
            <rect x={385} y={-20} width={14} height={240} fill="#6B563A" stroke="#22190F" strokeWidth="2" />
            <rect x={535} y={-20} width={14} height={240} fill="#6B563A" stroke="#22190F" strokeWidth="2" />
            <rect x={372} y={12} width={186} height={14} rx={4} fill="#7B6444" stroke="#22190F" strokeWidth="2.2" />
          </g>
        )}
        {/* Twin fulcrum timber posts */}
        <rect x={312} y={92} width={28} height={122} fill={isDawn ? "#5E4936" : "#3B2E22"} stroke="#111418" strokeWidth="2.4" />
        <rect x={312} y={92} width={28} height={122} fill="url(#woodGrainTex)" />
        {/* Recessed stone mortar pit (গর্ত) with golden paddy when husking */}
        <ellipse cx={-181} cy={214} rx={44} ry={14} fill="#181A1E" stroke="#424448" strokeWidth="2.2" />
        {showHuskingProps && (
          <g>
            <ellipse cx={-181} cy={212} rx={30} ry={9} fill="#C9A24B" />
            {/* Flying golden paddy chaff puff on pounder impact */}
            <circle cx={-181} cy={196 - huskGlow * 18} r={22} fill="#E6CF8E" fillOpacity={0.28 * (1 - huskGlow)} filter="url(#softMistBlur)" />
          </g>
        )}
        {/* Articulated heavy chamfered wooden dheki beam + vertical pounder head (মুষল) */}
        <g transform={`rotate(${dhekiTiltDeg}, 326, 108)`}>
          <polygon points="-245,122 525,62 528,98 -240,164" fill={isDawn ? "#73583F" : "#49392B"} stroke="#111418" strokeWidth="2.8" />
          <polygon points="-245,122 525,62 528,98 -240,164" fill="url(#woodGrainTex)" />
          <rect x={-196} y={138} width={30} height={74} rx={4} fill={isDawn ? "#634B35" : "#3E3024"} stroke="#111418" strokeWidth="2.4" />
          {/* Iron band ring at pounder tip */}
          <rect x={-197} y={200} width={32} height={9} fill="#363B40" stroke="#111418" strokeWidth="1.5" />
        </g>
      </g>

      {/* Authentic paddy-husking rural props in S02_04 (burlap paddy sack, golden rice mound, woven kula & clay pot) */}
      {showHuskingProps && (
        <g>
          {/* Bulging burlap sack of paddy (চটের বস্তা) */}
          <path d="M510 780 C495 720, 520 650, 560 640 L615 645 C648 675, 655 745, 640 790 Z" fill="#A68C60" stroke="#2D2315" strokeWidth="2.5" />
          <path d="M510 780 C495 720, 520 650, 560 640 L615 645 C648 675, 655 745, 640 790 Z" fill="url(#bambooWeaveTex)" opacity={0.45} />
          {/* Golden unhusked paddy mound & woven bamboo winnowing fan (কুলা) */}
          <path d="M770 815 Q850 755 935 815 Z" fill="#CCA34C" stroke="#5E4618" strokeWidth="2" />
          <path d="M980 835 L1085 815 C1105 845, 1085 875, 990 868 Z" fill="#B89458" stroke="#302312" strokeWidth="2.2" />
          <ClayKolshiCluster x={460} y={845} scale={0.92} />
        </g>
      )}

      {/* HERO PROP: Cold earthen mud chula (মাটির চুলা) with charred firewood & dead grey-white ash */}
      <g transform="translate(650, 835)">
        <ellipse cx={0} cy={52} rx={152} ry={34} fill="#0D1014" fillOpacity="0.62" />
        <path
          d="M-130 24 C-126 -38, -68 -58, 0 -58 C68 -58, 126 -38, 130 24 C104 54, -104 54, -130 24 Z"
          fill={isDawn ? "#5E554B" : "#3E3A36"}
          stroke="#121417"
          strokeWidth="2.8"
        />
        <path
          d="M-64 38 C-56 -8, 56 -8, 64 38 C28 50, -28 50, -64 38 Z"
          fill="#1B1D20"
          stroke="#111316"
          strokeWidth="2"
        />
        {/* Cold ash pile & charred sticks */}
        <ellipse cx={0} cy={38} rx={46} ry={14} fill="#8E9296" fillOpacity="0.65" />
        <path d="M-28 36 L24 42 M-18 44 L34 32" stroke="#24201E" strokeWidth="5.5" strokeLinecap="round" />
      </g>

      {/* MIDGROUND CHARACTERS */}
      {children}

      {/* Optional dramatic flashlight cone sweep from left doorway */}
      {showTorchCone && (
        <polygon points="0,310 1480,680 1200,1080 0,880" fill="url(#torchBeamGrad)" pointerEvents="none" />
      )}

      {/* Drifting winter mist / dust motes */}
      <AmbientLifeLayer frame={frame} mode={isDawn ? "winter_dawn" : "winter_night"} />
      <rect x={0} y={0} width={1920} height={1080} fill={p.ambientCoolOverlay} fillOpacity={p.ambientCoolOpacity * 0.85} pointerEvents="none" />
    </g>
  );
};
