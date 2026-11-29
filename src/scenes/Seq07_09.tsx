import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { SharedTextureDefs, PaperGrainOverlay } from "../styles/textures";
import { CameraRig } from "../camera/CameraRig";
import { CourtyardTwoHouses } from "../environments/CourtyardTwoHouses";
import { VerandahSet } from "../environments/VerandahSet";
import {
  BazaarStallSet,
  KamalDoorWindowSet,
  SimpleRoomSet,
  VillageRoadNightSet,
  WallCalendarCloseUpSet,
} from "../environments/AdditionalSets";
import { MoneyFoldIntoJarInsert, OfficeDeskHollowSet } from "../environments/CinemaInserts";
import { MaRig } from "../characters/MaRig";
import { BoroBhabiRig, RaselRig, RunaRig } from "../characters/FamilyRigs";
import { ChildBoyRig, SupportingAdultRig } from "../characters/SupportingRigs";
import { PortraitCloseUp, PortraitCharacter } from "../characters/PortraitCloseUp";
import { DentedTinPlate } from "../props/HeroProps";
import { DialogueBubble } from "../bubbles/DialogueBubble";
import {
  easeInOutCubic,
  getActiveDialogue,
  getBreathOffset,
  getLineLocalFrame,
  getMouthShapeAtFrame,
  isBlinkingAtFrame,
  isSpeakerActive,
} from "../timeline/lipsync";
import type { FullSceneProps } from "./Seq01_03";

/**
 * Sequences 07 - 09 (S07_01 through S09_07 — 14 shots, upgraded to ~50 multi-angle cuts + S09_05 window clip fix!)
 */
export const renderSeq07To09 = ({ shot, lipsync, dialogueBubblesEnabled }: FullSceneProps): React.ReactNode | null => {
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
          handheld={0.35}
        />
        <DialogueBubble
          text={activeDlg.text}
          x={bx}
          y={185}
          maxWidth={520}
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
    case "S07_01": {
      // FIXED: NO premature goldsmith receipt spoiler!
      // 2-CUT: NEW MoneyFoldIntoJarInsert (Ma folding 20/50 taka notes into rusty Horlicks jar!) -> Ma tender secret smile CU!
      if (progress >= 0.68) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="ma_elderly" mood="day_muted" location="verandah" frame={globalFrame} facing="left" expression="tender" handheld={0.22} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.0 + progress * 0.14} focusX={960} focusY={580} frame={globalFrame} handheld={0.18}>
              <MoneyFoldIntoJarInsert progress={Math.min(1, progress / 0.68)} />
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S07_02": {
      // FULLY STOCKED RURAL CLOTH SHOP + ACTIVE OTS PORTRAIT CUTS!
      if (isSpeakerActive(activeDlg, "ma")) {
        return renderPortraitSpeakerCut("ma_elderly", {
          mood: "memory_warm",
          facing: "right",
          expression: "tender",
          propHint: "sweater",
        });
      }
      if (isSpeakerActive(activeDlg, "shopkeeper")) {
        return renderPortraitSpeakerCut("shopkeeper", {
          mood: "memory_warm",
          facing: "left",
          expression: "neutral",
          otsForeground: "ma",
        });
      }
      const walkAwayStart = getLineLocalFrame(shot, 92, 0.35, 0.72);
      const maX = interpolate(localFrame, [0, walkAwayStart, dur], [760, 760, 320], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const walking = localFrame >= walkAwayStart;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.02 + eased * 0.14} focusX={960} focusY={555} frame={globalFrame} handheld={0.25}>
              <BazaarStallSet mode="cloth" mood="memory_warm" frame={globalFrame} showHangingSweater={true}>
                <SupportingAdultRig x={1240} y={840} scale={1.18} facing="left" role="shopkeeper" expression="neutral" />
                <MaRig
                  x={maX}
                  y={855}
                  scale={1.18}
                  facing={walking ? "left" : "right"}
                  age="elderly"
                  posture={walking ? "walking" : "standing"}
                  walkPhase={walking ? ((760 - maX) / 42) * Math.PI : 0}
                  holdingStick={true}
                  expression={walking ? "sad" : "tender"}
                />
              </BazaarStallSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S07_03": {
      if (isSpeakerActive(activeDlg, "runa")) {
        return renderPortraitSpeakerCut("runa", { mood: "day_muted", facing: "right", expression: "stern", otsForeground: "ma" });
      }
      if (progress >= 0.65) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="ma_elderly" mood="day_muted" frame={globalFrame} facing="left" expression="tender" propHint="bundle" handheld={0.25} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.04 + eased * 0.16} focusX={1040} focusY={590} frame={globalFrame} handheld={0.25}>
              <VerandahSet mood="day_muted" frame={globalFrame} calendarCrossedUntil={27} bundleFuller={true} showBundleOnFloor={false}>
                <RunaRig x={835} y={855} scale={1.56} facing="right" expression="stern" armPose="neutral" />
                <MaRig x={1335} y={810} scale={1.54} facing="left" age="elderly" posture="sitting" holdingBundle={true} bundleFuller={true} expression="tender" showContactShadow={false} />
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S08_01": {
      if (isSpeakerActive(activeDlg, "nati")) {
        return renderPortraitSpeakerCut("nati", { mood: "day_muted", facing: "right", expression: "neutral", otsForeground: "ma" });
      }
      if (isSpeakerActive(activeDlg, "ma")) {
        return renderPortraitSpeakerCut("ma_elderly", { mood: "day_muted", facing: "left", expression: "tender" });
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.08 + eased * 0.12} focusX={960} focusY={560} frame={globalFrame} handheld={0.25}>
              <VerandahSet mood="day_muted" frame={globalFrame} calendarCrossedUntil={30} bundleFuller={true} showBundleOnFloor={true}>
                <ChildBoyRig x={885} y={855} scale={1.28} facing="left" posture="pointing" shirtColor="#6F8CA3" expression="neutral" />
                <MaRig x={1335} y={810} scale={1.54} facing="left" age="elderly" posture="sitting" expression="tender" showContactShadow={false} />
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S08_02": {
      if (isSpeakerActive(activeDlg, "nati")) {
        return renderPortraitSpeakerCut("nati", { mood: "day_muted", facing: "right", expression: "sad", otsForeground: "ma" });
      }
      if (isSpeakerActive(activeDlg, "ma")) {
        return renderPortraitSpeakerCut("ma_elderly", { mood: "day_muted", facing: "left", expression: "tender", tears: true });
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.18 + eased * 0.14} focusX={1120} focusY={610} frame={globalFrame} handheld={0.25}>
              <VerandahSet mood="day_muted" frame={globalFrame} calendarCrossedUntil={30} bundleFuller={true} showBundleOnFloor={true}>
                <ChildBoyRig x={1015} y={855} scale={1.3} facing="right" shirtColor="#6F8CA3" expression="sad" />
                <MaRig x={1335} y={810} scale={1.56} facing="left" age="elderly" posture="sitting" expression="tender" showContactShadow={false} />
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S08_03": {
      if (isSpeakerActive(activeDlg, "runa")) {
        return renderPortraitSpeakerCut("runa", { mood: "day_muted", facing: "right", expression: "angry", otsForeground: "ma" });
      }
      const exitStart = getLineLocalFrame(shot, 108, 0.0, 0.55);
      const runaX = interpolate(localFrame, [0, exitStart, dur], [880, 880, 420], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const boyX = interpolate(localFrame, [0, exitStart, dur], [1015, 1015, 535], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const moving = localFrame >= exitStart;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + eased * 0.1} focusX={960} focusY={590} frame={globalFrame} handheld={0.28}>
              <VerandahSet mood="day_muted" frame={globalFrame} calendarCrossedUntil={30} bundleFuller={true} showBundleOnFloor={true}>
                <RaselRig x={420} y={855} scale={1.48} facing="right" expression="guilty" />
                <RunaRig x={runaX} y={855} scale={1.54} facing={moving ? "left" : "right"} expression="angry" walkPhase={moving ? ((880 - runaX) / 40) * Math.PI : 0} />
                <ChildBoyRig x={boyX} y={855} scale={1.24} facing={moving ? "left" : "right"} shirtColor="#6F8CA3" walkPhase={moving ? ((1015 - boyX) / 36) * Math.PI : 0} expression="sad" />
                <MaRig x={1345} y={810} scale={1.54} facing="left" age="elderly" posture="sitting" expression="sad" showContactShadow={false} />
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S08_04": {
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.22 - eased * 0.2} focusX={960} focusY={585} frame={globalFrame} handheld={0.22}>
              <WallCalendarCloseUpSet mood="winter_dawn" frame={globalFrame} crossedUntil={30} highlightDay31={true} />
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S09_01": {
      const villagerX = interpolate(localFrame, [0, dur], [480, 1280], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06} focusX={910 + eased * 100} focusY={580} frame={globalFrame} handheld={0.4}>
              <VillageRoadNightSet mood="winter_dawn" frame={globalFrame}>
                <SupportingAdultRig x={villagerX} y={855} scale={1.02} facing="right" role="villager" walkPhase={((villagerX - 480) / 48) * Math.PI} />
              </VillageRoadNightSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S09_02": {
      if (isSpeakerActive(activeDlg, "runa")) {
        return renderPortraitSpeakerCut("runa", { mood: "winter_night", facing: "right", expression: "stern", otsForeground: "ma", propHint: "pen" });
      }
      if (isSpeakerActive(activeDlg, "ma")) {
        return renderPortraitSpeakerCut("ma_elderly", { mood: "winter_night", facing: "left", expression: "sad", coldBreath: true });
      }
      const isDrawing = localFrame < getLineLocalFrame(shot, 114, 0.0, 0.35);
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.08 + eased * 0.14} focusX={1020} focusY={575} frame={globalFrame} handheld={0.28}>
              <VerandahSet mood="winter_night" frame={globalFrame} calendarCrossedUntil={30} bundleFuller={true} showBundleOnFloor={true}>
                <RunaRig x={892} y={855} scale={1.6} facing={isDrawing ? "left" : "right"} expression="stern" armPose={isDrawing ? "holding_pen" : "neutral"} />
                <MaRig x={1345} y={810} scale={1.56} facing="left" age="elderly" posture="sitting" expression="sad" coldTint={true} showContactShadow={false} />
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S09_03": {
      if (progress >= 0.56) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="rasel" mood="winter_dawn" frame={globalFrame} facing="right" expression="guilty" handheld={0.28} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.08 + eased * 0.14} focusX={1040} focusY={590} frame={globalFrame} handheld={0.25}>
              <SimpleRoomSet mode="bedroom" mood="winter_dawn" frame={globalFrame}>
                <RaselRig x={1080} y={855} scale={1.36} facing="right" expression="guilty" blink={isBlinkingAtFrame(globalFrame, 19)} breathOffset={getBreathOffset(globalFrame, 4, 1.2)} />
              </SimpleRoomSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S09_04": {
      if (isSpeakerActive(activeDlg, "runa")) {
        return renderPortraitSpeakerCut("runa", { mood: "winter_dawn", facing: "left", expression: "angry", otsForeground: "ma", coldBreath: true });
      }
      if (isSpeakerActive(activeDlg, "ma")) {
        return renderPortraitSpeakerCut("ma_elderly", { mood: "winter_dawn", facing: "right", expression: "pleading", coldBreath: true, propHint: "bundle" });
      }
      // Animated Runa throwing Ma's tin plate & bundle out into cold dawn courtyard!
      const throwP = interpolate(progress, [0.12, 0.34], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const plateX = interpolate(throwP, [0, 1], [1480, 1210]);
      const plateY = 740 + throwP * 118 - Math.sin(throwP * Math.PI) * 95;
      const maX = interpolate(localFrame, [dur * 0.65, dur], [1345, 960], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const maWalking = localFrame >= dur * 0.65;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.24 - eased * 0.12} focusX={1240 - eased * 180} focusY={635} frame={globalFrame} handheld={0.35}>
              <CourtyardTwoHouses mood="winter_dawn" frame={globalFrame} kamalDoorOpen={false} raselDoorOpen={true} calendarCrossedUntil={30}>
                <RunaRig x={1535} y={768} scale={1.02} facing="left" expression="angry" armPose="pointing" />
                {!maWalking && <DentedTinPlate x={plateX} y={plateY} scale={0.78} />}
                <MaRig
                  x={maX}
                  y={846}
                  scale={1.05}
                  facing={maWalking ? "left" : "right"}
                  age="elderly"
                  posture={maWalking ? "walking" : "standing"}
                  walkPhase={maWalking ? ((1345 - maX) / 42) * Math.PI : 0}
                  holdingStick={true}
                  holdingBundle={true}
                  bundleFuller={true}
                  coldTint={true}
                  expression="pleading"
                />
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S09_05": {
      // PERMANENT FIXES:
      // 1) FIXED DAY->NIGHT->DAY LIGHTING CONTINUITY: Uses consistent "winter_dawn" matching S09_04 & S09_06!
      // 2) Active OTS Portrait Close-Ups for Ma & Boro Bhabi + camera slam jolt when shutter slams shut!
      if (isSpeakerActive(activeDlg, "ma")) {
        return renderPortraitSpeakerCut("ma_elderly", {
          mood: "winter_dawn",
          facing: "right",
          expression: "pleading",
          coldBreath: true,
          tears: true,
          propHint: "bundle",
        });
      }
      if (isSpeakerActive(activeDlg, "boro_bhabi")) {
        return renderPortraitSpeakerCut("boro_bhabi", {
          mood: "winter_dawn",
          facing: "left",
          expression: "angry",
          otsForeground: "ma",
        });
      }
      const slamFrame = getLineLocalFrame(shot, 124, 0.3, 0.82);
      const shutterCloseProgress = easeInOutCubic(
        interpolate(localFrame, [Math.max(0, slamFrame - 12), slamFrame], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      );
      const shutterOpen = shutterCloseProgress < 0.92;
      const slamShake = Math.abs(localFrame - slamFrame) < 10 ? Math.sin(localFrame * 2.5) * 14 : 0;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + eased * 0.12} focusX={960 + slamShake} focusY={590 + slamShake * 0.5} frame={globalFrame} handheld={0.3}>
              <KamalDoorWindowSet
                mood="winter_dawn"
                frame={globalFrame}
                shutterOpen={shutterOpen}
                shutterCloseProgress={shutterCloseProgress}
                windowCharacter={
                  shutterOpen ? (
                    <BoroBhabiRig
                      x={1335}
                      y={675}
                      scale={1.15}
                      facing="left"
                      expression="angry"
                      showContactShadow={false}
                    />
                  ) : null
                }
              >
                <MaRig
                  x={645}
                  y={875}
                  scale={1.36}
                  facing="right"
                  age="elderly"
                  posture="standing"
                  holdingStick={true}
                  holdingBundle={true}
                  bundleFuller={true}
                  coldTint={true}
                  expression={shutterOpen ? "pleading" : "sad"}
                />
              </KamalDoorWindowSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S09_06": {
      if (isSpeakerActive(activeDlg, "ma")) {
        return renderPortraitSpeakerCut("ma_elderly", {
          mood: "winter_dawn",
          facing: "right",
          expression: "pleading",
          coldBreath: true,
          tears: true,
          propHint: "bundle",
        });
      }
      if (isSpeakerActive(activeDlg, "rasel")) {
        return renderPortraitSpeakerCut("rasel", {
          mood: "winter_dawn",
          facing: "left",
          expression: "guilty",
          otsForeground: "ma",
          coldBreath: true,
        });
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.2 + eased * 0.16} focusX={990} focusY={635} frame={globalFrame} handheld={0.3}>
              <CourtyardTwoHouses mood="winter_dawn" frame={globalFrame} kamalDoorOpen={false} raselDoorOpen={true} calendarCrossedUntil={30}>
                <MaRig x={920} y={848} scale={1.14} facing="right" age="elderly" posture="standing" holdingBundle={true} bundleFuller={true} coldTint={true} expression="pleading" />
                <RaselRig x={1085} y={846} scale={1.16} facing="left" expression="guilty" />
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S09_07": {
      if (isSpeakerActive(activeDlg, "runa")) {
        return renderPortraitSpeakerCut("runa", { mood: "winter_dawn", facing: "left", expression: "angry", otsForeground: "rasel", coldBreath: true });
      }
      if (isSpeakerActive(activeDlg, "rasel")) {
        return renderPortraitSpeakerCut("rasel", { mood: "winter_dawn", facing: "left", expression: "guilty", otsForeground: "ma", coldBreath: true });
      }
      if (isSpeakerActive(activeDlg, "ma")) {
        return renderPortraitSpeakerCut("ma_elderly", {
          mood: "winter_dawn",
          facing: "right",
          expression: "pleading",
          coldBreath: true,
          tears: true,
          propHint: "bundle",
        });
      }
      // NEW OFFICE DESK CUTAWAY (15:34-15:48): Rasel sitting hollowly at his Dec 31 office desk under spinning fan!
      if (progress >= 0.72) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.0 + ((progress - 0.72) / 0.28) * 0.14} focusX={960} focusY={540} frame={globalFrame} handheld={0.18}>
                <OfficeDeskHollowSet frame={globalFrame}>
                  {/* Wooden office chair backrest + properly scaled Rasel seated hollowly behind office desk! */}
                  <rect x={855} y={475} width={210} height={245} rx={18} fill="#4E3826" stroke="#1E140C" strokeWidth="3.5" />
                  <RaselRig x={960} y={960} scale={2.15} facing="left" posture="seated" armPose="head_bowed" expression="guilty" blink={isBlinkingAtFrame(globalFrame, 21)} />
                </OfficeDeskHollowSet>
              </CameraRig>
              <PaperGrainOverlay opacity={0.065} />
            </svg>
          </AbsoluteFill>
        );
      }
      const walkOffStart = getLineLocalFrame(shot, 132, 0.0, 0.56);
      const raselX = interpolate(localFrame, [0, walkOffStart, dur * 0.72], [1110, 1110, 2060], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const raselWalking = localFrame >= walkOffStart;
      const raselWalkPhase = raselWalking ? ((raselX - 1110) / 48) * Math.PI : 0;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.12 + eased * 0.08} focusX={1060} focusY={635} frame={globalFrame} handheld={0.35}>
              <CourtyardTwoHouses mood="winter_dawn" frame={globalFrame} kamalDoorOpen={false} raselDoorOpen={true} calendarCrossedUntil={30}>
                <RunaRig x={1525} y={768} scale={1.02} facing="left" expression="angry" armPose="neutral" />
                <MaRig x={920} y={852} scale={1.12} facing="right" age="elderly" posture="standing" holdingStick={true} holdingBundle={true} bundleFuller={true} coldTint={true} expression="pleading" />
                {raselX < 2040 && (
                  <RaselRig x={raselX} y={848} scale={1.14} facing={raselWalking ? "right" : "left"} walkPhase={raselWalkPhase} expression="guilty" />
                )}
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    default:
      return null;
  }
};
