import React, { useEffect, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useCurrentFrame } from "remotion";
import { SharedTextureDefs, PaperGrainOverlay } from "../styles/textures";
import { MaRig } from "../characters/MaRig";
import { RunaRig, KamalRig, RaselRig } from "../characters/FamilyRigs";
import { CourtyardTwoHouses } from "../environments/CourtyardTwoHouses";
import { VerandahSet } from "../environments/VerandahSet";
import { DhekighorSet } from "../environments/DhekighorSet";
import { BlueWoolSweater, ClothBundle, HorlicksJar, AsthmaInhaler } from "../props/HeroProps";
import { StampingThumbHand, WristGrabbingFemaleHand, ReachingMaleHand, ColdElderlyHand } from "../characters/AnatomicalHands";

/**
 * Shared viral Bengali storytelling YouTube thumbnail typography overlay
 * Engineered for maximum CTR on mobile & desktop feeds:
 *  - Smooth dark left-to-right vignette fade (bright warm scene pops on right!)
 *  - Huge bold Gold (#FFD43B) hook headline (2–4 words, instant 0.3s read)
 *  - Crisp pure-white 2-line curiosity-gap sub-hook
 *  - Compact tight red pill badge ("পুরা গল্প") matching proven viral format
 *  - Bottom-right YouTube duration pill safe zone preserved
 */
const ViralTextOverlay: React.FC<{
  headlineLines: string[];
  subLines: string[];
  badgeText: string;
  badgeWidth?: number;
  headlineSize?: number;
  subSize?: number;
  darkWidthPct?: number;
}> = ({
  headlineLines,
  subLines,
  badgeText,
  badgeWidth = 250,
  headlineSize = 122,
  subSize = 54,
  darkWidthPct = 52,
}) => {
  const headlineStartY = headlineLines.length === 1 ? 335 : 275;
  const lineGap = headlineSize * 1.15;
  const subStartY = headlineStartY + (headlineLines.length - 1) * lineGap + 112;
  const subGap = subSize * 1.38;
  const badgeY = subStartY + (subLines.length - 1) * subGap + 74;

  return (
    <g>
      <defs>
        <linearGradient id="thumbLeftDarkFade" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#080605" stopOpacity="0.97" />
          <stop offset={`${darkWidthPct - 12}%`} stopColor="#0A0706" stopOpacity="0.93" />
          <stop offset={`${darkWidthPct}%`} stopColor="#0B0807" stopOpacity="0.68" />
          <stop offset={`${darkWidthPct + 16}%`} stopColor="#0B0807" stopOpacity="0.0" />
        </linearGradient>
        <linearGradient id="thumbEdgeVignette" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.24" />
          <stop offset="16%" stopColor="#000000" stopOpacity="0" />
          <stop offset="84%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.38" />
        </linearGradient>
        <filter id="thumbTextShadow" x="-15%" y="-15%" width="135%" height="145%">
          <feDropShadow dx="0" dy="7" stdDeviation="7" floodColor="#000000" floodOpacity="0.96" />
        </filter>
        <filter id="thumbBadgeShadow" x="-15%" y="-25%" width="135%" height="165%">
          <feDropShadow dx="0" dy="5" stdDeviation="6" floodColor="#000000" floodOpacity="0.88" />
        </filter>
      </defs>

      {/* Left dark cinematic backdrop for razor-sharp mobile legibility */}
      <rect x={0} y={0} width={1920} height={1080} fill="url(#thumbLeftDarkFade)" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#thumbEdgeVignette)" />

      {/* MAIN GOLD HOOK HEADLINE */}
      <g filter="url(#thumbTextShadow)">
        {headlineLines.map((line, i) => (
          <text
            key={i}
            x={82}
            y={headlineStartY + i * lineGap}
            fill="#FFD43B"
            stroke="#1A0D00"
            strokeWidth="7"
            paintOrder="stroke fill"
            fontSize={headlineSize}
            fontWeight={900}
            fontFamily="'Noto Sans Bengali', 'Hind Siliguri', sans-serif"
            letterSpacing="-1px"
          >
            {line}
          </text>
        ))}
      </g>

      {/* 2-LINE CRISP WHITE CURIOSITY SUB-HOOK */}
      <g filter="url(#thumbTextShadow)">
        {subLines.map((line, i) => (
          <text
            key={i}
            x={86}
            y={subStartY + i * subGap}
            fill={i === 0 ? "#FFFFFF" : "#FFF0CC"}
            stroke="#0A0806"
            strokeWidth="4"
            paintOrder="stroke fill"
            fontSize={subSize}
            fontWeight={800}
            fontFamily="'Noto Sans Bengali', 'Hind Siliguri', sans-serif"
          >
            {line}
          </text>
        ))}
      </g>

      {/* COMPACT VIRAL RED PILL BADGE ("পুরা গল্প") */}
      <g transform={`translate(86, ${badgeY})`} filter="url(#thumbBadgeShadow)">
        <rect
          x={0}
          y={0}
          width={badgeWidth}
          height={74}
          rx={14}
          fill="#C91D1D"
          stroke="#FF9B9B"
          strokeOpacity={0.3}
          strokeWidth="2.5"
        />
        <text
          x={badgeWidth / 2}
          y={51}
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize={41}
          fontWeight={800}
          fontFamily="'Noto Sans Bengali', 'Hind Siliguri', sans-serif"
        >
          {badgeText}
        </text>
      </g>
    </g>
  );
};

/**
 * Reusable dramatic Bengali Wall Calendar prop with glowing red circled "৩১"
 * Built to read clearly even at 180px mobile YouTube feed width!
 */
const HeroCalendar31Prop: React.FC<{ x: number; y: number; scale?: number; rotation?: number }> = ({
  x,
  y,
  scale = 1,
  rotation = 0,
}) => {
  const days = [
    ["১", "২", "৩", "৪", "৫", "৬", "৭"],
    ["৮", "৯", "১০", "১১", "১২", "১৩", "১৪"],
    ["১৫", "১৬", "১৭", "১৮", "১৯", "২০", "২১"],
    ["২২", "২৩", "২৪", "২৫", "২৬", "২৭", "২৮"],
    ["২৯", "৩০", "৩১", "", "", "", ""],
  ];

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}>
      <defs>
        <filter id="calShadow31" x="-20%" y="-20%" width="150%" height="150%">
          <feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#000000" floodOpacity="0.68" />
        </filter>
        <filter id="redGlow31" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g filter="url(#calShadow31)">
        {/* Hanging nail & string */}
        <circle cx={0} cy={-215} r={8} fill="#2A2420" stroke="#7A7068" strokeWidth="2" />
        <path d="M-70 -180 L0 -215 L70 -180" fill="none" stroke="#8C7E6A" strokeWidth="3.5" />

        {/* Paper body */}
        <rect x={-175} y={-180} width={350} height={385} rx={10} fill="#F7F2E6" stroke="#2B2118" strokeWidth="5" />
        {/* Red top header */}
        <path d="M-175 -170 Q-175 -180 -165 -180 L165 -180 Q175 -180 175 -170 L175 -102 L-175 -102 Z" fill="#B52222" />
        <text
          x={0}
          y={-128}
          textAnchor="middle"
          fill="#FFF9EE"
          fontSize={36}
          fontWeight={800}
          fontFamily="'Noto Sans Bengali', 'Hind Siliguri', sans-serif"
        >
          ডিসেম্বর • পৌষ
        </text>

        {/* Calendar grid */}
        {days.map((row, rIdx) =>
          row.map((num, cIdx) => {
            if (!num) return null;
            const cx = -132 + cIdx * 44;
            const cy = -58 + rIdx * 54;
            const is31 = num === "৩১";
            return (
              <g key={`${rIdx}-${cIdx}`}>
                <text
                  x={cx}
                  y={cy + 8}
                  textAnchor="middle"
                  fill={is31 ? "#D90F0F" : "#3A3128"}
                  fontSize={is31 ? 38 : 23}
                  fontWeight={is31 ? 900 : 700}
                  fontFamily="'Noto Sans Bengali', 'Hind Siliguri', sans-serif"
                >
                  {num}
                </text>
                {/* Crossed-out 1..30 */}
                {!is31 && (
                  <path
                    d={`M${cx - 12} ${cy - 10} L${cx + 12} ${cy + 12} M${cx + 12} ${cy - 10} L${cx - 12} ${cy + 12}`}
                    stroke="#8B2222"
                    strokeOpacity={0.55}
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                )}
                {/* HUGE GLOWING RED CIRCLE ON ৩১ */}
                {is31 && (
                  <g filter="url(#redGlow31)">
                    <circle cx={cx} cy={cy - 2} r={29} fill="#FF2A2A" fillOpacity={0.2} stroke="#E61919" strokeWidth="6.5" />
                  </g>
                )}
              </g>
            );
          })
        )}
      </g>
    </g>
  );
};

/**
 * =========================================================================
 * THUMBNAIL 1: "১৫ দিন কইরা মা ভাগ!" (Warm Golden Dusk Courtyard + Big Ma + 31)
 * =========================================================================
 */
const Thumbnail1MaBhag: React.FC = () => {
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <SharedTextureDefs />
        <defs>
          <radialGradient id="t1WarmSpot" cx="68%" cy="48%" r="46%">
            <stop offset="0%" stopColor="#FFE4AC" stopOpacity="0.34" />
            <stop offset="60%" stopColor="#E6B260" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#090C12" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Warm bright Bangladeshi courtyard (memory_warm pops against dark left vignette!) */}
        <g transform="translate(260, -18) scale(1.06)">
          <CourtyardTwoHouses
            mood="memory_warm"
            frame={24}
            kamalLightOn={true}
            raselLightOn={true}
            kamalDoorOpen={false}
            raselDoorOpen={false}
            calendarCrossedUntil={30}
            showForegroundFrame={false}
          >
            {/* Both sons standing aloof by their closed houses */}
            <KamalRig x={620} y={845} scale={1.18} facing="right" expression="angry" frame={24} />
            <RaselRig x={1445} y={850} scale={1.18} facing="left" expression="guilty" frame={24} />
          </CourtyardTwoHouses>
        </g>

        {/* Warm golden spotlight behind Ma so she stands out instantly on mobile */}
        <rect x={0} y={0} width={1920} height={1080} fill="url(#t1WarmSpot)" />

        {/* LARGE HERO ELDERLY MA FOREGROUND CENTER-RIGHT (zero floating tear artifacts!) */}
        <MaRig
          x={1245}
          y={1210}
          scale={2.92}
          facing="left"
          age="elderly"
          posture="standing"
          expression="crying"
          holdingStick={true}
          holdingBundle={true}
          breathOffset={0}
          frame={24}
        />

        {/* BIG ICONIC WALL CALENDAR WITH GLOWING RED ৩১ IN TOP-RIGHT (zero overlap with Rasel!) */}
        <HeroCalendar31Prop x={1670} y={295} scale={0.94} rotation={4} />

        {/* Crisp crimson curved pointer arrow from calendar ৩১ toward Ma */}
        <path
          d="M1558 430 Q1470 468 1392 442"
          fill="none"
          stroke="#FF332A"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <polygon points="1364,432 1408,414 1398,462" fill="#FF332A" />

        {/* LEFT COMPETITOR-STYLE VIRAL TYPOGRAPHY */}
        <ViralTextOverlay
          headlineLines={["১৫ দিন কইরা", "মা ভাগ!"]}
          subLines={["দুই ভাইয়ে মা ভাগ করলো", "৩১ তারিখে মা যাবে কই?"]}
          badgeText="পুরা গল্প"
          badgeWidth={248}
          headlineSize={122}
          subSize={52}
          darkWidthPct={52}
        />
        <PaperGrainOverlay opacity={0.04} />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * =========================================================================
 * THUMBNAIL 2: "মরার আগে পুটলিতে কী?" (Emotional Weeping Ma + Glowing Blue Sweater!)
 * =========================================================================
 */
const Thumbnail2PutliteKi: React.FC = () => {
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <SharedTextureDefs />
        <defs>
          <linearGradient id="t2NightBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0C131D" />
            <stop offset="52%" stopColor="#1B2E45" />
            <stop offset="100%" stopColor="#0D1622" />
          </linearGradient>
          <radialGradient id="t2SweaterGlow" cx="68%" cy="74%" r="36%">
            <stop offset="0%" stopColor="#70C2FF" stopOpacity="0.48" />
            <stop offset="48%" stopColor="#2B6CB0" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#0C131D" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="t2FaceGlow" cx="76%" cy="32%" r="32%">
            <stop offset="0%" stopColor="#FFE1A6" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#0C131D" stopOpacity="0" />
          </radialGradient>
          <filter id="t2PropShadow" x="-20%" y="-20%" width="150%" height="150%">
            <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#000000" floodOpacity="0.82" />
          </filter>
          {/* Clip Ma cleanly above the bottom edge so her torso never pokes below the bundle */}
          <clipPath id="t2MaUpperClip">
            <rect x={900} y={0} width={1020} height={740} />
          </clipPath>
        </defs>

        {/* Moody winter-night backdrop with subtle tin dhekighor slats */}
        <rect x={0} y={0} width={1920} height={1080} fill="url(#t2NightBg)" />
        {Array.from({ length: 18 }).map((_, i) => (
          <line key={i} x1={900 + i * 58} y1={0} x2={900 + i * 58} y2={1080} stroke="#314B68" strokeOpacity={0.24} strokeWidth="3" />
        ))}
        <rect x={0} y={0} width={1920} height={1080} fill="url(#t2FaceGlow)" />
        <rect x={0} y={0} width={1920} height={1080} fill="url(#t2SweaterGlow)" />

        {/* UPPER-RIGHT: LARGE CLEAR WEEPING ELDERLY MA LOOKING DOWN AT HER SWEATER! */}
        <g clipPath="url(#t2MaUpperClip)">
          <MaRig
            x={1480}
            y={1025}
            scale={3.15}
            facing="left"
            age="elderly"
            posture="standing"
            expression="crying"
            frame={24}
          />
        </g>

        {/* LOWER-CENTER-RIGHT: GLOWING UNFOLDED WHITE SHROUD BUNDLE WITH BLUE WOOL SWEATER + 2 KNIT CAPS! */}
        <g transform="translate(1310, 775) scale(0.88)" filter="url(#t2PropShadow)">
          {/* Unfolded white cotton shroud cloth */}
          <ellipse cx={0} cy={18} rx={365} ry={196} fill="#E6E0D3" stroke="#4D473E" strokeWidth="5.5" />
          <ellipse cx={0} cy={12} rx={328} ry={168} fill="#F4EFE4" stroke="#ACA494" strokeWidth="2.5" />
          <ellipse cx={0} cy={4} rx={240} ry={126} fill="#7CC4FF" fillOpacity={0.22} />

          {/* HERO BRAND-NEW BLUE WOOL SWEATER (NO HANGER!) */}
          <BlueWoolSweater x={0} y={-8} scale={2.48} folded={false} showHanger={false} />

          {/* TWO TINY GRANDSONS' WOOL KNIT CAPS ON SIDES */}
          <g transform="translate(-222, 52) scale(1.24)">
            <path d="M-40 16 C-38 -28, 38 -28, 40 16 Z" fill="#B87A42" stroke="#2D1B0C" strokeWidth="3.2" />
            <rect x={-44} y={10} width={88} height={15} rx={6} fill="#965E2E" stroke="#2D1B0C" strokeWidth="2.8" />
            <circle cx={0} cy={-24} r={10} fill="#DFAA6E" stroke="#2D1B0C" strokeWidth="2.2" />
          </g>
          <g transform="translate(222, 52) scale(1.24)">
            <path d="M-40 16 C-38 -28, 38 -28, 40 16 Z" fill="#C46B5A" stroke="#2D1612" strokeWidth="3.2" />
            <rect x={-44} y={10} width={88} height={15} rx={6} fill="#9E4E40" stroke="#2D1612" strokeWidth="2.8" />
            <circle cx={0} cy={-24} r={10} fill="#E8A496" stroke="#2D1612" strokeWidth="2.2" />
          </g>

          {/* Small empty asthma inhaler beside the bundle */}
          <AsthmaInhaler x={-268} y={-68} scale={1.55} rotation={-26} mode="empty" />
        </g>

        {/* TOP-RIGHT BOLD RED CALENDAR DATE TAG ("৩১ ডিসেম্বর") */}
        <g transform="translate(1745, 138) rotate(5)" filter="url(#t2PropShadow)">
          <rect x={-114} y={-78} width={228} height={156} rx={14} fill="#F7F2E6" stroke="#261A14" strokeWidth="5" />
          <path d="M-114 -64 Q-114 -78 -100 -78 L100 -78 Q114 -78 114 -64 L114 -24 L-114 -24 Z" fill="#B91C1C" />
          <text x={0} y={-40} textAnchor="middle" fill="#FFFFFF" fontSize={26} fontWeight={800} fontFamily="'Noto Sans Bengali', sans-serif">
            ডিসেম্বর
          </text>
          <text x={0} y={50} textAnchor="middle" fill="#D41313" fontSize={76} fontWeight={900} fontFamily="'Noto Sans Bengali', sans-serif">
            ৩১
          </text>
        </g>

        {/* LEFT COMPETITOR-STYLE VIRAL TYPOGRAPHY */}
        <ViralTextOverlay
          headlineLines={["মরার আগে", "পুটলিতে কী?"]}
          subLines={["৩১ তারিখে ভাত দিলো না কেউ", "কাফনের ভাঁজে ছেলের সোয়েটার!"]}
          badgeText="পুরা গল্প • হৃদয়স্পর্শী"
          badgeWidth={415}
          headlineSize={118}
          subSize={50}
          darkWidthPct={53}
        />
        <PaperGrainOverlay opacity={0.045} />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * =========================================================================
 * THUMBNAIL 3: "মাসে তো ৩০ দিন!" (Warm Sunlit Conflict: Angry Runa vs Crying Ma + ONE Crisp Calendar 31!)
 * =========================================================================
 */
const Thumbnail3EktrishBhat: React.FC = () => {
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <SharedTextureDefs />
        <defs>
          <radialGradient id="t3WarmSpot" cx="72%" cy="46%" r="48%">
            <stop offset="0%" stopColor="#FFEBC2" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#0C0A08" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Warm sunlit verandah (memory_warm pops vibrantly like 500K-view competitor thumbnails!) */}
        <g transform="translate(240, -18) scale(1.06)">
          <VerandahSet
            mood="memory_warm"
            frame={24}
            calendarCrossedUntil={30}
            calendarMonth="ডিসেম্বর • পৌষ"
            bundleFuller={true}
            showBundleOnFloor={false}
          >
            {/* Clean plastered wall patch covering VerandahSet's small faded background calendar so we have ONE crisp Hero Calendar! */}
            <rect x={545} y={140} width={330} height={415} fill="#C4B69F" />
            <rect x={545} y={140} width={330} height={415} fill="url(#plasterWallTex)" opacity={0.4} />
          </VerandahSet>
        </g>

        <rect x={0} y={0} width={1920} height={1080} fill="url(#t3WarmSpot)" />

        {/* LARGE UNMISTAKABLE VILLAIN-VS-VICTIM STAGING ON RIGHT HALF */}
        {/* ANGRY RUNA standing tall, glaring & pointing accusingly toward Ma! */}
        <RunaRig
          x={1145}
          y={1045}
          scale={2.26}
          facing="right"
          expression="angry"
          armPose="pointing"
          frame={24}
        />

        {/* FRAIL ELDERLY MA sitting silently on bamboo bench with her tiny possessions! */}
        <MaRig
          x={1625}
          y={1055}
          scale={2.24}
          facing="left"
          age="elderly"
          posture="sitting"
          seatStyle="bench"
          expression="crying"
          frame={24}
        />

        {/* Ma's iconic possessions neatly beside her (clear of bottom-right YT timestamp!) */}
        <ClothBundle x={1445} y={985} scale={1.55} fuller={true} glimpseBlueWool={true} />
        <HorlicksJar x={1330} y={968} scale={1.48} />

        {/* ONE HUGE CRISP WALL CALENDAR WITH GLOWING RED ৩১ RIGHT ABOVE THE CONFLICT! */}
        <HeroCalendar31Prop x={1605} y={258} scale={0.95} rotation={3} />

        {/* LEFT COMPETITOR-STYLE VIRAL TYPOGRAPHY */}
        <ViralTextOverlay
          headlineLines={["মাসে তো ৩০ দিন!"]}
          subLines={["১৫ দিন বড় ভাই, ১৫ দিন ছোট ভাই", "৩১ তারিখের ভাত কে দিবে?"]}
          badgeText="পুরা গল্প"
          badgeWidth={248}
          headlineSize={114}
          subSize={51}
          darkWidthPct={54}
        />
        <PaperGrainOverlay opacity={0.04} />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * =========================================================================
 * THUMBNAIL 4: "বুড়ি মার গায়ে মরা মাইনষের গন্ধ!" (Sweater Climax Heartbreak Twist!)
 * =========================================================================
 */
const Thumbnail4GondhoSweater: React.FC = () => {
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <SharedTextureDefs />
        <defs>
          <linearGradient id="t4NightBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0C131D" />
            <stop offset="52%" stopColor="#1B2E45" />
            <stop offset="100%" stopColor="#0D1622" />
          </linearGradient>
          <radialGradient id="t4SweaterGlow" cx="70%" cy="74%" r="36%">
            <stop offset="0%" stopColor="#70C2FF" stopOpacity="0.5" />
            <stop offset="48%" stopColor="#2B6CB0" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#0C131D" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="t4FaceGlow" cx="76%" cy="30%" r="34%">
            <stop offset="0%" stopColor="#FFE1A6" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#0C131D" stopOpacity="0" />
          </radialGradient>
          <filter id="t4PropShadow" x="-20%" y="-20%" width="150%" height="150%">
            <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#000000" floodOpacity="0.82" />
          </filter>
          <clipPath id="t4MaUpperClip">
            <rect x={900} y={0} width={1020} height={740} />
          </clipPath>
        </defs>

        <rect x={0} y={0} width={1920} height={1080} fill="url(#t4NightBg)" />
        {Array.from({ length: 18 }).map((_, i) => (
          <line key={i} x1={900 + i * 58} y1={0} x2={900 + i * 58} y2={1080} stroke="#314B68" strokeOpacity={0.24} strokeWidth="3" />
        ))}
        <rect x={0} y={0} width={1920} height={1080} fill="url(#t4FaceGlow)" />
        <rect x={0} y={0} width={1920} height={1080} fill="url(#t4SweaterGlow)" />

        {/* UPPER-RIGHT: LARGE EXPRESSIVE WEEPING MA */}
        <g clipPath="url(#t4MaUpperClip)">
          <MaRig
            x={1500}
            y={1025}
            scale={3.15}
            facing="left"
            age="elderly"
            posture="standing"
            expression="crying"
            frame={24}
          />
        </g>

        {/* LOWER-RIGHT: GLOWING WHITE SHROUD BUNDLE WITH BRAND-NEW BLUE WOOL SWEATER + 2 KNIT CAPS */}
        <g transform="translate(1340, 775) scale(0.86)" filter="url(#t4PropShadow)">
          <ellipse cx={0} cy={18} rx={365} ry={196} fill="#E6E0D3" stroke="#4D473E" strokeWidth="5.5" />
          <ellipse cx={0} cy={12} rx={328} ry={168} fill="#F4EFE4" stroke="#ACA494" strokeWidth="2.5" />
          <ellipse cx={0} cy={4} rx={240} ry={126} fill="#7CC4FF" fillOpacity={0.24} />
          <BlueWoolSweater x={0} y={-8} scale={2.48} folded={false} showHanger={false} />
          <g transform="translate(-222, 52) scale(1.24)">
            <path d="M-40 16 C-38 -28, 38 -28, 40 16 Z" fill="#B87A42" stroke="#2D1B0C" strokeWidth="3.2" />
            <rect x={-44} y={10} width={88} height={15} rx={6} fill="#965E2E" stroke="#2D1B0C" strokeWidth="2.8" />
            <circle cx={0} cy={-24} r={10} fill="#DFAA6E" stroke="#2D1B0C" strokeWidth="2.2" />
          </g>
          <g transform="translate(222, 52) scale(1.24)">
            <path d="M-40 16 C-38 -28, 38 -28, 40 16 Z" fill="#C46B5A" stroke="#2D1612" strokeWidth="3.2" />
            <rect x={-44} y={10} width={88} height={15} rx={6} fill="#9E4E40" stroke="#2D1612" strokeWidth="2.8" />
            <circle cx={0} cy={-24} r={10} fill="#E8A496" stroke="#2D1612" strokeWidth="2.2" />
          </g>
          <AsthmaInhaler x={-268} y={-68} scale={1.55} rotation={-26} mode="empty" />
        </g>

        {/* TOP-RIGHT RED CALENDAR DATE TAG ("৩১ ডিসেম্বর") */}
        <g transform="translate(1748, 138) rotate(5)" filter="url(#t4PropShadow)">
          <rect x={-114} y={-78} width={228} height={156} rx={14} fill="#F7F2E6" stroke="#261A14" strokeWidth="5" />
          <path d="M-114 -64 Q-114 -78 -100 -78 L100 -78 Q114 -78 114 -64 L114 -24 L-114 -24 Z" fill="#B91C1C" />
          <text x={0} y={-40} textAnchor="middle" fill="#FFFFFF" fontSize={26} fontWeight={800} fontFamily="'Noto Sans Bengali', sans-serif">
            ডিসেম্বর
          </text>
          <text x={0} y={50} textAnchor="middle" fill="#D41313" fontSize={76} fontWeight={900} fontFamily="'Noto Sans Bengali', sans-serif">
            ৩১
          </text>
        </g>

        {/* LEFT COMPETITOR-STYLE VIRAL TYPOGRAPHY WITH SHOCKING LINE */}
        <ViralTextOverlay
          headlineLines={["বুড়ি মার গায়ে", "মরা মাইনষের গন্ধ!"]}
          subLines={["তাই ছেলের নতুন সোয়েটারটা", "নিজের হাতেও ছুঁইলো না মা!"]}
          badgeText="পুরা গল্প"
          badgeWidth={248}
          headlineSize={100}
          subSize={50}
          darkWidthPct={56}
        />
        <PaperGrainOverlay opacity={0.045} />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * =========================================================================
 * THUMBNAIL 5: "মার গায়ে মরা মাইনষের গন্ধ!" (Angry Daughter-in-Law vs Crying Ma + 31!)
 * =========================================================================
 */
const Thumbnail5GondhoConflict: React.FC = () => {
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <SharedTextureDefs />
        <defs>
          <radialGradient id="t5WarmSpot" cx="73%" cy="48%" r="48%">
            <stop offset="0%" stopColor="#FFEBC2" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#0C0A08" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g transform="translate(240, -18) scale(1.06)">
          <VerandahSet
            mood="memory_warm"
            frame={24}
            calendarCrossedUntil={30}
            calendarMonth="ডিসেম্বর • পৌষ"
            bundleFuller={true}
            showBundleOnFloor={false}
          >
            <rect x={545} y={140} width={330} height={415} fill="#C4B69F" />
            <rect x={545} y={140} width={330} height={415} fill="url(#plasterWallTex)" opacity={0.4} />
          </VerandahSet>
        </g>

        <rect x={0} y={0} width={1920} height={1080} fill="url(#t5WarmSpot)" />

        {/* ANGRY RUNA pointing accusingly toward crying Ma */}
        <RunaRig
          x={1165}
          y={1045}
          scale={2.26}
          facing="right"
          expression="angry"
          armPose="pointing"
          frame={24}
        />

        {/* FRAIL ELDERLY MA sitting silently on bamboo bench */}
        <MaRig
          x={1635}
          y={1055}
          scale={2.24}
          facing="left"
          age="elderly"
          posture="sitting"
          seatStyle="bench"
          expression="crying"
          frame={24}
        />

        <ClothBundle x={1455} y={985} scale={1.55} fuller={true} glimpseBlueWool={true} />
        <HorlicksJar x={1340} y={968} scale={1.48} />

        {/* ONE HUGE CRISP WALL CALENDAR WITH GLOWING RED ৩১ */}
        <HeroCalendar31Prop x={1615} y={258} scale={0.94} rotation={3} />

        {/* LEFT COMPETITOR-STYLE VIRAL TYPOGRAPHY */}
        <ViralTextOverlay
          headlineLines={["মার গায়ে মরা", "মাইনষের গন্ধ!"]}
          subLines={["ঘর থেকে বের কইরা দিলো বউ", "৩১ তারিখে মা যাবে কই?"]}
          badgeText="পুরা গল্প"
          badgeWidth={248}
          headlineSize={112}
          subSize={51}
          darkWidthPct={56}
        />
        <PaperGrainOverlay opacity={0.04} />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * Competitor-Grade High-CTR Viral Typography Overlay (Bulbul Islam 500K–1.1M Formula)
 *  - MASSIVE single-line Top Gold Headline spanning across the TOP (150–178px, thick black stroke!)
 *  - HUGE crisp bold White 2-line Sub-Hook on the left (82–90px — nearly 2x larger for instant phone read!)
 *  - Compact high-contrast Red "পুরা গল্প" pill directly below
 *  - Smooth dark top + left scrim ONLY — keeps the ENTIRE right 55% bright, warm & vivid!
 */
const CompetitorViralOverlay: React.FC<{
  topHeadline: string;
  topHeadlineSize?: number;
  subLines: string[];
  subSize?: number;
  badgeText?: string;
  badgeWidth?: number;
  leftDarkStop?: number;
}> = ({
  topHeadline,
  topHeadlineSize = 166,
  subLines,
  subSize = 84,
  badgeText = "পুরা গল্প",
  badgeWidth = 264,
  leftDarkStop = 44,
}) => {
  const subStartY = 440;
  const subGap = Math.round(subSize * 1.32);
  const badgeY = subStartY + (subLines.length - 1) * subGap + 78;

  return (
    <g>
      <defs>
        {/* Top scrim so GIANT full-width gold headline pops without darkening the scene below */}
        <linearGradient id="compTopScrim" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#070605" stopOpacity="0.88" />
          <stop offset="22%" stopColor="#070605" stopOpacity="0.62" />
          <stop offset="36%" stopColor="#070605" stopOpacity="0.0" />
        </linearGradient>
        {/* Left-only dark fade for HUGE white subtext + red pill — right 55% stays 100% BRIGHT! */}
        <linearGradient id="compLeftFade" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#070605" stopOpacity="0.95" />
          <stop offset={`${leftDarkStop - 8}%`} stopColor="#080706" stopOpacity="0.84" />
          <stop offset={`${leftDarkStop + 6}%`} stopColor="#080706" stopOpacity="0.42" />
          <stop offset={`${leftDarkStop + 16}%`} stopColor="#080706" stopOpacity="0.0" />
        </linearGradient>
        <filter id="compHeavyShadow" x="-15%" y="-15%" width="135%" height="145%">
          <feDropShadow dx="0" dy="9" stdDeviation="8" floodColor="#000000" floodOpacity="0.96" />
        </filter>
        <filter id="compBadgeShadow" x="-15%" y="-25%" width="135%" height="165%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#000000" floodOpacity="0.9" />
        </filter>
      </defs>

      <rect x={0} y={0} width={1920} height={1080} fill="url(#compLeftFade)" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#compTopScrim)" />

      {/* GIANT FULL-WIDTH TOP GOLD HEADLINE (150-196px!) */}
      <g filter="url(#compHeavyShadow)">
        <text
          x={68}
          y={220}
          fill="#FFDC52"
          stroke="#140900"
          strokeWidth="16"
          paintOrder="stroke fill"
          strokeLinejoin="round"
          fontSize={topHeadlineSize}
          fontWeight={900}
          fontFamily="'Noto Sans Bengali', 'Hind Siliguri', sans-serif"
          letterSpacing="-1.5px"
        >
          {topHeadline}
        </text>
      </g>

      {/* HUGE CRISP BOLD WHITE 2-LINE SUB-HOOK (82-90px!) */}
      <g filter="url(#compHeavyShadow)">
        {subLines.map((line, i) => (
          <text
            key={i}
            x={72}
            y={subStartY + i * subGap}
            fill={i === 0 ? "#FFFFFF" : "#FFF3D1"}
            stroke="#080604"
            strokeWidth="11"
            paintOrder="stroke fill"
            strokeLinejoin="round"
            fontSize={subSize}
            fontWeight={900}
            fontFamily="'Noto Sans Bengali', 'Hind Siliguri', sans-serif"
            letterSpacing="-0.5px"
          >
            {line}
          </text>
        ))}
      </g>

      {/* CRISP COMPACT VIRAL RED PILL ("পুরা গল্প") */}
      <g transform={`translate(74, ${badgeY})`} filter="url(#compBadgeShadow)">
        <rect
          x={0}
          y={0}
          width={badgeWidth}
          height={84}
          rx={14}
          fill="#CC1818"
          stroke="#FFA3A3"
          strokeOpacity={0.35}
          strokeWidth="2.5"
        />
        <text
          x={badgeWidth / 2}
          y={58}
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize={46}
          fontWeight={900}
          fontFamily="'Noto Sans Bengali', 'Hind Siliguri', sans-serif"
        >
          {badgeText}
        </text>
      </g>
    </g>
  );
};

/**
 * Shared BRIGHT, HIGH-CONTRAST Dhekighor Climax Scene (engineered for tiny mobile YouTube feeds!)
 *  - Bright moonlit slate-blue corrugated tin shed + warm glowing terracotta "পাকা ঘর" outside window
 *  - Large bright white-sari lifeless Ma with unmistakably closed eyes, blue sweater bundle & fallen inhaler
 *  - Large weeping shocked Rasel (scale 2.48) shining bright golden torch onto Ma's face
 *  - Zero muddy black zones on the right 55% — instant 0.2s emotional storytelling!
 */
const BrightDhekighorViralScene: React.FC<{ calendarPos: "topRight" | "wallMid" }> = ({ calendarPos }) => {
  return (
    <g>
      <defs>
        <linearGradient id="t6v3TinWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#324357" />
          <stop offset="55%" stopColor="#485E75" />
          <stop offset="100%" stopColor="#354659" />
        </linearGradient>
        <linearGradient id="t6v3MudFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#635140" />
          <stop offset="55%" stopColor="#4B3D31" />
          <stop offset="100%" stopColor="#332921" />
        </linearGradient>
        <radialGradient id="t6v3WarmSpot" cx="68%" cy="74%" r="36%">
          <stop offset="0%" stopColor="#FFF0B8" stopOpacity="0.48" />
          <stop offset="50%" stopColor="#FFD880" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#2A2018" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="t6v3BrickWindowGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE17D" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#FFA336" stopOpacity="0" />
        </radialGradient>
        <filter id="t6v3SoftShadow" x="-20%" y="-20%" width="150%" height="150%">
          <feDropShadow dx="0" dy="10" stdDeviation="11" floodColor="#000000" floodOpacity="0.65" />
        </filter>
      </defs>

      {/* BRIGHT MOONLIT CORRUGATED TIN DHEKIGHOR WALL & WARM MUD FLOOR */}
      <rect x={0} y={0} width={1920} height={635} fill="url(#t6v3TinWall)" />
      {Array.from({ length: 28 }).map((_, i) => (
        <g key={i}>
          <line x1={680 + i * 46} y1={0} x2={680 + i * 46} y2={635} stroke="#69829C" strokeOpacity={0.45} strokeWidth="5" />
          <line x1={703 + i * 46} y1={0} x2={703 + i * 46} y2={635} stroke="#1F2B38" strokeOpacity={0.5} strokeWidth="4" />
        </g>
      ))}
      {/* Horizontal timber wall beam */}
      <rect x={660} y={548} width={1260} height={28} fill="#5C4430" stroke="#1E140C" strokeWidth="4" />

      {/* Warm readable earthen mud floor */}
      <rect x={0} y={625} width={1920} height={455} fill="url(#t6v3MudFloor)" />
      <rect x={0} y={625} width={1920} height={455} fill="url(#earthCourtyardTex)" opacity={0.28} />

      {/* BRIGHT OPEN DHEKIGHOR WINDOW SHOWING WARM COZY RED-BRICK "পাকা ঘর" OUTSIDE! */}
      <g transform="translate(950, 275)">
        <rect x={0} y={0} width={385} height={248} rx={4} fill="#1E2F47" stroke="#362417" strokeWidth="11" />
        <rect x={6} y={6} width={373} height={236} fill="#253A57" />
        {/* Warm red-brick house ("পাকা ঘর") glowing brightly inside! */}
        <rect x={42} y={76} width={295} height={162} fill="#A3523B" stroke="#2D150E" strokeWidth="4" />
        <rect x={30} y={58} width={319} height={24} fill="#6E3524" stroke="#24110B" strokeWidth="3.5" />
        {/* Two warm glowing yellow windows inside the sons' brick house */}
        <circle cx={120} cy={150} r={85} fill="url(#t6v3BrickWindowGlow)" />
        <circle cx={260} cy={150} r={85} fill="url(#t6v3BrickWindowGlow)" />
        <rect x={86} y={114} width={68} height={72} fill="#FFE680" stroke="#3D2112" strokeWidth="4" />
        <line x1={120} y1={114} x2={120} y2={186} stroke="#3D2112" strokeWidth="3.5" />
        <line x1={86} y1={150} x2={154} y2={150} stroke="#3D2112" strokeWidth="3.5" />
        <rect x={226} y={114} width={68} height={72} fill="#FFE680" stroke="#3D2112" strokeWidth="4" />
        <line x1={260} y1={114} x2={260} y2={186} stroke="#3D2112" strokeWidth="3.5" />
        <line x1={226} y1={150} x2={294} y2={150} stroke="#3D2112" strokeWidth="3.5" />
        {/* Wooden window grille bars */}
        {[96, 192, 288].map((gx) => (
          <line key={gx} x1={gx} y1={0} x2={gx} y2={248} stroke="#24180F" strokeWidth="7" />
        ))}
        <line x1={0} y1={124} x2={385} y2={124} stroke="#24180F" strokeWidth="7" />
      </g>

      {/* TRADITIONAL WOODEN DHEKI (ঢেঁকি) CLEARLY VISIBLE BEHIND MA */}
      <g transform="translate(880, 560)">
        <rect x={125} y={-26} width={520} height={42} rx={6} transform="rotate(-5, 385, -5)" fill="#7A5A3E" stroke="#1E140B" strokeWidth="4.5" />
        <rect x={475} y={-10} width={38} height={102} rx={4} fill="#634730" stroke="#1C120A" strokeWidth="4" />
        <rect x={155} y={24} width={30} height={78} fill="#5E432D" stroke="#1C120A" strokeWidth="4" />
      </g>

      {/* DEAD CLAY HEARTH (মাটির চুলা) + GREY ASH ON LEFT OF MA */}
      <g transform="translate(970, 912)">
        <ellipse cx={0} cy={40} rx={152} ry={58} fill="#14100C" fillOpacity={0.52} />
        <ellipse cx={0} cy={12} rx={142} ry={54} fill="#7A6A5E" stroke="#1E1814" strokeWidth="4.5" />
        <ellipse cx={0} cy={10} rx={106} ry={39} fill="#B2B9BF" stroke="#3E444A" strokeWidth="3.2" />
        <ellipse cx={-10} cy={12} rx={76} ry={26} fill="#CCD3D9" fillOpacity={0.8} />
        <rect x={-44} y={-2} width={60} height={13} rx={4} transform="rotate(-14, -14, 5)" fill="#2D3034" stroke="#121416" strokeWidth="2.5" />
        <rect x={-14} y={8} width={52} height={11} rx={4} transform="rotate(18, 12, 14)" fill="#26292D" stroke="#101214" strokeWidth="2.5" />
      </g>

      {/* ===================================================================== */}
      {/* LARGE BRIGHT LIFELESS MA IN CRISP WHITE WIDOW SARI + CLOSED EYES!     */}
      {/* ===================================================================== */}
      <g transform="translate(1268, 800) scale(1.18)" filter="url(#t6v3SoftShadow)">
        {/* Ground shadow & warm woven straw mat (পাটি) for high contrast */}
        <ellipse cx={16} cy={128} rx={305} ry={52} fill="#120E0A" fillOpacity={0.52} />
        <polygon points="-245,86 310,64 330,148 -225,172" fill="#9E7E52" stroke="#241A0E" strokeWidth="4" />

        {/* Lower legs & crisp white sari hem */}
        <path
          d="M42 26
             C112 22, 196 34, 266 56
             C278 60, 282 96, 266 108
             C196 122, 108 126, 22 122 Z"
          fill="#E6EBEE"
          stroke="#1E252B"
          strokeWidth="4.2"
          strokeLinejoin="round"
        />
        {/* Still pale bare feet */}
        <path
          d="M266 64 C288 54, 306 62, 304 78 C302 92, 284 96, 266 94 Z"
          fill="#C2B8AE"
          stroke="#1E252B"
          strokeWidth="3.4"
        />
        <path
          d="M264 88 C286 84, 302 94, 298 108 C294 118, 276 118, 262 110 Z"
          fill="#B3A99F"
          stroke="#1E252B"
          strokeWidth="3.4"
        />

        {/* Torso & shoulder draped in crisp white widow sari */}
        <path
          d="M-92 16
             C-52 -16, 18 -14, 68 18
             C84 28, 86 116, 54 124
             C-14 134, -84 126, -112 96
             C-126 78, -116 34, -92 16 Z"
          fill="#F0F4F7"
          stroke="#1E252B"
          strokeWidth="4.4"
          strokeLinejoin="round"
        />
        {/* Grey widow sari border */}
        <path d="M-74 14 C-18 52, 48 86, 165 84" fill="none" stroke="#8C97A0" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M98 44 C156 54, 214 66, 264 76" fill="none" stroke="#9EA8B0" strokeWidth="3.8" opacity={0.75} />

        {/* Frail left arm resting beside white cloth bundle */}
        <path
          d="M-46 32 C-16 56, 24 72, 62 74 C72 75, 76 92, 62 96 C16 100, -34 86, -66 56 Z"
          fill="#F5F8FA"
          stroke="#1E252B"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* WHITE CLOTH BUNDLE (পুটলি) WITH VIVID BLUE WOOL SWEATER PEEKING OUT */}
        <g transform="translate(88, 66)">
          <ClothBundle x={0} y={0} scale={1.34} fuller={true} glimpseBlueWool={true} />
        </g>

        {/* RIGHT ARM & LIFELESS HAND EXTENDED INTO COLD ASH HEARTH */}
        <path
          d="M-104 68 C-144 82, -176 92, -206 96 L-202 122 C-168 122, -134 114, -96 102 Z"
          fill="#EDF1F4"
          stroke="#1E252B"
          strokeWidth="4"
        />
        <ColdElderlyHand
          x={-222}
          y={110}
          scale={0.32}
          rotation={176}
          gripMode="resting_ash"
          palette="coldDead"
          showSariCuff={false}
        />

        {/* FALLEN EMPTY BLUE ASTHMA INHALER RIGHT BESIDE HER FINGERTIPS */}
        <AsthmaInhaler x={-280} y={136} scale={1.3} rotation={-46} mode="empty" />

        {/* BIG CLEAR ELDERLY MA HEAD WITH UNMISTAKABLY CLOSED LIFELESS EYES! */}
        <g transform="translate(-142, 30) rotate(-80) scale(1.08)">
          <ellipse cx={-4} cy={-64} rx={24} ry={18} fill="#C6CED4" stroke="#1E252B" strokeWidth="3.6" />
          <path
            d="M-54 14 C-58 -48, -32 -78, 0 -78 C36 -78, 58 -46, 54 18 C52 52, 26 70, 0 70 C-28 70, -52 52, -54 14 Z"
            fill="#F2F6F8"
            stroke="#1E252B"
            strokeWidth="4.4"
          />
          <path
            d="M-40 -14 C-42 30, -22 60, 2 62 C26 60, 44 28, 42 -16 C38 -46, 20 -58, 0 -58 C-22 -58, -38 -44, -40 -14 Z"
            fill="#D6C9BC"
            stroke="#22272E"
            strokeWidth="3.8"
          />
          <path d="M-34 -34 C-14 -52, 16 -52, 34 -34 C14 -42, -14 -42, -34 -34 Z" fill="#B5BDC4" />
          {/* Sad elderly brows */}
          <path d="M-28 -22 Q-16 -28 -4 -20 M8 -20 Q20 -28 30 -22" fill="none" stroke="#423C38" strokeWidth="3.6" strokeLinecap="round" />
          {/* UNMISTAKABLY SHUT CLOSED EYES */}
          <path d="M-28 -4 Q-16 10 -4 -4" fill="none" stroke="#14181E" strokeWidth="5.4" strokeLinecap="round" />
          <path d="M8 -4 Q20 10 30 -4" fill="none" stroke="#14181E" strokeWidth="5.4" strokeLinecap="round" />
          <path d="M-24 8 Q-16 14 -8 8 M12 8 Q20 14 28 8" fill="none" stroke="#6E6965" strokeWidth="2.4" opacity={0.7} strokeLinecap="round" />
          {/* Nose & still pale lips */}
          <path d="M2 -8 L-2 14 L7 16" fill="none" stroke="#4F4741" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-12 32 Q2 28 16 32 Q2 38 -12 32 Z" fill="#8C7B74" stroke="#2E2A28" strokeWidth="2.6" />
        </g>
      </g>

      {/* WARM GOLDEN TORCH BEAM FROM RASEL'S FLASHLIGHT + AMBIENT GLOW ON MA'S FACE & SARI */}
      <defs>
        <linearGradient id="t6v3TorchCone" x1="100%" y1="32%" x2="0%" y2="80%">
          <stop offset="0%" stopColor="#FFF7CC" stopOpacity="0.62" />
          <stop offset="52%" stopColor="#FFE694" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#FFE694" stopOpacity="0.0" />
        </linearGradient>
      </defs>
      <polygon points="1548,790 960,595 940,1010 1554,826" fill="url(#t6v3TorchCone)" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#t6v3WarmSpot)" />

      {/* LARGE WEEPING SHOCKED RASEL (SCALE 2.48!) SHINING TORCH STRAIGHT AT MA */}
      <g>
        <RaselRig
          x={1736}
          y={1095}
          scale={2.48}
          facing="left"
          expression="crying"
          armPose="torch_down"
          torchAngleDeg={22}
          torchBeamLength={0}
          frame={24}
        />
      </g>

      {/* BOLD CRISP RED CALENDAR DATE TAG ("ডিসেম্বর ৩১") — NEVER COLLIDES WITH TOP GOLD HEADLINE! */}
      {calendarPos === "topRight" ? (
        <g transform="translate(1748, 134) rotate(4)" filter="url(#t6v3SoftShadow)">
          <rect x={-114} y={-78} width={228} height={156} rx={14} fill="#FFF9EE" stroke="#241711" strokeWidth="5.5" />
          <path d="M-114 -64 Q-114 -78 -100 -78 L100 -78 Q114 -78 114 -64 L114 -22 L-114 -22 Z" fill="#C91818" />
          <text x={0} y={-40} textAnchor="middle" fill="#FFFFFF" fontSize={28} fontWeight={900} fontFamily="'Noto Sans Bengali', sans-serif">
            ডিসেম্বর
          </text>
          <text x={0} y={52} textAnchor="middle" fill="#D41313" fontSize={82} fontWeight={900} fontFamily="'Noto Sans Bengali', sans-serif">
            ৩১
          </text>
        </g>
      ) : (
        <g transform="translate(1485, 385) rotate(-4)" filter="url(#t6v3SoftShadow)">
          {/* Hanging nail */}
          <circle cx={0} cy={-86} r={5} fill="#261C14" />
          <rect x={-94} y={-68} width={188} height={138} rx={12} fill="#FFF9EE" stroke="#241711" strokeWidth="5" />
          <path d="M-94 -56 Q-94 -68 -82 -68 L82 -68 Q94 -68 94 -56 L94 -18 L-94 -18 Z" fill="#C91818" />
          <text x={0} y={-34} textAnchor="middle" fill="#FFFFFF" fontSize={24} fontWeight={900} fontFamily="'Noto Sans Bengali', sans-serif">
            ডিসেম্বর
          </text>
          <text x={0} y={48} textAnchor="middle" fill="#D41313" fontSize={72} fontWeight={900} fontFamily="'Noto Sans Bengali', sans-serif">
            ৩১
          </text>
        </g>
      )}
    </g>
  );
};

/**
 * =========================================================================
 * THUMBNAIL 6 (v3 — COMPETITOR-SCALE VIRAL OPTION A):
 * GIANT EDGE-TO-EDGE TOP GOLD "মা মরলো ঢেঁকিঘরে!" (196px!) + HUGE WHITE "দুই ছেলের পাকা ঘর, / মার গায়ে নাকি মরা গন্ধ!" (90px!)
 * =========================================================================
 */
const Thumbnail6Dhekighor: React.FC = () => {
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <SharedTextureDefs />
        <BrightDhekighorViralScene calendarPos="wallMid" />
        <CompetitorViralOverlay
          topHeadline="মা মরলো ঢেঁকিঘরে!"
          topHeadlineSize={196}
          subLines={["দুই ছেলের পাকা ঘর,", "মার গায়ে নাকি মরা গন্ধ!"]}
          subSize={90}
          badgeText="পুরা গল্প"
          badgeWidth={276}
          leftDarkStop={46}
        />
        <PaperGrainOverlay opacity={0.03} />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * =========================================================================
 * THUMBNAIL 10 (v3 — COMPETITOR-SCALE VIRAL OPTION B):
 * GIANT EDGE-TO-EDGE TOP GOLD "বুড়ি মার গায়ে মরা গন্ধ!" (174px!) + HUGE WHITE "দুই ছেলের পাকা ঘর, / মা মরলো ঢেঁকিঘরে!" (92px!)
 * =========================================================================
 */
const Thumbnail10DhekighorGondho: React.FC = () => {
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <SharedTextureDefs />
        <BrightDhekighorViralScene calendarPos="wallMid" />
        <CompetitorViralOverlay
          topHeadline="বুড়ি মার গায়ে মরা গন্ধ!"
          topHeadlineSize={174}
          subLines={["দুই ছেলের পাকা ঘর,", "মা মরলো ঢেঁকিঘরে!"]}
          subSize={92}
          badgeText="পুরা গল্প"
          badgeWidth={276}
          leftDarkStop={45}
        />
        <PaperGrainOverlay opacity={0.03} />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * =========================================================================
 * THUMBNAIL 7: "ভিটা লিখাইয়া নিয়া মাকে ভাগ করলো!" (Property Deed + Indigo Thumbprint!)
 * =========================================================================
 */
const Thumbnail7TipsaiDeed: React.FC = () => {
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <SharedTextureDefs />
        <defs>
          <linearGradient id="t7WoodBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1B120C" />
            <stop offset="55%" stopColor="#463020" />
            <stop offset="100%" stopColor="#261910" />
          </linearGradient>
          <radialGradient id="t7WarmGlow" cx="72%" cy="48%" r="48%">
            <stop offset="0%" stopColor="#FFE1A6" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#120B07" stopOpacity="0" />
          </radialGradient>
          <filter id="t7Shadow" x="-20%" y="-20%" width="150%" height="150%">
            <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#000000" floodOpacity="0.72" />
          </filter>
        </defs>

        {/* Rich warm wood registry desk background */}
        <rect x={0} y={0} width={1920} height={1080} fill="url(#t7WoodBg)" />
        <rect x={0} y={0} width={1920} height={1080} fill="url(#woodGrainTex)" opacity={0.45} />
        <rect x={0} y={0} width={1920} height={1080} fill="url(#t7WarmGlow)" />

        {/* OFFICIAL BANGLADESHI GREEN STAMP PAPER ("বসতভিটা বণ্টন দলিল") tilted dramatically */}
        <g transform="translate(1415, 535) rotate(-3)" filter="url(#t7Shadow)">
          <rect x={-315} y={-410} width={630} height={820} rx={6} fill="#F2EBD9" stroke="#2D2318" strokeWidth="5" />
          {/* Official dark green government stamp banner */}
          <rect x={-292} y={-385} width={584} height={138} rx={4} fill="#1E5C42" stroke="#113828" strokeWidth="3" />
          <rect x={-282} y={-375} width={564} height={118} fill="none" stroke="#DCE8DE" strokeDasharray="8 6" strokeWidth="2.2" opacity={0.75} />
          <text x={0} y={-334} textAnchor="middle" fill="#E8F4EC" fontSize={23} fontWeight={700} fontFamily="'Noto Sans Bengali', sans-serif">
            গণপ্রজাতন্ত্রী বাংলাদেশ সরকার • ১০০৳ স্ট্যাম্প
          </text>
          <text x={0} y={-278} textAnchor="middle" fill="#FFFFFF" fontSize={44} fontWeight={900} fontFamily="'Noto Sans Bengali', sans-serif">
            বসতভিটা বণ্টন দলিল
          </text>

          {/* Crisp Bangla deed clauses */}
          {[
            "দাতা: মোছাঃ আয়েশা বেগম (মা)",
            "গ্রহীতা: ১। কামাল উদ্দিন ২। রাসেল মিয়া",
            "তফসিল: পৈতৃক বসতভিটা সম্পূর্ণ দুই ভাগে",
            "স্বেচ্ছায় অত্র বণ্টননামা দলিল সম্পাদন করিলাম।",
          ].map((line, idx) => (
            <g key={idx}>
              <text x={-262} y={-190 + idx * 58} fill="#2A2218" fontSize={24} fontWeight={700} fontFamily="'Noto Sans Bengali', sans-serif">
                {line}
              </text>
              <line x1={-262} y1={-174 + idx * 58} x2={262} y2={-174 + idx * 58} stroke="#B8AA92" strokeWidth="1.6" />
            </g>
          ))}

          {/* Dotted signature box + RICH INDIGO THUMBPRINT! */}
          <rect x={-135} y={108} width={270} height={195} rx={6} fill="#EAE1CC" stroke="#4D4234" strokeDasharray="9 7" strokeWidth="3" />
          {/* Authentic indigo ink thumbprint whorl inside box */}
          <g transform="translate(-26, 205) rotate(-14)">
            <ellipse cx={0} cy={0} rx={44} ry={58} fill="#253478" fillOpacity={0.86} />
            {[-26, -14, 0, 14, 26].map((dy, i) => (
              <path key={i} d={`M-26 ${dy} Q0 ${dy - 12} 26 ${dy}`} stroke="#5468B8" strokeWidth="2.5" fill="none" opacity={0.65} />
            ))}
          </g>
          <text x={0} y={346} textAnchor="middle" fill="#2A2218" fontSize={26} fontWeight={800} fontFamily="'Noto Sans Bengali', sans-serif">
            দাতার বৃদ্ধাঙ্গুলির টিপসই
          </text>

          {/* Seamless v8 StampingThumbHand pressing right onto the deed! */}
          <StampingThumbHand x={245} y={232} scale={1.58} rotation={-8} inkOnThumb={true} />
        </g>

        {/* Open blue inkpad top-left of deed */}
        <g transform="translate(1055, 198) rotate(-14)" filter="url(#t7Shadow)">
          <rect x={-95} y={-62} width={190} height={124} rx={14} fill="#2B3444" stroke="#12161E" strokeWidth="4" />
          <rect x={-78} y={-46} width={156} height={92} rx={8} fill="#243578" />
          <ellipse cx={0} cy={0} rx={50} ry={28} fill="#364C9E" fillOpacity={0.6} />
        </g>

        {/* Left-aligned viral typography */}
        <ViralTextOverlay
          headlineLines={["ভিটা লিখাইয়া নিয়া", "মাকে ভাগ করলো!"]}
          subLines={["টিপসই দিয়া সব দিলো দুই ছেলেরে", "শেষে ৩১ তারিখে ভাত দিলো না কেউ!"]}
          badgeText="পুরা গল্প"
          badgeWidth={248}
          headlineSize={100}
          subSize={49}
          darkWidthPct={54}
        />
        <PaperGrainOverlay opacity={0.045} />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * =========================================================================
 * THUMBNAIL 8: "মার পাতে মাছের মাথার কাঁটা!" (Dining Table Wrist Grab + Insult!)
 * =========================================================================
 */
const Thumbnail8FishBones: React.FC = () => {
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <SharedTextureDefs />
        <defs>
          <radialGradient id="t8TableGlow" cx="72%" cy="50%" r="48%">
            <stop offset="0%" stopColor="#FFE1A4" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#8C5D34" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#140C07" stopOpacity="0" />
          </radialGradient>
          <filter id="t8Drop" x="-20%" y="-20%" width="150%" height="150%">
            <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#000000" floodOpacity="0.65" />
          </filter>
        </defs>

        {/* Warm wooden dining table top */}
        <rect x={0} y={0} width={1920} height={1080} fill="#5C3F26" />
        <rect x={0} y={0} width={1920} height={1080} fill="url(#woodGrainTex)" opacity={0.55} />
        <rect x={0} y={0} width={1920} height={1080} fill="url(#t8TableGlow)" />

        {/* UPPER-RIGHT: RICH PORCELAIN PLATE WITH BIG GOLDEN FISH HEAD + WRIST GRAB! */}
        <g transform="translate(1415, 315)" filter="url(#t8Drop)">
          <ellipse cx={0} cy={0} rx={290} ry={185} fill="#F3EFE4" stroke="#2D231A" strokeWidth="5" />
          <ellipse cx={0} cy={0} rx={228} ry={138} fill="#B84A26" />
          {/* Steamed white rice mound */}
          <ellipse cx={-92} cy={14} rx={94} ry={82} fill="#FAF7F0" stroke="#D2C8B8" strokeWidth="2.5" />
          {/* Big rich Rohu fish head piece */}
          <g transform="translate(76, 8) scale(1.12)">
            <path d="M-92 -10 C-74 -64, 58 -68, 108 -10 C116 14, 58 66, -74 52 C-98 34, -104 12, -92 -10 Z" fill="#C47028" stroke="#2E1608" strokeWidth="4" />
            <circle cx={56} cy={-10} r={16} fill="#F7F4EC" stroke="#2A1C10" strokeWidth="2.5" />
            <circle cx={59} cy={-10} r={8} fill="#1E1814" />
            <path d="M-24 -52 C-12 -18, -12 22, -24 50 M-54 -44 C-42 -16, -42 18, -54 44" stroke="#5A2A0C" strokeWidth="4" fill="none" />
          </g>
        </g>

        {/* Rasel's reaching hand + Runa's maroon-bangled hand grabbing his wrist! */}
        <ReachingMaleHand x={1220} y={535} scale={1.15} rotation={-24} sleeveColor="#C4CCD2" />
        <WristGrabbingFemaleHand x={1510} y={495} scale={1.18} rotation={-12} />

        {/* LOWER-RIGHT: MA'S BATTERED TIN PLATE WITH ONLY WATERY BROTH & FISH BONES! */}
        <g transform="translate(1435, 835)" filter="url(#t8Drop)">
          <ellipse cx={0} cy={0} rx={255} ry={155} fill="#A7B0B6" stroke="#2A3036" strokeWidth="5" />
          <ellipse cx={0} cy={0} rx={212} ry={124} fill="#8D969D" stroke="#4D565E" strokeWidth="2.5" />
          {/* Thin watery broth puddle */}
          <ellipse cx={16} cy={10} rx={155} ry={84} fill="#9C6A36" fillOpacity={0.68} />
          {/* Small portion of plain rice */}
          <ellipse cx={-90} cy={14} rx={68} ry={52} fill="#EFECE4" stroke="#B8B0A2" strokeWidth="2" />
          {/* Stark bare fish head skeleton / bones */}
          <g transform="translate(65, 8)" stroke="#EDE6D8" strokeWidth="5" strokeLinecap="round" fill="none">
            <path d="M-56 0 L58 0" />
            <path d="M-32 -28 L-18 28 M-6 -32 L6 32 M20 -26 L30 26 M42 -18 L52 18" />
            <ellipse cx={-62} cy={0} rx={22} ry={16} fill="#D8CEBE" stroke="#5A4E3C" strokeWidth="2.5" />
          </g>
        </g>

        {/* Bold crimson VS / contrast arrow pointing down to Ma's bone plate */}
        <path d="M1115 495 Q1065 660 1142 795" fill="none" stroke="#FF3B30" strokeWidth="11" strokeLinecap="round" />
        <polygon points="1160,822 1116,796 1158,772" fill="#FF3B30" />

        <ViralTextOverlay
          headlineLines={["মার পাতে মাছের", "মাথার কাঁটা!"]}
          subLines={["গায়ে নাকি মরা মাইনষের গন্ধ লাগে!", "বুড়ি মা খাইলো শুধু ঝোল আর কাঁটা"]}
          badgeText="পুরা গল্প"
          badgeWidth={248}
          headlineSize={106}
          subSize={48}
          darkWidthPct={54}
        />
        <PaperGrainOverlay opacity={0.045} />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * =========================================================================
 * THUMBNAIL 9: "হরলিকসের কৌটায় কী জমাইতো মা?" (Horlicks Jar Full of Taka + 2400/- Receipt!)
 * =========================================================================
 */
const Thumbnail9HorlicksJar: React.FC = () => {
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <SharedTextureDefs />
        <defs>
          <linearGradient id="t9Bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#120C08" />
            <stop offset="52%" stopColor="#352416" />
            <stop offset="100%" stopColor="#1B120B" />
          </linearGradient>
          <radialGradient id="t9GoldGlow" cx="71%" cy="56%" r="44%">
            <stop offset="0%" stopColor="#FFD27A" stopOpacity="0.44" />
            <stop offset="52%" stopColor="#C87E28" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#120C08" stopOpacity="0" />
          </radialGradient>
          <filter id="t9Drop" x="-20%" y="-20%" width="150%" height="150%">
            <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#000000" floodOpacity="0.78" />
          </filter>
          <clipPath id="t9MaClip">
            <rect x={950} y={0} width={970} height={820} />
          </clipPath>
        </defs>

        <rect x={0} y={0} width={1920} height={1080} fill="url(#t9Bg)" />
        <rect x={0} y={0} width={1920} height={1080} fill="url(#bambooWeaveTex)" opacity={0.32} />
        <rect x={0} y={0} width={1920} height={1080} fill="url(#t9GoldGlow)" />

        {/* Subtle warm background weeping Ma looking tenderly at her savings jar */}
        <g clipPath="url(#t9MaClip)" opacity={0.94}>
          <MaRig x={1625} y={1020} scale={2.85} facing="left" age="elderly" posture="standing" expression="crying" frame={24} />
        </g>

        {/* HUGE HERO RUSTY HORLICKS JAR PACKED WITH FOLDED 20 & 50 TAKA NOTES! */}
        <g transform="translate(1255, 585)" filter="url(#t9Drop)">
          {/* Soft floor shadow */}
          <ellipse cx={0} cy={225} rx={175} ry={40} fill="#0A0604" fillOpacity={0.58} />
          {/* Jar glass body */}
          <rect x={-135} y={-140} width={270} height={355} rx={36} fill="#E6DEC8" fillOpacity={0.84} stroke="#2B1F16" strokeWidth="6" />
          {/* Crumpled Bangladeshi 20 & 50 Taka notes visible INSIDE glass jar! */}
          <rect x={-112} y={-20} width={118} height={64} rx={4} transform="rotate(-12, -52, 12)" fill="#58A882" stroke="#1E4A35" strokeWidth="3" />
          <text x={-64} y={24} transform="rotate(-12, -52, 12)" fill="#F0FFF6" fontSize={28} fontWeight={900} fontFamily="'Noto Sans Bengali', sans-serif">২০৳</text>
          <rect x={-18} y={16} width={124} height={66} rx={4} transform="rotate(9, 44, 48)" fill="#D98A7C" stroke="#5E2920" strokeWidth="3" />
          <text x={24} y={62} transform="rotate(9, 44, 48)" fill="#FFF5F2" fontSize={28} fontWeight={900} fontFamily="'Noto Sans Bengali', sans-serif">৫০৳</text>
          <rect x={-98} y={88} width={132} height={68} rx={4} transform="rotate(6, -32, 122)" fill="#4D9C74" stroke="#1A422E" strokeWidth="3" />
          <text x={-52} y={134} transform="rotate(6, -32, 122)" fill="#F0FFF6" fontSize={28} fontWeight={900} fontFamily="'Noto Sans Bengali', sans-serif">১০০৳</text>
          {/* Faded vintage HORLICKS label across front */}
          <rect x={-118} y={-94} width={236} height={96} rx={8} fill="#DFC388" stroke="#6E5228" strokeWidth="3.5" />
          <text x={0} y={-34} textAnchor="middle" fill="#2A447A" fontSize={40} fontWeight={900} fontFamily="sans-serif" letterSpacing="1px">
            HORLICKS
          </text>
          {/* Rusty brown plastic lid slightly tilted open */}
          <rect x={-118} y={-196} width={236} height={58} rx={12} fill="#8C5430" stroke="#24140A" strokeWidth="5" />
          <line x1={-100} y1={-167} x2={100} y2={-167} stroke="#B87A4E" strokeWidth="4" opacity={0.55} />
          {/* Glass specular reflection */}
          <rect x={-114} y={-122} width={24} height={310} rx={12} fill="#FFFFFF" fillOpacity={0.28} />
        </g>

        {/* GOLD EARRING RECEIPT ("মোট জমা: ২৪০০/- টাকা") + EMPTY ASTHMA INHALER BESIDE JAR! */}
        <g transform="translate(1575, 790) rotate(5)" filter="url(#t9Drop)">
          <rect x={-155} y={-108} width={310} height={216} rx={8} fill="#F4ECDA" stroke="#2C2014" strokeWidth="4.5" />
          <rect x={-155} y={-108} width={310} height={50} rx={6} fill="#A62B2B" />
          <text x={0} y={-74} textAnchor="middle" fill="#FFFFFF" fontSize={24} fontWeight={800} fontFamily="'Noto Sans Bengali', sans-serif">
            স্বর্ণকারের রশিদ
          </text>
          <text x={0} y={-14} textAnchor="middle" fill="#2C2014" fontSize={24} fontWeight={700} fontFamily="'Noto Sans Bengali', sans-serif">
            পুরাতন নাকফুল ও বালা
          </text>
          <text x={0} y={48} textAnchor="middle" fill="#C91515" fontSize={44} fontWeight={900} fontFamily="'Noto Sans Bengali', sans-serif">
            ২৪০০/- টাকা
          </text>
        </g>

        {/* Empty inhaler lying beside the jar */}
        <AsthmaInhaler x={1068} y={765} scale={1.75} rotation={-34} mode="empty" />

        <ViralTextOverlay
          headlineLines={["হরলিকসের কৌটায়", "কী জমাইতো মা?"]}
          subLines={["ওষুধ না কিন্না ২৪০০ টাকা জমাইলো", "মরার পর চিঠি পইড়া দুই ছেলের কান্না!"]}
          badgeText="পুরা গল্প • হৃদয়স্পর্শী"
          badgeWidth={415}
          headlineSize={100}
          subSize={47}
          darkWidthPct={55}
        />
        <PaperGrainOverlay opacity={0.045} />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * Master 9-frame YouTube Thumbnail Composition (`id="Thumbnails"`):
 *  - Frame 0: Thumbnail 1 ("১৫ দিন কইরা মা ভাগ!")
 *  - Frame 1: Thumbnail 2 ("মরার আগে পুটলিতে কী?")
 *  - Frame 2: Thumbnail 3 ("মাসে তো ৩০ দিন!")
 *  - Frame 3: Thumbnail 4 ("বুড়ি মার গায়ে মরা মাইনষের গন্ধ!" — Sweater Climax)
 *  - Frame 4: Thumbnail 5 ("মার গায়ে মরা মাইনষের গন্ধ!" — Verandah Conflict + 31)
 *  - Frame 5: Thumbnail 6 ("দুই ছেলের পাকা ঘর, মা মরলো ঢেঁকিঘরে!")
 *  - Frame 6: Thumbnail 7 ("ভিটা লিখাইয়া নিয়া মাকে ভাগ করলো!")
 *  - Frame 7: Thumbnail 8 ("মার পাতে মাছের মাথার কাঁটা!")
 *  - Frame 8: Thumbnail 9 ("হরলিকসের কৌটায় কী জমাইতো মা?")
 */
export const Thumbnails: React.FC = () => {
  const frame = useCurrentFrame();
  const [fontHandle] = useState(() => delayRender("Waiting for Noto Sans Bengali font"));

  useEffect(() => {
    let done = false;
    const finish = () => {
      if (!done) {
        done = true;
        continueRender(fontHandle);
      }
    };
    const timer = setTimeout(finish, 12000);
    const loadFonts = async () => {
      try {
        const href =
          "https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@600;700&family=Noto+Sans+Bengali:wght@700;800;900&display=block";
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
        const bnSample = "বুড়ি মার গায়ে মরা মাইনষের গন্ধ ৩১ পুরা গল্প ঢেঁকিঘর হরলিকস ২৪০০ পাকা ঘর";
        await Promise.all([
          document.fonts.load("900 174px 'Noto Sans Bengali'", bnSample),
          document.fonts.load("900 110px 'Noto Sans Bengali'", bnSample),
          document.fonts.load("900 86px 'Noto Sans Bengali'", bnSample),
          document.fonts.load("800 54px 'Noto Sans Bengali'", bnSample),
          document.fonts.load("700 42px 'Noto Sans Bengali'", bnSample),
        ]);
        await document.fonts.ready;
      } catch {
        // Fallback to system Bangla font if network font fails
      } finally {
        clearTimeout(timer);
        finish();
      }
    };
    loadFonts();
    return () => clearTimeout(timer);
  }, [fontHandle]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@600;700&family=Noto+Sans+Bengali:wght@700;800;900&display=swap');
      `}</style>
      {frame === 0 ? (
        <Thumbnail1MaBhag />
      ) : frame === 1 ? (
        <Thumbnail2PutliteKi />
      ) : frame === 2 ? (
        <Thumbnail3EktrishBhat />
      ) : frame === 3 ? (
        <Thumbnail4GondhoSweater />
      ) : frame === 4 ? (
        <Thumbnail5GondhoConflict />
      ) : frame === 5 ? (
        <Thumbnail6Dhekighor />
      ) : frame === 6 ? (
        <Thumbnail7TipsaiDeed />
      ) : frame === 7 ? (
        <Thumbnail8FishBones />
      ) : frame === 8 ? (
        <Thumbnail9HorlicksJar />
      ) : (
        <Thumbnail10DhekighorGondho />
      )}
    </>
  );
};
