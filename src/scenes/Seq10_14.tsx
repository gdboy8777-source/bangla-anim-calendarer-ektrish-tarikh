import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { SharedTextureDefs, PaperGrainOverlay } from "../styles/textures";
import { CameraRig } from "../camera/CameraRig";
import { CourtyardTwoHouses } from "../environments/CourtyardTwoHouses";
import { DhekighorSet } from "../environments/DhekighorSet";
import { VerandahSet } from "../environments/VerandahSet";
import {
  BazaarStallSet,
  GraveyardSet,
  ShroudRevealSet,
  VillageRoadNightSet,
  WallCalendarCloseUpSet,
} from "../environments/AdditionalSets";
import {
  AnimatedJarSpillPhysics,
  ArticulatedSweaterReveal,
  ContouredShroudKhatia,
  EmptyChoukiAndPadlockCut,
  GoldsmithReceiptEarringInsert,
  HandInAshMacro,
  LeakingTinRoofRainSet,
  RaselWinterBicycleSet,
  RigidFingersSweaterMacro,
  ThumbprintDeedMacro,
  WristwatchAndRotiParcelInsert,
} from "../environments/CinemaInserts";
import { MaRig } from "../characters/MaRig";
import { KamalRig, RaselRig } from "../characters/FamilyRigs";
import { SupportingAdultRig } from "../characters/SupportingRigs";
import { PortraitCloseUp, PortraitCharacter } from "../characters/PortraitCloseUp";
import { AsthmaInhaler, BlueWoolSweater, ClothBundle, DentedTinPlate, HorlicksJar } from "../props/HeroProps";
import { DialogueBubble } from "../bubbles/DialogueBubble";
import {
  easeInOutCubic,
  getActiveDialogue,
  getBreathOffset,
  getMouthShapeAtFrame,
  isBlinkingAtFrame,
  isSpeakerActive,
} from "../timeline/lipsync";
import type { FullSceneProps } from "./Seq01_03";

/**
 * Sequences 10 - 14 (S10_01 through S14_03 — 22 shots, upgraded to ~65 multi-angle cuts + Physical HandTorch Fix!)
 */
export const renderSeq10To14 = ({ shot, lipsync, dialogueBubblesEnabled }: FullSceneProps): React.ReactNode | null => {
  const localFrame = useCurrentFrame();
  const globalFrame = shot.startFrame + localFrame;
  const dur = Math.max(1, shot.endFrame - shot.startFrame);
  const progress = localFrame / dur;
  const eased = easeInOutCubic(progress);
  const activeDlg = getActiveDialogue(shot.dialogue, globalFrame);

  const renderPortraitSpeakerCut = (
    character: PortraitCharacter,
    opts: {
      mood: "day_muted" | "winter_night" | "winter_dawn" | "memory_warm" | "poush_fog_morning";
      facing: "left" | "right";
      expression: "neutral" | "sad" | "weary" | "pleading" | "tender" | "stern" | "angry" | "guilty" | "crying" | "shocked";
      otsForeground?: "none" | "ma" | "runa" | "rasel" | "kamal";
      coldBreath?: boolean;
      tears?: boolean;
      propHint?: "none" | "bundle" | "pen" | "paper" | "inhaler" | "torch" | "sweater";
      handheld?: number;
    }
  ) => {
    if (!activeDlg) return null;
    const mouth = getMouthShapeAtFrame(lipsync, globalFrame, true);
    const bx = opts.facing === "right" ? 1180 : 740;
    const tail = opts.facing === "right" ? ("bottom-left" as const) : ("bottom-right" as const);
    return (
      <AbsoluteFill>
        <PortraitCloseUp
          character={character}
          mood={opts.mood}
          frame={globalFrame}
          facing={opts.facing}
          expression={opts.expression}
          mouthShape={mouth}
          otsForeground={opts.otsForeground ?? "none"}
          coldBreath={opts.coldBreath}
          tears={opts.tears}
          propHint={opts.propHint}
          handheld={opts.handheld ?? 0.4}
        />
        <DialogueBubble
          text={activeDlg.text}
          x={bx}
          y={185}
          maxWidth={530}
          tail={tail}
          localFrame={globalFrame - activeDlg.startFrame}
          durationFrames={activeDlg.endFrame - activeDlg.startFrame}
          avoidRects={[{ x: 640, y: 260, w: 540, h: 520 }]}
          enabled={dialogueBubblesEnabled}
        />
      </AbsoluteFill>
    );
  };

  switch (shot.shot_id) {
    case "S10_01": {
      // 3-CUT NIGHT RETURN: Village road walk with physical HandTorch -> NEW Wristwatch 12:30 AM & Hot Roti Parcel Macro -> Anxious Rasel CU!
      if (progress >= 0.28 && progress < 0.58) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.0 + ((progress - 0.28) / 0.3) * 0.08} focusX={960} focusY={540} frame={globalFrame} handheld={0.28}>
                <WristwatchAndRotiParcelInsert frame={globalFrame} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.075} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress >= 0.58) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="rasel"
              mood="winter_night"
              location="road"
              frame={globalFrame}
              facing="right"
              expression="guilty"
              coldBreath={true}
              propHint="torch"
              handheld={0.75}
            />
          </AbsoluteFill>
        );
      }
      const raselX = interpolate(localFrame, [0, dur * 0.28], [480, 1080], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const walkPhase = ((raselX - 480) / 48) * Math.PI;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + eased * 0.12} focusX={820 + eased * 260} focusY={610} frame={globalFrame} handheld={0.6}>
              <VillageRoadNightSet mood="winter_night" frame={globalFrame} showFlashlight={false}>
                <RaselRig
                  x={raselX}
                  y={865}
                  scale={1.18}
                  facing="right"
                  walkPhase={walkPhase}
                  armPose="holding_torch"
                  expression="guilty"
                />
              </VillageRoadNightSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.075} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S10_02": {
      // 4-CUT SEARCH: Courtyard torch sweep -> Empty Bamboo Chouki torch cutaway -> Kamal's Heavy Padlock cutaway -> Courtyard!
      if (progress >= 0.3 && progress < 0.58) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.02 + ((progress - 0.3) / 0.28) * 0.1} focusX={960} focusY={580} frame={globalFrame} handheld={0.35}>
                <EmptyChoukiAndPadlockCut mode="empty_chouki" frame={globalFrame} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.075} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress >= 0.58 && progress < 0.82) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.02 + ((progress - 0.58) / 0.24) * 0.1} focusX={960} focusY={540} frame={globalFrame} handheld={0.35}>
                <EmptyChoukiAndPadlockCut mode="padlock" frame={globalFrame} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.075} />
            </svg>
          </AbsoluteFill>
        );
      }
      const raselX = interpolate(localFrame, [0, dur * 0.45, dur], [1340, 1280, 620], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const walkPhase = ((1340 - raselX) / 48) * Math.PI;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.14} focusX={1240 - eased * 540} focusY={620} frame={globalFrame} handheld={0.55}>
              <CourtyardTwoHouses mood="winter_night" frame={globalFrame} kamalDoorOpen={false} raselDoorOpen={false} calendarCrossedUntil={30}>
                <RaselRig
                  x={raselX}
                  y={845}
                  scale={1.08}
                  facing="left"
                  walkPhase={walkPhase}
                  armPose="holding_torch"
                  expression="guilty"
                />
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.075} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S10_03": {
      if (progress >= 0.65) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="rasel"
              mood="winter_night"
              frame={globalFrame}
              facing="left"
              expression="shocked"
              coldBreath={true}
              propHint="torch"
              handheld={0.75}
            />
          </AbsoluteFill>
        );
      }
      const raselX = interpolate(localFrame, [0, dur * 0.65], [1320, 960], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const walkPhase = ((1320 - raselX) / 46) * Math.PI;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.08 + eased * 0.28} focusX={960} focusY={550} frame={globalFrame} handheld={0.65}>
              <CourtyardTwoHouses mood="winter_night" frame={globalFrame} kamalDoorOpen={false} raselDoorOpen={false} calendarCrossedUntil={30}>
                <RaselRig
                  x={raselX}
                  y={845}
                  scale={1.06}
                  facing="left"
                  walkPhase={walkPhase}
                  armPose="holding_torch"
                  expression="shocked"
                />
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.075} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S10_04": {
      // 3-CUT DISCOVERY (was 34.4s static!): Dhekighor torch entry -> HandInAshMacro -> Horrified Rasel CU!
      if (progress >= 0.44 && progress < 0.72) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + ((progress - 0.44) / 0.28) * 0.1} focusX={930} focusY={580} frame={globalFrame} handheld={0.22}>
                <HandInAshMacro frame={globalFrame} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.075} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress >= 0.72) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="rasel"
              mood="winter_night"
              location="dhekighor"
              frame={globalFrame}
              facing="left"
              expression="shocked"
              tears={true}
              coldBreath={true}
              propHint="torch"
              handheld={0.7}
            />
          </AbsoluteFill>
        );
      }
      const raselX = 1360 - eased * 140;
      const walkPhase = ((1360 - raselX) / 42) * Math.PI;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.04 + eased * 0.24} focusX={950} focusY={710} frame={globalFrame} handheld={0.7}>
              <DhekighorSet mood="winter_night" frame={globalFrame} showTorchBeam={false}>
                <MaRig
                  x={890}
                  y={848}
                  scale={1.58}
                  facing="right"
                  age="elderly"
                  posture="curled"
                  expression="still_dead"
                  holdingBundle={true}
                  bundleFuller={true}
                  coldTint={true}
                />
                <RaselRig
                  x={raselX}
                  y={860}
                  scale={1.4}
                  facing="left"
                  walkPhase={walkPhase}
                  armPose="holding_torch"
                  expression="shocked"
                />
              </DhekighorSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.075} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S10_05": {
      // 3-CUT GRIEF (was 35.5s hold!): Active crying CU + Still elderly Ma portrait CU + Rasel kneeling weeping!
      if (isSpeakerActive(activeDlg, "rasel")) {
        return renderPortraitSpeakerCut("rasel", {
          mood: "winter_night",
          facing: "left",
          expression: "crying",
          tears: true,
          coldBreath: true,
          handheld: 0.7,
        });
      }
      if (progress >= 0.34 && progress < 0.56) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="ma_elderly"
              mood="winter_night"
              location="dhekighor"
              frame={globalFrame}
              facing="right"
              expression="still_half_open"
              handheld={0.18}
            />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.16 + eased * 0.16} focusX={990} focusY={705} frame={globalFrame} handheld={0.6}>
              <DhekighorSet mood="winter_night" frame={globalFrame} showTorchBeam={true}>
                <MaRig x={895} y={848} scale={1.62} facing="right" age="elderly" posture="curled" expression="still_dead" holdingBundle={true} bundleFuller={true} coldTint={true} />
                <RaselRig x={1165} y={875} scale={1.48} facing="left" posture="kneeling" expression="crying" />
              </DhekighorSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.075} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S11_01": {
      // FIXED: Dignified ContouredShroudKhatia (NO flat box!) + Diverse 10-person dawn rural mourning crowd!
      if (progress >= 0.65) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="kamal" mood="winter_dawn" location="courtyard" frame={globalFrame} facing="right" expression="crying" tears={true} coldBreath={true} handheld={0.35} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.04 + eased * 0.18} focusX={960} focusY={650} frame={globalFrame} handheld={0.28}>
              <CourtyardTwoHouses mood="winter_dawn" frame={globalFrame} kamalDoorOpen={true} raselDoorOpen={true} calendarCrossedUntil={30}>
                {/* Diverse rural Bangladeshi mourning crowd (10 distinct silhouettes & palettes — Playbook 36!) */}
                <SupportingAdultRig x={265} y={785} scale={0.88} facing="right" role="villager" outfitColor="#4D585E" />
                <SupportingAdultRig x={365} y={796} scale={0.93} facing="right" role="auntie" outfitColor="#785A60" />
                <SupportingAdultRig x={465} y={806} scale={0.96} facing="right" role="villager" outfitColor="#5E695B" />
                <SupportingAdultRig x={575} y={818} scale={1.0} facing="right" role="auntie" outfitColor="#6A5F69" />
                <SupportingAdultRig x={665} y={792} scale={0.9} facing="right" role="imam" outfitColor="#DFDCD4" />
                <SupportingAdultRig x={1275} y={794} scale={0.91} facing="left" role="villager" outfitColor="#54606A" />
                <SupportingAdultRig x={1375} y={816} scale={0.99} facing="left" role="auntie" outfitColor="#5E6964" />
                <SupportingAdultRig x={1480} y={804} scale={0.95} facing="left" role="villager" outfitColor="#6B5E52" />
                <SupportingAdultRig x={1580} y={795} scale={0.92} facing="left" role="auntie" outfitColor="#6E555A" />
                <SupportingAdultRig x={1670} y={785} scale={0.87} facing="left" role="villager" outfitColor="#4B5358" />

                <KamalRig x={740} y={838} scale={1.06} facing="right" expression="crying" />
                <RaselRig x={1185} y={838} scale={1.06} facing="left" expression="crying" />
                <ContouredShroudKhatia x={960} y={850} scale={0.95} />
                <ClothBundle x={965} y={838} scale={0.75} fuller={true} />
                <HorlicksJar x={1068} y={860} scale={0.7} />
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S11_02": {
      const flashThumbRhyme = localFrame >= Math.round(dur * 0.42) && localFrame < Math.round(dur * 0.65);
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.18 + eased * 0.16} focusX={960} focusY={580} frame={globalFrame} handheld={0.25}>
              <ShroudRevealSet mode="nail_thumb_rhyme" flashThumbRhyme={flashThumbRhyme} />
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S11_03": {
      // NEW REAL ANIMATED JAR SPILL PHYSICS (gravity drop -> bounce -> spinning lid -> inhaler & coins rolling out!)
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.0 + eased * 0.12} focusX={960} focusY={560} frame={globalFrame} handheld={0.22}>
              <AnimatedJarSpillPhysics progress={progress} />
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S11_04": {
      if (progress >= 0.54) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="ma_elderly"
              mood="winter_night"
              frame={globalFrame}
              facing="left"
              expression="weary"
              coldBreath={true}
              propHint="inhaler"
              handheld={0.45}
            />
          </AbsoluteFill>
        );
      }
      const puffLift = 0.4 + Math.abs(Math.sin(localFrame * 0.14)) * 0.55;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.2 + eased * 0.18} focusX={1210} focusY={585} frame={globalFrame} handheld={0.3}>
              <VerandahSet mood="winter_night" frame={globalFrame} calendarCrossedUntil={28} bundleFuller={true} showBundleOnFloor={true}>
                <MaRig x={1325} y={810} scale={1.58} facing="left" age="elderly" posture="sitting" armAction="holding_inhaler" actionLift={puffLift} expression="weary" coldTint={true} breathOffset={getBreathOffset(globalFrame, 2, 3.0)} showContactShadow={false} />
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.075} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S11_05": {
      // 3-CUT REVELATION (was 37.4s static!): NEW GoldsmithReceiptEarringInsert (2400 taka & earring receipt) -> Kamal crying -> Rasel crying!
      if (progress >= 0.54 && progress < 0.76) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="kamal" mood="winter_dawn" location="courtyard" frame={globalFrame} facing="right" expression="crying" tears={true} coldBreath={true} handheld={0.32} />
          </AbsoluteFill>
        );
      }
      if (progress >= 0.76) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="rasel" mood="winter_dawn" location="courtyard" frame={globalFrame} facing="left" expression="crying" tears={true} coldBreath={true} handheld={0.32} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.0 + (progress / 0.54) * 0.12} focusX={960} focusY={550} frame={globalFrame} handheld={0.18}>
              <GoldsmithReceiptEarringInsert progress={Math.min(1, progress / 0.54)} />
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S11_06": {
      if (isSpeakerActive(activeDlg, "imam")) {
        return renderPortraitSpeakerCut("imam", {
          mood: "winter_dawn",
          facing: "right",
          expression: "sad",
          propHint: "paper",
          coldBreath: true,
        });
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.14 + eased * 0.14} focusX={960} focusY={610} frame={globalFrame} handheld={0.28}>
              <CourtyardTwoHouses mood="winter_dawn" frame={globalFrame} kamalDoorOpen={true} raselDoorOpen={true} calendarCrossedUntil={30}>
                <KamalRig x={660} y={830} scale={1.08} facing="right" expression="crying" />
                <SupportingAdultRig x={960} y={845} scale={1.16} facing="right" role="imam" holdingPaper={true} expression="sad" />
                <RaselRig x={1255} y={830} scale={1.08} facing="left" expression="crying" />
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S11_07": {
      // V4.2.0 8-BEAT LETTER FLASHBACK MONTAGE (66.1s — FIXED EVERY MISSING STORY VISUAL & ZERO PREMATURE SWEATER SPOILER!!):
      // 0: Ma warm memory CU -> 1: NEW LeakingTinRoofRainSet (monsoon rain leaking into bucket!) ->
      // 2: Kamal weeping CU -> 3: NEW RaselWinterBicycleSet (pedaling black bicycle in winter fog!) ->
      // 4: Ma at cloth shop buying sweater -> 5: Rasel weeping CU -> 6: Ma tender farewell CU -> 7: Imam tearful letter CU!
      const beat = Math.min(7, Math.floor(progress * 8));
      const bubble = activeDlg ? (
        <DialogueBubble
          text={activeDlg.text}
          x={960}
          y={185}
          maxWidth={540}
          tail="bottom-center"
          localFrame={globalFrame - activeDlg.startFrame}
          durationFrames={activeDlg.endFrame - activeDlg.startFrame}
          avoidRects={[{ x: 740, y: 400, w: 440, h: 340 }]}
          enabled={dialogueBubblesEnabled}
        />
      ) : null;

      if (beat === 0) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="ma_elderly" mood="memory_warm" location="old_hut" frame={globalFrame} facing="right" expression="tender" tears={true} handheld={0.25} />
            {bubble}
          </AbsoluteFill>
        );
      }
      if (beat === 2) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="kamal" mood="winter_dawn" location="courtyard" frame={globalFrame} facing="right" expression="crying" tears={true} coldBreath={true} handheld={0.34} />
            {bubble}
          </AbsoluteFill>
        );
      }
      if (beat === 5) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="rasel" mood="winter_dawn" location="courtyard" frame={globalFrame} facing="left" expression="crying" tears={true} coldBreath={true} handheld={0.38} />
            {bubble}
          </AbsoluteFill>
        );
      }
      if (beat === 6) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="ma_elderly" mood="memory_warm" location="verandah" frame={globalFrame} facing="left" expression="tender" tears={true} handheld={0.24} />
            {bubble}
          </AbsoluteFill>
        );
      }
      if (beat === 7) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="imam" mood="winter_dawn" location="courtyard" frame={globalFrame} facing="right" expression="sad" tears={true} propHint="paper" coldBreath={true} handheld={0.26} />
            {bubble}
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.02 + ((localFrame % 240) / 2400)} focusX={960} focusY={560} frame={globalFrame} handheld={0.26}>
              {beat === 1 && <LeakingTinRoofRainSet frame={globalFrame} />}
              {beat === 3 && <RaselWinterBicycleSet frame={globalFrame} />}
              {beat === 4 && (
                <BazaarStallSet mode="cloth" mood="memory_warm" frame={globalFrame} showHangingSweater={true}>
                  <SupportingAdultRig x={1240} y={840} scale={1.18} facing="left" role="shopkeeper" expression="neutral" />
                  <MaRig x={780} y={855} scale={1.18} facing="right" age="elderly" posture="standing" expression="tender" />
                </BazaarStallSet>
              )}
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
          {bubble}
        </AbsoluteFill>
      );
    }

    case "S12_01": {
      // CLIMAX UNVEILING: ArticulatedSweaterReveal intercut with Rasel's awe-struck weeping reaction!
      if (progress >= 0.62 && progress < 0.82) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="rasel" mood="winter_dawn" location="courtyard" frame={globalFrame} facing="left" expression="shocked" tears={true} coldBreath={true} handheld={0.32} />
          </AbsoluteFill>
        );
      }
      const revealP = easeInOutCubic(interpolate(localFrame, [12, dur * 0.65], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.0 + eased * 0.14} focusX={960} focusY={555} frame={globalFrame} handheld={0.2}>
              <ArticulatedSweaterReveal revealProgress={revealP} showRaselHand={false} frame={globalFrame} />
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S12_02": {
      // CLIMAX TOUCH: Sculpted trembling human hand & falling teardrops on blue wool + Kamal shattered CU!
      if (progress >= 0.42 && progress < 0.64) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="kamal" mood="winter_dawn" location="courtyard" frame={globalFrame} facing="right" expression="crying" tears={true} coldBreath={true} handheld={0.34} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.04 + eased * 0.14} focusX={940} focusY={555} frame={globalFrame} handheld={0.22}>
              <ArticulatedSweaterReveal revealProgress={1.0} showRaselHand={true} frame={globalFrame} />
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S12_03": {
      // FIXED: ContouredShroudKhatia + mourning crowd + Kamal collapsing weeping against brick wall + Rasel hugging sweater at Ma's feet!
      if (isSpeakerActive(activeDlg, "rasel")) {
        return renderPortraitSpeakerCut("rasel", {
          mood: "winter_dawn",
          facing: "left",
          expression: "crying",
          tears: true,
          coldBreath: true,
          propHint: "sweater",
          handheld: 0.65,
        });
      }
      if (progress >= 0.68) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="kamal" mood="winter_dawn" location="courtyard" frame={globalFrame} facing="left" expression="crying" tears={true} coldBreath={true} handheld={0.4} />
          </AbsoluteFill>
        );
      }
      const kamalSlumpY = interpolate(progress, [0, 0.45], [815, 862], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.08 + eased * 0.14} focusX={960} focusY={635} frame={globalFrame} handheld={0.38}>
              <CourtyardTwoHouses mood="winter_dawn" frame={globalFrame} kamalDoorOpen={true} raselDoorOpen={true} calendarCrossedUntil={30}>
                <SupportingAdultRig x={300} y={795} scale={0.9} facing="right" role="villager" outfitColor="#545E64" />
                <SupportingAdultRig x={585} y={805} scale={0.94} facing="right" role="auntie" outfitColor="#6A5E66" />
                <SupportingAdultRig x={1395} y={808} scale={0.94} facing="left" role="auntie" outfitColor="#5D6963" />
                <SupportingAdultRig x={1560} y={795} scale={0.9} facing="left" role="villager" outfitColor="#635A52" />
                <KamalRig x={430} y={kamalSlumpY} scale={1.08} facing="left" expression="crying" />
                <ContouredShroudKhatia x={950} y={852} scale={0.98} />
                <RaselRig x={1155} y={858} scale={1.16} facing="left" posture="kneeling" wearingBlueSweater={false} expression="crying" />
                <BlueWoolSweater x={1108} y={778} scale={0.76} folded={true} />
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S13_01": {
      const cutGrave = Math.round(dur * 0.34);
      if (localFrame < cutGrave) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.05 + (localFrame / cutGrave) * 0.1} focusX={960} focusY={540} frame={globalFrame} handheld={0.2}>
                <WallCalendarCloseUpSet mood="winter_dawn" frame={globalFrame} monthMode="january" />
              </CameraRig>
              <PaperGrainOverlay opacity={0.065} />
            </svg>
          </AbsoluteFill>
        );
      }
      const gT = easeInOutCubic((localFrame - cutGrave) / Math.max(1, dur - cutGrave));
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.0 + gT * 0.12} focusX={960} focusY={610} frame={globalFrame} handheld={0.22}>
              <GraveyardSet frame={globalFrame} />
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S13_02": {
      const kamalX = interpolate(localFrame, [0, dur * 0.6], [240, 560], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const raselX = interpolate(localFrame, [0, dur * 0.6], [1680, 1360], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const walking = localFrame < dur * 0.6;
      const kamalWalk = walking ? ((kamalX - 240) / 46) * Math.PI : 0;
      const raselWalk = walking ? ((1680 - raselX) / 46) * Math.PI : 0;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.02 + eased * 0.08} focusX={960} focusY={600} frame={globalFrame} handheld={0.25}>
              <CourtyardTwoHouses mood="winter_night" frame={globalFrame} kamalDoorOpen={true} raselDoorOpen={true} calendarCrossedUntil={30}>
                <KamalRig x={kamalX} y={825} scale={1.06} facing="right" age="present" walkPhase={kamalWalk} expression="guilty" />
                <RaselRig x={raselX} y={825} scale={1.06} facing="left" age="present" walkPhase={raselWalk} wearingBlueSweater={true} expression="guilty" />
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.075} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S13_03": {
      // FIXED: Grounded inhaler on mat beside tin plates (ZERO floating midair!) + Rasel & Kamal somber CUs!
      if (progress >= 0.4 && progress < 0.68) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="rasel_present" mood="winter_night" location="dhekighor" frame={globalFrame} facing="right" expression="sad" tears={true} coldBreath={true} handheld={0.28} />
          </AbsoluteFill>
        );
      }
      if (progress >= 0.72) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="kamal" mood="winter_night" location="dhekighor" frame={globalFrame} facing="left" expression="guilty" tears={true} coldBreath={true} handheld={0.28} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + eased * 0.14} focusX={960} focusY={660} frame={globalFrame} handheld={0.25}>
              <DhekighorSet mood="winter_night" frame={globalFrame} showTorchBeam={false}>
                <RaselRig x={820} y={850} scale={1.36} facing="right" age="present" posture="seated" wearingBlueSweater={true} expression="sad" />
                <KamalRig x={1150} y={850} scale={1.36} facing="left" age="present" posture="seated" expression="sad" />
                <DentedTinPlate x={930} y={856} scale={0.95} withFishHead={true} />
                <DentedTinPlate x={1055} y={856} scale={0.95} withFishHead={true} />
                <AsthmaInhaler x={992} y={866} scale={0.56} mode="empty" />
              </DhekighorSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.075} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S13_04": {
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.16} focusX={1240 - eased * 420} focusY={615} frame={globalFrame} handheld={0.25}>
              <CourtyardTwoHouses mood="winter_night" frame={globalFrame} kamalDoorOpen={false} raselDoorOpen={false} calendarCrossedUntil={30}>
                <KamalRig x={860} y={845} scale={1.02} facing="right" age="present" expression="sad" />
                <RaselRig x={1050} y={845} scale={1.02} facing="left" age="present" wearingBlueSweater={true} expression="sad" />
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.075} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S14_01": {
      // 3-MOTIF VISUAL SYNTHESIS (was 30s static calendar!):
      // 0..38%: Wall Calendar 30/31 crosses dissolving -> 38..66%: Thumbprint Deed visual rhyme -> 66..100%: Rigid Fingers on Blue Wool Sweater!
      if (progress >= 0.38 && progress < 0.66) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.0 + ((progress - 0.38) / 0.28) * 0.1} focusX={960} focusY={540} frame={globalFrame} handheld={0.14}>
                <ThumbprintDeedMacro progress={0.75} frame={globalFrame} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.07} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress >= 0.66) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.0 + ((progress - 0.66) / 0.34) * 0.12} focusX={960} focusY={540} frame={globalFrame} handheld={0.14}>
                <RigidFingersSweaterMacro frame={globalFrame} progress={0.85} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.07} />
            </svg>
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + (progress / 0.38) * 0.22} focusX={960 + eased * 35} focusY={555 + eased * 65} frame={globalFrame} handheld={0.2}>
              <WallCalendarCloseUpSet mood="winter_night" frame={globalFrame} crossedUntil={30} highlightDay31={true} fadeCrossesProgress={Math.min(1, progress / 0.38)} />
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S14_02": {
      // 3-CUT EPILOGUE MEMORY: Warm golden verandah -> Loving Portrait CU of smiling Ma -> Empty cold winter verandah!
      if (progress >= 0.36 && progress < 0.72) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="ma_elderly" mood="memory_warm" frame={globalFrame} facing="left" expression="tender" handheld={0.22} />
          </AbsoluteFill>
        );
      }
      const isEmpty = progress >= 0.72;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + eased * 0.1} focusX={1120} focusY={610} frame={globalFrame} handheld={0.2}>
              <VerandahSet mood={isEmpty ? "winter_night" : "memory_warm"} frame={globalFrame} calendarCrossedUntil={30} showBundleOnFloor={false}>
                {!isEmpty && (
                  <MaRig x={1325} y={810} scale={1.54} facing="left" age="elderly" posture="sitting" expression="tender" blink={isBlinkingAtFrame(globalFrame, 17)} breathOffset={getBreathOffset(globalFrame, 2, 1.1)} showContactShadow={false} />
                )}
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S14_03": {
      const fadeOut = interpolate(localFrame, [dur - 28, dur - 2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.16 - eased * 0.16} focusX={960} focusY={580} frame={globalFrame} handheld={0.18}>
              <CourtyardTwoHouses mood="winter_night" frame={globalFrame} kamalDoorOpen={false} raselDoorOpen={false} calendarCrossedUntil={30} />
            </CameraRig>
            <PaperGrainOverlay opacity={0.075} />
            {fadeOut > 0.001 && <rect x={0} y={0} width={1920} height={1080} fill="#080B0F" opacity={fadeOut} />}
          </svg>
        </AbsoluteFill>
      );
    }

    default:
      return null;
  }
};
