import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { SharedTextureDefs, PaperGrainOverlay } from "../styles/textures";
import { CameraRig } from "../camera/CameraRig";
import { CourtyardTwoHouses } from "../environments/CourtyardTwoHouses";
import { VerandahSet } from "../environments/VerandahSet";
import { TubeWellCloseUpSet } from "../environments/TubeWellCloseUpSet";
import { BazaarStallSet, DiningWindowSet } from "../environments/AdditionalSets";
import { MaRig } from "../characters/MaRig";
import { BoroBhabiRig, KamalRig, RaselRig, RunaRig } from "../characters/FamilyRigs";
import { ChildBoyRig, SupportingAdultRig } from "../characters/SupportingRigs";
import { AsthmaInhaler, DentedTinPlate } from "../props/HeroProps";
import { DialogueBubble, ScreenRect } from "../bubbles/DialogueBubble";
import { ShotS04_03, ShotS04_04, ShotS04_05 } from "./PilotScenes";
import {
  canonicalSpeakerRole,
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
 * Sequences 04 - 06 (S04_01 through S06_05 — 15 shots, including verified Pilot S04_03-S04_05)
 */
export const renderSeq04To06 = (props: FullSceneProps): React.ReactNode | null => {
  const { shot, lipsync, dialogueBubblesEnabled } = props;
  const localFrame = useCurrentFrame();
  const globalFrame = shot.startFrame + localFrame;
  const dur = Math.max(1, shot.endFrame - shot.startFrame);
  const eased = easeInOutCubic(localFrame / dur);
  const activeDlg = getActiveDialogue(shot.dialogue, globalFrame);

  // Pilot shots (verified 100% green in pilot-v2!)
  if (shot.shot_id === "S04_03") return <ShotS04_03 {...props} />;
  if (shot.shot_id === "S04_04") return <ShotS04_04 {...props} />;
  if (shot.shot_id === "S04_05") return <ShotS04_05 {...props} />;

  const renderBubble = (
    posMap: Record<string, { x: number; y: number; tail: "bottom-left" | "bottom-right" | "bottom-center" }>,
    avoidRects: ScreenRect[]
  ) => {
    if (!activeDlg) return null;
    const role = canonicalSpeakerRole(activeDlg.speaker);
    const pos = posMap[activeDlg.speaker] ?? posMap[role] ?? { x: 960, y: 205, tail: "bottom-center" as const };
    return (
      <DialogueBubble
        text={activeDlg.text}
        x={pos.x}
        y={pos.y}
        maxWidth={510}
        tail={pos.tail}
        localFrame={globalFrame - activeDlg.startFrame}
        durationFrames={activeDlg.endFrame - activeDlg.startFrame}
        avoidRects={avoidRects}
        enabled={dialogueBubblesEnabled}
      />
    );
  };

  switch (shot.shot_id) {
    case "S04_01": {
      const bhabiSpk = isSpeakerActive(activeDlg, "boro_bhabi");
      const runaSpk = isSpeakerActive(activeDlg, "runa");
      const avoidRects: ScreenRect[] = [
        { x: 580, y: 170, w: 320, h: 380 },
        { x: 1120, y: 390, w: 240, h: 300 },
      ];
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.0 + eased * 0.14} focusX={990} focusY={575}>
              <VerandahSet mood="day_muted" frame={globalFrame} calendarCrossedUntil={0} showBundleOnFloor={true}>
                <BoroBhabiRig
                  x={520}
                  y={855}
                  scale={1.52}
                  facing="right"
                  expression={bhabiSpk ? "angry" : "stern"}
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, bhabiSpk)}
                  armPose={bhabiSpk ? "pointing" : "folded"}
                  blink={isBlinkingAtFrame(globalFrame, 19)}
                />
                <RunaRig
                  x={885}
                  y={855}
                  scale={1.55}
                  facing="right"
                  expression={runaSpk ? "angry" : "stern"}
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, runaSpk)}
                  armPose={runaSpk ? "pointing" : "neutral"}
                  blink={isBlinkingAtFrame(globalFrame, 31)}
                />
                <MaRig
                  x={1290}
                  y={776}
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
          {renderBubble(
            {
              boro_bhabi: { x: 470, y: 205, tail: "bottom-left" },
              runa: { x: 1120, y: 205, tail: "bottom-left" },
            },
            avoidRects
          )}
        </AbsoluteFill>
      );
    }

    case "S04_02": {
      const kamalSpk = isSpeakerActive(activeDlg, "kamal");
      const raselSpk = isSpeakerActive(activeDlg, "rasel");
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.12 + eased * 0.14} focusX={960} focusY={620}>
              <CourtyardTwoHouses mood="day_muted" frame={globalFrame} kamalDoorOpen={true} raselDoorOpen={true} calendarCrossedUntil={0}>
                <KamalRig
                  x={785}
                  y={835}
                  scale={1.15}
                  facing="right"
                  expression={kamalSpk ? "stern" : "neutral"}
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, kamalSpk)}
                  blink={isBlinkingAtFrame(globalFrame, 17)}
                />
                <RaselRig
                  x={1135}
                  y={835}
                  scale={1.15}
                  facing="left"
                  expression="guilty"
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, raselSpk)}
                  blink={isBlinkingAtFrame(globalFrame, 29)}
                />
                <MaRig
                  x={1450}
                  y={778}
                  scale={1.02}
                  facing="left"
                  age="elderly"
                  posture="standing"
                  expression="sad"
                  blink={isBlinkingAtFrame(globalFrame, 13)}
                />
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
          {renderBubble(
            {
              kamal: { x: 640, y: 210, tail: "bottom-left" },
              rasel: { x: 1260, y: 210, tail: "bottom-right" },
            },
            [
              { x: 690, y: 490, w: 200, h: 340 },
              { x: 1040, y: 490, w: 200, h: 340 },
            ]
          )}
        </AbsoluteFill>
      );
    }

    case "S05_01": {
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + eased * 0.12} focusX={960} focusY={610}>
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
      const maSpk = isSpeakerActive(activeDlg, "ma");
      const runaSpk = isSpeakerActive(activeDlg, "runa");
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.04 + eased * 0.14} focusX={940} focusY={575}>
              <DiningWindowSet frame={globalFrame} showSteam={true}>
                {/* Ma outside barred window LEFT */}
                <MaRig
                  x={480}
                  y={845}
                  scale={1.25}
                  facing="right"
                  age="elderly"
                  posture="standing"
                  expression="pleading"
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, maSpk)}
                  blink={isBlinkingAtFrame(globalFrame, 19)}
                />
                {/* Rasel seated & Runa serving inside warm tungsten dining room RIGHT */}
                <RaselRig x={1110} y={850} scale={1.26} facing="right" posture="seated" expression="guilty" blink={isBlinkingAtFrame(globalFrame, 27)} />
                <RunaRig
                  x={1525}
                  y={850}
                  scale={1.26}
                  facing="left"
                  expression={runaSpk ? "angry" : "stern"}
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, runaSpk)}
                  armPose={runaSpk ? "pointing" : "neutral"}
                />
              </DiningWindowSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
          {renderBubble(
            {
              ma: { x: 420, y: 215, tail: "bottom-left" },
              runa: { x: 1410, y: 215, tail: "bottom-right" },
            },
            [
              { x: 380, y: 460, w: 220, h: 360 },
              { x: 1420, y: 460, w: 220, h: 360 },
            ]
          )}
        </AbsoluteFill>
      );
    }

    case "S05_03": {
      const runaSpk = isSpeakerActive(activeDlg, "runa");
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.16 + eased * 0.14} focusX={1120} focusY={610}>
              <DiningWindowSet frame={globalFrame} showSteam={true}>
                <MaRig x={485} y={845} scale={1.25} facing="right" age="elderly" posture="standing" expression="sad" />
                <RaselRig x={1125} y={850} scale={1.28} facing="right" posture="seated" expression="guilty" />
                <RunaRig
                  x={1450}
                  y={850}
                  scale={1.28}
                  facing="left"
                  expression="angry"
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, runaSpk)}
                  armPose="pointing"
                />
              </DiningWindowSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
          {renderBubble({ runa: { x: 1360, y: 215, tail: "bottom-right" } }, [{ x: 1350, y: 480, w: 220, h: 340 }])}
        </AbsoluteFill>
      );
    }

    case "S05_04": {
      const maSpk = isSpeakerActive(activeDlg, "ma");
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.16 + eased * 0.16} focusX={1180} focusY={590}>
              <VerandahSet mood="winter_night" frame={globalFrame} calendarCrossedUntil={18} showBundleOnFloor={true}>
                <MaRig
                  x={1240}
                  y={776}
                  scale={1.58}
                  facing="left"
                  age="elderly"
                  posture="sitting"
                  armAction="holding_plate"
                  expression="tender"
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, maSpk)}
                  blink={isBlinkingAtFrame(globalFrame, 21)}
                  showContactShadow={false}
                />
                {/* Steaming plate of rice & fish head set on verandah edge for Rasel */}
                <DentedTinPlate x={1095} y={848} scale={0.95} withFishHead={true} />
                <RaselRig x={580} y={855} scale={1.48} facing="right" expression="guilty" blink={isBlinkingAtFrame(globalFrame, 31)} />
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
          {renderBubble(
            { ma: { x: 1200, y: 215, tail: "bottom-right" } },
            [
              { x: 600, y: 170, w: 320, h: 380 },
              { x: 1120, y: 390, w: 240, h: 320 },
            ]
          )}
        </AbsoluteFill>
      );
    }

    case "S05_05": {
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.34 + eased * 0.18} focusX={1190} focusY={590}>
              <DiningWindowSet frame={globalFrame} showSteam={false}>
                <RaselRig x={1180} y={850} scale={1.38} facing="left" posture="seated" expression="guilty" blink={isBlinkingAtFrame(globalFrame, 19)} />
              </DiningWindowSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S06_01": {
      const maSpk = isSpeakerActive(activeDlg, "ma");
      const runaSpk = isSpeakerActive(activeDlg, "runa");
      const boySpk = isSpeakerActive(activeDlg, "nati");
      const pullStart = getLineLocalFrame(shot, 71, 0.0, 0.42);
      const boyX = interpolate(localFrame, [0, pullStart, pullStart + 45], [1020, 1020, 740], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const runaX = interpolate(localFrame, [0, pullStart - 25, pullStart, pullStart + 45], [480, 790, 810, 620], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const runaWalk = localFrame < pullStart || localFrame < pullStart + 45 ? ((runaX - 480) / 42) * Math.PI : 0;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + eased * 0.1} focusX={990} focusY={610}>
              <VerandahSet mood="day_muted" frame={globalFrame} calendarCrossedUntil={21} showBundleOnFloor={true}>
                <RunaRig
                  x={runaX}
                  y={855}
                  scale={1.55}
                  facing="right"
                  expression={runaSpk ? "angry" : "stern"}
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, runaSpk)}
                  walkPhase={runaWalk}
                  armPose={runaSpk ? "pointing" : "neutral"}
                />
                <ChildBoyRig
                  x={boyX}
                  y={855}
                  scale={1.2}
                  facing={localFrame < pullStart ? "right" : "left"}
                  shirtColor="#6F8CA3"
                  expression={localFrame < pullStart ? "tender" : "sad"}
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, boySpk)}
                />
                <MaRig
                  x={1295}
                  y={776}
                  scale={1.54}
                  facing="left"
                  age="elderly"
                  posture="sitting"
                  armAction={localFrame < pullStart ? "offering_sweet" : "default"}
                  actionLift={0.55 + Math.sin(localFrame * 0.08) * 0.25}
                  expression={localFrame < pullStart ? "tender" : "sad"}
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, maSpk)}
                  showContactShadow={false}
                />
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
          {renderBubble(
            {
              ma: { x: 1260, y: 215, tail: "bottom-right" },
              runa: { x: 640, y: 205, tail: "bottom-left" },
              nati: { x: 960, y: 235, tail: "bottom-center" },
            },
            [
              { x: 600, y: 170, w: 320, h: 380 },
              { x: 1180, y: 400, w: 220, h: 300 },
            ]
          )}
        </AbsoluteFill>
      );
    }

    case "S06_02": {
      const washLift = 0.25 + Math.abs(Math.sin(localFrame * 0.1)) * 0.55;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + eased * 0.12} focusX={960} focusY={615}>
              <TubeWellCloseUpSet mood="day_muted" frame={globalFrame} waterFlow={true} showBundle={false}>
                <MaRig
                  x={865}
                  y={882}
                  scale={1.85}
                  facing="right"
                  age="elderly"
                  posture="sitting"
                  armAction="holding_mug"
                  actionLift={washLift}
                  expression="sad"
                  blink={isBlinkingAtFrame(globalFrame, 17)}
                />
              </TubeWellCloseUpSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S06_03": {
      const runaSpk = isSpeakerActive(activeDlg, "runa");
      const kamalSpk = isSpeakerActive(activeDlg, "kamal");
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.12 + eased * 0.1} focusX={960} focusY={620}>
              <CourtyardTwoHouses mood="day_muted" frame={globalFrame} kamalDoorOpen={true} raselDoorOpen={true} calendarCrossedUntil={22}>
                <KamalRig
                  x={520}
                  y={820}
                  scale={1.1}
                  facing="right"
                  expression={kamalSpk ? "angry" : "stern"}
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, kamalSpk)}
                />
                <RaselRig x={960} y={835} scale={1.12} facing={localFrame < dur * 0.55 ? "right" : "left"} expression="guilty" />
                <RunaRig
                  x={1365}
                  y={820}
                  scale={1.1}
                  facing="left"
                  expression={runaSpk ? "angry" : "stern"}
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, runaSpk)}
                  armPose={runaSpk ? "pointing" : "neutral"}
                />
                <AsthmaInhaler x={990} y={675} scale={0.65} mode="full" />
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
          {renderBubble(
            {
              runa: { x: 1320, y: 215, tail: "bottom-right" },
              kamal: { x: 560, y: 215, tail: "bottom-left" },
            },
            [
              { x: 430, y: 500, w: 200, h: 320 },
              { x: 1270, y: 500, w: 200, h: 320 },
            ]
          )}
        </AbsoluteFill>
      );
    }

    case "S06_04": {
      const cutNight = getLineLocalFrame(shot, 80, 0.0, 0.5);
      const isNight = localFrame >= cutNight;
      const puffLift = isNight ? 0.35 + Math.abs(Math.sin(localFrame * 0.14)) * 0.65 : 0;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.1 + eased * 0.18} focusX={1160} focusY={585}>
              <VerandahSet mood={isNight ? "winter_night" : "day_muted"} frame={globalFrame} calendarCrossedUntil={24} showBundleOnFloor={true}>
                {!isNight && <RaselRig x={920} y={855} scale={1.54} facing="right" expression="guilty" />}
                <MaRig
                  x={1280}
                  y={776}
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
      const maSpk = isSpeakerActive(activeDlg, "ma");
      const runaSpk = isSpeakerActive(activeDlg, "runa");
      const bhabiSpk = isSpeakerActive(activeDlg, "boro_bhabi");
      const raselSpk = isSpeakerActive(activeDlg, "rasel");
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.04 + eased * 0.12} focusX={980} focusY={590}>
              <VerandahSet mood="day_muted" frame={globalFrame} calendarCrossedUntil={25} showBundleOnFloor={false}>
                <BoroBhabiRig
                  x={430}
                  y={855}
                  scale={1.5}
                  facing="right"
                  expression={bhabiSpk ? "angry" : "stern"}
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, bhabiSpk)}
                  armPose={bhabiSpk ? "pointing" : "folded"}
                />
                <RunaRig
                  x={725}
                  y={855}
                  scale={1.52}
                  facing="right"
                  expression={runaSpk ? "angry" : "stern"}
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, runaSpk)}
                  armPose={runaSpk ? "pointing" : "neutral"}
                />
                <RaselRig
                  x={985}
                  y={855}
                  scale={1.52}
                  facing="right"
                  expression={raselSpk ? "angry" : "guilty"}
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, raselSpk)}
                />
                <MaRig
                  x={1325}
                  y={776}
                  scale={1.54}
                  facing="left"
                  age="elderly"
                  posture="sitting"
                  holdingBundle={true}
                  bundleFuller={false}
                  expression={maSpk ? "pleading" : "sad"}
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, maSpk)}
                  showContactShadow={false}
                />
                <DentedTinPlate x={1220} y={850} scale={0.85} />
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
          {renderBubble(
            {
              boro_bhabi: { x: 460, y: 205, tail: "bottom-left" },
              runa: { x: 760, y: 205, tail: "bottom-left" },
              rasel: { x: 1020, y: 205, tail: "bottom-center" },
              ma: { x: 1320, y: 215, tail: "bottom-right" },
            },
            [
              { x: 600, y: 170, w: 320, h: 380 },
              { x: 1200, y: 400, w: 220, h: 320 },
            ]
          )}
        </AbsoluteFill>
      );
    }

    default:
      return null;
  }
};
