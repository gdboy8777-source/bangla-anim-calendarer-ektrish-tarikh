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
  AllThirtyOneCalendarInsert,
  AnimatedJarSpillPhysics,
  ArticulatedSweaterReveal,
  ColdRiceEmptyBarsInsert,
  ContouredShroudKhatia,
  EmptyChoukiAndPadlockCut,
  GoldsmithReceiptEarringInsert,
  HalfOpenEyeReflectionInsert,
  HandInAshMacro,
  LeakingTinRoofRainSet,
  LetterGiftMemoryInsert,
  RaselWinterBicycleSet,
  RigidFingersSweaterMacro,
  ThumbprintDeedMacro,
  TwoWholeFishHeadsTableInsert,
  WinterMidnightContrastInsert,
  WristwatchAndRotiParcelInsert,
} from "../environments/CinemaInserts";
import { MaRig } from "../characters/MaRig";
import { KamalRig, RaselRig } from "../characters/FamilyRigs";
import { SupportingAdultRig } from "../characters/SupportingRigs";
import {
  PortraitCameraStyle,
  PortraitCharacter,
  PortraitCloseUp,
  PortraitCloseUpProps,
  PortraitLocation,
  PortraitMood,
} from "../characters/PortraitCloseUp";
import { BlueWoolSweater, ClothBundle, HorlicksJar } from "../props/HeroProps";
import { DialogueBubble } from "../bubbles/DialogueBubble";
import {
  easeInOutCubic,
  getBreathOffset,
  getMouthShapeAtFrame,
  getShotStickyDialogue,
  isSpeakerActive,
} from "../timeline/lipsync";
import type { FullSceneProps } from "./Seq01_03";

/**
 * Sequences 10 - 14 (S10_01 through S14_03 — v5 Rebuilt:
 * Anti-strobe sticky dialogue, true funeral_courtyard / dhekighor / dining / road locations,
 * HalfOpenEyeReflectionInsert in S10_05, clean silent flashbacks + LetterGiftMemoryInsert in S11_07,
 * TwoWholeFishHeadsTableInsert in S13_03, AllThirtyOneCalendarInsert in S13_04 & S14_02!)
 */
export const renderSeq10To14 = ({ shot, lipsync, dialogueBubblesEnabled }: FullSceneProps): React.ReactNode | null => {
  const localFrame = useCurrentFrame();
  const globalFrame = shot.startFrame + localFrame;
  const dur = Math.max(1, shot.endFrame - shot.startFrame);
  const progress = localFrame / dur;
  const eased = easeInOutCubic(progress);

  // Anti-strobe sticky dialogue state (ZERO leading/trailing flash-cuts!)
  const sticky = getShotStickyDialogue(shot, globalFrame);
  const activeDlg = sticky.activeDlg;
  const framedDlg = sticky.framedDlg;

  const renderPortraitSpeakerCut = (
    character: PortraitCharacter,
    opts: {
      mood: PortraitMood;
      location: PortraitLocation;
      facing: "left" | "right";
      expression: "neutral" | "sad" | "weary" | "pleading" | "tender" | "stern" | "angry" | "guilty" | "crying" | "shocked";
      otsForeground?: PortraitCloseUpProps["otsForeground"];
      coldBreath?: boolean;
      tears?: boolean;
      propHint?: PortraitCloseUpProps["propHint"];
      cameraStyle?: PortraitCameraStyle;
      handheld?: number;
    }
  ) => {
    if (!framedDlg) return null;
    const isSpeakingNow = Boolean(activeDlg && activeDlg === framedDlg);
    const mouth = getMouthShapeAtFrame(lipsync, globalFrame, isSpeakingNow);
    const bx = opts.facing === "right" ? 1180 : 740;
    const tail = opts.facing === "right" ? ("bottom-left" as const) : ("bottom-right" as const);
    return (
      <AbsoluteFill>
        <PortraitCloseUp
          character={character}
          mood={opts.mood}
          location={opts.location}
          frame={globalFrame}
          facing={opts.facing}
          expression={opts.expression}
          mouthShape={mouth}
          otsForeground={opts.otsForeground ?? "none"}
          coldBreath={opts.coldBreath}
          tears={opts.tears}
          propHint={opts.propHint}
          cameraStyle={opts.cameraStyle ?? "intimate_drift"}
          handheld={opts.handheld ?? 0.4}
        />
        {activeDlg && (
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
        )}
      </AbsoluteFill>
    );
  };

  switch (shot.shot_id) {
    case "S10_01": {
      // EXACT SYNC (L136-L137): Midnight village walk with torch -> Anxious Rasel CU -> Wristwatch 12:30 AM (Jan 1) & Hot Roti Parcel right on L137!
      if (progress >= 0.36 && progress < 0.68) {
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
              cameraStyle="handheld_raw"
              handheld={0.72}
            />
          </AbsoluteFill>
        );
      }
      if (progress >= 0.68) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + ((progress - 0.68) / 0.32) * 0.1} focusX={960} focusY={540} frame={globalFrame} handheld={0.32}>
                <WristwatchAndRotiParcelInsert frame={globalFrame} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.075} />
            </svg>
          </AbsoluteFill>
        );
      }
      const raselX = interpolate(localFrame, [0, dur * 0.36], [460, 1120], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const walkPhase = ((raselX - 460) / 48) * Math.PI;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + eased * 0.14} focusX={800 + eased * 280} focusY={610} frame={globalFrame} handheld={0.6}>
              <VillageRoadNightSet mood="winter_night" frame={globalFrame} showFlashlight={false}>
                <RaselRig
                  x={raselX}
                  y={865}
                  scale={1.18}
                  facing="right"
                  walkPhase={walkPhase}
                  armPose="holding_torch"
                  expression="guilty"
                  frame={globalFrame}
                />
              </VillageRoadNightSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.075} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S10_02": {
      // EXACT SYNC (L138-L142): Silent yard sweep -> L139 Empty chouki -> L140 Warm duck curry aroma vs bolted door contrast! -> L141 Kamal's padlocked door!
      if (progress >= 0.24 && progress < 0.43) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + ((progress - 0.24) / 0.19) * 0.1} focusX={960} focusY={580} frame={globalFrame} handheld={0.38}>
                <EmptyChoukiAndPadlockCut mode="empty_chouki" frame={globalFrame} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.075} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress >= 0.43 && progress < 0.70) {
        const subMode = progress < 0.565 ? "duck_window" : "bolt_shut";
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.03 + ((progress - 0.43) / 0.27) * 0.1} focusX={960} focusY={540} frame={globalFrame} handheld={0.3}>
                <WinterMidnightContrastInsert mode={subMode} frame={globalFrame} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.075} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress >= 0.70) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + ((progress - 0.70) / 0.30) * 0.12} focusX={960} focusY={540} frame={globalFrame} handheld={0.38}>
                <EmptyChoukiAndPadlockCut mode="padlock" frame={globalFrame} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.075} />
            </svg>
          </AbsoluteFill>
        );
      }
      const raselX = interpolate(localFrame, [0, dur * 0.24], [1360, 1140], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const walkPhase = ((1360 - raselX) / 48) * Math.PI;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.14} focusX={1240 - (progress / 0.24) * 240} focusY={620} frame={globalFrame} handheld={0.58}>
              <CourtyardTwoHouses mood="winter_night" frame={globalFrame} kamalDoorOpen={false} raselDoorOpen={false} calendarCrossedUntil={30}>
                <RaselRig
                  x={raselX}
                  y={845}
                  scale={1.08}
                  facing="left"
                  walkPhase={walkPhase}
                  armPose="holding_torch"
                  expression="guilty"
                  frame={globalFrame}
                />
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.075} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S10_03": {
      // FIXED location="courtyard" (ZERO verandah teleport!)
      if (progress >= 0.65) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="rasel"
              mood="winter_night"
              location="courtyard"
              frame={globalFrame}
              facing="left"
              expression="shocked"
              coldBreath={true}
              propHint="torch"
              cameraStyle="handheld_raw"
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
      // EXACT SYNC (L146-L149): Curled Ma in dhekighor (0..0.40) -> L148 HandInAshMacro (0.40..0.75) -> L149 RigidFingersSweaterMacro (0.75..0.89) -> Shocked Rasel CU (0.89..1.00)!
      if (progress >= 0.40 && progress < 0.75) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + ((progress - 0.40) / 0.35) * 0.14} focusX={930} focusY={580} frame={globalFrame} handheld={0.26}>
                <HandInAshMacro frame={globalFrame} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.075} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress >= 0.75 && progress < 0.89) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + ((progress - 0.75) / 0.14) * 0.12} focusX={960} focusY={545} frame={globalFrame} handheld={0.22}>
                <RigidFingersSweaterMacro frame={globalFrame} progress={Math.min(1, (progress - 0.75) / 0.14)} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.075} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress >= 0.89) {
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
              cameraStyle="handheld_raw"
              handheld={0.72}
            />
          </AbsoluteFill>
        );
      }
      const raselX = 1355 - (progress / 0.40) * 145;
      const walkPhase = ((1355 - raselX) / 42) * Math.PI;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + (progress / 0.40) * 0.26} focusX={985} focusY={720} frame={globalFrame} handheld={0.68}>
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
                {/* V7 FIXED: Rasel leaning forward looking DOWN in horror with downward torch beam lighting curled Ma! */}
                <RaselRig
                  x={raselX}
                  y={868}
                  scale={1.42}
                  facing="left"
                  walkPhase={walkPhase}
                  armPose="torch_down"
                  torchAngleDeg={24}
                  torchBeamLength={520}
                  headTiltDeg={20}
                  expression="shocked"
                  frame={globalFrame}
                />
              </DhekighorSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.075} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S10_05": {
      // EXACT SYNC (L150-L154): L151 Rasel crying CU -> L152-L153 Rasel kneeling clutching Ma's still body -> L154 HalfOpenEyeReflectionInsert (0.63..1.00)!
      if (isSpeakerActive(framedDlg, "rasel")) {
        return renderPortraitSpeakerCut("rasel", {
          mood: "winter_night",
          location: "dhekighor",
          facing: "left",
          expression: "crying",
          tears: true,
          coldBreath: true,
          cameraStyle: "handheld_raw",
          handheld: 0.7,
        });
      }
      if (progress >= 0.63) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + ((progress - 0.63) / 0.37) * 0.16} focusX={960} focusY={540} frame={globalFrame} handheld={0.18}>
                <HalfOpenEyeReflectionInsert frame={globalFrame} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.075} />
            </svg>
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.16 + eased * 0.16} focusX={990} focusY={705} frame={globalFrame} handheld={0.62}>
              <DhekighorSet mood="winter_night" frame={globalFrame} showTorchBeam={true}>
                <MaRig x={895} y={848} scale={1.62} facing="right" age="elderly" posture="curled" expression="still_dead" holdingBundle={true} bundleFuller={true} coldTint={true} />
                <RaselRig x={1125} y={875} scale={1.48} facing="left" posture="kneeling" armPose="hugging_feet" expression="crying" frame={globalFrame} />
              </DhekighorSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.075} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S11_01": {
      if (progress >= 0.65) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="kamal" mood="winter_dawn" location="funeral_courtyard" frame={globalFrame} facing="right" expression="crying" tears={true} coldBreath={true} cameraStyle="slow_push" handheld={0.35} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.04 + eased * 0.18} focusX={960} focusY={650} frame={globalFrame} handheld={0.28}>
              <CourtyardTwoHouses mood="winter_dawn" frame={globalFrame} kamalDoorOpen={true} raselDoorOpen={true} calendarCrossedUntil={30}>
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
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.04 + eased * 0.12} focusX={960} focusY={560} frame={globalFrame} handheld={0.22}>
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
              location="verandah"
              frame={globalFrame}
              facing="left"
              expression="weary"
              coldBreath={true}
              propHint="inhaler"
              cameraStyle="handheld_raw"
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
              <VerandahSet mood="winter_night" frame={globalFrame} calendarCrossedUntil={28} calendarMonth="ডিসেম্বর • পৌষ" bundleFuller={true} showBundleOnFloor={true}>
                <MaRig x={1325} y={810} scale={1.58} facing="left" age="elderly" posture="sitting" seatStyle="bench" armAction="holding_inhaler" actionLift={puffLift} expression="weary" coldTint={true} frame={globalFrame} breathOffset={getBreathOffset(globalFrame, 2, 3.0)} showContactShadow={false} />
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.075} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S11_05": {
      if (progress >= 0.54 && progress < 0.76) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="kamal" mood="winter_dawn" location="funeral_courtyard" frame={globalFrame} facing="right" expression="crying" tears={true} coldBreath={true} cameraStyle="slow_push" handheld={0.32} />
          </AbsoluteFill>
        );
      }
      if (progress >= 0.76) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="rasel" mood="winter_dawn" location="funeral_courtyard" frame={globalFrame} facing="left" expression="crying" tears={true} coldBreath={true} cameraStyle="slow_push" handheld={0.32} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.04 + (progress / 0.54) * 0.12} focusX={960} focusY={550} frame={globalFrame} handheld={0.18}>
              <GoldsmithReceiptEarringInsert progress={Math.min(1, progress / 0.54)} />
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S11_06": {
      if (isSpeakerActive(framedDlg, "imam")) {
        return renderPortraitSpeakerCut("imam", {
          mood: "winter_dawn",
          location: "funeral_courtyard",
          facing: "right",
          expression: "sad",
          propHint: "paper",
          coldBreath: true,
          cameraStyle: "slow_push",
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
      // V6 EXACT LINE-SYNCED 8-BEAT LETTER FLASHBACK MONTAGE (L171–L177):
      // 0.00..0.15 (L171-L172a): Kamal's leaking tin roof in monsoon rain!
      // 0.15..0.22 (L172b): Kamal weeping in funeral courtyard + 2 bundles tin sheets!
      // 0.22..0.35 (L173a): Rasel cycling through winter fog in thin shirt!
      // 0.35..0.44 (L173b): LetterGiftMemoryInsert ("knit_caps" + blue wool sweater)!
      // 0.44..0.56 (L174a): Cloth bazaar stall where Ma bought sweater without touching it!
      // 0.56..0.66 (L174b): Ma tender memory CU holding back tears!
      // 0.66..0.77 (L175): ArticulatedSweaterReveal tucked in white kafon fold!
      // 0.77..0.89 (L176): Rasel weeping CU ("কেউ যেন না জানে...")!
      // V8 EXACT WORD-LOCKED SYNC FOR S11_07 (66.1s Final Letter):
      // 0.00..0.18 (L172): Kamal's leaking tin roof + 2 bundles of new tin
      // 0.18..0.30 (L173a): Rasel riding winter bicycle in thin shirt
      // 0.30..0.42 (L173b): Blue wool sweater & two tiny knit caps for grandsons
      // 0.42..0.53 (L174a): Cloth shop memory (Ma IN FRONT of counter!)
      // 0.53..0.63 (L174b): Ma weeping afraid of "old smell" on sweater
      // 0.63..0.76 (L175): Blue sweater folded cleanly inside white burial cloth (NO hanger!)
      // 0.76..0.90 (L176): Weeping Kamal & Rasel hearing she saved her medicine money
      // 0.90..1.00 (L177): Imam reading final "ইতি — তোগো মা"
      const imamMouth = getMouthShapeAtFrame(lipsync, globalFrame, Boolean(activeDlg));

      if (progress < 0.18) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + (progress / 0.18) * 0.12} focusX={960} focusY={560} frame={globalFrame} handheld={0.32}>
                <LeakingTinRoofRainSet frame={globalFrame} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.07} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress < 0.30) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + ((progress - 0.18) / 0.12) * 0.12} focusX={960} focusY={560} frame={globalFrame} handheld={0.38}>
                <RaselWinterBicycleSet frame={globalFrame} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.07} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress < 0.42) {
        const subP = (progress - 0.30) / 0.12;
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + subP * 0.1} focusX={960} focusY={545} frame={globalFrame} handheld={0.22}>
                <LetterGiftMemoryInsert mode="knit_caps" frame={globalFrame} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.07} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress < 0.53) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + ((progress - 0.42) / 0.11) * 0.12} focusX={960} focusY={560} frame={globalFrame} handheld={0.28}>
                <BazaarStallSet
                  mode="cloth"
                  mood="memory_warm"
                  frame={globalFrame}
                  showHangingSweater={true}
                  foregroundChildren={
                    <MaRig x={740} y={1035} scale={1.52} facing="right" age="elderly" posture="standing" holdingStick={true} expression="tender" frame={globalFrame} />
                  }
                >
                  <SupportingAdultRig x={1235} y={875} scale={1.34} facing="left" role="shopkeeper" expression="neutral" frame={globalFrame} />
                </BazaarStallSet>
              </CameraRig>
              <PaperGrainOverlay opacity={0.07} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress < 0.63) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="ma_elderly" mood="memory_warm" location="old_hut" frame={globalFrame} facing="right" expression="sad" tears={true} cameraStyle="slow_push" handheld={0.28} />
          </AbsoluteFill>
        );
      }
      if (progress < 0.76) {
        const subP = (progress - 0.63) / 0.13;
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + subP * 0.12} focusX={960} focusY={555} frame={globalFrame} handheld={0.22}>
                <ArticulatedSweaterReveal revealProgress={0.5 + subP * 0.5} showRaselHand={false} frame={globalFrame} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.07} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress < 0.83) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="kamal" mood="winter_dawn" location="funeral_courtyard" frame={globalFrame} facing="right" expression="crying" tears={true} coldBreath={true} cameraStyle="slow_push" handheld={0.36} />
          </AbsoluteFill>
        );
      }
      if (progress < 0.90) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="rasel" mood="winter_dawn" location="funeral_courtyard" frame={globalFrame} facing="left" expression="crying" tears={true} coldBreath={true} cameraStyle="slow_push" handheld={0.4} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <PortraitCloseUp
            character="imam"
            mood="winter_dawn"
            location="funeral_courtyard"
            frame={globalFrame}
            facing="right"
            expression="sad"
            mouthShape={imamMouth}
            tears={true}
            propHint="paper"
            coldBreath={true}
            cameraStyle="slow_push"
            handheld={0.28}
          />
          {activeDlg && (
            <DialogueBubble
              text={activeDlg.text}
              x={1180}
              y={185}
              maxWidth={530}
              tail="bottom-left"
              localFrame={globalFrame - activeDlg.startFrame}
              durationFrames={activeDlg.endFrame - activeDlg.startFrame}
              avoidRects={[{ x: 640, y: 260, w: 540, h: 520 }]}
              enabled={dialogueBubblesEnabled}
            />
          )}
        </AbsoluteFill>
      );
    }

    case "S12_01": {
      // V8 EXACT WORD-LOCKED SYNC FOR S12_01:
      // 0.00..0.48 (L178-L180a): Unfolding white shroud cloth bundle
      // 0.48..0.74 (L180b): Spotlighting the blue wool sweater ("নতুন নীল রঙের উলের সোয়েটার")
      // 0.74..0.91 (L180c): Spotlighting the two little knit caps ("দুই নাতির লাইগা দুইটা ছোট্ট উলের টুপি")
      // 0.91..1.00: Rasel shocked weeping reaction CU!
      if (progress >= 0.91) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="rasel" mood="winter_dawn" location="funeral_courtyard" frame={globalFrame} facing="left" expression="shocked" tears={true} coldBreath={true} cameraStyle="slow_push" handheld={0.32} />
          </AbsoluteFill>
        );
      }
      const revealP = easeInOutCubic(interpolate(progress, [0.10, 0.46], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
      const hlMode: "all" | "sweater" | "caps" =
        progress < 0.48 ? "all" : progress < 0.74 ? "sweater" : "caps";
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.04 + eased * 0.14} focusX={960} focusY={555} frame={globalFrame} handheld={0.2}>
              <ArticulatedSweaterReveal revealProgress={revealP} showRaselHand={false} highlightMode={hlMode} frame={globalFrame} />
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S12_02": {
      // V7 6-CUT EMOTIONAL CLIMAX MONTAGE (44.7s broken into 6 devastating ~7s visual beats matching L181–L187!):
      // (1) Unfolded blue wool sweater -> (2) Flashback Ma freezing beside chula clutching wrapped sweater
      // -> (3) Runa's cruel sneer echo -> (4) Weeping Ma portrait -> (5) Weeping Kamal CU -> (6) Frost-locked hand gripping wool + Rasel breakdown!
      if (progress >= 0.18 && progress < 0.34) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.16 + ((progress - 0.18) / 0.16) * 0.18} focusX={895} focusY={785} frame={globalFrame} handheld={0.26}>
                <DhekighorSet mood="winter_night" frame={globalFrame} showTorchBeam={false}>
                  <MaRig x={890} y={848} scale={1.62} facing="right" age="elderly" posture="curled" expression="still_dead" holdingBundle={true} bundleFuller={true} coldTint={true} />
                </DhekighorSet>
              </CameraRig>
              <PaperGrainOverlay opacity={0.075} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress >= 0.34 && progress < 0.46) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="runa" mood="day_muted" location="courtyard" frame={globalFrame} facing="left" expression="angry" cameraStyle="dutch_tense" handheld={0.38} />
          </AbsoluteFill>
        );
      }
      if (progress >= 0.46 && progress < 0.60) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="ma_elderly" mood="winter_night" location="verandah" frame={globalFrame} facing="right" expression="weeping" tears={true} coldBreath={true} coldBlueLips={true} propHint="bundle" cameraStyle="slow_push" handheld={0.34} />
          </AbsoluteFill>
        );
      }
      if (progress >= 0.60 && progress < 0.76) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="kamal" mood="winter_dawn" location="funeral_courtyard" frame={globalFrame} facing="right" expression="crying" tears={true} coldBreath={true} cameraStyle="slow_push" handheld={0.34} />
          </AbsoluteFill>
        );
      }
      if (progress >= 0.76 && progress < 0.90) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + ((progress - 0.76) / 0.14) * 0.14} focusX={960} focusY={545} frame={globalFrame} handheld={0.2}>
                <RigidFingersSweaterMacro frame={globalFrame} progress={0.92} />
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
            <CameraRig zoom={1.04 + eased * 0.14} focusX={940} focusY={555} frame={globalFrame} handheld={0.22}>
              <ArticulatedSweaterReveal revealProgress={1.0} showRaselHand={true} frame={globalFrame} />
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S12_03": {
      // EXACT SYNC (L188-L191): Kamal slumping & hitting head -> Rasel kneeling hugging Ma's shrouded feet with sweater -> Rasel crying CU -> Silent wide!
      if (isSpeakerActive(framedDlg, "rasel")) {
        return renderPortraitSpeakerCut("rasel", {
          mood: "winter_dawn",
          location: "funeral_courtyard",
          facing: "left",
          expression: "crying",
          tears: true,
          coldBreath: true,
          propHint: "sweater",
          cameraStyle: "handheld_raw",
          handheld: 0.65,
        });
      }
      const kamalSlumpY = interpolate(progress, [0, 0.25], [815, 862], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.08 + eased * 0.16} focusX={960} focusY={645} frame={globalFrame} handheld={0.4}>
              <CourtyardTwoHouses mood="winter_dawn" frame={globalFrame} kamalDoorOpen={true} raselDoorOpen={true} calendarCrossedUntil={30}>
                <SupportingAdultRig x={300} y={795} scale={0.9} facing="right" role="villager" outfitColor="#545E64" frame={globalFrame} />
                <SupportingAdultRig x={585} y={805} scale={0.94} facing="right" role="auntie" outfitColor="#6A5E66" frame={globalFrame} />
                <SupportingAdultRig x={1395} y={808} scale={0.94} facing="left" role="auntie" outfitColor="#5D6963" frame={globalFrame} />
                <SupportingAdultRig x={1560} y={795} scale={0.9} facing="left" role="villager" outfitColor="#635A52" frame={globalFrame} />
                {/* Kamal slumped clutching head against wall (L188) */}
                <KamalRig x={430} y={kamalSlumpY} scale={1.08} facing="left" posture="kneeling" armPose="holding_head" expression="crying" frame={globalFrame} />
                <ContouredShroudKhatia x={950} y={852} scale={0.98} />
                {/* Rasel kneeling right beside Ma's cold feet hugging them with the blue wool sweater (L189)! */}
                <RaselRig x={1105} y={862} scale={1.16} facing="left" posture="kneeling" armPose="hugging_feet" wearingBlueSweater={false} expression="crying" frame={globalFrame} />
                <BlueWoolSweater x={1068} y={796} scale={0.74} folded={true} />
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
            <CameraRig zoom={1.04 + gT * 0.12} focusX={960} focusY={610} frame={globalFrame} handheld={0.22}>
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
            <CameraRig zoom={1.04 + eased * 0.08} focusX={960} focusY={600} frame={globalFrame} handheld={0.25}>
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
      // EXACT SYNC (L197-L198 — FIXED #046):
      // L197 (0.00..0.64): Both brothers sitting beside Ma's cold dhekighor chula wearing the blue wool sweater & gripping empty inhaler!
      // L198 (0.64..1.00): TwoWholeFishHeadsTableInsert ("সামনে দুই থালা গরম ভাত, আর দুইটা আস্ত মাছের মাথা")!
      if (progress >= 0.64) {
        const subP = (progress - 0.64) / 0.36;
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + subP * 0.14} focusX={960} focusY={555} frame={globalFrame} handheld={0.24}>
                <TwoWholeFishHeadsTableInsert frame={globalFrame} progress={subP} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.075} />
            </svg>
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + (progress / 0.64) * 0.16} focusX={960} focusY={685} frame={globalFrame} handheld={0.28}>
              <DhekighorSet mood="winter_night" frame={globalFrame} showTorchBeam={false}>
                <KamalRig x={775} y={865} scale={1.34} facing="right" age="present" posture="seated" expression="guilty" frame={globalFrame} />
                <RaselRig x={1155} y={865} scale={1.34} facing="left" age="present" posture="seated" armPose="holding_inhaler" wearingBlueSweater={true} expression="sad" frame={globalFrame} />
              </DhekighorSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.075} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S13_04": {
      // EXACT SYNC (L199-L200 — FIXED #047): ColdRiceEmptyBarsInsert (rice turns ice-cold; Ma no longer calls from window bars!)
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.04 + eased * 0.14} focusX={960} focusY={550} frame={globalFrame} handheld={0.24}>
              <ColdRiceEmptyBarsInsert frame={globalFrame} />
            </CameraRig>
            <PaperGrainOverlay opacity={0.075} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S14_01": {
      // V8 EXACT WORD-LOCKED 3-MOTIF SYNTHESIS:
      // 0.00..0.54 (L201-L204): WallCalendarCloseUpSet ("ক্যালেন্ডারে যেই মাসে ত্রিশ দিন... সেই একটা দিনেই আমার মা মরলো")
      // 0.54..0.77 (L205): ThumbprintDeedMacro ("সংসারের কাগজে মা বুড়ো আঙুলের ছাপ দিছে")
      // 0.77..1.00 (L206): RigidFingersSweaterMacro ("মরা আঙুল দিয়া মা আঁকড়াইয়া রাখছিলো আমার নতুন সোয়েটার")
      if (progress >= 0.54 && progress < 0.77) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + ((progress - 0.54) / 0.23) * 0.1} focusX={960} focusY={540} frame={globalFrame} handheld={0.14}>
                <ThumbprintDeedMacro progress={0.75} frame={globalFrame} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.07} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress >= 0.77) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + ((progress - 0.77) / 0.23) * 0.12} focusX={960} focusY={540} frame={globalFrame} handheld={0.14}>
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
      if (progress >= 0.36 && progress < 0.72) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="ma_elderly" mood="memory_warm" location="verandah" frame={globalFrame} facing="left" expression="tender" cameraStyle="slow_push" handheld={0.22} />
          </AbsoluteFill>
        );
      }
      const isEmpty = progress >= 0.72;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + eased * 0.1} focusX={1120} focusY={610} frame={globalFrame} handheld={0.2}>
              <VerandahSet
                mood={isEmpty ? "winter_night" : "memory_warm"}
                frame={globalFrame}
                calendarCrossedUntil={30}
                calendarMonth="ডিসেম্বর • পৌষ"
                allThirtyOne={isEmpty}
                showBundleOnFloor={false}
              >
                {!isEmpty && (
                  <MaRig x={1325} y={810} scale={1.54} facing="left" age="elderly" posture="sitting" seatStyle="bench" expression="tender" frame={globalFrame} showContactShadow={false} />
                )}
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S14_03": {
      // V6 FINALE CLIMAX (L208-L210 — FIXED #048/#128/#136):
      // L208 (0.00..0.28): Moody courtyard pull-back showing both divided brick houses.
      // L209 (0.28..0.76): Clean Uncrossed AllThirtyOneCalendarInsert ("ক্যালেন্ডারের সব তারিখই একত্রিশ তারিখ হইয়া যায়!")!
      // L210 (0.76..1.00): Quiet winter night courtyard slow pull-out & graceful fade to black.
      const fadeOut = interpolate(localFrame, [dur - 36, dur - 2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      if (progress >= 0.28 && progress < 0.76) {
        const subP = (progress - 0.28) / 0.48;
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.03 + subP * 0.14} focusX={960} focusY={545} frame={globalFrame} handheld={0.22}>
                <AllThirtyOneCalendarInsert progress={subP} frame={globalFrame} cleanUncrossed={true} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.075} />
            </svg>
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.16 - eased * 0.16} focusX={960} focusY={580} frame={globalFrame} handheld={0.22}>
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
