import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SharedTextureDefs, PaperGrainOverlay } from "../styles/textures";
import { HERO_COLORS } from "../styles/palette";
import { FONT_BENGALI_SANS, FONT_BENGALI_SERIF } from "../styles/fonts";
import { MaRig } from "../characters/MaRig";
import {
  BoroBhabiRig,
  ImamSahebRig,
  KamalRig,
  NatiRig,
  RaselRig,
  RunaRig,
} from "../characters/FamilyRigs";
import { MouthShape, PhoneticMouth, ExpressiveEyes } from "../characters/MouthAndFace";
import {
  AluminumMug,
  AsthmaInhaler,
  BlueSweaterRevealProp,
  ClothBundle,
  DentedTinPlate,
  RustyHorlicksJar,
  WallCalendar,
} from "../props/HeroProps";
import { CourtyardTwoHouses } from "../environments/CourtyardTwoHouses";
import { VerandahSet } from "../environments/VerandahSet";
import { DhekighorSet } from "../environments/DhekighorSet";
import { OldHutSet } from "../environments/OldHutSet";
import { DialogueBubble } from "../bubbles/DialogueBubble";

const SheetHeader: React.FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => (
  <g>
    <rect x={0} y={0} width={1920} height={94} fill="#1E242B" />
    <text x={54} y={48} fill="#F4EFE4" fontSize={32} fontWeight={700} fontFamily={FONT_BENGALI_SERIF}>
      {title}
    </text>
    <text x={54} y={78} fill="#AEB8C2" fontSize={18} fontWeight={500} fontFamily={FONT_BENGALI_SANS}>
      {subtitle}
    </text>
    {/* Palette swatches on right */}
    {[
      { c: "#D8B384", n: "স্মৃতি" },
      { c: "#B6BDC0", n: "দিন" },
      { c: "#9AAEB9", n: "পৌষ কুয়াশা" },
      { c: "#1A2736", n: "শীতের রাত" },
      { c: HERO_COLORS.sweaterBlueBase, n: "নীল উলের সোয়েটার" },
      { c: HERO_COLORS.calendarRed, n: "লাল ক্রস" },
    ].map((sw, idx) => (
      <g key={sw.n} transform={`translate(${1270 + idx * 104}, 22)`}>
        <rect x={0} y={0} width={88} height={28} rx={4} fill={sw.c} stroke="#EAE4D8" strokeWidth="1.2" />
        <text x={44} y={48} textAnchor="middle" fill="#D4DBE0" fontSize={12.5} fontFamily={FONT_BENGALI_SANS}>
          {sw.n}
        </text>
      </g>
    ))}
  </g>
);

/**
 * Frame 0: Full Cast Character Model Sheet & Relative Height Scale Chart
 */
const ModelSheetFamily: React.FC = () => {
  const baselineY = 820;
  const labels = [
    { x: 165, name: "মা (যুবতী)", sub: "৩৫–৪০ • ফ্ল্যাশব্যাক" },
    { x: 380, name: "মা (বয়স্ক)", sub: "৬৫–৭০ • লাঠি ও পুটলি" },
    { x: 605, name: "রাসেল (অফিস)", sub: "~৩০ • বর্তমান" },
    { x: 825, name: "রাসেল (৩ বছর পর)", sub: "নীল উলের সোয়েটার" },
    { x: 1055, name: "কামাল (বড় ভাই)", sub: "দোকানদার • ভারী গড়ন" },
    { x: 1270, name: "রুনা", sub: "রাসেলের স্ত্রী" },
    { x: 1475, name: "বড় ভাবি", sub: "কামালের স্ত্রী" },
    { x: 1635, name: "নাতি", sub: "৪ বছর" },
    { x: 1795, name: "ইমাম সাহেব", sub: "চিঠি হাতে" },
  ];

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <SharedTextureDefs />
      <rect width={1920} height={1080} fill="#E9E3D7" />
      <SheetHeader
        title="চরিত্র মডেল শিট ও উচ্চতার স্কেল চার্ট (Character Model Sheet)"
        subtitle="ক্যালেন্ডারের একত্রিশ তারিখ • Pure-2D Hand-Drawn Illustration Style • 1920×1080 @ 24fps"
      />

      {/* Scale reference grid lines */}
      {[0, 1, 2, 3, 4, 5, 6].map((ft) => {
        const gy = baselineY - ft * 92;
        return (
          <g key={ft}>
            <line
              x1={60}
              y1={gy}
              x2={1860}
              y2={gy}
              stroke="#7A7265"
              strokeWidth={ft === 0 ? 2.4 : 1}
              strokeDasharray={ft === 0 ? undefined : "6 8"}
              strokeOpacity={ft === 0 ? 0.8 : 0.35}
            />
            <text x={34} y={gy + 5} fill="#5C554A" fontSize={14} fontFamily="sans-serif">
              {ft}ft
            </text>
          </g>
        );
      })}

      {/* Grounded character lineup (proportional scale ~1.72x studio view) */}
      <MaRig x={165} y={baselineY} scale={1.68} age="young_widow" expression="gentle_smile" />
      <MaRig
        x={380}
        y={baselineY}
        scale={1.64}
        age="elderly"
        expression="sad"
        holdingStick={true}
        holdingBundle={true}
        bundleFuller={true}
      />
      <RaselRig x={605} y={baselineY} scale={1.72} variant="adult" expression="guilty" holdingBag={true} />
      <RaselRig x={825} y={baselineY} scale={1.72} variant="present" expression="weary" />
      <KamalRig x={1055} y={baselineY} scale={1.74} variant="adult" expression="stern" />
      <RunaRig x={1270} y={baselineY} scale={1.66} facing="left" expression="stern" />
      <BoroBhabiRig x={1475} y={baselineY} scale={1.68} facing="left" expression="stern" />
      <NatiRig x={1635} y={baselineY} scale={1.58} facing="right" expression="neutral" pointingUp={true} />
      <ImamSahebRig x={1795} y={baselineY} scale={1.7} facing="left" expression="sad" holdingLetter={true} />

      {/* Bengali character nameplate strip */}
      <rect x={54} y={854} width={1812} height={170} rx={12} fill="#F5F1E7" stroke="#BDB4A4" strokeWidth="1.8" />
      {labels.map((lb) => (
        <g key={lb.name} transform={`translate(${lb.x}, 908)`}>
          <text x={0} y={0} textAnchor="middle" fill="#1E1B18" fontSize={20} fontWeight={700} fontFamily={FONT_BENGALI_SANS}>
            {lb.name}
          </text>
          <text x={0} y={28} textAnchor="middle" fill="#5D554B" fontSize={14.5} fontWeight={500} fontFamily={FONT_BENGALI_SANS}>
            {lb.sub}
          </text>
        </g>
      ))}
      <text x={960} y={992} textAnchor="middle" fill="#463E36" fontSize={16.5} fontFamily={FONT_BENGALI_SANS}>
        লক করা ভূগোল: বামে কামালের পাকা বাড়ি • ডানে রাসেলের পাকা বাড়ি • মাঝে ২০ হাত মাটির উঠান • পেছনের কোণে ভাঙা ঢেঁকিঘর ও কলের পাড়
      </text>

      <PaperGrainOverlay opacity={0.05} />
    </svg>
  );
};

/**
 * Frame 1: Locked Hero Props, Rhubarb Lip-Sync Chart & Dialogue Bubble Spec
 */
const ModelSheetPropsAndLipSync: React.FC = () => {
  const mouthShapes: { code: MouthShape; label: string }[] = [
    { code: "X", label: "X (নীরব)" },
    { code: "A", label: "A (প/ব/ম)" },
    { code: "B", label: "B (ক/স/ত)" },
    { code: "C", label: "C (এ/অ্যা)" },
    { code: "D", label: "D (আ)" },
    { code: "E", label: "E (ও)" },
    { code: "F", label: "F (উ)" },
    { code: "H", label: "H (ল)" },
  ];

  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <SharedTextureDefs />
        <rect width={1920} height={1080} fill="#E9E3D7" />
        <SheetHeader
          title="মূল প্রপস, লিপ-সিংক চার্ট ও সংলাপ বাবল ডিজাইন (Props, Lip-Sync & Bubbles)"
          subtitle="Continuity-Locked Props • Rhubarb 8-Shape Phonetic Rig • Toggleable Bangla Dialogue Bubbles"
        />

        {/* Panel 1: Calendar & 4 Possessions */}
        <rect x={48} y={120} width={900} height={470} rx={14} fill="#F5F0E6" stroke="#C5BCAE" strokeWidth="2" />
        <text x={76} y={162} fill="#25201B" fontSize={23} fontWeight={700} fontFamily={FONT_BENGALI_SERIF}>
          ১. কন্টিনিউটি প্রপস (ক্যালেন্ডার ও মায়ের ৪টি জিনিস)
        </text>

        <WallCalendar x={198} y={365} scale={1.48} crossedUntil={30} />
        <text x={198} y={562} textAnchor="middle" fill="#463E36" fontSize={16} fontWeight={600} fontFamily={FONT_BENGALI_SANS}>
          ডিসেম্বর • পৌষ (৩১ ফাঁকা)
        </text>

        <DentedTinPlate x={435} y={325} scale={1.6} withBones={false} />
        <text x={435} y={378} textAnchor="middle" fill="#463E36" fontSize={15} fontFamily={FONT_BENGALI_SANS}>
          টিনের থালা
        </text>

        <AluminumMug x={595} y={320} scale={1.8} />
        <text x={595} y={378} textAnchor="middle" fill="#463E36" fontSize={15} fontFamily={FONT_BENGALI_SANS}>
          অ্যালুমিনিয়ামের মগ
        </text>

        <RustyHorlicksJar x={775} y={310} scale={1.65} openWithMoney={true} />
        <text x={775} y={378} textAnchor="middle" fill="#463E36" fontSize={15} fontFamily={FONT_BENGALI_SANS}>
          মরিচা পড়া কৌটা
        </text>

        <ClothBundle x={460} y={482} scale={1.35} fuller={false} />
        <text x={460} y={558} textAnchor="middle" fill="#463E36" fontSize={15} fontFamily={FONT_BENGALI_SANS}>
          পুটলি (স্বাভাবিক)
        </text>

        <ClothBundle x={655} y={482} scale={1.35} fuller={true} />
        <text x={655} y={558} textAnchor="middle" fill="#463E36" fontSize={15} fontFamily={FONT_BENGALI_SANS}>
          পুটলি (সিন ৭ থেকে মোটা)
        </text>

        <AsthmaInhaler x={820} y={482} scale={1.45} mode="working" />
        <AsthmaInhaler x={892} y={482} scale={1.45} mode="empty" />
        <text x={852} y={558} textAnchor="middle" fill="#463E36" fontSize={15} fontFamily={FONT_BENGALI_SANS}>
          ইনহেলার (সচল / খালি)
        </text>

        {/* Panel 2: Shroud + Blue Wool Sweater + 2 Knit Caps */}
        <rect x={972} y={120} width={900} height={470} rx={14} fill="#F5F0E6" stroke="#C5BCAE" strokeWidth="2" />
        <text x={1000} y={162} fill="#25201B" fontSize={23} fontWeight={700} fontFamily={FONT_BENGALI_SERIF}>
          ২. কাফনের ভাঁজে নতুন নীল উলের সোয়েটার ও দুইটি টুপি (সিন ১২ রিভিল)
        </text>
        <BlueSweaterRevealProp x={1422} y={378} scale={1.88} withShroud={true} withCaps={true} />
        <text x={1422} y={562} textAnchor="middle" fill="#463E36" fontSize={16} fontWeight={600} fontFamily={FONT_BENGALI_SANS}>
          সিনেমার একমাত্র উষ্ণ রঙের অ্যাকসেন্ট • মা কখনো গায়ে দেননি (সিন ১৩-এ রাসেলের গায়ে)
        </text>

        {/* Panel 3: Rhubarb Phonetic Lip-Sync Shapes */}
        <rect x={48} y={616} width={1180} height={416} rx={14} fill="#F5F0E6" stroke="#C5BCAE" strokeWidth="2" />
        <text x={76} y={658} fill="#25201B" fontSize={23} fontWeight={700} fontFamily={FONT_BENGALI_SERIF}>
          ৩. ফোনেটিক লিপ-সিংক মুখভঙ্গি চার্ট (Rhubarb Phonetic Mouth Shapes)
        </text>
        {mouthShapes.map((m, idx) => {
          const cx = 138 + idx * 141;
          const cy = 824;
          return (
            <g key={m.code} transform={`translate(${cx}, ${cy})`}>
              <circle cx={0} cy={-8} r={54} fill="#E6DEC9" stroke="#C0B5A0" strokeWidth="1.5" />
              {/* Simplified close-up face study for clear mouth inspection */}
              <ellipse cx={0} cy={-6} rx={36} ry={42} fill="#BF9172" stroke="#221D1A" strokeWidth="2.2" />
              <path d="M-36 -16 C-34 -50, 34 -50, 36 -16 C20 -28, -20 -28, -36 -16 Z" fill="#B9B8B2" stroke="#221D1A" strokeWidth="1.8" />
              <ExpressiveEyes leftX={-12} rightX={12} y={-12} expression="neutral" cataract={true} browColor="#6B6A64" scale={1.15} />
              <path d="M0 -6 L3 6 L-2 8" stroke="#76513C" strokeWidth="1.8" fill="none" />
              <PhoneticMouth x={0} y={20} shape={m.code} expression="neutral" scale={1.45} />
              <text x={0} y={84} textAnchor="middle" fill="#2A241E" fontSize={17} fontWeight={700} fontFamily={FONT_BENGALI_SANS}>
                {m.label}
              </text>
            </g>
          );
        })}

        {/* Panel 4: Dialogue Bubble Preview Spec */}
        <rect x={1252} y={616} width={620} height={416} rx={14} fill="#27323D" stroke="#4D5C69" strokeWidth="2" />
        <text x={1282} y={658} fill="#F2EDE3" fontSize={23} fontWeight={700} fontFamily={FONT_BENGALI_SERIF}>
          ৪. বাংলা সংলাপ বাবল (Default ON)
        </text>
        <text x={1282} y={986} fill="#B8C5CE" fontSize={16} fontFamily={FONT_BENGALI_SANS}>
          একটি গ্লোবাল টগল দিয়ে যেকোনো সময় ON / OFF করা যাবে
        </text>

        <PaperGrainOverlay opacity={0.05} />
      </svg>

      {/* Generic Bengali test bubble (NO private script lines) */}
      <DialogueBubble
        text="শীতটা আজ বেশ পড়েছে, বারান্দায় একটু বসি?"
        x={1562}
        y={824}
        maxWidth={470}
        tail="bottom-left"
        enabled={true}
      />
    </AbsoluteFill>
  );
};

/**
 * Frame 2: Key Environment 1 — Two Houses & 20-Haat Courtyard (Poush Fog Morning)
 */
const EnvCourtyardStill: React.FC = () => (
  <AbsoluteFill>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <SharedTextureDefs />
      <CourtyardTwoHouses
        mood="poush_fog_morning"
        frame={36}
        kamalLightOn={false}
        raselLightOn={false}
        calendarCrossedUntil={30}
      >
        {/* Boro Bhabi on Kamal's verandah LEFT */}
        <BoroBhabiRig x={315} y={760} scale={0.95} facing="right" expression="stern" />
        {/* Runa on Rasel's verandah RIGHT */}
        <RunaRig x={1525} y={765} scale={0.96} facing="left" expression="stern" armPose="pointing" />
        {/* Elderly Ma standing small in center of 20-haat courtyard clutching fuller bundle */}
        <MaRig
          x={960}
          y={860}
          scale={1.08}
          facing="right"
          age="elderly"
          expression="pleading"
          holdingStick={true}
          holdingBundle={true}
          bundleFuller={true}
          coldTint={true}
        />
      </CourtyardTwoHouses>
      <PaperGrainOverlay opacity={0.075} />
    </svg>
    <DialogueBubble
      text="বারান্দার এক কোণায় শুধু একটু বসবো, আর কিচ্ছু চাইবো না।"
      x={965}
      y={485}
      maxWidth={510}
      tail="bottom-center"
      enabled={true}
    />
  </AbsoluteFill>
);

/**
 * Frame 3: Key Environment 2 — Rasel's Verandah & Red-Cross Calendar (Daytime Muted)
 */
const EnvVerandahStill: React.FC = () => (
  <AbsoluteFill>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <SharedTextureDefs />
      <VerandahSet mood="day_muted" frame={20} calendarCrossedUntil={15} bundleFuller={false} showBundleOnFloor={true}>
        {/* Elderly Ma seated gently on bamboo chouki */}
        <MaRig
          x={1245}
          y={810}
          scale={1.55}
          facing="left"
          age="elderly"
          posture="sitting"
          expression="gentle_smile"
          showContactShadow={false}
        />
        {/* 4yo Grandson standing near calendar pointing curiously up */}
        <NatiRig
          x={840}
          y={855}
          scale={1.68}
          facing="left"
          expression="neutral"
          mouthShape="C"
          pointingUp={true}
        />
      </VerandahSet>
      <PaperGrainOverlay opacity={0.07} />
    </svg>
    <DialogueBubble
      text="দাদি, ক্যালেন্ডারের এই ঘরগুলোতে লাল দাগ কেন?"
      x={1045}
      y={360}
      maxWidth={430}
      tail="bottom-left"
      enabled={true}
    />
  </AbsoluteFill>
);

/**
 * Frame 4: Key Environment 3 — Broken Dhekighor & Cold Mud Hearth (Winter Night)
 */
const EnvDhekighorNightStill: React.FC = () => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080">
    <SharedTextureDefs />
    <DhekighorSet frame={12} showTorchCone={false}>
      {/* Ma curled motionless beside cold mud chula, right hand resting in dead ash, clutching fuller bundle */}
      <MaRig
        x={930}
        y={858}
        scale={1.65}
        facing="right"
        age="elderly"
        posture="curled"
        expression="still_half_open"
        coldTint={true}
      />
    </DhekighorSet>
    <PaperGrainOverlay opacity={0.07} />
  </svg>
);

/**
 * Frame 5: Key Environment 4 — Childhood Thatched Hut & Kupi Lamp (Warm Memory Palette)
 */
const EnvMemoryHutStill: React.FC = () => (
  <AbsoluteFill>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <SharedTextureDefs />
      <OldHutSet frame={18}>
        {/* Young widow Ma seated warmly on woven floor mat */}
        <MaRig
          x={745}
          y={895}
          scale={1.58}
          facing="right"
          age="young_widow"
          posture="sitting"
          expression="gentle_smile"
          mouthShape="B"
        />
        {/* 7yo Rasel & 11yo Kamal seated cross-legged across from Ma */}
        <RaselRig x={1060} y={895} scale={1.52} facing="left" variant="child_7" posture="seated" expression="neutral" />
        <KamalRig x={1235} y={898} scale={1.48} facing="left" variant="child_11" posture="seated" expression="neutral" />
      </OldHutSet>
      <PaperGrainOverlay opacity={0.075} />
    </svg>
    <DialogueBubble
      text="তোরা খা বাবা, গরম ভাতের মাড় আমার খুব ভালো লাগে।"
      x={680}
      y={475}
      maxWidth={490}
      tail="bottom-right"
      enabled={true}
    />
  </AbsoluteFill>
);

export const LookApproval: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame === 0) return <ModelSheetFamily />;
  if (frame === 1) return <ModelSheetPropsAndLipSync />;
  if (frame === 2) return <EnvCourtyardStill />;
  if (frame === 3) return <EnvVerandahStill />;
  if (frame === 4) return <EnvDhekighorNightStill />;
  return <EnvMemoryHutStill />;
};
