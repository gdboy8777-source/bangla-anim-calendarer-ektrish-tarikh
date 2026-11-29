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
      // PERMANENT PHYSICAL TORCH FIX:
      // Cut 1: Rasel walks night village road gripping physical HandTorch (armPose="holding_torch", ZERO detached beam!)
      // Cut 2: Tense Handheld Portrait CU of anxious Rasel walking in winter night fog!
      if (progress >= 0.56) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="rasel"
              mood="winter_night"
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
      const raselX = interpolate(localFrame, [0, dur * 0.56], [480, 1140], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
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
      // Rasel searches the misty courtyard gripping his physical HandTorch!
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
      if (progress >= 0.65) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="kamal" mood="winter_dawn" frame={globalFrame} facing="right" expression="crying" tears={true} coldBreath={true} handheld={0.35} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.04 + eased * 0.18} focusX={960} focusY={650} frame={globalFrame} handheld={0.28}>
              <CourtyardTwoHouses mood="winter_dawn" frame={globalFrame} kamalDoorOpen={true} raselDoorOpen={true} calendarCrossedUntil={30}>
                <SupportingAdultRig x={430} y={795} scale={0.95} facing="right" role="villager" outfitColor="#5A6368" />
                <SupportingAdultRig x={545} y={810} scale={0.98} facing="right" role="auntie" outfitColor="#6A5F69" />
                <SupportingAdultRig x={1380} y={810} scale={0.98} facing="left" role="auntie" outfitColor="#5E6964" />
                <SupportingAdultRig x={1495} y={795} scale={0.95} facing="left" role="villager" outfitColor="#625C57" />
                <KamalRig x={740} y={830} scale={1.06} facing="right" expression="crying" />
                <RaselRig x={1185} y={830} scale={1.06} facing="left" expression="crying" />
                <rect x={825} y={825} width={270} height={42} rx={6} fill="#E6E3DB" stroke="#2D3034" strokeWidth="2.5" />
                <ClothBundle x={965} y={820} scale={0.78} fuller={true} />
                <HorlicksJar x={1055} y={850} scale={0.72} />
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
            <CameraRig zoom={1.04 + eased * 0.14} focusX={960} focusY={580} frame={globalFrame} handheld={0.25}>
              <ShroudRevealSet mode="jar_spill" />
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
                <MaRig x={1325} y={776} scale={1.58} facing="left" age="elderly" posture="sitting" armAction="holding_inhaler" actionLift={puffLift} expression="weary" coldTint={true} breathOffset={getBreathOffset(globalFrame, 2, 3.0)} showContactShadow={false} />
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.075} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S11_05": {
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + eased * 0.16} focusX={980} focusY={580} frame={globalFrame} handheld={0.22}>
              <ShroudRevealSet mode="notes_receipt" />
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
      // 6-beat poignant letter flashback montage with intimate Portrait CU of Ma & weeping Rasel/Kamal reactions!
      const beat = Math.min(5, Math.floor(progress * 6));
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
            <PortraitCloseUp character="ma_elderly" mood="memory_warm" frame={globalFrame} facing="right" expression="tender" tears={true} handheld={0.25} />
            {bubble}
          </AbsoluteFill>
        );
      }
      if (beat === 4) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="rasel" mood="winter_dawn" frame={globalFrame} facing="left" expression="crying" tears={true} coldBreath={true} handheld={0.38} />
            {bubble}
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.04 + (localFrame % 300) / 3000} focusX={960} focusY={580} frame={globalFrame} handheld={0.3}>
              {beat === 1 && (
                <VillageRoadNightSet mood="winter_dawn" frame={globalFrame}>
                  <RaselRig x={960} y={850} scale={1.18} facing="right" walkPhase={localFrame * 0.14} expression="weary" />
                </VillageRoadNightSet>
              )}
              {beat === 2 && (
                <BazaarStallSet mode="cloth" mood="memory_warm" frame={globalFrame} showHangingSweater={true}>
                  <SupportingAdultRig x={1240} y={840} scale={1.18} facing="left" role="shopkeeper" expression="neutral" />
                  <MaRig x={780} y={855} scale={1.18} facing="right" age="elderly" posture="standing" expression="tender" />
                </BazaarStallSet>
              )}
              {beat === 3 && <ShroudRevealSet mode="sweater_reveal" revealProgress={0.7} />}
              {beat === 5 && <ShroudRevealSet mode="sweater_reveal" revealProgress={1.0} />}
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
          {bubble}
        </AbsoluteFill>
      );
    }

    case "S12_01": {
      const revealP = easeInOutCubic(interpolate(localFrame, [12, dur - 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.0 + eased * 0.14} focusX={960} focusY={555} frame={globalFrame} handheld={0.22}>
              <ShroudRevealSet mode="sweater_reveal" revealProgress={revealP} />
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S12_02": {
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.14 + eased * 0.24} focusX={910} focusY={560} frame={globalFrame} handheld={0.25}>
              <ShroudRevealSet mode="sweater_reveal" revealProgress={1.0} showRaselHand={true} />
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S12_03": {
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
            <PortraitCloseUp character="kamal" mood="winter_dawn" frame={globalFrame} facing="left" expression="crying" tears={true} coldBreath={true} handheld={0.4} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.08 + eased * 0.14} focusX={960} focusY={635} frame={globalFrame} handheld={0.38}>
              <CourtyardTwoHouses mood="winter_dawn" frame={globalFrame} kamalDoorOpen={true} raselDoorOpen={true} calendarCrossedUntil={30}>
                <KamalRig x={430} y={815} scale={1.08} facing="left" expression="crying" />
                <rect x={800} y={825} width={300} height={44} rx={6} fill="#EAE7DF" stroke="#2D3034" strokeWidth="2.5" />
                <RaselRig x={1155} y={848} scale={1.16} facing="left" posture="kneeling" wearingBlueSweater={false} expression="crying" />
                <BlueWoolSweater x={1105} y={760} scale={0.78} folded={true} />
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
      if (progress >= 0.42 && progress < 0.72) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="rasel_present" mood="winter_night" frame={globalFrame} facing="right" expression="sad" tears={true} coldBreath={true} handheld={0.28} />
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
                <AsthmaInhaler x={865} y={715} scale={0.62} mode="empty" />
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
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + eased * 0.22} focusX={960 + eased * 45} focusY={555 + eased * 90} frame={globalFrame} handheld={0.2}>
              <WallCalendarCloseUpSet mood="winter_night" frame={globalFrame} crossedUntil={30} highlightDay31={true} fadeCrossesProgress={eased} />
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
                  <MaRig x={1325} y={776} scale={1.54} facing="left" age="elderly" posture="sitting" expression="tender" blink={isBlinkingAtFrame(globalFrame, 17)} breathOffset={getBreathOffset(globalFrame, 2, 1.1)} showContactShadow={false} />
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
