import React, { useEffect, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useCurrentFrame } from "remotion";
import { SharedTextureDefs, PaperGrainOverlay } from "../styles/textures";

/**
 * Shared font loader hook ensuring Noto Sans Bengali + Montserrat/Poppins load cleanly
 * before Remotion captures branding stills (zero tofu boxes!).
 */
const useBrandingFonts = () => {
  const [handle] = useState(() => delayRender("Loading Channel Branding Fonts"));
  useEffect(() => {
    let done = false;
    const finish = () => {
      if (!done) {
        done = true;
        continueRender(handle);
      }
    };
    const timer = setTimeout(finish, 12000);
    const run = async () => {
      try {
        const href =
          "https://fonts.googleapis.com/css2?family=Montserrat:wght@800;900&family=Noto+Sans+Bengali:wght@600;700;800;900&display=block";
        if (!document.querySelector(`link[href="${href}"]`)) {
          await new Promise<void>((resolve) => {
            const link = document.createElement("link");
            link.rel = "stylesheet";
            link.href = href;
            link.onload = () => resolve();
            link.onerror = () => resolve();
            document.head.appendChild(link);
          });
        }
        const bn = "জীবনের গল্প, বাংলার মানুষের গল্প সাবস্ক্রাইব করুন প্রতি সপ্তাহে নতুন বাংলা গল্প আমাগল্প";
        await Promise.all([
          document.fonts.load("900 110px 'Montserrat'", "AmaGolpo SUBSCRIBE"),
          document.fonts.load("800 54px 'Noto Sans Bengali'", bn),
          document.fonts.load("700 38px 'Noto Sans Bengali'", bn),
        ]);
        await document.fonts.ready;
      } catch {
        // fallback to system fonts
      } finally {
        clearTimeout(timer);
        finish();
      }
    };
    run();
    return () => clearTimeout(timer);
  }, [handle]);
};

/**
 * Iconic Remotion 2D Vector Traditional Bangladeshi Hurricane Lantern (হারিকেন)
 */
const BangladeshiHariken: React.FC<{ x: number; y: number; scale?: number; rotation?: number }> = ({
  x,
  y,
  scale = 1,
  rotation = 0,
}) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}>
    <defs>
      <radialGradient id="harikenCoreGlow" cx="50%" cy="46%" r="55%">
        <stop offset="0%" stopColor="#FFF8D2" stopOpacity="1" />
        <stop offset="42%" stopColor="#FFD25C" stopOpacity="0.78" />
        <stop offset="78%" stopColor="#F08B2B" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#E66C1F" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="harikenMetal" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#7C2D1F" />
        <stop offset="35%" stopColor="#B8452C" />
        <stop offset="70%" stopColor="#8F3220" />
        <stop offset="100%" stopColor="#541C12" />
      </linearGradient>
    </defs>

    {/* Warm radiant lantern aura */}
    <circle cx={0} cy={-18} r={195} fill="url(#harikenCoreGlow)" />

    {/* Wire carrying handle arch */}
    <path d="M-54 -116 C-62 -192, 62 -192, 54 -116" fill="none" stroke="#2D1D16" strokeWidth="7.5" strokeLinecap="round" />
    <path d="M-54 -116 C-62 -192, 62 -192, 54 -116" fill="none" stroke="#B68B60" strokeWidth="3.2" strokeLinecap="round" />

    {/* Side support tubes */}
    <path d="M-58 64 C-86 12, -84 -52, -46 -112" fill="none" stroke="#361912" strokeWidth="11" strokeLinecap="round" />
    <path d="M-58 64 C-86 12, -84 -52, -46 -112" fill="none" stroke="#A6422A" strokeWidth="5.5" strokeLinecap="round" />
    <path d="M58 64 C86 12, 84 -52, 46 -112" fill="none" stroke="#361912" strokeWidth="11" strokeLinecap="round" />
    <path d="M58 64 C86 12, 84 -52, 46 -112" fill="none" stroke="#A6422A" strokeWidth="5.5" strokeLinecap="round" />

    {/* Top vented chimney dome */}
    <path d="M-48 -108 C-46 -142, 46 -142, 48 -108 Z" fill="url(#harikenMetal)" stroke="#24110C" strokeWidth="4" />
    <rect x={-26} y={-148} width={52} height={18} rx={6} fill="#6E281B" stroke="#24110C" strokeWidth="3.5" />
    <ellipse cx={0} cy={-106} rx={58} ry={11} fill="#963925" stroke="#24110C" strokeWidth="3.8" />

    {/* Glass chimney globe */}
    <path
      d="M-38 -96 C-64 -52, -62 12, -42 54 L42 54 C62 12, 64 -52, 38 -96 Z"
      fill="#FFF5D4"
      fillOpacity={0.86}
      stroke="#2D1C14"
      strokeWidth="4.2"
    />
    {/* Inner warm amber glass tint */}
    <path
      d="M-32 -88 C-52 -48, -50 8, -34 46 L34 46 C50 8, 52 -48, 32 -88 Z"
      fill="#FFE28C"
      fillOpacity={0.55}
    />
    {/* Bright dancing kerosene flame */}
    <path d="M0 32 C-24 6, -20 -36, 0 -64 C20 -36, 24 6, 0 32 Z" fill="#FF9E2C" />
    <path d="M0 28 C-14 8, -12 -22, 0 -44 C12 -22, 14 8, 0 28 Z" fill="#FFF8D0" />
    {/* Brass wick burner */}
    <rect x={-18} y={32} width={36} height={18} rx={4} fill="#C69542" stroke="#36240D" strokeWidth="3" />
    {/* Glass highlight curve */}
    <path d="M-34 -74 C-46 -42, -45 -4, -34 28" fill="none" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" opacity={0.72} />

    {/* Metal protective wire cage bars */}
    <path d="M-52 -32 Q0 -20 52 -32 M-54 8 Q0 20 54 8" fill="none" stroke="#3B1E16" strokeWidth="3.2" opacity={0.75} />

    {/* Lower fuel tank reservoir (rounded Bangladeshi tin hariken base) */}
    <path
      d="M-50 54 L50 54 C74 64, 82 92, 74 118 L-74 118 C-82 92, -74 64, -50 54 Z"
      fill="url(#harikenMetal)"
      stroke="#24110C"
      strokeWidth="4.2"
    />
    <rect x={-80} y={114} width={160} height={16} rx={6} fill="#5C2015" stroke="#24110C" strokeWidth="4" />
    {/* Brass filler cap & wick knob */}
    <circle cx={42} cy={78} r={9} fill="#D4A64E" stroke="#2E1C0A" strokeWidth="2.5" />
    <rect x={68} y={44} width={18} height={10} rx={3} fill="#D4A64E" stroke="#2E1C0A" strokeWidth="2.5" />
  </g>
);

/**
 * Iconic Remotion 2D Open Vintage Storybook beneath the Hariken
 */
const OpenStoryBook: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Ground cast shadow */}
    <ellipse cx={0} cy={46} rx={175} ry={26} fill="#08060A" fillOpacity={0.55} />
    {/* Hardcover maroon-gold binding */}
    <path d="M-168 32 Q-84 18 0 42 Q84 18 168 32 L162 48 Q82 34 0 56 Q-82 34 -162 48 Z" fill="#6E2028" stroke="#1E0A0D" strokeWidth="4" />
    {/* Left open cream pages */}
    <path
      d="M-156 26 C-112 -14, -42 -16, 0 22 L0 44 C-46 18, -112 22, -158 34 Z"
      fill="#F7EED8"
      stroke="#36271A"
      strokeWidth="3.5"
    />
    {/* Right open cream pages */}
    <path
      d="M156 26 C112 -14, 42 -16, 0 22 L0 44 C46 18, 112 22, 158 34 Z"
      fill="#EFE3C6"
      stroke="#36271A"
      strokeWidth="3.5"
    />
    {/* Subtle Bangla handwritten story lines on pages */}
    <path d="M-126 10 Q-76 -4 -22 14 M-118 22 Q-72 10 -24 26 M22 14 Q76 -4 126 10 M24 26 Q72 10 118 22" stroke="#8C7354" strokeWidth="2.8" fill="none" strokeLinecap="round" opacity={0.72} />
    {/* Golden ribbon bookmark */}
    <path d="M0 36 L14 78 L4 70 L-6 82 Z" fill="#D9362B" stroke="#260A08" strokeWidth="2.5" />
  </g>
);

/**
 * Reusable Bengali Coconut Palm Silhouette (নারকেল গাছ)
 */
const PalmTree: React.FC<{ x: number; y: number; scale?: number; flip?: boolean; color?: string }> = ({
  x,
  y,
  scale = 1,
  flip = false,
  color = "#1B2428",
}) => (
  <g transform={`translate(${x}, ${y}) scale(${flip ? -scale : scale}, ${scale})`}>
    <path d="M0 0 C-18 -110, -28 -220, 12 -330 L26 -326 C-8 -218, 2 -110, 22 0 Z" fill={color} />
    {[
      "M18 -328 C-34 -374, -106 -362, -148 -314 C-94 -332, -38 -334, 18 -318 Z",
      "M20 -328 C-14 -396, -84 -422, -138 -396 C-84 -384, -30 -362, 18 -320 Z",
      "M20 -330 C32 -404, 96 -424, 148 -390 C94 -384, 48 -364, 22 -320 Z",
      "M22 -326 C78 -366, 146 -346, 178 -292 C126 -318, 72 -326, 22 -316 Z",
      "M16 -322 C-38 -318, -94 -282, -118 -232 C-76 -266, -30 -290, 16 -312 Z",
      "M22 -322 C74 -310, 124 -268, 142 -218 C102 -256, 62 -286, 22 -312 Z",
    ].map((d, i) => (
      <path key={i} d={d} fill={color} />
    ))}
  </g>
);

/**
 * Classic Bangladeshi Sailboat (পালতোলা নৌকা)
 */
const BengalBoat: React.FC<{ x: number; y: number; scale?: number; flip?: boolean }> = ({
  x,
  y,
  scale = 1,
  flip = false,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${flip ? -scale : scale}, ${scale})`}>
    {/* Wooden hull */}
    <path d="M-95 0 C-60 28, 60 28, 98 -4 C68 8, -62 8, -95 0 Z" fill="#2A1B16" stroke="#140C09" strokeWidth="2.5" />
    {/* Woven bamboo canopy (ছই) */}
    <path d="M-36 4 C-32 -22, 18 -22, 24 4 Z" fill="#6E4528" stroke="#1E110A" strokeWidth="2.5" />
    {/* Mast & glowing sunset-lit rectangular Bengal sail */}
    <line x1={-6} y1={-92} x2={-6} y2={2} stroke="#241610" strokeWidth="4" />
    <path d="M-6 -88 C32 -78, 48 -42, 34 -14 L-6 -20 C6 -42, 4 -68, -6 -88 Z" fill="#F2D09B" stroke="#4D2E1B" strokeWidth="2.5" />
    {/* Subtle water ripple */}
    <ellipse cx={0} cy={22} rx={88} ry={5} fill="#FFD68A" fillOpacity={0.28} />
  </g>
);

/**
 * =========================================================================
 * YOUTUBE CHANNEL BANNER (`2560 x 1440` Full, `1546 x 423` Mobile Safe Zone!)
 * 100% Pure Bangladeshi Golden-Hour River + Village + Hariken Storybook Vibe
 * =========================================================================
 */
export const ChannelBanner: React.FC = () => {
  useBrandingFonts();

  return (
    <AbsoluteFill>
      <svg width={2560} height={1440} viewBox="0 0 2560 1440">
        <SharedTextureDefs />
        <defs>
          {/* Rich Bengal Golden-Hour Sunset to Deep Indigo Twilight Sky */}
          <linearGradient id="cbSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#12182B" />
            <stop offset="28%" stopColor="#262542" />
            <stop offset="48%" stopColor="#6B3746" />
            <stop offset="62%" stopColor="#C9643B" />
            <stop offset="72%" stopColor="#F0A854" />
            <stop offset="100%" stopColor="#181A24" />
          </linearGradient>

          {/* Golden Bengal River reflection gradient */}
          <linearGradient id="cbRiver" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E69A4C" />
            <stop offset="26%" stopColor="#9A533E" />
            <stop offset="60%" stopColor="#3B2B3D" />
            <stop offset="100%" stopColor="#141622" />
          </linearGradient>

          {/* Warm sunset sun halo behind safe zone */}
          <radialGradient id="cbSunGlow" cx="50%" cy="54%" r="36%">
            <stop offset="0%" stopColor="#FFE8A3" stopOpacity="0.58" />
            <stop offset="42%" stopColor="#F29B44" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#262542" stopOpacity="0" />
          </radialGradient>

          {/* Clean dark readability scrim right behind center mobile safe-zone text */}
          <radialGradient id="cbCenterScrim" cx="56%" cy="50%" r="34%">
            <stop offset="0%" stopColor="#0E0B12" stopOpacity="0.72" />
            <stop offset="68%" stopColor="#120E18" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#120E18" stopOpacity="0" />
          </radialGradient>

          {/* Gold display wordmark gradient */}
          <linearGradient id="cbWordmarkGold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFF9E3" />
            <stop offset="48%" stopColor="#FFD966" />
            <stop offset="100%" stopColor="#F0A52B" />
          </linearGradient>

          <filter id="cbDrop" x="-15%" y="-15%" width="135%" height="145%">
            <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#09060A" floodOpacity="0.88" />
          </filter>
          <filter id="cbSoftGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* FULL 2560x1440 BANGLADESHI TWILIGHT SKY */}
        <rect x={0} y={0} width={2560} height={1440} fill="url(#cbSky)" />
        <rect x={0} y={0} width={2560} height={1440} fill="url(#cbSunGlow)" />

        {/* Glowing Bengal Setting Sun & Delicate Twilight Crescent/Stars */}
        <circle cx={1280} cy={765} r={215} fill="#FFEAB0" fillOpacity={0.28} />
        <circle cx={1280} cy={765} r={135} fill="#FFF2C6" fillOpacity={0.38} />
        {[
          [260, 210, 3], [480, 165, 2.5], [780, 240, 2.5], [1040, 170, 3],
          [1540, 195, 2.5], [1820, 155, 3], [2120, 230, 2.5], [2340, 180, 3],
        ].map(([sx, sy, sr], idx) => (
          <circle key={idx} cx={sx} cy={sy} r={sr} fill="#FFF4D2" opacity={0.68} />
        ))}

        {/* Distant Misty Village Tree Line across full 2560px width */}
        <path
          d="M0 785 C180 740, 340 755, 520 778 C710 742, 920 760, 1140 784 C1380 758, 1620 746, 1860 776 C2080 745, 2310 740, 2560 778 L2560 920 L0 920 Z"
          fill="#3E2A38"
          opacity={0.78}
        />

        {/* TRANQUIL GOLDEN BANGLADESHI RIVER (spans TV/Desktop/Mobile cleanly) */}
        <rect x={0} y={810} width={2560} height={630} fill="url(#cbRiver)" />
        {/* Shimmering golden sunset water ripples */}
        {[836, 862, 892, 928, 972, 1024].map((ry, i) => (
          <ellipse key={ry} cx={1280 + (i % 2 === 0 ? -30 : 40)} cy={ry} rx={290 - i * 28} ry={5} fill="#FFE29A" fillOpacity={0.26 - i * 0.03} />
        ))}

        {/* Classic Bengal Country Sailboats gliding on left & right wings */}
        <BengalBoat x={410} y={856} scale={1.15} flip={false} />
        <BengalBoat x={2130} y={848} scale={1.08} flip={true} />

        {/* LEFT WING (Desktop/Tablet/TV): Authentic Tin-Roofed Bangladeshi Village Home + Organic Sloping Riverbank */}
        <g>
          <path d="M0 895 C180 865, 360 882, 545 948 C465 1120, 380 1290, 310 1440 L0 1440 Z" fill="#181924" />
          {/* Village corrugated-tin cottage with warm glowing window */}
          <g transform="translate(150, 742)">
            <polygon points="-18,32 108,-18 238,32" fill="#2A222A" stroke="#110E14" strokeWidth="4" />
            <rect x={8} y={32} width={206} height={116} fill="#36282E" stroke="#110E14" strokeWidth="4" />
            <rect x={44} y={58} width={44} height={46} fill="#FFD578" stroke="#221512" strokeWidth="3.5" />
            <line x1={66} y1={58} x2={66} y2={104} stroke="#221512" strokeWidth="2.5" />
            <rect x={122} y={56} width={52} height={92} fill="#251A1E" stroke="#110E14" strokeWidth="3.5" />
          </g>
          <PalmTree x={95} y={965} scale={1.22} flip={false} color="#171B24" />
          <PalmTree x={365} y={950} scale={0.96} flip={true} color="#1D202C" />
        </g>

        {/* RIGHT WING (Desktop/Tablet/TV): Traditional Village Palms + Cozy Evening Cottage + Organic Riverbank */}
        <g>
          <path d="M2560 890 C2360 865, 2180 885, 2005 948 C2085 1120, 2170 1290, 2245 1440 L2560 1440 Z" fill="#181924" />
          <g transform="translate(2215, 748)">
            <polygon points="-16,28 102,-20 220,28" fill="#2A222A" stroke="#110E14" strokeWidth="4" />
            <rect x={8} y={28} width={190} height={114} fill="#36282E" stroke="#110E14" strokeWidth="4" />
            <rect x={118} y={56} width={44} height={44} fill="#FFD578" stroke="#221512" strokeWidth="3.5" />
            <line x1={140} y1={56} x2={140} y2={100} stroke="#221512" strokeWidth="2.5" />
          </g>
          <PalmTree x={2445} y={970} scale={1.24} flip={true} color="#171B24" />
          <PalmTree x={2195} y={950} scale={0.94} flip={false} color="#1D202C" />
        </g>

        {/* Subtle evening birds flying across upper-right sky */}
        {[
          [1690, 565, 1], [1732, 548, 0.85], [1772, 574, 0.78], [1814, 558, 0.7],
        ].map(([bx, by, bs], i) => (
          <path
            key={i}
            d={`M${bx - 16 * bs} ${by} Q${bx - 8 * bs} ${by - 9 * bs} ${bx} ${by} Q${bx + 8 * bs} ${by - 9 * bs} ${bx + 16 * bs} ${by}`}
            fill="none"
            stroke="#2D1B28"
            strokeWidth="3"
            strokeLinecap="round"
          />
        ))}

        {/* ========================================================================= */}
        {/* STRICT MOBILE SAFE ZONE: x = 507..2053 (1546px), y = 508..931 (423px)     */}
        {/* EVERYTHING BELOW LIVES 100% INSIDE MOBILE SAFE ZONE WITH CLEAN MARGINS!   */}
        {/* ========================================================================= */}
        {/* Soft dark halo scrim so typography + hariken pop at 100% clarity on tiny phones */}
        <rect x={440} y={450} width={1680} height={540} rx={60} fill="url(#cbCenterScrim)" />

        {/* Subtle decorative traditional Bangladeshi gold Alpona frame accents (inside safe zone!) */}
        <g opacity={0.42} stroke="#FFD678" fill="none">
          <line x1={555} y1={536} x2={2005} y2={536} strokeWidth="2.5" strokeDasharray="12 10" />
          <line x1={555} y1={906} x2={2005} y2={906} strokeWidth="2.5" strokeDasharray="12 10" />
          <circle cx={555} cy={536} r={5} fill="#FFD678" />
          <circle cx={2005} cy={536} r={5} fill="#FFD678" />
          <circle cx={555} cy={906} r={5} fill="#FFD678" />
          <circle cx={2005} cy={906} r={5} fill="#FFD678" />
        </g>

        {/* LEFT OF MOBILE SAFE ZONE (x=715, y=735): ICONIC GLOWING BANGLADESHI HARIKEN + STORYBOOK! */}
        <g filter="url(#cbDrop)">
          <OpenStoryBook x={720} y={818} scale={0.94} />
          <BangladeshiHariken x={720} y={700} scale={0.92} rotation={-3} />
        </g>

        {/* Floating golden fireflies (জোনাকি) rising from storybook */}
        {[
          [608, 632, 4.5], [642, 588, 3.5], [818, 608, 4.5], [848, 658, 3.2],
          [876, 582, 3.8], [1925, 620, 4], [1962, 682, 3.2],
        ].map(([fx, fy, fr], i) => (
          <circle key={i} cx={fx} cy={fy} r={fr} fill="#FFF2A8" filter="url(#cbSoftGlow)" opacity={0.9} />
        ))}

        {/* CENTER-RIGHT OF MOBILE SAFE ZONE: BOLD BRAND WORDMARK + BANGLA TAGLINE + SUBSCRIBE PILL! */}
        <g transform="translate(925, 0)">
          {/* MAIN CHANNEL BRAND NAME: AmaGolpo */}
          <text
            x={0}
            y={680}
            fill="url(#cbWordmarkGold)"
            stroke="#1C0E08"
            strokeWidth="12"
            paintOrder="stroke fill"
            fontSize={148}
            fontWeight={900}
            fontFamily="'Montserrat', sans-serif"
            letterSpacing="-2px"
            filter="url(#cbDrop)"
          >
            AmaGolpo
          </text>

          {/* WARM AUTHENTIC BANGLA SUBTITLE */}
          <text
            x={4}
            y={762}
            fill="#FFFFFF"
            stroke="#120A08"
            strokeWidth="5"
            paintOrder="stroke fill"
            fontSize={48}
            fontWeight={800}
            fontFamily="'Noto Sans Bengali', sans-serif"
            filter="url(#cbDrop)"
          >
            জীবনের গল্প, বাংলার মানুষের গল্প
          </text>

          {/* BOTTOM ACTION ROW: YOUTUBE RED SUBSCRIBE PILL + WEEKLY SCHEDULE PILL */}
          <g transform="translate(4, 804)" filter="url(#cbDrop)">
            {/* Crimson Subscribe Pill with generous crisp padding */}
            <rect x={0} y={0} width={422} height={70} rx={35} fill="#D91E1E" stroke="#FF9B9B" strokeOpacity={0.42} strokeWidth="2.5" />
            {/* White YouTube Play triangle inside pill */}
            <polygon points="34,21 34,49 58,35" fill="#FFFFFF" />
            <text
              x={234}
              y={46}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize={29}
              fontWeight={800}
              fontFamily="'Noto Sans Bengali', 'Montserrat', sans-serif"
            >
              SUBSCRIBE • সাবস্ক্রাইব
            </text>

            {/* Warm translucent gold schedule badge */}
            <rect
              x={444}
              y={0}
              width={460}
              height={70}
              rx={35}
              fill="#1E1418"
              fillOpacity={0.84}
              stroke="#FFD452"
              strokeOpacity={0.75}
              strokeWidth="2.5"
            />
            <text
              x={674}
              y={46}
              textAnchor="middle"
              fill="#FFE496"
              fontSize={30}
              fontWeight={700}
              fontFamily="'Noto Sans Bengali', sans-serif"
            >
              মৌলিক বাংলা পারিবারিক গল্প
            </text>
          </g>
        </g>

        {/* Full-canvas subtle edge vignette (spans all 2560x1440 with ZERO 1920px seam!) */}
        <rect x={0} y={0} width={2560} height={1440} fill="none" stroke="#08060A" strokeOpacity={0.18} strokeWidth="48" />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * =========================================================================
 * PROFILE PICTURE OPTION 1 (frame=0): ICONIC GLOWING HARIKEN & STORYBOOK MEDALLION
 * Engineered for circular YouTube crop (`r=460`) + instant recognition at 36px!
 * =========================================================================
 */
const AvatarOption1HarikenEmblem: React.FC = () => (
  <AbsoluteFill>
    <svg width={1000} height={1000} viewBox="0 0 1000 1000">
      <SharedTextureDefs />
      <defs>
        <radialGradient id="av1Bg" cx="50%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#F5A648" />
          <stop offset="46%" stopColor="#A84A34" />
          <stop offset="78%" stopColor="#322338" />
          <stop offset="100%" stopColor="#141828" />
        </radialGradient>
        <linearGradient id="av1WordGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF9E3" />
          <stop offset="55%" stopColor="#FFD862" />
          <stop offset="100%" stopColor="#F2A428" />
        </linearGradient>
        <filter id="av1Drop" x="-20%" y="-20%" width="150%" height="150%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#09060A" floodOpacity="0.82" />
        </filter>
      </defs>

      {/* Rich warm Bangladeshi twilight radial backdrop */}
      <rect x={0} y={0} width={1000} height={1000} fill="url(#av1Bg)" />

      {/* Traditional Bengali Alpona circular medallion ring (stays clean inside circular crop!) */}
      <circle cx={500} cy={500} r={448} fill="none" stroke="#FFD670" strokeWidth="9" opacity={0.78} />
      <circle cx={500} cy={500} r={424} fill="none" stroke="#FFE9A8" strokeWidth="3" strokeDasharray="16 14" opacity={0.62} />

      {/* Subtle Bengal village silhouette + coconut palms & river horizon inside medallion */}
      <path d="M40 620 C220 582, 420 598, 560 612 C720 584, 860 592, 960 622 L960 960 L40 960 Z" fill="#231926" opacity={0.72} />
      <PalmTree x={182} y={665} scale={0.72} flip={false} color="#1C1824" />
      <PalmTree x={818} y={665} scale={0.7} flip={true} color="#1C1824" />
      <BengalBoat x={265} y={668} scale={0.55} flip={false} />

      {/* CENTER HERO: GLOWING TRADITIONAL HARIKEN + OPEN STORYBOOK */}
      <g filter="url(#av1Drop)">
        <OpenStoryBook x={500} y={642} scale={1.72} />
        <BangladeshiHariken x={500} y={425} scale={1.72} />
      </g>

      {/* Sparkling fireflies */}
      {[
        [295, 295, 6], [338, 228, 4.5], [705, 278, 6], [672, 212, 4.5], [240, 445, 4.5], [760, 430, 4.5],
      ].map(([fx, fy, fr], i) => (
        <circle key={i} cx={fx} cy={fy} r={fr} fill="#FFF4B5" opacity={0.9} />
      ))}

      {/* CRISP BOTTOM RIBBON WORDMARK ("AmaGolpo") */}
      <g transform="translate(500, 804)" filter="url(#av1Drop)">
        <rect x={-262} y={-58} width={524} height={106} rx={53} fill="#181018" fillOpacity={0.92} stroke="#FFD66B" strokeWidth="4.5" />
        <text
          x={0}
          y={18}
          textAnchor="middle"
          fill="url(#av1WordGold)"
          fontSize={74}
          fontWeight={900}
          fontFamily="'Montserrat', sans-serif"
          letterSpacing="-1px"
        >
          AmaGolpo
        </text>
      </g>

      <PaperGrainOverlay opacity={0.04} />
    </svg>
  </AbsoluteFill>
);

/**
 * =========================================================================
 * PROFILE PICTURE OPTION 2 (frame=1): MODERN YOUNG BANGLADESHI STORYTELLER MASCOT
 * ZERO old bearded man! Fresh, warm, young Bengali narrator in mustard Panjabi
 * holding a glowing Hariken in our exact Remotion 2D style!
 * =========================================================================
 */
const AvatarOption2StorytellerMascot: React.FC = () => (
  <AbsoluteFill>
    <svg width={1000} height={1000} viewBox="0 0 1000 1000">
      <SharedTextureDefs />
      <defs>
        <linearGradient id="av2Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B2542" />
          <stop offset="50%" stopColor="#8A4448" />
          <stop offset="85%" stopColor="#EE9B48" />
          <stop offset="100%" stopColor="#3B2324" />
        </linearGradient>
        <radialGradient id="av2Sun" cx="50%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#FFE9A8" stopOpacity="0.65" />
          <stop offset="55%" stopColor="#F29E44" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#1B2542" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="av2Skin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D9A87E" />
          <stop offset="65%" stopColor="#C48F64" />
          <stop offset="100%" stopColor="#A5724B" />
        </linearGradient>
        <linearGradient id="av2Panjabi" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E6B24C" />
          <stop offset="100%" stopColor="#B87E24" />
        </linearGradient>
        <filter id="av2Drop" x="-20%" y="-20%" width="150%" height="150%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#09060A" floodOpacity="0.72" />
        </filter>
      </defs>

      {/* Warm golden-hour Bangladeshi river sunset backdrop */}
      <rect x={0} y={0} width={1000} height={1000} fill="url(#av2Sky)" />
      <rect x={0} y={0} width={1000} height={1000} fill="url(#av2Sun)" />

      {/* Circular Alpona border ring */}
      <circle cx={500} cy={500} r={448} fill="none" stroke="#FFD670" strokeWidth="9" opacity={0.82} />
      <circle cx={500} cy={500} r={424} fill="none" stroke="#FFF0BE" strokeWidth="2.8" strokeDasharray="14 14" opacity={0.55} />

      {/* Silhouetted village palms & river boat behind him */}
      <PalmTree x={165} y={710} scale={0.8} flip={false} color="#261D2C" />
      <PalmTree x={845} y={715} scale={0.78} flip={true} color="#261D2C" />
      <BengalBoat x={255} y={668} scale={0.62} />

      {/* YOUNG CHARISMATIC BANGLADESHI STORYTELLER (CLEAN REMOTION 2D VECTOR STYLE!) */}
      <g transform="translate(465, 530)" filter="url(#av2Drop)">
        {/* Mustard-gold traditional Bengali Panjabi shoulders & torso */}
        <path
          d="M-215 440 C-215 245, -142 162, -62 146 L62 146 C142 162, 215 245, 215 440 Z"
          fill="url(#av2Panjabi)"
          stroke="#261910"
          strokeWidth="6.5"
        />
        {/* Crisp traditional Bangladeshi Panjabi mandarin collar & jamdani placket embroidery */}
        <path d="M-56 146 Q0 194 56 146 L48 184 Q0 222 -48 184 Z" fill="#9E342A" stroke="#261910" strokeWidth="4.5" />
        <rect x={-18} y={196} width={36} height={155} rx={8} fill="#9E342A" stroke="#261910" strokeWidth="4" />
        {[224, 260, 296, 330].map((by) => (
          <circle key={by} cx={0} cy={by} r={6} fill="#FFE28C" stroke="#261910" strokeWidth="2" />
        ))}
        {/* Draped red-checkered cotton gamcha/shawl accent over left shoulder */}
        <path d="M-154 176 C-118 242, -96 325, -92 435 L-156 435 C-166 335, -182 252, -192 204 Z" fill="#B52B2B" stroke="#261910" strokeWidth="4.5" />
        <line x1={-166} y1={212} x2={-130} y2={432} stroke="#F4DFC2" strokeWidth="5" opacity={0.75} />
        <line x1={-144} y1={202} x2={-108} y2={432} stroke="#F4DFC2" strokeWidth="5" opacity={0.75} />

        {/* Neck */}
        <path d="M-40 94 L40 94 L46 164 Q0 184 -46 164 Z" fill="#B58057" stroke="#261910" strokeWidth="5.5" />

        {/* Ears */}
        <ellipse cx={-124} cy={-24} rx={22} ry={34} fill="#C48F64" stroke="#261910" strokeWidth="5" />
        <ellipse cx={124} cy={-24} rx={22} ry={34} fill="#C48F64" stroke="#261910" strokeWidth="5" />

        {/* Sculpted warm youthful Bengali face */}
        <path
          d="M-118 -64 C-122 48, -66 122, 0 124 C66 122, 122 48, 118 -64 C112 -152, 62 -196, 0 -196 C-62 -196, -112 -152, -118 -64 Z"
          fill="url(#av2Skin)"
          stroke="#261910"
          strokeWidth="6"
        />

        {/* Thick modern swept black hair (youthful storyteller look!) */}
        <path
          d="M-126 -58 C-138 -154, -76 -228, 12 -224 C96 -220, 142 -156, 126 -54 C112 -106, 74 -138, 12 -142 C-42 -146, -98 -118, -126 -58 Z"
          fill="#1B191C"
          stroke="#0D0C0E"
          strokeWidth="5.5"
        />
        <path d="M-74 -178 Q8 -206 78 -164" fill="none" stroke="#3D3842" strokeWidth="7" strokeLinecap="round" opacity={0.55} />

        {/* Warm expressive eyebrows & sparkling friendly eyes */}
        <path d="M-76 -66 Q-46 -80 -18 -66 M18 -66 Q46 -80 76 -66" fill="none" stroke="#1E1714" strokeWidth="8" strokeLinecap="round" />
        {/* Clean modern round glasses (iconic Bengali writer/storyteller touch!) */}
        <circle cx={-46} cy={-30} r={34} fill="#FFFFFF" fillOpacity={0.14} stroke="#241C18" strokeWidth="6" />
        <circle cx={46} cy={-30} r={34} fill="#FFFFFF" fillOpacity={0.14} stroke="#241C18" strokeWidth="6" />
        <path d="M-12 -30 Q0 -36 12 -30" fill="none" stroke="#241C18" strokeWidth="6" />
        {/* Eyes */}
        <ellipse cx={-46} cy={-30} rx={16} ry={17} fill="#FFFFFF" stroke="#1E1612" strokeWidth="3.5" />
        <circle cx={-44} cy={-30} r={9.5} fill="#1E1612" />
        <circle cx={-48} cy={-34} r={3.5} fill="#FFFFFF" />
        <ellipse cx={46} cy={-30} rx={16} ry={17} fill="#FFFFFF" stroke="#1E1612" strokeWidth="3.5" />
        <circle cx={44} cy={-30} r={9.5} fill="#1E1612" />
        <circle cx={40} cy={-34} r={3.5} fill="#FFFFFF" />

        {/* Nose & warm welcoming storyteller smile */}
        <path d="M0 -30 L-6 14 L10 18" fill="none" stroke="#5E3C26" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-38 48 Q0 80 38 48" fill="none" stroke="#3D2216" strokeWidth="6" strokeLinecap="round" />
        <path d="M-32 52 Q0 72 32 52 Q0 62 -32 52 Z" fill="#FFF8EE" />
      </g>

      {/* GLOWING TRADITIONAL BANGLADESHI HARIKEN HELD ON LOWER-RIGHT */}
      <g filter="url(#av2Drop)">
        <BangladeshiHariken x={735} y={665} scale={0.96} rotation={6} />
      </g>

      <PaperGrainOverlay opacity={0.04} />
    </svg>
  </AbsoluteFill>
);

export const ChannelAvatar: React.FC = () => {
  useBrandingFonts();
  const frame = useCurrentFrame();
  return frame === 0 ? <AvatarOption1HarikenEmblem /> : <AvatarOption2StorytellerMascot />;
};
