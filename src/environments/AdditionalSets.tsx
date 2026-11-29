import React from "react";
import { HERO_COLORS, MoodPreset, SCENE_PALETTES } from "../styles/palette";
import {
  AsthmaInhaler,
  BlueWoolSweater,
  ClothBundle,
  DentedTinPlate,
  HorlicksJar,
  WallCalendarProp,
} from "../props/HeroProps";

/**
 * Macro/ECU Wall Calendar Set (S01_01, S08_04, S14_01)
 */
export const WallCalendarCloseUpSet: React.FC<{
  mood?: MoodPreset;
  frame?: number;
  crossedUntil?: number;
  highlightDay31?: boolean;
  fadeCrossesProgress?: number;
  monthMode?: "december" | "january";
}> = ({
  mood = "winter_night",
  frame = 0,
  crossedUntil = 30,
  highlightDay31 = true,
  fadeCrossesProgress = 0,
  monthMode = "december",
}) => {
  const p = SCENE_PALETTES[mood];
  const flutter = Math.sin(frame * 0.08) * 1.4;

  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill={p.plasterBase} />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#plasterTex)" />
      {/* Subtle diagonal verandah moonlight / shadow bar */}
      <polygon points="0,0 740,0 380,1080 0,1080" fill="#101822" fillOpacity={mood === "winter_night" ? 0.34 : 0.14} />

      {/* Nail shadow */}
      <circle cx={960} cy={128} r={8} fill="#25282C" />
      <line x1={960} y1={134} x2={960} y2={170} stroke="#4C5055" strokeWidth="3" />

      <g transform={`translate(960, 560) rotate(${flutter * 0.35})`}>
        {monthMode === "january" ? (
          <g transform="scale(3.15)">
            <rect x={-94} y={-124} width={188} height={248} rx={4} fill="#E6E1D5" stroke="#24272B" strokeWidth="2.5" />
            <rect x={-94} y={-124} width={188} height={44} fill="#36556B" />
            <text x={0} y={-95} textAnchor="middle" fill="#F2EFE8" fontSize="18" fontWeight="700" fontFamily="Noto Serif Bengali, serif">
              জানুয়ারি • মাঘ
            </text>
            <rect x={-72} y={-56} width={44} height={44} rx={4} fill="#D8E2E8" stroke="#2B5C8F" strokeWidth="2" />
            <text x={-50} y={-27} textAnchor="middle" fill="#1F2B36" fontSize="22" fontWeight="700" fontFamily="Noto Serif Bengali, serif">
              ১
            </text>
          </g>
        ) : (
          <g opacity={1}>
            <WallCalendarProp
              x={0}
              y={0}
              scale={3.15}
              crossedUntil={fadeCrossesProgress > 0.7 ? 0 : crossedUntil}
              highlight31={highlightDay31}
            />
          </g>
        )}
      </g>

      <rect x={0} y={0} width={1920} height={1080} fill={p.ambientCoolOverlay} fillOpacity={p.ambientCoolOpacity} pointerEvents="none" />
    </g>
  );
};

/**
 * Registry Office Interior Set (S03_06)
 */
export const RegistryOfficeSet: React.FC<{
  mood?: MoodPreset;
  frame?: number;
  thumbStamped?: boolean;
  children?: React.ReactNode;
}> = ({ mood = "day_muted", thumbStamped = false, children }) => {
  const p = SCENE_PALETTES[mood];
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#CFCAC0" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#plasterTex)" />
      {/* High barred government office window */}
      <rect x={1220} y={110} width={460} height={290} fill="#DCE5EA" stroke="#2B3036" strokeWidth="4" />
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1={1295 + i * 76} y1={110} x2={1295 + i * 76} y2={400} stroke="#2B3036" strokeWidth="6" />
      ))}
      {/* File almirah left */}
      <rect x={90} y={180} width={310} height={620} fill="#7B827F" stroke="#24292D" strokeWidth="3" />
      <line x1={245} y1={180} x2={245} y2={800} stroke="#24292D" strokeWidth="2.5" />
      {/* Characters behind/around desk */}
      {children}
      {/* Heavy wooden registry desk foreground */}
      <rect x={240} y={710} width={1440} height={370} fill="#6A513E" stroke="#231B15" strokeWidth="3.5" />
      <rect x={240} y={710} width={1440} height={34} fill="#7E614B" stroke="#231B15" strokeWidth="2.5" />
      {/* Stamp paper & blue-black ink pad */}
      <rect x={780} y={760} width={340} height={240} rx={3} fill="#EFE9D5" stroke="#302B24" strokeWidth="2.5" />
      <rect x={800} y={778} width={300} height={36} fill="#3F6652" fillOpacity="0.28" stroke="#3F6652" strokeWidth="1.5" />
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1={810} y1={840 + i * 24} x2={1090} y2={840 + i * 24} stroke="#5B5449" strokeWidth="2" />
      ))}
      {thumbStamped && (
        <ellipse cx={1035} cy={956} rx={16} ry={22} fill="#1E2D59" fillOpacity="0.82" transform="rotate(-14 1035 956)" />
      )}
      {/* Blue-black ink pad */}
      <rect x={1175} y={845} width={125} height={82} rx={7} fill="#2A313D" stroke="#181C23" strokeWidth="2.5" />
      <rect x={1188} y={856} width={99} height={58} rx={4} fill="#1B2B5C" />
      <rect x={0} y={0} width={1920} height={1080} fill={p.ambientCoolOverlay} fillOpacity={p.ambientCoolOpacity * 0.7} pointerEvents="none" />
    </g>
  );
};

/**
 * Village Bazaar Stall Set (mode: "grocery" | "fish" | "cloth")
 */
export const BazaarStallSet: React.FC<{
  mode: "grocery" | "fish" | "cloth";
  mood?: MoodPreset;
  frame?: number;
  showHangingSweater?: boolean;
  children?: React.ReactNode;
}> = ({ mode, mood = "day_muted", showHangingSweater = true, children }) => {
  const p = SCENE_PALETTES[mood];
  return (
    <g>
      <rect x={0} y={0} width={1920} height={580} fill={p.skyHorizon} />
      <rect x={0} y={580} width={1920} height={500} fill={p.groundNear} />
      <rect x={0} y={580} width={1920} height={500} fill="url(#earthCourtyardTex)" />

      {/* Corrugated tin shop awning */}
      <polygon points="140,185 1780,185 1860,315 60,315" fill="#687278" stroke="#22262A" strokeWidth="3.5" />
      {Array.from({ length: 18 }).map((_, i) => (
        <line key={i} x1={160 + i * 94} y1={185} x2={100 + i * 98} y2={315} stroke="#4C545A" strokeWidth="2.5" />
      ))}
      {/* Bamboo support poles */}
      <rect x={190} y={310} width={28} height={560} fill="#7B674E" stroke="#241E17" strokeWidth="2.5" />
      <rect x={1700} y={310} width={28} height={560} fill="#7B674E" stroke="#241E17" strokeWidth="2.5" />
      {/* Shop back wall */}
      <rect x={218} y={315} width={1482} height={470} fill="#504941" stroke="#241E17" strokeWidth="2.5" />

      {mode === "grocery" && (
        <g>
          {/* Wooden shelves with biscuit & dal jars */}
          {[420, 520, 620].map((sy, idx) => (
            <g key={idx}>
              <rect x={260} y={sy} width={1390} height={14} fill="#7A6148" stroke="#241E17" strokeWidth="2" />
              {[0, 1, 2, 3, 4, 5, 6].map((j) => (
                <rect key={j} x={300 + j * 185} y={sy - 62} width={58} height={60} rx={8} fill={j % 2 === 0 ? "#C9B996" : "#A68964"} stroke="#2B241C" strokeWidth="2" />
              ))}
            </g>
          ))}
        </g>
      )}

      {mode === "cloth" && (
        <g>
          {/* Hanging rod of folded winter garments */}
          <line x1={260} y1={390} x2={1660} y2={390} stroke="#2B2B2B" strokeWidth="6" />
          {[360, 560, 1320, 1520].map((cx, idx) => (
            <rect key={idx} x={cx - 65} y={405} width={130} height={175} rx={10} fill={idx % 2 === 0 ? "#7B6E64" : "#66706B"} stroke="#23201E" strokeWidth="2.5" />
          ))}
          {/* THE ICONIC BLUE WOOL SWEATER hanging on display */}
          {showHangingSweater && (
            <g>
              <line x1={960} y1={390} x2={960} y2={425} stroke="#24272B" strokeWidth="4" />
              <BlueWoolSweater x={960} y={530} scale={1.35} folded={false} />
            </g>
          )}
        </g>
      )}

      {children}

      {mode === "fish" && (
        <g>
          {/* Wooden fish stall table with large silver pangash fish */}
          <rect x={280} y={760} width={1360} height={190} fill="#6F5B48" stroke="#241E17" strokeWidth="3" />
          <ellipse cx={820} cy={755} rx={135} ry={38} fill="#9BA8B0" stroke="#2A3136" strokeWidth="3" />
          <polygon points="940,755 1005,724 1005,786" fill="#818F98" stroke="#2A3136" strokeWidth="2.5" />
          <circle cx={725} cy={748} r={6} fill="#1C2024" />
        </g>
      )}

      <rect x={0} y={0} width={1920} height={1080} fill={p.ambientCoolOverlay} fillOpacity={p.ambientCoolOpacity} pointerEvents="none" />
    </g>
  );
};

/**
 * Rasel's Dining Window Split Set (S05_02, S05_03, S05_05)
 * LEFT = cool verandah outside barred window (Ma), RIGHT = warm tungsten dining interior (Rasel & Runa).
 */
export const DiningWindowSet: React.FC<{
  frame?: number;
  showSteam?: boolean;
  children?: React.ReactNode;
}> = ({ frame = 0, showSteam = true, children }) => {
  const steamDrift = Math.sin(frame * 0.1) * 6;
  return (
    <g>
      {/* Left exterior night verandah */}
      <rect x={0} y={0} width={720} height={1080} fill="#252E38" />
      {/* Right interior warm tungsten room */}
      <rect x={720} y={0} width={1200} height={1080} fill="#B89B75" />
      <rect x={720} y={0} width={1200} height={1080} fill="url(#plasterTex)" />
      {/* Warm hanging bulb */}
      <line x1={1340} y1={0} x2={1340} y2={150} stroke="#28231D" strokeWidth="4" />
      <circle cx={1340} cy={166} r={22} fill="#FFF2C2" stroke="#6B5A3A" strokeWidth="2" />
      <circle cx={1340} cy={166} r={240} fill="#FFE6A3" fillOpacity="0.18" filter="url(#softMistBlur)" />

      {/* Partition wall with iron-barred window between Ma (outside) and Dining Room (inside) */}
      <rect x={650} y={0} width={96} height={270} fill="#5C5852" stroke="#1E1D1B" strokeWidth="3" />
      <rect x={650} y={640} width={96} height={440} fill="#5C5852" stroke="#1E1D1B" strokeWidth="3" />
      {/* Window iron bars */}
      <rect x={662} y={270} width={72} height={370} fill="#2F3B46" fillOpacity="0.32" stroke="#1F2429" strokeWidth="4" />
      {[0, 1, 2].map((i) => (
        <line key={i} x1={680 + i * 18} y1={270} x2={680 + i * 18} y2={640} stroke="#1B1F24" strokeWidth="6" />
      ))}

      {children}

      {/* Wooden dining table in foreground right */}
      <rect x={860} y={760} width={960} height={320} fill="#6E4E37" stroke="#241A12" strokeWidth="3.5" />
      <rect x={860} y={760} width={960} height={28} fill="#876145" stroke="#241A12" strokeWidth="2.5" />
      {/* Steaming rice plates & fish curry bowl */}
      <ellipse cx={1090} cy={778} rx={78} ry={18} fill="#EAE5DB" stroke="#2A2622" strokeWidth="2" />
      <ellipse cx={1550} cy={778} rx={78} ry={18} fill="#EAE5DB" stroke="#2A2622" strokeWidth="2" />
      <ellipse cx={1325} cy={774} rx={88} ry={24} fill="#9E4A2C" stroke="#2A1D16" strokeWidth="2.5" />
      {showSteam && (
        <g stroke="#F4EFE4" strokeWidth="3" strokeOpacity="0.48" fill="none">
          <path d={`M1305 745 Q${1298 + steamDrift} 705 1312 668`} />
          <path d={`M1340 742 Q${1348 - steamDrift} 702 1334 662`} />
        </g>
      )}
    </g>
  );
};

/**
 * Town Student Mess Room Set (S03_03) & Rasel Bedroom Set (S09_03)
 */
export const SimpleRoomSet: React.FC<{
  mode: "mess" | "bedroom";
  mood?: MoodPreset;
  children?: React.ReactNode;
}> = ({ mode, mood = "memory_warm", children }) => {
  const p = SCENE_PALETTES[mood];
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill={mode === "mess" ? "#C5B9A5" : "#AEB8BF"} />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#plasterTex)" />
      {/* Window with winter fog or evening glow */}
      <rect x={1220} y={150} width={440} height={340} fill={mode === "mess" ? "#4E5B6B" : "#CBD5DC"} stroke="#272D32" strokeWidth="4" />
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={1308 + i * 88} y1={150} x2={1308 + i * 88} y2={490} stroke="#272D32" strokeWidth="5" />
      ))}
      {mode === "mess" ? (
        <g>
          {/* Wooden study desk & stacked textbooks */}
          <rect x={240} y={720} width={760} height={360} fill="#6F563E" stroke="#241C15" strokeWidth="3" />
          <rect x={310} y={678} width={130} height={42} fill="#465E73" stroke="#1E252B" strokeWidth="2" />
          <rect x={325} y={644} width={110} height={34} fill="#8A5745" stroke="#1E252B" strokeWidth="2" />
          {/* Iron bed right */}
          <rect x={1150} y={760} width={660} height={170} fill="#67747E" stroke="#22282D" strokeWidth="3" />
        </g>
      ) : (
        <g>
          {/* Quilt bed & wooden wardrobe */}
          <rect x={180} y={760} width={780} height={220} fill="#5E6E7A" stroke="#21272C" strokeWidth="3" />
          <rect x={195} y={725} width={750} height={70} rx={16} fill="#7E8E99" stroke="#21272C" strokeWidth="2.5" />
        </g>
      )}
      {children}
      <rect x={0} y={0} width={1920} height={1080} fill={p.ambientCoolOverlay} fillOpacity={p.ambientCoolOpacity} pointerEvents="none" />
    </g>
  );
};

/**
 * Kamal's Brick Door & Wooden Window Shutter Set (S09_05)
 * Smooth animated wooden shutter closure (shutterCloseProgress 0 = wide open -> 1 = slammed shut)
 */
export const KamalDoorWindowSet: React.FC<{
  frame?: number;
  shutterOpen?: boolean;
  shutterCloseProgress?: number;
  children?: React.ReactNode;
}> = ({ frame = 0, shutterOpen = true, shutterCloseProgress, children }) => {
  const fogDrift = (frame * 0.7) % 1920;
  const closeP = shutterCloseProgress !== undefined ? Math.max(0, Math.min(1, shutterCloseProgress)) : shutterOpen ? 0 : 1;
  const leafW = Math.max(14, Math.round(165 * closeP));
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#B8C2C8" />
      {/* Exposed brick wall of Kamal's house filling right 2/3 */}
      <rect x={680} y={40} width={1240} height={820} fill="#8C5343" stroke="#251A16" strokeWidth="4" />
      <rect x={680} y={40} width={1240} height={820} fill="url(#brickWallTex)" />
      {/* Ground */}
      <rect x={0} y={850} width={1920} height={230} fill="#958E83" />
      <rect x={0} y={850} width={1920} height={230} fill="url(#earthCourtyardTex)" />

      {/* Closed heavy wooden front door */}
      <rect x={820} y={320} width={260} height={530} fill="#5C4030" stroke="#241913" strokeWidth="4" />
      <circle cx={1045} cy={585} r={10} fill="#25282C" />

      {/* Window opening where Boro Bhabi looks out & smoothly swings wooden shutters closed */}
      <rect x={1260} y={310} width={330} height={280} fill="#1E252D" stroke="#241913" strokeWidth="4" />
      {children}
      {closeP > 0.02 && (
        <g>
          <rect x={1260} y={310} width={leafW} height={280} fill="#664835" stroke="#241913" strokeWidth="3.5" />
          <rect x={1590 - leafW} y={310} width={leafW} height={280} fill="#5E4230" stroke="#241913" strokeWidth="3.5" />
        </g>
      )}

      {/* Drifting Poush morning fog */}
      <ellipse cx={fogDrift - 200} cy={835} rx={680} ry={95} fill="#DDE4E8" fillOpacity="0.42" filter="url(#softMistBlur)" />
      <ellipse cx={(fogDrift + 900) % 2100 - 200} cy={790} rx={620} ry={80} fill="#DDE4E8" fillOpacity="0.34" filter="url(#softMistBlur)" />
    </g>
  );
};

/**
 * Foggy Village Road / Winter Establishing Set (S09_01, S10_01)
 */
export const VillageRoadNightSet: React.FC<{
  mood?: MoodPreset;
  frame?: number;
  showFlashlight?: boolean;
  flashlightOrigin?: { x: number; y: number };
  children?: React.ReactNode;
}> = ({ mood = "winter_night", frame = 0, showFlashlight = false, flashlightOrigin = { x: 860, y: 740 }, children }) => {
  const p = SCENE_PALETTES[mood];
  const fogX = (frame * 0.65) % 1920;
  return (
    <g>
      <defs>
        <linearGradient id={`vrSky_${mood}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.skyTop} />
          <stop offset="100%" stopColor={p.skyHorizon} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1920} height={620} fill={`url(#vrSky_${mood})`} />
      {/* Distant tin village roofs & bamboo silhouettes */}
      <path d="M0 570 Q280 430 620 510 T1320 460 T1920 520 L1920 650 L0 650 Z" fill={p.distantTrees} />
      <polygon points="180,550 320,490 460,550" fill={p.tinRoof} />
      <polygon points="1340,560 1520,495 1690,560" fill={p.tinRoof} />
      {/* Winding rural mud road */}
      <rect x={0} y={620} width={1920} height={460} fill={p.groundFar} />
      <polygon points="790,620 1130,620 1560,1080 340,1080" fill={p.groundNear} />
      <rect x={0} y={620} width={1920} height={460} fill="url(#earthCourtyardTex)" />

      {showFlashlight && (
        <polygon
          points={`${flashlightOrigin.x},${flashlightOrigin.y} ${flashlightOrigin.x + 620},${flashlightOrigin.y - 160} ${flashlightOrigin.x + 640},${flashlightOrigin.y + 180}`}
          fill="#FFF2C6"
          fillOpacity="0.22"
          filter="url(#softMistBlur)"
        />
      )}

      {children}

      {/* Layered Poush winter fog */}
      <ellipse cx={fogX - 200} cy={650} rx={720} ry={92} fill={p.fogColor} fillOpacity={p.fogOpacity} filter="url(#softMistBlur)" />
      <ellipse cx={(fogX + 950) % 2100 - 200} cy={860} rx={680} ry={85} fill={p.fogColor} fillOpacity={p.fogOpacity * 0.9} filter="url(#softMistBlur)" />
      <rect x={0} y={0} width={1920} height={1080} fill={p.ambientCoolOverlay} fillOpacity={p.ambientCoolOpacity} pointerEvents="none" />
    </g>
  );
};

/**
 * Quiet Village Graveyard Set (S13_01)
 */
export const GraveyardSet: React.FC<{ frame?: number }> = ({ frame = 0 }) => {
  const p = SCENE_PALETTES.winter_dawn;
  const sway = Math.sin(frame * 0.06) * 5;
  return (
    <g>
      <rect x={0} y={0} width={1920} height={580} fill={p.skyHorizon} />
      <path d="M0 540 Q420 420 960 490 T1920 470 L1920 600 L0 600 Z" fill={p.distantTrees} />
      <rect x={0} y={580} width={1920} height={500} fill="#7B7E74" />
      <rect x={0} y={580} width={1920} height={500} fill="url(#earthCourtyardTex)" />

      {/* Low bamboo boundary fence */}
      <line x1={260} y1={720} x2={1660} y2={720} stroke="#635645" strokeWidth="8" />
      <line x1={260} y1={770} x2={1660} y2={770} stroke="#635645" strokeWidth="7" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} x={320 + i * 210} y={690} width={18} height={135} fill="#574A3B" stroke="#221D18" strokeWidth="2" />
      ))}

      {/* Quiet freshly packed earthen village grave mound */}
      <path d="M620 870 Q960 725 1300 870 Z" fill="#6E5D4D" stroke="#2A231D" strokeWidth="3" />
      <path d="M655 870 Q960 755 1265 870" fill="none" stroke="#857463" strokeWidth="4" />

      {/* Winter grass blades swaying gently */}
      {[560, 610, 1290, 1345, 1390].map((gx, i) => (
        <path key={i} d={`M${gx} 875 Q${gx + sway} 825 ${gx + sway * 1.4} 785`} stroke="#5E6952" strokeWidth="4" fill="none" />
      ))}

      <ellipse cx={960} cy={620} rx={920} ry={95} fill={p.fogColor} fillOpacity="0.34" filter="url(#softMistBlur)" />
      <rect x={0} y={0} width={1920} height={1080} fill={p.ambientCoolOverlay} fillOpacity={p.ambientCoolOpacity} pointerEvents="none" />
    </g>
  );
};

/**
 * Dramatic Climax Top-Down Reveal Set (S11_02, S11_03, S11_05, S12_01, S12_02)
 * Holds dried-earth/ink-thumb visual rhyme, Horlicks jar spill, crumpled notes, and the SOLE WARM ACCENT:
 * New Blue Wool Sweater (#2B5C8F) + 2 tiny knit caps revealed inside white shroud cloth!
 */
export const ShroudRevealSet: React.FC<{
  mode: "nail_thumb_rhyme" | "jar_spill" | "notes_receipt" | "sweater_reveal";
  revealProgress?: number;
  showRaselHand?: boolean;
  flashThumbRhyme?: boolean;
}> = ({ mode, revealProgress = 1, showRaselHand = false, flashThumbRhyme = false }) => {
  const spread = Math.max(0, Math.min(1, revealProgress));
  return (
    <g>
      {/* Damp winter dawn courtyard earth backdrop */}
      <rect x={0} y={0} width={1920} height={1080} fill="#8C867B" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#earthCourtyardTex)" />

      {mode === "nail_thumb_rhyme" && (
        <g>
          {flashThumbRhyme ? (
            /* Brief visual rhyme flash: blue-black ink thumbprint pressed onto registry deed */
            <g>
              <rect x={420} y={200} width={1080} height={680} rx={6} fill="#EFE9D5" stroke="#2D2720" strokeWidth="4" />
              {[0, 1, 2, 3, 4].map((i) => (
                <line key={i} x1={500} y1={310 + i * 56} x2={1420} y2={310 + i * 56} stroke="#6E6557" strokeWidth="3.5" />
              ))}
              <ellipse cx={960} cy={650} rx={64} ry={88} fill="#1E2D59" fillOpacity="0.86" transform="rotate(-12 960 650)" />
            </g>
          ) : (
            /* Macro of Ma's wrinkled elderly hand gripping cloth bundle knot with dried earth under nails */
            <g>
              <ClothBundle x={830} y={560} scale={3.1} fuller={true} />
              <path
                d="M1120 790 C1060 720, 1020 640, 960 580 C930 550, 965 510, 1015 535 C1060 560, 1130 620, 1210 690 Z"
                fill="#A98672"
                stroke="#2A221E"
                strokeWidth="3.5"
              />
              {/* Four rigid wrinkled fingers clutching cloth fold */}
              {[0, 1, 2, 3].map((i) => (
                <g key={i} transform={`translate(${940 + i * 32}, ${535 + i * 24}) rotate(${-22 + i * 4})`}>
                  <rect x={-16} y={-52} width={30} height={64} rx={12} fill="#A37F6B" stroke="#2A221E" strokeWidth="2.8" />
                  {/* Subtle dried courtyard earth crescent under fingernail */}
                  <path d="M-10 -44 Q0 -50 10 -44" stroke="#4D4137" strokeWidth="4.5" fill="none" strokeLinecap="round" />
                </g>
              ))}
            </g>
          )}
        </g>
      )}

      {mode === "jar_spill" && (
        <g>
          {/* Tipped rusted Horlicks jar + popped lid + empty inhaler + polythene bundle of notes */}
          <g transform="translate(760, 590) rotate(72)">
            <HorlicksJar x={0} y={0} scale={2.4} />
          </g>
          <ellipse cx={930} cy={670} rx={58} ry={24} fill="#8B684E" stroke="#241E19" strokeWidth="3" />
          <AsthmaInhaler x={1110} y={565} scale={1.9} rotation={24} mode="empty" />
          {/* Crumpled 20/50 taka notes spilling from polythene */}
          <rect x={980} y={640} width={145} height={74} rx={4} fill="#96AC98" stroke="#273028" strokeWidth="2.5" transform="rotate(-12 980 640)" />
          <rect x={1060} y={680} width={145} height={74} rx={4} fill="#B89B8B" stroke="#2F2622" strokeWidth="2.5" transform="rotate(9 1060 680)" />
          <rect x={1020} y={710} width={145} height={74} rx={4} fill="#A3B09A" stroke="#283024" strokeWidth="2.5" transform="rotate(-4 1020 710)" />
        </g>
      )}

      {mode === "notes_receipt" && (
        <g>
          <ClothBundle x={540} y={600} scale={1.8} fuller={true} />
          {/* Laid-out folded 20/50/100 taka notes */}
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={820 + i * 54}
              y={450 + (i % 2) * 35}
              width={175}
              height={88}
              rx={5}
              fill={i % 2 === 0 ? "#8FA693" : "#BA9E8C"}
              stroke="#262A27"
              strokeWidth="2.5"
              transform={`rotate(${-14 + i * 7} ${900 + i * 54} 490)`}
            />
          ))}
          {/* Old goldsmith receipt slip */}
          <rect x={1140} y={590} width={280} height={190} rx={3} fill="#EFE6CE" stroke="#3B3328" strokeWidth="2.5" transform="rotate(5 1280 680)" />
          <line x1={1175} y1={635} x2={1380} y2={645} stroke="#6E5A44" strokeWidth="3" />
          <line x1={1175} y1={675} x2={1360} y2={685} stroke="#6E5A44" strokeWidth="2.5" />
          <line x1={1175} y1={715} x2={1340} y2={725} stroke="#6E5A44" strokeWidth="2.5" />
        </g>
      )}

      {mode === "sweater_reveal" && (
        <g>
          {/* Crisp white cotton shroud cloth (কাফনের কাপড়) unfolding outward */}
          <path
            d={`M${460 - spread * 140} 260 L${1460 + spread * 140} 260 L${1520 + spread * 140} 860 L${400 - spread * 140} 860 Z`}
            fill="#EDEBE4"
            stroke="#36393D"
            strokeWidth="3.5"
          />
          <path d="M520 310 L1400 810 M1400 310 L520 810" stroke="#D5D2C9" strokeWidth="3" />
          {/* SOLE WARM ACCENT IN ENTIRE FILM: Brand-new folded Blue Wool Sweater (#2B5C8F) */}
          <BlueWoolSweater x={900} y={555} scale={2.35} folded={true} />
          {/* Two tiny woolen knit caps for grandsons beside the sweater */}
          <g transform="translate(1245, 515)">
            <path d="M-56 20 C-56 -36, 56 -36, 56 20 Z" fill="#46729D" stroke="#1E2C3A" strokeWidth="3" />
            <rect x={-60} y={14} width={120} height={24} rx={8} fill="#365D82" stroke="#1E2C3A" strokeWidth="2.5" />
            <circle cx={0} cy={-36} r={14} fill="#D5DFE8" stroke="#1E2C3A" strokeWidth="2" />
          </g>
          <g transform="translate(1265, 650)">
            <path d="M-52 18 C-52 -32, 52 -32, 52 18 Z" fill="#6F8CA8" stroke="#1E2C3A" strokeWidth="3" />
            <rect x={-56} y={12} width={112} height={22} rx={8} fill="#597691" stroke="#1E2C3A" strokeWidth="2.5" />
            <circle cx={0} cy={-32} r={13} fill="#D5DFE8" stroke="#1E2C3A" strokeWidth="2" />
          </g>

          {/* Top unfolding shroud cloth flaps with organic fold lines parting smoothly 0 -> 1 */}
          <path
            d={`M${420 - spread * 320} 250 L${420 - spread * 320 + Math.max(10, 540 * (1 - spread * 0.72))} 264 L${410 - spread * 320 + Math.max(10, 520 * (1 - spread * 0.72))} 868 L${415 - spread * 320} 872 Z`}
            fill="#F2F0E9"
            stroke="#44484E"
            strokeWidth="3"
          />
          <path
            d={`M${960 + spread * 460} 262 L${960 + spread * 460 + Math.max(10, 540 * (1 - spread * 0.72))} 250 L${968 + spread * 460 + Math.max(10, 540 * (1 - spread * 0.72))} 870 L${954 + spread * 460} 866 Z`}
            fill="#E9E6DE"
            stroke="#44484E"
            strokeWidth="3"
          />

          {/* Rasel's trembling hand gently reaching to touch the blue wool sweater edge in S12_02 */}
          {showRaselHand && (
            <g transform={`translate(${Math.round(585 + spread * 145)}, ${Math.round(770 - spread * 125)})`}>
              <path
                d="M-210 180 C-140 115, -70 60, -10 10 C12 -8, 36 -2, 32 20 C24 38, -28 90, -120 220 Z"
                fill="#A87E62"
                stroke="#261E19"
                strokeWidth="3.2"
              />
              {/* Extended fingertips gently brushing wool texture */}
              {[0, 1, 2, 3].map((i) => (
                <ellipse
                  key={i}
                  cx={14 + i * 16}
                  cy={-4 + i * 11}
                  rx={16}
                  ry={7.5}
                  fill="#A37A5E"
                  stroke="#261E19"
                  strokeWidth="2.2"
                  transform={`rotate(${-34 + i * 7} ${14 + i * 16} ${-4 + i * 11})`}
                />
              ))}
            </g>
          )}

          {/* Subtle faded hem of Ma's thin cotton sari in bottom corner for emotional contrast */}
          <path d="M0 920 Q340 870 620 1080 L0 1080 Z" fill={HERO_COLORS.maSariBase} stroke="#363430" strokeWidth="2.5" />
        </g>
      )}
    </g>
  );
};
