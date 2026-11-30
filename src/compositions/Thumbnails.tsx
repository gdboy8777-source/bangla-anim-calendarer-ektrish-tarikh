import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SharedTextureDefs, PaperGrainOverlay } from "../styles/textures";
import { MaRig } from "../characters/MaRig";
import { RunaRig, KamalRig, RaselRig } from "../characters/FamilyRigs";
import { CourtyardTwoHouses } from "../environments/CourtyardTwoHouses";
import { VerandahSet } from "../environments/VerandahSet";
import { BlueWoolSweater, ClothBundle, HorlicksJar, AsthmaInhaler } from "../props/HeroProps";

/**
 * Shared viral Bengali storytelling YouTube thumbnail typography overlay
 * Modeled on proven high-CTR Bangladeshi animated drama thumbnails (300K–1.1M views):
 *  - Rich left-to-right dark vignette fade (100% mobile readability)
 *  - Bold Gold (#FFD53D) punchy 2–4 word hook headline
 *  - Crisp White 2-line curiosity-gap sub-hook
 *  - Signature Red pill badge ("পুরা গল্প")
 *  - Bottom-right YouTube timestamp safe zone preserved
 */
const ViralTextOverlay: React.FC<{
  headlineLines: string[];
  subLines: string[];
  badgeText: string;
  headlineSize?: number;
  subSize?: number;
  darkWidthPct?: number;
}> = ({
  headlineLines,
  subLines,
  badgeText,
  headlineSize = 112,
  subSize = 54,
  darkWidthPct = 56,
}) => {
  const headlineStartY = headlineLines.length === 1 ? 315 : 265;
  const lineGap = headlineSize * 1.18;
  const subStartY = headlineStartY + (headlineLines.length - 1) * lineGap + 115;
  const subGap = subSize * 1.38;
  const badgeY = subStartY + (subLines.length - 1) * subGap + 78;

  return (
    <g>
      <defs>
        <linearGradient id="thumbLeftDarkFade" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#070606" stopOpacity="0.97" />
          <stop offset={`${darkWidthPct - 14}%`} stopColor="#090707" stopOpacity="0.93" />
          <stop offset={`${darkWidthPct}%`} stopColor="#0A0808" stopOpacity="0.72" />
          <stop offset={`${darkWidthPct + 16}%`} stopColor="#0A0808" stopOpacity="0.0" />
        </linearGradient>
        <linearGradient id="thumbTopBottomVignette" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.34" />
          <stop offset="18%" stopColor="#000000" stopOpacity="0" />
          <stop offset="82%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.46" />
        </linearGradient>
        <filter id="thumbTextShadow" x="-15%" y="-15%" width="135%" height="145%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#000000" floodOpacity="0.95" />
        </filter>
        <filter id="thumbBadgeShadow" x="-15%" y="-25%" width="135%" height="165%">
          <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#000000" floodOpacity="0.85" />
        </filter>
      </defs>

      {/* Left dark cinematic backdrop for razor-sharp mobile legibility */}
      <rect x={0} y={0} width={1920} height={1080} fill="url(#thumbLeftDarkFade)" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#thumbTopBottomVignette)" />

      {/* Subtle warm golden accent bar left of text */}
      <rect x={72} y={headlineStartY - headlineSize * 0.78} width={10} height={badgeY - (headlineStartY - headlineSize * 0.78) + 74} rx={5} fill="#FFD53D" opacity={0.92} />

      {/* MAIN GOLD HOOK HEADLINE */}
      <g filter="url(#thumbTextShadow)">
        {headlineLines.map((line, i) => (
          <text
            key={i}
            x={108}
            y={headlineStartY + i * lineGap}
            fill="#FFD53D"
            stroke="#1A0E00"
            strokeWidth="6"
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
            x={108}
            y={subStartY + i * subGap}
            fill={i === 0 ? "#FFFFFF" : "#FFF1D0"}
            stroke="#0C0A08"
            strokeWidth="3.5"
            paintOrder="stroke fill"
            fontSize={subSize}
            fontWeight={800}
            fontFamily="'Noto Sans Bengali', 'Hind Siliguri', sans-serif"
          >
            {line}
          </text>
        ))}
      </g>

      {/* VIRAL RED PILL BADGE ("পুরা গল্প") */}
      <g transform={`translate(108, ${badgeY})`} filter="url(#thumbBadgeShadow)">
        <rect
          x={0}
          y={0}
          width={Math.max(250, badgeText.length * 29 + 76)}
          height={76}
          rx={16}
          fill="#C91D1D"
          stroke="#FF8A8A"
          strokeOpacity={0.35}
          strokeWidth="2.5"
        />
        <text
          x={Math.max(250, badgeText.length * 29 + 76) / 2}
          y={53}
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize={42}
          fontWeight={800}
          fontFamily="'Noto Sans Bengali', 'Hind Siliguri', sans-serif"
        >
          {badgeText}
        </text>
      </g>

      {/* Crisp subtle cinema frame border */}
      <rect x={6} y={6} width={1908} height={1068} fill="none" stroke="#FFFFFF" strokeOpacity={0.1} strokeWidth="3" />
    </g>
  );
};

/**
 * Reusable dramatic Bengali Wall Calendar icon prop with glowing red circled "৩১"
 * Engineered to read clearly even at 180px mobile YouTube thumbnail size!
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
          <feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#000000" floodOpacity="0.72" />
        </filter>
        <filter id="redGlow31" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="7" result="blur" />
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
        <rect x={-175} y={-180} width={350} height={385} rx={10} fill="#F4EFE2" stroke="#2B2118" strokeWidth="5" />
        {/* Red top header */}
        <path d="M-175 -170 Q-175 -180 -165 -180 L165 -180 Q175 -180 175 -170 L175 -102 L-175 -102 Z" fill="#A62424" />
        <text
          x={0}
          y={-128}
          textAnchor="middle"
          fill="#FFF8EC"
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
                  fill={is31 ? "#D11111" : "#3A3128"}
                  fontSize={is31 ? 34 : 23}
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
                    strokeOpacity={0.58}
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                )}
                {/* HUGE GLOWING RED CIRCLE ON ৩১ */}
                {is31 && (
                  <g filter="url(#redGlow31)">
                    <circle cx={cx} cy={cy - 2} r={27} fill="#FF2A2A" fillOpacity={0.18} stroke="#E11D1D" strokeWidth="6" />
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
 * THUMBNAIL 1: "১৫ দিন কইরা মা ভাগ!" (Family Split Paradox + Courtyard + 31)
 * =========================================================================
 */
const Thumbnail1MaBhag: React.FC = () => {
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <SharedTextureDefs />
        <defs>
          <radialGradient id="t1WarmSpot" cx="68%" cy="56%" r="44%">
            <stop offset="0%" stopColor="#FFE1A8" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#5D84B0" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#090C12" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Actual film CourtyardTwoHouses shifted right so both houses & courtyard frame Ma cleanly */}
        <g transform="translate(260, -25) scale(1.06)">
          <CourtyardTwoHouses
            mood="winter_dawn"
            frame={24}
            kamalLightOn={true}
            raselLightOn={true}
            kamalDoorOpen={false}
            raselDoorOpen={false}
            calendarCrossedUntil={30}
            showForegroundFrame={false}
          >
            {/* Kamal standing coldly on left house threshold & Rasel looking down on right */}
            <KamalRig x={590} y={845} scale={1.15} facing="right" expression="guilty" frame={24} />
            <RaselRig x={1445} y={850} scale={1.18} facing="left" expression="guilty" frame={24} />
          </CourtyardTwoHouses>
        </g>

        {/* Warm cinematic rim spotlight behind Ma */}
        <rect x={0} y={0} width={1920} height={1080} fill="url(#t1WarmSpot)" />

        {/* HERO ELDERLY MA LARGE & UNMISTAKABLE ON RIGHT-CENTER */}
        <g>
          <MaRig
            x={1245}
            y={1145}
            scale={2.38}
            facing="left"
            age="elderly"
            posture="standing"
            expression="crying"
            holdingStick={true}
            holdingBundle={true}
            breathOffset={0}
            frame={24}
          />
          {/* Subtle glistening teardrop highlights for mobile readability */}
          <ellipse cx={1214} cy={432} rx={5.5} ry={11} fill="#DDF2FF" fillOpacity={0.92} />
          <ellipse cx={1246} cy={436} rx={5} ry={10} fill="#DDF2FF" fillOpacity={0.86} />
        </g>

        {/* ICONIC WALL CALENDAR WITH HUGE GLOWING RED ৩১ IN TOP-RIGHT */}
        <HeroCalendar31Prop x={1665} y={335} scale={0.96} rotation={4.5} />

        {/* Bold crimson curved arrow connecting calendar ৩১ to lonely Ma */}
        <path
          d="M1538 430 Q1455 462 1388 438"
          fill="none"
          stroke="#FF3B30"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <polygon points="1364,432 1404,414 1396,458" fill="#FF3B30" />

        {/* LEFT COMPETITOR-STYLE VIRAL TYPOGRAPHY */}
        <ViralTextOverlay
          headlineLines={["১৫ দিন কইরা", "মা ভাগ!"]}
          subLines={["দুই ভাইয়ে মা ভাগ করলো", "৩১ তারিখে মা যাবে কই?"]}
          badgeText="পুরা গল্প"
          headlineSize={114}
          subSize={52}
          darkWidthPct={54}
        />
        <PaperGrainOverlay opacity={0.045} />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * =========================================================================
 * THUMBNAIL 2: "মরার আগে পুটলিতে কী?" (Ultimate Climax Curiosity Twist!)
 * =========================================================================
 */
const Thumbnail2PutliteKi: React.FC = () => {
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <SharedTextureDefs />
        <defs>
          <linearGradient id="t2NightBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0A1018" />
            <stop offset="55%" stopColor="#162538" />
            <stop offset="100%" stopColor="#0B131E" />
          </linearGradient>
          <radialGradient id="t2SweaterGlow" cx="72%" cy="68%" r="36%">
            <stop offset="0%" stopColor="#65B8FF" stopOpacity="0.46" />
            <stop offset="48%" stopColor="#2B6CB0" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#0A1018" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="t2WarmRim" cx="73%" cy="28%" r="34%">
            <stop offset="0%" stopColor="#FFD28A" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#0A1018" stopOpacity="0" />
          </radialGradient>
          <filter id="t2PropShadow" x="-20%" y="-20%" width="150%" height="150%">
            <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#000000" floodOpacity="0.82" />
          </filter>
        </defs>

        {/* Moody winter-night backdrop with subtle tin dhekighor slats */}
        <rect x={0} y={0} width={1920} height={1080} fill="url(#t2NightBg)" />
        {Array.from({ length: 18 }).map((_, i) => (
          <line key={i} x1={920 + i * 58} y1={0} x2={920 + i * 58} y2={1080} stroke="#283C52" strokeOpacity={0.22} strokeWidth="3" />
        ))}
        <rect x={0} y={0} width={1920} height={1080} fill="url(#t2WarmRim)" />
        <rect x={0} y={0} width={1920} height={1080} fill="url(#t2SweaterGlow)" />

        {/* UPPER-RIGHT: HEARTBREAKING ELDERLY MA WEEPING IN WINTER MIST */}
        <g opacity={0.96}>
          <MaRig
            x={1455}
            y={1045}
            scale={2.48}
            facing="left"
            age="elderly"
            posture="standing"
            expression="crying"
            frame={24}
          />
          <ellipse cx={1422} cy={292} rx={6} ry={12} fill="#DFF4FF" fillOpacity={0.94} />
          <ellipse cx={1456} cy={298} rx={5.5} ry={11} fill="#DFF4FF" fillOpacity={0.88} />
        </g>

        {/* LOWER-CENTER-RIGHT: GLOWING UNFOLDED WHITE SHROUD BUNDLE WITH BLUE WOOL SWEATER + 2 KNIT CAPS! */}
        <g transform="translate(1315, 735)" filter="url(#t2PropShadow)">
          {/* Unfolded white cotton shroud cloth */}
          <ellipse cx={0} cy={18} rx={360} ry={205} fill="#E6E0D3" stroke="#4D473E" strokeWidth="5" />
          <ellipse cx={0} cy={12} rx={322} ry={176} fill="#F2EDE2" stroke="#ACA494" strokeWidth="2.5" />
          {/* Soft golden-blue cloth halo */}
          <ellipse cx={0} cy={4} rx={240} ry={130} fill="#7CC4FF" fillOpacity={0.2} />

          {/* HERO BRAND-NEW BLUE WOOL SWEATER (NO HANGER!) */}
          <BlueWoolSweater x={0} y={-8} scale={2.55} folded={false} showHanger={false} />

          {/* TWO TINY GRANDSONS' WOOL KNIT CAPS ON SIDES */}
          <g transform="translate(-218, 52) scale(1.25)">
            <path d="M-40 16 C-38 -28, 38 -28, 40 16 Z" fill="#B87A42" stroke="#2D1B0C" strokeWidth="3.2" />
            <rect x={-44} y={10} width={88} height={15} rx={6} fill="#965E2E" stroke="#2D1B0C" strokeWidth="2.8" />
            <circle cx={0} cy={-24} r={10} fill="#DFAA6E" stroke="#2D1B0C" strokeWidth="2.2" />
          </g>
          <g transform="translate(218, 52) scale(1.25)">
            <path d="M-40 16 C-38 -28, 38 -28, 40 16 Z" fill="#C46B5A" stroke="#2D1612" strokeWidth="3.2" />
            <rect x={-44} y={10} width={88} height={15} rx={6} fill="#9E4E40" stroke="#2D1612" strokeWidth="2.8" />
            <circle cx={0} cy={-24} r={10} fill="#E8A496" stroke="#2D1612" strokeWidth="2.2" />
          </g>

          {/* Small empty asthma inhaler beside the bundle */}
          <AsthmaInhaler x={-268} y={-72} scale={1.55} rotation={-26} mode="empty" />
        </g>

        {/* TOP-RIGHT COMPACT RED CALENDAR DATE TAG ("৩১ ডিসেম্বর") */}
        <g transform="translate(1735, 138) rotate(5)">
          <rect x={-118} y={-78} width={236} height={156} rx={14} fill="#F5EFE2" stroke="#261A14" strokeWidth="5" />
          <path d="M-118 -64 Q-118 -78 -104 -78 L104 -78 Q118 -78 118 -64 L118 -24 L-118 -24 Z" fill="#B91C1C" />
          <text x={0} y={-41} textAnchor="middle" fill="#FFFFFF" fontSize={26} fontWeight={800} fontFamily="'Noto Sans Bengali', sans-serif">
            ডিসেম্বর
          </text>
          <text x={0} y={50} textAnchor="middle" fill="#C91515" fontSize={74} fontWeight={900} fontFamily="'Noto Sans Bengali', sans-serif">
            ৩১
          </text>
        </g>

        {/* LEFT COMPETITOR-STYLE VIRAL TYPOGRAPHY */}
        <ViralTextOverlay
          headlineLines={["মরার আগে", "পুটলিতে কী?"]}
          subLines={["৩১ তারিখে ভাত দিলো না কেউ", "কাফনের ভাঁজে ছেলের সোয়েটার!"]}
          badgeText="পুরা গল্প • হৃদয়স্পর্শী"
          headlineSize={110}
          subSize={50}
          darkWidthPct={55}
        />
        <PaperGrainOverlay opacity={0.05} />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * =========================================================================
 * THUMBNAIL 3: "মাসে তো ৩০ দিন!" (Instant Social Conflict + Villain vs Victim!)
 * =========================================================================
 */
const Thumbnail3EktrishBhat: React.FC = () => {
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <SharedTextureDefs />
        <defs>
          <radialGradient id="t3ConflictGlow" cx="72%" cy="48%" r="48%">
            <stop offset="0%" stopColor="#FFE8BC" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0C0A08" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Actual VerandahSet shifted slightly right for crisp composition */}
        <g transform="translate(220, -15) scale(1.06)">
          <VerandahSet
            mood="day_muted"
            frame={24}
            calendarCrossedUntil={30}
            calendarMonth="ডিসেম্বর • পৌষ"
            bundleFuller={true}
            showBundleOnFloor={false}
          >
            {/* ANGRY RUNA pointing accusingly toward Ma! */}
            <RunaRig
              x={945}
              y={885}
              scale={1.82}
              facing="right"
              expression="angry"
              armPose="pointing"
              frame={24}
            />

            {/* FRAIL ELDERLY MA sitting silently on bamboo bench with her tiny possessions! */}
            <MaRig
              x={1360}
              y={940}
              scale={1.86}
              facing="left"
              age="elderly"
              posture="sitting"
              seatStyle="bench"
              expression="crying"
              frame={24}
            />

            {/* Ma's iconic 3 possessions at her feet: white cloth bundle + rusty Horlicks jar */}
            <ClothBundle x={1250} y={965} scale={1.45} fuller={true} glimpseBlueWool={true} />
            <HorlicksJar x={1152} y={950} scale={1.38} />
          </VerandahSet>
        </g>

        <rect x={0} y={0} width={1920} height={1080} fill="url(#t3ConflictGlow)" />

        {/* BIG CRISP WALL CALENDAR WITH GLOWING RED ৩১ RIGHT ABOVE THE CONFLICT! */}
        <HeroCalendar31Prop x={1655} y={290} scale={0.92} rotation={3.5} />

        {/* LEFT COMPETITOR-STYLE VIRAL TYPOGRAPHY */}
        <ViralTextOverlay
          headlineLines={["মাসে তো ৩০ দিন!"]}
          subLines={["১৫ দিন বড় ভাই, ১৫ দিন ছোট ভাই", "৩১ তারিখের ভাত কে দিবে?"]}
          badgeText="পুরা গল্প"
          headlineSize={106}
          subSize={50}
          darkWidthPct={56}
        />
        <PaperGrainOverlay opacity={0.045} />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * Master 3-frame YouTube Thumbnail Composition (`id="Thumbnails"`):
 *  - Frame 0: Thumbnail 1 ("১৫ দিন কইরা মা ভাগ!")
 *  - Frame 1: Thumbnail 2 ("মরার আগে পুটলিতে কী?")
 *  - Frame 2: Thumbnail 3 ("মাসে তো ৩০ দিন!")
 */
export const Thumbnails: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@600;700&family=Noto+Sans+Bengali:wght@700;800;900&display=swap');
      `}</style>
      {frame === 0 ? (
        <Thumbnail1MaBhag />
      ) : frame === 1 ? (
        <Thumbnail2PutliteKi />
      ) : (
        <Thumbnail3EktrishBhat />
      )}
    </>
  );
};
