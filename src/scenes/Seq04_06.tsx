import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { SharedTextureDefs, PaperGrainOverlay } from "../styles/textures";
import { CameraRig } from "../camera/CameraRig";
import { CourtyardTwoHouses } from "../environments/CourtyardTwoHouses";
import { VerandahSet } from "../environments/VerandahSet";
import { TubeWellCloseUpSet } from "../environments/TubeWellCloseUpSet";
import { BazaarStallSet, DiningWindowSet } from "../environments/AdditionalSets";
import {
  BatashaAnchalInsert,
  FourPossessionsMontage,
  WristGrabAndFishPlateInsert,
} from "../environments/CinemaInserts";
import { MaRig } from "../characters/MaRig";
import { BoroBhabiRig, KamalRig, RaselRig, RunaRig } from "../characters/FamilyRigs";
import { ChildBoyRig, SupportingAdultRig } from "../characters/SupportingRigs";
import { PortraitCloseUp, PortraitCharacter } from "../characters/PortraitCloseUp";
import { DentedTinPlate } from "../props/HeroProps";
import { DialogueBubble } from "../bubbles/DialogueBubble";
import { ShotS04_03, ShotS04_04, ShotS04_05 } from "./PilotScenes";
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
 * Sequences 04 - 06 (S04_01 through S06_05 — 15 shots, upgraded to ~55 dynamic multi-angle cuts!)
 */
export const renderSeq04To06 = (props: FullSceneProps): React.ReactNode | null => {
  const { shot, lipsync, dialogueBubblesEnabled } = props;
  const localFrame = useCurrentFrame();
  const globalFrame = shot.startFrame + localFrame;
  const dur = Math.max(1, shot.endFrame - shot.startFrame);
  const progress = localFrame / dur;
  const eased = easeInOutCubic(progress);
  const activeDlg = getActiveDialogue(shot.dialogue, globalFrame);

  if (shot.shot_id === "S04_03") return <ShotS04_03 {...props} />;
  if (shot.shot_id === "S04_04") return <ShotS04_04 {...props} />;
  if (shot.shot_id === "S04_05") return <ShotS04_05 {...props} />;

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
      bubbleX?: number;
      tail?: "bottom-left" | "bottom-right" | "bottom-center";
    }
  ) => {
    if (!activeDlg) return null;
    const mouth = getMouthShapeAtFrame(lipsync, globalFrame, true);
    const bx = opts.bubbleX ?? (opts.facing === "right" ? 1180 : 740);
    const tail = opts.tail ?? (opts.facing === "right" ? "bottom-left" : "bottom-right");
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
    case "S04_01": {
      if (isSpeakerActive(activeDlg, "boro_bhabi")) {
        return renderPortraitSpeakerCut("boro_bhabi", { mood: "day_muted", facing: "right", expression: "angry", otsForeground: "ma" });
      }
      if (isSpeakerActive(activeDlg, "runa")) {
        return renderPortraitSpeakerCut("runa", { mood: "day_muted", facing: "right", expression: "angry", otsForeground: "ma" });
      }
      // NEW 4-POSSESSIONS MONTAGE: Tin Plate -> Aluminum Mug -> Rusty Horlicks Jar -> Knotted Cloth Bundle!
      if (progress >= 0.34 && progress < 0.72) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.0 + ((progress - 0.34) / 0.38) * 0.08} focusX={960} focusY={580} frame={globalFrame} handheld={0.18}>
                <FourPossessionsMontage progress={Math.min(1, (progress - 0.34) / 0.38)} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.065} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress >= 0.76) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="ma_elderly" mood="day_muted" location="verandah" frame={globalFrame} facing="left" expression="sad" tears={true} handheld={0.28} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.0 + eased * 0.14} focusX={990} focusY={575} frame={globalFrame} handheld={0.25}>
              <VerandahSet mood="day_muted" frame={globalFrame} calendarCrossedUntil={0} showBundleOnFloor={true}>
                <BoroBhabiRig x={520} y={855} scale={1.52} facing="right" expression="stern" armPose="folded" blink={isBlinkingAtFrame(globalFrame, 19)} />
                <RunaRig x={885} y={855} scale={1.55} facing="right" expression="stern" armPose="neutral" blink={isBlinkingAtFrame(globalFrame, 31)} />
                <MaRig
                  x={1345}
                  y={810}
                  scale={1.52}
                  facing="left"
                  age="elderly"
                  posture="sitting"
                  expression="sad"
                  blink={isBlinkingAtFrame(globalFrame, 11)}
                  breathOffset={getBreathOffset(globalFrame, 3, 1.3)}
                  showContactShadow={false}
                />
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S04_02": {
      if (isSpeakerActive(activeDlg, "kamal")) {
        return renderPortraitSpeakerCut("kamal", { mood: "day_muted", facing: "right", expression: "stern", otsForeground: "rasel" });
      }
      if (isSpeakerActive(activeDlg, "rasel")) {
        return renderPortraitSpeakerCut("rasel", { mood: "day_muted", facing: "left", expression: "guilty", otsForeground: "kamal" });
      }
      // Break 53.5s hold with motivated reactions + Ma silently weeping beside verandah pillar!
      if (progress >= 0.24 && progress < 0.36) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="boro_bhabi" mood="day_muted" location="verandah" frame={globalFrame} facing="right" expression="stern" handheld={0.24} />
          </AbsoluteFill>
        );
      }
      if (progress >= 0.48 && progress < 0.6) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="runa" mood="day_muted" location="verandah" frame={globalFrame} facing="left" expression="stern" handheld={0.24} />
          </AbsoluteFill>
        );
      }
      if (progress >= 0.7) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="ma_elderly" mood="day_muted" location="verandah" frame={globalFrame} facing="left" expression="weeping" tears={true} handheld={0.28} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.12 + eased * 0.14} focusX={960} focusY={620} frame={globalFrame} handheld={0.25}>
              <CourtyardTwoHouses mood="day_muted" frame={globalFrame} kamalDoorOpen={true} raselDoorOpen={true} calendarCrossedUntil={0}>
                <KamalRig x={785} y={835} scale={1.15} facing="right" expression="stern" blink={isBlinkingAtFrame(globalFrame, 17)} />
                <RaselRig x={1135} y={835} scale={1.15} facing="left" expression="guilty" blink={isBlinkingAtFrame(globalFrame, 29)} />
                <MaRig x={1450} y={778} scale={1.02} facing="left" age="elderly" posture="standing" expression="sad" blink={isBlinkingAtFrame(globalFrame, 13)} />
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S05_01": {
      // 3-CUT BUSTLING BANGLADESHI FISH MARKET!
      // Cut 1: Wide stocked fish bazaar -> Cut 2: Macro Insert on glistening scaled Rohu fish -> Cut 3: Rasel Portrait CU!
      if (progress >= 0.68) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="rasel" mood="day_muted" frame={globalFrame} facing="right" expression="neutral" handheld={0.32} />
          </AbsoluteFill>
        );
      }
      const isFishMacro = progress >= 0.36 && progress < 0.68;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig
              zoom={isFishMacro ? 1.62 : 1.04 + eased * 0.12}
              focusX={isFishMacro ? 945 : 960}
              focusY={isFishMacro ? 810 : 610}
              frame={globalFrame}
              handheld={0.35}
            >
              <BazaarStallSet mode="fish" mood="day_muted" frame={globalFrame}>
                <SupportingAdultRig x={1180} y={815} scale={1.16} facing="left" role="shopkeeper" expression="neutral" />
                <RaselRig x={680} y={830} scale={1.18} facing="right" expression="neutral" />
              </BazaarStallSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S05_02": {
      if (isSpeakerActive(activeDlg, "ma")) {
        return renderPortraitSpeakerCut("ma_elderly", {
          mood: "winter_night",
          facing: "right",
          expression: "pleading",
          coldBreath: true,
        });
      }
      if (isSpeakerActive(activeDlg, "runa")) {
        return renderPortraitSpeakerCut("runa", {
          mood: "memory_warm",
          facing: "left",
          expression: "angry",
          otsForeground: "rasel",
        });
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.04 + eased * 0.14} focusX={940} focusY={575} frame={globalFrame} handheld={0.28}>
              <DiningWindowSet view="split" frame={globalFrame} showSteam={true}>
                <MaRig x={480} y={845} scale={1.25} facing="right" age="elderly" posture="standing" expression="pleading" blink={isBlinkingAtFrame(globalFrame, 19)} />
                <RaselRig x={1110} y={850} scale={1.26} facing="right" posture="seated" expression="guilty" blink={isBlinkingAtFrame(globalFrame, 27)} />
                <RunaRig x={1525} y={850} scale={1.26} facing="left" expression="stern" armPose="neutral" />
              </DiningWindowSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S05_03": {
      if (isSpeakerActive(activeDlg, "runa")) {
        return renderPortraitSpeakerCut("runa", {
          mood: "memory_warm",
          facing: "left",
          expression: "angry",
          otsForeground: "rasel",
        });
      }
      // NEW ANIMATED WRIST-GRAB INSERT: Runa snapping firmly onto Rasel's wrist as he reaches for fish!
      if (progress >= 0.24 && progress < 0.64) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.0 + ((progress - 0.24) / 0.4) * 0.1} focusX={960} focusY={540} frame={globalFrame} handheld={0.22}>
                <WristGrabAndFishPlateInsert mode="wrist_grab" progress={(progress - 0.24) / 0.4} frame={globalFrame} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.07} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress >= 0.65) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="ma_elderly" mood="winter_night" location="dining" propHint="din_bars" frame={globalFrame} facing="right" expression="sad" coldBreath={true} handheld={0.3} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.16 + eased * 0.14} focusX={1120} focusY={610} frame={globalFrame} handheld={0.28}>
              <DiningWindowSet view="split" frame={globalFrame} showSteam={true}>
                <MaRig x={485} y={845} scale={1.25} facing="right" age="elderly" posture="standing" expression="sad" />
                <RaselRig x={1125} y={850} scale={1.28} facing="right" posture="seated" expression="guilty" />
                <RunaRig x={1450} y={850} scale={1.28} facing="left" expression="angry" armPose="pointing" />
              </DiningWindowSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S05_04": {
      if (isSpeakerActive(activeDlg, "ma")) {
        return renderPortraitSpeakerCut("ma_elderly", {
          mood: "winter_night",
          facing: "left",
          expression: "tender",
          otsForeground: "rasel",
          coldBreath: true,
        });
      }
      // NEW ANIMATED FISH-BONES & POT-RINSE BROTH POUR INSERT onto Ma's dented tin plate!
      if (progress >= 0.18 && progress < 0.52) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.0 + ((progress - 0.18) / 0.34) * 0.1} focusX={960} focusY={580} frame={globalFrame} handheld={0.2}>
                <WristGrabAndFishPlateInsert mode="fish_bones" progress={(progress - 0.18) / 0.34} frame={globalFrame} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.07} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress >= 0.68) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="rasel" mood="winter_night" location="verandah" frame={globalFrame} facing="right" expression="guilty" tears={true} coldBreath={true} handheld={0.3} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.16 + eased * 0.16} focusX={1140} focusY={590} frame={globalFrame} handheld={0.28}>
              <VerandahSet mood="winter_night" frame={globalFrame} calendarCrossedUntil={18} showBundleOnFloor={true}>
                <MaRig
                  x={1320}
                  y={810}
                  scale={1.58}
                  facing="left"
                  age="elderly"
                  posture="sitting"
                  armAction="holding_plate"
                  expression="tender"
                  blink={isBlinkingAtFrame(globalFrame, 21)}
                  showContactShadow={false}
                />
                <DentedTinPlate x={1145} y={848} scale={0.95} withFishHead={true} />
                <RaselRig x={580} y={855} scale={1.48} facing="right" expression="guilty" blink={isBlinkingAtFrame(globalFrame, 31)} />
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S05_05": {
      if (progress >= 0.45) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="rasel" mood="memory_warm" frame={globalFrame} facing="left" expression="guilty" tears={true} handheld={0.28} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.24 + eased * 0.16} focusX={1040} focusY={590} frame={globalFrame} handheld={0.25}>
              <DiningWindowSet view="inside_dining" frame={globalFrame} showSteam={false}>
                <RaselRig x={960} y={850} scale={1.38} facing="left" posture="seated" expression="guilty" blink={isBlinkingAtFrame(globalFrame, 19)} />
              </DiningWindowSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S06_01": {
      if (isSpeakerActive(activeDlg, "ma")) {
        return renderPortraitSpeakerCut("ma_elderly", { mood: "day_muted", facing: "left", expression: "tender" });
      }
      if (isSpeakerActive(activeDlg, "runa")) {
        return renderPortraitSpeakerCut("runa", { mood: "day_muted", facing: "right", expression: "angry", otsForeground: "ma" });
      }
      if (isSpeakerActive(activeDlg, "nati")) {
        return renderPortraitSpeakerCut("nati", { mood: "day_muted", facing: "right", expression: "tender", otsForeground: "ma" });
      }
      // NEW ANIMATED BATASHA FROM ANCHAL KNOT INSERT!
      if (progress >= 0.15 && progress < 0.38) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.0 + ((progress - 0.15) / 0.23) * 0.1} focusX={960} focusY={540} frame={globalFrame} handheld={0.18}>
                <BatashaAnchalInsert progress={(progress - 0.15) / 0.23} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.065} />
            </svg>
          </AbsoluteFill>
        );
      }
      const pullStart = getLineLocalFrame(shot, 71, 0.0, 0.42);
      const boyX = interpolate(localFrame, [0, pullStart, pullStart + 45], [1040, 1040, 740], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const runaX = interpolate(localFrame, [0, pullStart - 25, pullStart, pullStart + 45], [480, 790, 810, 620], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const runaWalk = localFrame < pullStart || localFrame < pullStart + 45 ? ((runaX - 480) / 42) * Math.PI : 0;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + eased * 0.1} focusX={990} focusY={610} frame={globalFrame} handheld={0.28}>
              <VerandahSet mood="day_muted" frame={globalFrame} calendarCrossedUntil={21} showBundleOnFloor={true}>
                <RunaRig x={runaX} y={855} scale={1.55} facing="right" expression="angry" walkPhase={runaWalk} armPose="neutral" />
                <ChildBoyRig x={boyX} y={855} scale={1.2} facing={localFrame < pullStart ? "right" : "left"} shirtColor="#6F8CA3" expression={localFrame < pullStart ? "tender" : "sad"} />
                <MaRig
                  x={1335}
                  y={810}
                  scale={1.54}
                  facing="left"
                  age="elderly"
                  posture="sitting"
                  armAction={localFrame < pullStart ? "offering_sweet" : "default"}
                  actionLift={0.55 + Math.sin(localFrame * 0.08) * 0.25}
                  expression={localFrame < pullStart ? "tender" : "sad"}
                  showContactShadow={false}
                />
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S06_02": {
      // FIXED 3-CUT: Ma quietly sniffing her cotton sari anchal -> Animated tube-well scrubbing -> Tearful Ma CU!
      if (progress < 0.26) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="ma_elderly" mood="day_muted" location="courtyard" frame={globalFrame} facing="left" expression="sad" handheld={0.26} />
          </AbsoluteFill>
        );
      }
      if (progress >= 0.62) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="ma_elderly" mood="day_muted" location="courtyard" frame={globalFrame} facing="right" expression="weeping" tears={true} handheld={0.3} />
          </AbsoluteFill>
        );
      }
      const washLift = 0.25 + Math.abs(Math.sin(localFrame * 0.1)) * 0.55;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + eased * 0.12} focusX={960} focusY={615} frame={globalFrame} handheld={0.28}>
              <TubeWellCloseUpSet mood="day_muted" frame={globalFrame} waterFlow={true} showBundle={false}>
                <MaRig x={865} y={882} scale={1.85} facing="right" age="elderly" posture="sitting" armAction="holding_mug" actionLift={washLift} expression="sad" blink={isBlinkingAtFrame(globalFrame, 17)} />
              </TubeWellCloseUpSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S06_03": {
      // FIXED: REMOVED FLOATING MID-AIR INHALER! Added grounded inhaler-in-hand CU cutaway!
      if (isSpeakerActive(activeDlg, "runa")) {
        return renderPortraitSpeakerCut("runa", { mood: "day_muted", facing: "left", expression: "angry", otsForeground: "rasel" });
      }
      if (isSpeakerActive(activeDlg, "kamal")) {
        return renderPortraitSpeakerCut("kamal", { mood: "day_muted", facing: "right", expression: "angry", otsForeground: "rasel" });
      }
      if (progress >= 0.4 && progress < 0.66) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="rasel" mood="day_muted" location="courtyard" frame={globalFrame} facing="left" expression="guilty" propHint="inhaler" handheld={0.26} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.12 + eased * 0.1} focusX={960} focusY={620} frame={globalFrame} handheld={0.28}>
              <CourtyardTwoHouses mood="day_muted" frame={globalFrame} kamalDoorOpen={true} raselDoorOpen={true} calendarCrossedUntil={22}>
                <KamalRig x={520} y={820} scale={1.1} facing="right" expression="angry" />
                <RaselRig x={960} y={835} scale={1.12} facing={localFrame < dur * 0.55 ? "right" : "left"} expression="guilty" />
                <RunaRig x={1365} y={820} scale={1.1} facing="left" expression="angry" armPose="pointing" />
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S06_04": {
      const cutNight = getLineLocalFrame(shot, 80, 0.0, 0.5);
      const isNight = localFrame >= cutNight;
      // Secret taka handoff CU before night asthma attack!
      if (!isNight && progress >= 0.2 && progress < 0.44) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="rasel"
              mood="day_muted"
              location="verandah"
              frame={globalFrame}
              facing="right"
              expression="guilty"
              otsForeground="ma"
              propHint="paper"
              handheld={0.28}
            />
          </AbsoluteFill>
        );
      }
      if (isNight && progress >= 0.72) {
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
              handheld={0.5}
            />
          </AbsoluteFill>
        );
      }
      const puffLift = isNight ? 0.35 + Math.abs(Math.sin(localFrame * 0.14)) * 0.65 : 0;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.1 + eased * 0.18} focusX={1160} focusY={585} frame={globalFrame} handheld={0.3}>
              <VerandahSet mood={isNight ? "winter_night" : "day_muted"} frame={globalFrame} calendarCrossedUntil={24} showBundleOnFloor={true}>
                {!isNight && <RaselRig x={920} y={855} scale={1.54} facing="right" expression="guilty" />}
                <MaRig
                  x={1325}
                  y={810}
                  scale={1.56}
                  facing="left"
                  age="elderly"
                  posture="sitting"
                  armAction={isNight ? "holding_inhaler" : "default"}
                  actionLift={puffLift}
                  expression={isNight ? "weary" : "tender"}
                  breathOffset={getBreathOffset(globalFrame, 2, isNight ? 3.2 : 1.2)}
                  showContactShadow={false}
                />
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S06_05": {
      if (isSpeakerActive(activeDlg, "boro_bhabi")) {
        return renderPortraitSpeakerCut("boro_bhabi", { mood: "day_muted", facing: "right", expression: "angry", otsForeground: "ma" });
      }
      if (isSpeakerActive(activeDlg, "runa")) {
        return renderPortraitSpeakerCut("runa", { mood: "day_muted", facing: "right", expression: "angry", otsForeground: "ma" });
      }
      if (isSpeakerActive(activeDlg, "rasel")) {
        return renderPortraitSpeakerCut("rasel", { mood: "day_muted", facing: "right", expression: "angry", otsForeground: "ma" });
      }
      if (isSpeakerActive(activeDlg, "ma")) {
        return renderPortraitSpeakerCut("ma_elderly", { mood: "day_muted", facing: "left", expression: "pleading", tears: true, propHint: "bundle" });
      }
      // Break 47.2s verandah hold with silent emotional reaction cutaways!
      if (progress >= 0.3 && progress < 0.44) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="ma_elderly" mood="day_muted" location="verandah" frame={globalFrame} facing="left" expression="sad" propHint="bundle" handheld={0.26} />
          </AbsoluteFill>
        );
      }
      if (progress >= 0.66 && progress < 0.8) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="rasel" mood="day_muted" location="verandah" frame={globalFrame} facing="right" expression="guilty" handheld={0.26} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.04 + eased * 0.12} focusX={980} focusY={590} frame={globalFrame} handheld={0.28}>
              <VerandahSet mood="day_muted" frame={globalFrame} calendarCrossedUntil={25} showBundleOnFloor={false}>
                <BoroBhabiRig x={430} y={855} scale={1.5} facing="right" expression="stern" armPose="folded" />
                <RunaRig x={725} y={855} scale={1.52} facing="right" expression="stern" armPose="neutral" />
                <RaselRig x={985} y={855} scale={1.52} facing="right" expression="guilty" />
                <MaRig
                  x={1355}
                  y={810}
                  scale={1.54}
                  facing="left"
                  age="elderly"
                  posture="sitting"
                  holdingBundle={true}
                  bundleFuller={false}
                  expression="sad"
                  showContactShadow={false}
                />
                <DentedTinPlate x={1220} y={850} scale={0.85} />
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    default:
      return null;
  }
};
