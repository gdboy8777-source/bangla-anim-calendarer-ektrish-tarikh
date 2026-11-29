import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { SharedTextureDefs, PaperGrainOverlay } from "../styles/textures";
import { CameraRig } from "../camera/CameraRig";
import { CourtyardTwoHouses } from "../environments/CourtyardTwoHouses";
import { VerandahSet } from "../environments/VerandahSet";
import {
  BazaarStallSet,
  KamalDoorWindowSet,
  ShroudRevealSet,
  SimpleRoomSet,
  VillageRoadNightSet,
  WallCalendarCloseUpSet,
} from "../environments/AdditionalSets";
import { MaRig } from "../characters/MaRig";
import { BoroBhabiRig, RaselRig, RunaRig } from "../characters/FamilyRigs";
import { ChildBoyRig, SupportingAdultRig } from "../characters/SupportingRigs";
import { ClothBundle, DentedTinPlate } from "../props/HeroProps";
import { DialogueBubble, ScreenRect } from "../bubbles/DialogueBubble";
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
 * Sequences 07 - 09 (S07_01 through S09_07 — 14 shots)
 */
export const renderSeq07To09 = ({ shot, lipsync, dialogueBubblesEnabled }: FullSceneProps): React.ReactNode | null => {
  const localFrame = useCurrentFrame();
  const globalFrame = shot.startFrame + localFrame;
  const dur = Math.max(1, shot.endFrame - shot.startFrame);
  const eased = easeInOutCubic(localFrame / dur);
  const activeDlg = getActiveDialogue(shot.dialogue, globalFrame);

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
    case "S07_01": {
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + eased * 0.14} focusX={960} focusY={580}>
              <ShroudRevealSet mode="notes_receipt" />
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S07_02": {
      const maSpk = isSpeakerActive(activeDlg, "ma");
      const shopSpk = isSpeakerActive(activeDlg, "shopkeeper");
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
            <CameraRig zoom={1.04 + eased * 0.12} focusX={960} focusY={560}>
              <BazaarStallSet mode="cloth" mood="memory_warm" frame={globalFrame} showHangingSweater={true}>
                <SupportingAdultRig
                  x={1240}
                  y={840}
                  scale={1.18}
                  facing="left"
                  role="shopkeeper"
                  expression="neutral"
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, shopSpk)}
                />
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
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, maSpk)}
                />
              </BazaarStallSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
          {renderBubble(
            {
              ma: { x: 640, y: 215, tail: "bottom-left" },
              shopkeeper: { x: 1260, y: 215, tail: "bottom-right" },
            },
            [{ x: 830, y: 380, w: 260, h: 280 }]
          )}
        </AbsoluteFill>
      );
    }

    case "S07_03": {
      const runaSpk = isSpeakerActive(activeDlg, "runa");
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.04 + eased * 0.16} focusX={1040} focusY={590}>
              <VerandahSet mood="day_muted" frame={globalFrame} calendarCrossedUntil={27} bundleFuller={true} showBundleOnFloor={false}>
                <RunaRig
                  x={835}
                  y={855}
                  scale={1.56}
                  facing="right"
                  expression={runaSpk ? "stern" : "neutral"}
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, runaSpk)}
                  armPose={runaSpk ? "pointing" : "neutral"}
                />
                <MaRig
                  x={1290}
                  y={776}
                  scale={1.54}
                  facing="left"
                  age="elderly"
                  posture="sitting"
                  holdingBundle={true}
                  bundleFuller={true}
                  expression="tender"
                  showContactShadow={false}
                />
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
          {renderBubble(
            { runa: { x: 1090, y: 205, tail: "bottom-left" } },
            [
              { x: 600, y: 170, w: 320, h: 380 },
              { x: 1180, y: 400, w: 220, h: 300 },
            ]
          )}
        </AbsoluteFill>
      );
    }

    case "S08_01": {
      const boySpk = isSpeakerActive(activeDlg, "nati");
      const maSpk = isSpeakerActive(activeDlg, "ma");
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.08 + eased * 0.12} focusX={960} focusY={560}>
              <VerandahSet mood="day_muted" frame={globalFrame} calendarCrossedUntil={30} bundleFuller={true} showBundleOnFloor={true}>
                <ChildBoyRig
                  x={885}
                  y={855}
                  scale={1.28}
                  facing="left"
                  posture="pointing"
                  shirtColor="#6F8CA3"
                  expression="neutral"
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, boySpk)}
                />
                <MaRig
                  x={1285}
                  y={776}
                  scale={1.54}
                  facing="left"
                  age="elderly"
                  posture="sitting"
                  expression="tender"
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, maSpk)}
                  showContactShadow={false}
                />
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
          {renderBubble(
            {
              nati: { x: 1080, y: 205, tail: "bottom-left" },
              ma: { x: 1320, y: 215, tail: "bottom-right" },
            },
            [
              { x: 600, y: 170, w: 320, h: 380 },
              { x: 1180, y: 400, w: 220, h: 300 },
            ]
          )}
        </AbsoluteFill>
      );
    }

    case "S08_02": {
      const boySpk = isSpeakerActive(activeDlg, "nati");
      const maSpk = isSpeakerActive(activeDlg, "ma");
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.18 + eased * 0.14} focusX={1120} focusY={610}>
              <VerandahSet mood="day_muted" frame={globalFrame} calendarCrossedUntil={30} bundleFuller={true} showBundleOnFloor={true}>
                <ChildBoyRig
                  x={1015}
                  y={855}
                  scale={1.3}
                  facing="right"
                  shirtColor="#6F8CA3"
                  expression="sad"
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, boySpk)}
                />
                <MaRig
                  x={1285}
                  y={776}
                  scale={1.56}
                  facing="left"
                  age="elderly"
                  posture="sitting"
                  expression="tender"
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, maSpk)}
                  showContactShadow={false}
                />
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
          {renderBubble(
            {
              nati: { x: 960, y: 215, tail: "bottom-left" },
              ma: { x: 1310, y: 215, tail: "bottom-right" },
            },
            [
              { x: 600, y: 170, w: 320, h: 380 },
              { x: 1180, y: 400, w: 220, h: 300 },
            ]
          )}
        </AbsoluteFill>
      );
    }

    case "S08_03": {
      const runaSpk = isSpeakerActive(activeDlg, "runa");
      const exitStart = getLineLocalFrame(shot, 108, 0.0, 0.55);
      const runaX = interpolate(localFrame, [0, exitStart, dur], [880, 880, 420], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const boyX = interpolate(localFrame, [0, exitStart, dur], [1015, 1015, 535], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const moving = localFrame >= exitStart;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + eased * 0.1} focusX={960} focusY={590}>
              <VerandahSet mood="day_muted" frame={globalFrame} calendarCrossedUntil={30} bundleFuller={true} showBundleOnFloor={true}>
                <RaselRig x={420} y={855} scale={1.48} facing="right" expression="guilty" />
                <RunaRig
                  x={runaX}
                  y={855}
                  scale={1.54}
                  facing={moving ? "left" : "right"}
                  expression="angry"
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, runaSpk)}
                  walkPhase={moving ? ((880 - runaX) / 40) * Math.PI : 0}
                  armPose={runaSpk ? "pointing" : "neutral"}
                />
                <ChildBoyRig
                  x={boyX}
                  y={855}
                  scale={1.24}
                  facing={moving ? "left" : "right"}
                  shirtColor="#6F8CA3"
                  walkPhase={moving ? ((1015 - boyX) / 36) * Math.PI : 0}
                  expression="sad"
                />
                <MaRig x={1295} y={776} scale={1.54} facing="left" age="elderly" posture="sitting" expression="sad" showContactShadow={false} />
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
          {renderBubble(
            { runa: { x: 1090, y: 205, tail: "bottom-left" } },
            [
              { x: 600, y: 170, w: 320, h: 380 },
              { x: 1180, y: 400, w: 220, h: 300 },
            ]
          )}
        </AbsoluteFill>
      );
    }

    case "S08_04": {
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.22 - eased * 0.2} focusX={960} focusY={585}>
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
            <CameraRig zoom={1.06} focusX={910 + eased * 100} focusY={580}>
              <VillageRoadNightSet mood="winter_dawn" frame={globalFrame}>
                <SupportingAdultRig
                  x={villagerX}
                  y={855}
                  scale={1.02}
                  facing="right"
                  role="villager"
                  walkPhase={((villagerX - 480) / 48) * Math.PI}
                />
              </VillageRoadNightSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S09_02": {
      const runaSpk = isSpeakerActive(activeDlg, "runa");
      const maSpk = isSpeakerActive(activeDlg, "ma");
      const isDrawing = localFrame < getLineLocalFrame(shot, 114, 0.0, 0.35);
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.08 + eased * 0.14} focusX={1020} focusY={575}>
              <VerandahSet mood="winter_night" frame={globalFrame} calendarCrossedUntil={30} bundleFuller={true} showBundleOnFloor={true}>
                <RunaRig
                  x={892}
                  y={855}
                  scale={1.6}
                  facing={isDrawing ? "left" : "right"}
                  expression={runaSpk ? "stern" : "neutral"}
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, runaSpk)}
                  armPose={isDrawing ? "holding_pen" : runaSpk ? "pointing" : "neutral"}
                />
                <MaRig
                  x={1285}
                  y={776}
                  scale={1.56}
                  facing="left"
                  age="elderly"
                  posture="sitting"
                  expression="sad"
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, maSpk)}
                  coldTint={true}
                  showContactShadow={false}
                />
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
          {renderBubble(
            {
              runa: { x: 1120, y: 205, tail: "bottom-left" },
              ma: { x: 1320, y: 215, tail: "bottom-right" },
            },
            [
              { x: 600, y: 170, w: 320, h: 380 },
              { x: 1180, y: 400, w: 220, h: 300 },
            ]
          )}
        </AbsoluteFill>
      );
    }

    case "S09_03": {
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.08 + eased * 0.14} focusX={1040} focusY={590}>
              <SimpleRoomSet mode="bedroom" mood="winter_dawn">
                <RaselRig
                  x={1080}
                  y={855}
                  scale={1.36}
                  facing="right"
                  expression="guilty"
                  blink={isBlinkingAtFrame(globalFrame, 19)}
                  breathOffset={getBreathOffset(globalFrame, 4, 1.2)}
                />
              </SimpleRoomSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S09_04": {
      const runaSpk = isSpeakerActive(activeDlg, "runa");
      const maSpk = isSpeakerActive(activeDlg, "ma");
      const maX = interpolate(localFrame, [dur * 0.65, dur], [1345, 960], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const maWalking = localFrame >= dur * 0.65;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.24 - eased * 0.12} focusX={1240 - eased * 180} focusY={635}>
              <CourtyardTwoHouses mood="winter_dawn" frame={globalFrame} kamalDoorOpen={false} raselDoorOpen={true} calendarCrossedUntil={30}>
                <RunaRig
                  x={1535}
                  y={768}
                  scale={1.02}
                  facing="left"
                  expression="angry"
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, runaSpk)}
                  armPose="pointing"
                />
                {!maWalking && <DentedTinPlate x={1230} y={856} scale={0.78} />}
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
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, maSpk)}
                />
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
          {renderBubble(
            {
              runa: { x: 1320, y: 205, tail: "bottom-right" },
              ma: { x: 780, y: 215, tail: "bottom-left" },
            },
            [
              { x: 1410, y: 460, w: 220, h: 320 },
              { x: 1200, y: 500, w: 200, h: 320 },
            ]
          )}
        </AbsoluteFill>
      );
    }

    case "S09_05": {
      const bhabiSpk = isSpeakerActive(activeDlg, "boro_bhabi");
      const maSpk = isSpeakerActive(activeDlg, "ma");
      const slamFrame = getLineLocalFrame(shot, 124, 0.3, 0.82);
      const shutterCloseProgress = easeInOutCubic(
        interpolate(localFrame, [Math.max(0, slamFrame - 12), slamFrame], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      );
      const shutterOpen = shutterCloseProgress < 0.92;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + eased * 0.12} focusX={960} focusY={590}>
              <KamalDoorWindowSet frame={globalFrame} shutterOpen={shutterOpen} shutterCloseProgress={shutterCloseProgress}>
                {shutterOpen && (
                  <BoroBhabiRig
                    x={1425}
                    y={690}
                    scale={1.2}
                    facing="left"
                    expression={bhabiSpk ? "angry" : "stern"}
                    mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, bhabiSpk)}
                    showContactShadow={false}
                  />
                )}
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
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, maSpk)}
                />
              </KamalDoorWindowSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
          {renderBubble(
            {
              ma: { x: 540, y: 210, tail: "bottom-left" },
              boro_bhabi: { x: 1360, y: 205, tail: "bottom-right" },
            },
            [
              { x: 520, y: 460, w: 240, h: 380 },
              { x: 1260, y: 310, w: 330, h: 280 },
            ]
          )}
        </AbsoluteFill>
      );
    }

    case "S09_06": {
      const maSpk = isSpeakerActive(activeDlg, "ma");
      const raselSpk = isSpeakerActive(activeDlg, "rasel");
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.2 + eased * 0.16} focusX={990} focusY={635}>
              <CourtyardTwoHouses mood="winter_dawn" frame={globalFrame} kamalDoorOpen={false} raselDoorOpen={true} calendarCrossedUntil={30}>
                <MaRig
                  x={920}
                  y={848}
                  scale={1.14}
                  facing="right"
                  age="elderly"
                  posture="standing"
                  holdingBundle={true}
                  bundleFuller={true}
                  coldTint={true}
                  expression="pleading"
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, maSpk)}
                />
                <RaselRig
                  x={1085}
                  y={846}
                  scale={1.16}
                  facing="left"
                  expression="guilty"
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, raselSpk)}
                />
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
          {renderBubble(
            {
              ma: { x: 680, y: 210, tail: "bottom-left" },
              rasel: { x: 1260, y: 210, tail: "bottom-right" },
            },
            [
              { x: 820, y: 500, w: 360, h: 340 },
            ]
          )}
        </AbsoluteFill>
      );
    }

    case "S09_07": {
      const runaSpk = isSpeakerActive(activeDlg, "runa");
      const raselSpk = isSpeakerActive(activeDlg, "rasel");
      const maSpk = isSpeakerActive(activeDlg, "ma");
      const walkOffStart = getLineLocalFrame(shot, 132, 0.0, 0.56);
      const raselX = interpolate(localFrame, [0, walkOffStart, dur], [1110, 1110, 2060], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const raselWalking = localFrame >= walkOffStart;
      const raselWalkPhase = raselWalking ? ((raselX - 1110) / 48) * Math.PI : 0;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.12 + eased * 0.08} focusX={1060} focusY={635}>
              <CourtyardTwoHouses mood="winter_dawn" frame={globalFrame} kamalDoorOpen={false} raselDoorOpen={true} calendarCrossedUntil={30}>
                <RunaRig
                  x={1525}
                  y={768}
                  scale={1.02}
                  facing="left"
                  expression="angry"
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, runaSpk)}
                  armPose={runaSpk ? "pointing" : "neutral"}
                />
                <MaRig
                  x={920}
                  y={852}
                  scale={1.12}
                  facing="right"
                  age="elderly"
                  posture="standing"
                  holdingStick={true}
                  holdingBundle={true}
                  bundleFuller={true}
                  coldTint={true}
                  expression="pleading"
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, maSpk)}
                />
                {raselX < 2040 && (
                  <RaselRig
                    x={raselX}
                    y={848}
                    scale={1.14}
                    facing={raselWalking ? "right" : "left"}
                    walkPhase={raselWalkPhase}
                    expression="guilty"
                    mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, raselSpk)}
                  />
                )}
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
          {renderBubble(
            {
              runa: { x: 1380, y: 205, tail: "bottom-right" },
              rasel: { x: 1120, y: 215, tail: "bottom-center" },
              ma: { x: 640, y: 215, tail: "bottom-left" },
            },
            [
              { x: 820, y: 500, w: 340, h: 340 },
              { x: 1410, y: 460, w: 220, h: 320 },
            ]
          )}
        </AbsoluteFill>
      );
    }

    default:
      return null;
  }
};
