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
import {
  FingerCountingCalendarInsert,
  MoneyFoldIntoJarInsert,
  OfficeDeskHollowSet,
  SecretTakaSlipInsert,
} from "../environments/CinemaInserts";
import { MaRig } from "../characters/MaRig";
import { BoroBhabiRig, NatiRig, RaselRig, RunaRig } from "../characters/FamilyRigs";
import { SupportingAdultRig } from "../characters/SupportingRigs";
import {
  PortraitCameraStyle,
  PortraitCharacter,
  PortraitCloseUp,
  PortraitCloseUpProps,
  PortraitLocation,
  PortraitMood,
  TwoShotConversation,
} from "../characters/PortraitCloseUp";
import { DentedTinPlate } from "../props/HeroProps";
import { DialogueBubble } from "../bubbles/DialogueBubble";
import {
  easeInOutCubic,
  getBreathOffset,
  getLineLocalFrame,
  getMouthShapeAtFrame,
  getShotStickyDialogue,
  isBlinkingAtFrame,
  isSpeakerActive,
} from "../timeline/lipsync";
import type { FullSceneProps } from "./Seq01_03";

/**
 * Sequences 07 - 09 (S07_01 through S09_07 — v5 Rebuilt:
 * Anti-strobe sticky dialogue, 100% true location backdrops (cloth_shop, courtyard, verandah, dining),
 * Two-Shot conversations for S07_02, S08_01, S08_02, S09_06, S09_07,
 * Consistent NatiRig striped toddler jersey, FingerCountingCalendarInsert in S08_02!)
 */
export const renderSeq07To09 = ({ shot, lipsync, dialogueBubblesEnabled }: FullSceneProps): React.ReactNode | null => {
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
          handheld={0.35}
        />
        {activeDlg && (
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
        )}
      </AbsoluteFill>
    );
  };

  switch (shot.shot_id) {
    case "S07_01": {
      // Ma folding 20/50 taka notes into rusty Horlicks jar -> Ma tender secret smile CU!
      if (progress >= 0.68) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="ma_elderly" mood="day_muted" location="verandah" frame={globalFrame} facing="left" expression="tender" cameraStyle="slow_push" handheld={0.22} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.04 + progress * 0.12} focusX={960} focusY={580} frame={globalFrame} handheld={0.18}>
              <MoneyFoldIntoJarInsert progress={Math.min(1, progress / 0.68)} />
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S07_02": {
      // RURAL CLOTH SHOP — FIXED location="cloth_shop" (ZERO verandah teleport!) + Two-Shot bargaining with Shopkeeper!
      const maFramed = isSpeakerActive(framedDlg, "ma");
      const shopFramed = isSpeakerActive(framedDlg, "shopkeeper");
      if ((maFramed || shopFramed) && framedDlg) {
        const maMouth = getMouthShapeAtFrame(lipsync, globalFrame, isSpeakerActive(activeDlg, "ma"));
        const shopMouth = getMouthShapeAtFrame(lipsync, globalFrame, isSpeakerActive(activeDlg, "shopkeeper"));
        return (
          <AbsoluteFill>
            <TwoShotConversation
              leftCharacter="ma_elderly"
              rightCharacter="shopkeeper"
              leftExpression="tender"
              rightExpression="neutral"
              leftMouthShape={maMouth}
              rightMouthShape={shopMouth}
              leftPropHint="sweater"
              activeSide={maFramed ? "left" : "right"}
              location="cloth_shop"
              mood="memory_warm"
              frame={globalFrame}
              handheld={0.28}
            />
            {activeDlg && (
              <DialogueBubble
                text={activeDlg.text}
                x={isSpeakerActive(activeDlg, "ma") ? 740 : 1180}
                y={175}
                maxWidth={510}
                tail={isSpeakerActive(activeDlg, "ma") ? "bottom-left" : "bottom-right"}
                localFrame={globalFrame - activeDlg.startFrame}
                durationFrames={activeDlg.endFrame - activeDlg.startFrame}
                avoidRects={[
                  { x: 320, y: 310, w: 380, h: 420 },
                  { x: 1180, y: 310, w: 380, h: 420 },
                ]}
                enabled={dialogueBubblesEnabled}
              />
            )}
          </AbsoluteFill>
        );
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
            <CameraRig zoom={1.06 + eased * 0.12} focusX={960} focusY={555} frame={globalFrame} handheld={0.25}>
              <BazaarStallSet
                mode="cloth"
                mood="memory_warm"
                frame={globalFrame}
                showHangingSweater={true}
                foregroundChildren={
                  <MaRig
                    x={maX}
                    y={1035}
                    scale={1.52}
                    facing={walking ? "left" : "right"}
                    age="elderly"
                    posture={walking ? "walking" : "standing"}
                    walkPhase={walking ? ((760 - maX) / 42) * Math.PI : 0}
                    holdingStick={true}
                    expression={walking ? "sad" : "tender"}
                  />
                }
              >
                <SupportingAdultRig x={1235} y={875} scale={1.34} facing="left" role="shopkeeper" expression="neutral" />
              </BazaarStallSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S07_03": {
      if (isSpeakerActive(framedDlg, "runa")) {
        return renderPortraitSpeakerCut("runa", {
          mood: "day_muted",
          location: "verandah",
          facing: "right",
          expression: "stern",
          otsForeground: "ma",
          cameraStyle: "dutch_tense",
        });
      }
      if (progress >= 0.65) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="ma_elderly" mood="day_muted" location="verandah" frame={globalFrame} facing="left" expression="tender" propHint="bundle" cameraStyle="slow_push" handheld={0.25} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + eased * 0.14} focusX={1040} focusY={590} frame={globalFrame} handheld={0.25}>
              <VerandahSet mood="day_muted" frame={globalFrame} calendarCrossedUntil={27} calendarMonth="ডিসেম্বর • পৌষ" bundleFuller={true} showBundleOnFloor={false}>
                <RunaRig x={835} y={855} scale={1.56} facing="right" expression="stern" armPose="neutral" frame={globalFrame} />
                <MaRig x={1335} y={810} scale={1.54} facing="left" age="elderly" posture="sitting" seatStyle="bench" holdingBundle={true} bundleFuller={true} expression="tender" frame={globalFrame} showContactShadow={false} />
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S08_01": {
      // TWO-SHOT for 4yo toddler Nati & Ma on verandah + consistent NatiRig pointing at wall calendar!
      const natiFramed = isSpeakerActive(framedDlg, "nati");
      const maFramed = isSpeakerActive(framedDlg, "ma");
      if ((natiFramed || maFramed) && framedDlg) {
        const natiMouth = getMouthShapeAtFrame(lipsync, globalFrame, isSpeakerActive(activeDlg, "nati"));
        const maMouth = getMouthShapeAtFrame(lipsync, globalFrame, isSpeakerActive(activeDlg, "ma"));
        return (
          <AbsoluteFill>
            <TwoShotConversation
              leftCharacter="nati"
              rightCharacter="ma_elderly"
              leftExpression="neutral"
              rightExpression="tender"
              leftMouthShape={natiMouth}
              rightMouthShape={maMouth}
              activeSide={natiFramed ? "left" : "right"}
              location="verandah"
              mood="day_muted"
              frame={globalFrame}
              handheld={0.26}
            />
            {activeDlg && (
              <DialogueBubble
                text={activeDlg.text}
                x={isSpeakerActive(activeDlg, "nati") ? 740 : 1180}
                y={175}
                maxWidth={510}
                tail={isSpeakerActive(activeDlg, "nati") ? "bottom-left" : "bottom-right"}
                localFrame={globalFrame - activeDlg.startFrame}
                durationFrames={activeDlg.endFrame - activeDlg.startFrame}
                avoidRects={[
                  { x: 320, y: 360, w: 360, h: 400 },
                  { x: 1180, y: 310, w: 380, h: 420 },
                ]}
                enabled={dialogueBubblesEnabled}
              />
            )}
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.08 + eased * 0.12} focusX={960} focusY={560} frame={globalFrame} handheld={0.25}>
              <VerandahSet mood="day_muted" frame={globalFrame} calendarCrossedUntil={30} calendarMonth="ডিসেম্বর • পৌষ" bundleFuller={true} showBundleOnFloor={true}>
                {/* Consistent 4yo NatiRig orange-striped jersey pointing up at calendar! */}
                <NatiRig x={885} y={855} scale={1.24} facing="left" pointingUp={true} expression="neutral" frame={globalFrame} />
                <MaRig x={1335} y={810} scale={1.54} facing="left" age="elderly" posture="sitting" seatStyle="bench" expression="tender" frame={globalFrame} showContactShadow={false} />
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S08_02": {
      // NEW BESPOKE VISUAL (L100–L104): FingerCountingCalendarInsert when Ma counts 15 + 15 = 30 vs 31st day!
      const natiFramed = isSpeakerActive(framedDlg, "nati");
      const maFramed = isSpeakerActive(framedDlg, "ma");
      if (progress >= 0.2 && progress < 0.42 && !natiFramed && !maFramed) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + ((progress - 0.2) / 0.22) * 0.1} focusX={960} focusY={540} frame={globalFrame} handheld={0.18}>
                <FingerCountingCalendarInsert progress={(progress - 0.2) / 0.22} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.065} />
            </svg>
          </AbsoluteFill>
        );
      }
      if ((natiFramed || maFramed) && framedDlg) {
        const natiMouth = getMouthShapeAtFrame(lipsync, globalFrame, isSpeakerActive(activeDlg, "nati"));
        const maMouth = getMouthShapeAtFrame(lipsync, globalFrame, isSpeakerActive(activeDlg, "ma"));
        return (
          <AbsoluteFill>
            <TwoShotConversation
              leftCharacter="nati"
              rightCharacter="ma_elderly"
              leftExpression="sad"
              rightExpression="tender"
              leftMouthShape={natiMouth}
              rightMouthShape={maMouth}
              rightTears={true}
              activeSide={natiFramed ? "left" : "right"}
              location="verandah"
              mood="day_muted"
              frame={globalFrame}
              handheld={0.28}
            />
            {activeDlg && (
              <DialogueBubble
                text={activeDlg.text}
                x={isSpeakerActive(activeDlg, "nati") ? 740 : 1180}
                y={175}
                maxWidth={510}
                tail={isSpeakerActive(activeDlg, "nati") ? "bottom-left" : "bottom-right"}
                localFrame={globalFrame - activeDlg.startFrame}
                durationFrames={activeDlg.endFrame - activeDlg.startFrame}
                avoidRects={[
                  { x: 320, y: 360, w: 360, h: 400 },
                  { x: 1180, y: 310, w: 380, h: 420 },
                ]}
                enabled={dialogueBubblesEnabled}
              />
            )}
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.16 + eased * 0.14} focusX={1120} focusY={610} frame={globalFrame} handheld={0.25}>
              <VerandahSet mood="day_muted" frame={globalFrame} calendarCrossedUntil={30} calendarMonth="ডিসেম্বর • পৌষ" bundleFuller={true} showBundleOnFloor={true}>
                <NatiRig x={1015} y={855} scale={1.24} facing="right" expression="sad" frame={globalFrame} />
                <MaRig x={1335} y={810} scale={1.56} facing="left" age="elderly" posture="sitting" seatStyle="bench" expression="tender" frame={globalFrame} showContactShadow={false} />
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S08_03": {
      if (isSpeakerActive(framedDlg, "runa")) {
        return renderPortraitSpeakerCut("runa", {
          mood: "day_muted",
          location: "verandah",
          facing: "right",
          expression: "angry",
          otsForeground: "ma",
          propHint: "hand_gesture_angry",
          cameraStyle: "dutch_tense",
        });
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
              <VerandahSet mood="day_muted" frame={globalFrame} calendarCrossedUntil={30} calendarMonth="ডিসেম্বর • পৌষ" bundleFuller={true} showBundleOnFloor={true}>
                <RaselRig x={420} y={855} scale={1.48} facing="right" expression="guilty" frame={globalFrame} />
                <RunaRig x={runaX} y={855} scale={1.54} facing={moving ? "left" : "right"} expression="angry" walkPhase={moving ? ((880 - runaX) / 40) * Math.PI : 0} frame={globalFrame} />
                <NatiRig x={boyX} y={855} scale={1.22} facing={moving ? "left" : "right"} expression="sad" frame={globalFrame} />
                <MaRig x={1345} y={810} scale={1.54} facing="left" age="elderly" posture="sitting" seatStyle="bench" expression="sad" frame={globalFrame} showContactShadow={false} />
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S08_04": {
      // V6 2-CUT SYNC (L110-L111): Dynamic Push-In on December/Poush 31st Calendar -> Cold ominous Two-House Courtyard dusk!
      if (progress >= 0.48) {
        const p2 = easeInOutCubic((progress - 0.48) / 0.52);
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.06 + p2 * 0.14} focusX={890 + p2 * 140} focusY={575} frame={globalFrame} handheld={0.34}>
                <CourtyardTwoHouses mood="winter_night" frame={globalFrame} kamalLightOn={true} raselLightOn={true} kamalDoorOpen={false} raselDoorOpen={false} calendarCrossedUntil={30} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.075} />
            </svg>
          </AbsoluteFill>
        );
      }
      const p1 = easeInOutCubic(progress / 0.48);
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + p1 * 0.28} focusX={960 + p1 * 28} focusY={575 + p1 * 48} frame={globalFrame} handheld={0.32}>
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
            <CameraRig zoom={1.08} focusX={890 + eased * 140} focusY={580} frame={globalFrame} handheld={0.42}>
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
      if (isSpeakerActive(framedDlg, "runa")) {
        return renderPortraitSpeakerCut("runa", {
          mood: "winter_night",
          location: "verandah",
          facing: "right",
          expression: "stern",
          otsForeground: "ma",
          propHint: "pen",
          cameraStyle: "dutch_tense",
        });
      }
      if (isSpeakerActive(framedDlg, "ma")) {
        return renderPortraitSpeakerCut("ma_elderly", {
          mood: "winter_night",
          location: "verandah",
          facing: "left",
          expression: "sad",
          coldBreath: true,
          cameraStyle: "slow_push",
        });
      }
      const isDrawing = localFrame < getLineLocalFrame(shot, 114, 0.0, 0.35);
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.08 + eased * 0.14} focusX={1020} focusY={575} frame={globalFrame} handheld={0.28}>
              <VerandahSet mood="winter_night" frame={globalFrame} calendarCrossedUntil={30} calendarMonth="ডিসেম্বর • পৌষ" bundleFuller={true} showBundleOnFloor={true}>
                <RunaRig x={892} y={855} scale={1.6} facing={isDrawing ? "left" : "right"} expression="stern" armPose={isDrawing ? "holding_pen" : "neutral"} frame={globalFrame} />
                <MaRig x={1345} y={810} scale={1.56} facing="left" age="elderly" posture="sitting" seatStyle="bench" expression="sad" coldTint={true} frame={globalFrame} showContactShadow={false} />
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S09_03": {
      // FIXED location="dining" (dim interior bedroom, NOT verandah!)
      if (progress >= 0.56) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="rasel" mood="winter_dawn" location="dining" frame={globalFrame} facing="right" expression="guilty" cameraStyle="slow_push" handheld={0.28} />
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
      // FIXED location="courtyard" on Runa & Ma CUs (ZERO verandah teleport!)
      if (isSpeakerActive(framedDlg, "runa")) {
        return renderPortraitSpeakerCut("runa", {
          mood: "winter_dawn",
          location: "courtyard",
          facing: "left",
          expression: "angry",
          otsForeground: "ma",
          coldBreath: true,
          propHint: "hand_gesture_angry",
          cameraStyle: "dutch_tense",
        });
      }
      if (isSpeakerActive(framedDlg, "ma")) {
        return renderPortraitSpeakerCut("ma_elderly", {
          mood: "winter_dawn",
          location: "courtyard",
          facing: "right",
          expression: "pleading",
          coldBreath: true,
          tears: true,
          propHint: "bundle",
          cameraStyle: "handheld_raw",
        });
      }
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
      // FIXED location="courtyard" on Ma & Boro Bhabi CUs + Dutch tension + slam jolt!
      if (isSpeakerActive(framedDlg, "ma")) {
        return renderPortraitSpeakerCut("ma_elderly", {
          mood: "winter_dawn",
          location: "courtyard",
          facing: "right",
          expression: "pleading",
          coldBreath: true,
          tears: true,
          propHint: "bundle",
          cameraStyle: "handheld_raw",
        });
      }
      if (isSpeakerActive(framedDlg, "boro_bhabi")) {
        return renderPortraitSpeakerCut("boro_bhabi", {
          mood: "winter_dawn",
          location: "courtyard",
          facing: "left",
          expression: "angry",
          otsForeground: "ma",
          propHint: "hand_gesture_angry",
          cameraStyle: "dutch_tense",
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
                  armAction={progress < 0.22 ? "knocking" : "default"}
                  holdingStick={progress >= 0.22}
                  holdingBundle={true}
                  bundleFuller={true}
                  coldTint={true}
                  expression={shutterOpen ? "pleading" : "sad"}
                  frame={globalFrame}
                />
              </KamalDoorWindowSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S09_06": {
      // TWO-SHOT CONVERSATION (Ma pleading in fog & guilty Rasel in courtyard!) — ZERO verandah teleport!
      const maFramed = isSpeakerActive(framedDlg, "ma");
      const raselFramed = isSpeakerActive(framedDlg, "rasel");
      if ((maFramed || raselFramed) && framedDlg) {
        const maMouth = getMouthShapeAtFrame(lipsync, globalFrame, isSpeakerActive(activeDlg, "ma"));
        const raselMouth = getMouthShapeAtFrame(lipsync, globalFrame, isSpeakerActive(activeDlg, "rasel"));
        return (
          <AbsoluteFill>
            <TwoShotConversation
              leftCharacter="ma_elderly"
              rightCharacter="rasel"
              leftExpression="pleading"
              rightExpression="guilty"
              leftMouthShape={maMouth}
              rightMouthShape={raselMouth}
              leftTears={true}
              leftPropHint="bundle"
              coldBreath={true}
              activeSide={maFramed ? "left" : "right"}
              location="courtyard"
              mood="winter_dawn"
              frame={globalFrame}
              handheld={0.36}
            />
            {activeDlg && (
              <DialogueBubble
                text={activeDlg.text}
                x={isSpeakerActive(activeDlg, "ma") ? 740 : 1180}
                y={175}
                maxWidth={510}
                tail={isSpeakerActive(activeDlg, "ma") ? "bottom-left" : "bottom-right"}
                localFrame={globalFrame - activeDlg.startFrame}
                durationFrames={activeDlg.endFrame - activeDlg.startFrame}
                avoidRects={[
                  { x: 320, y: 310, w: 380, h: 420 },
                  { x: 1180, y: 310, w: 380, h: 420 },
                ]}
                enabled={dialogueBubblesEnabled}
              />
            )}
          </AbsoluteFill>
        );
      }
      // L125-L127: Ma stands before Rasel in cold fog holding his hand (NO 20-taka slip yet — that's L130 in S09_07!)
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.2 + eased * 0.16} focusX={990} focusY={635} frame={globalFrame} handheld={0.35}>
              <CourtyardTwoHouses mood="winter_dawn" frame={globalFrame} kamalDoorOpen={false} raselDoorOpen={true} calendarCrossedUntil={30}>
                <MaRig x={920} y={848} scale={1.14} facing="right" age="elderly" posture="standing" holdingBundle={true} bundleFuller={true} coldTint={true} expression="pleading" frame={globalFrame} />
                <RaselRig x={1085} y={846} scale={1.16} facing="left" expression="guilty" frame={globalFrame} />
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S09_07": {
      // EXACT BEAT SYNC (L128-L135): Runa shouts -> L130 20-taka slip macro -> Rasel walks off -> Ma's final call -> OfficeDeskHollowSet!
      if (isSpeakerActive(framedDlg, "runa")) {
        return renderPortraitSpeakerCut("runa", {
          mood: "winter_dawn",
          location: "courtyard",
          facing: "left",
          expression: "angry",
          otsForeground: "rasel",
          coldBreath: true,
          propHint: "hand_gesture_angry",
          cameraStyle: "dutch_tense",
        });
      }
      if (isSpeakerActive(framedDlg, "rasel")) {
        return renderPortraitSpeakerCut("rasel", {
          mood: "winter_dawn",
          location: "courtyard",
          facing: "left",
          expression: "guilty",
          otsForeground: "ma",
          coldBreath: true,
        });
      }
      if (isSpeakerActive(framedDlg, "ma")) {
        return renderPortraitSpeakerCut("ma_elderly", {
          mood: "winter_dawn",
          location: "courtyard",
          facing: "right",
          expression: "pleading",
          coldBreath: true,
          tears: true,
          propHint: "bundle",
          cameraStyle: "handheld_raw",
        });
      }
      // L129-L130 (p=0.23..0.35): Rasel pulls hand away & presses a 20-taka note into Ma's cold palm!
      const takaStart = getLineLocalFrame(shot, 129, 0.25, 0.24);
      const takaEnd = getLineLocalFrame(shot, 130, 0.95, 0.35);
      if (localFrame >= takaStart && localFrame < takaEnd) {
        const subP = (localFrame - takaStart) / Math.max(1, takaEnd - takaStart);
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + subP * 0.12} focusX={960} focusY={545} frame={globalFrame} handheld={0.28}>
                <SecretTakaSlipInsert progress={subP} isWinterFog={true} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.07} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress >= 0.71) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + ((progress - 0.71) / 0.29) * 0.14} focusX={960} focusY={540} frame={globalFrame} handheld={0.22}>
                <OfficeDeskHollowSet frame={globalFrame}>
                  <rect x={855} y={475} width={210} height={245} rx={18} fill="#4E3826" stroke="#1E140C" strokeWidth="3.5" />
                  <RaselRig x={960} y={960} scale={2.15} facing="left" posture="seated_chair" armPose="head_bowed" expression="guilty" frame={globalFrame} />
                </OfficeDeskHollowSet>
              </CameraRig>
              <PaperGrainOverlay opacity={0.065} />
            </svg>
          </AbsoluteFill>
        );
      }
      const walkOffStart = getLineLocalFrame(shot, 132, 0.0, 0.51);
      const raselX = interpolate(localFrame, [0, walkOffStart, dur * 0.71], [1110, 1110, 2060], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const raselWalking = localFrame >= walkOffStart;
      const raselWalkPhase = raselWalking ? ((raselX - 1110) / 48) * Math.PI : 0;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.12 + eased * 0.08} focusX={1060} focusY={635} frame={globalFrame} handheld={0.35}>
              <CourtyardTwoHouses mood="winter_dawn" frame={globalFrame} kamalDoorOpen={false} raselDoorOpen={true} calendarCrossedUntil={30}>
                <RunaRig x={1525} y={768} scale={1.02} facing="left" expression="angry" armPose="neutral" frame={globalFrame} />
                <MaRig x={920} y={852} scale={1.12} facing="right" age="elderly" posture="standing" holdingStick={true} holdingBundle={true} bundleFuller={true} coldTint={true} expression="pleading" frame={globalFrame} />
                {raselX < 2040 && (
                  <RaselRig x={raselX} y={848} scale={1.14} facing={raselWalking ? "right" : "left"} walkPhase={raselWalkPhase} expression="guilty" frame={globalFrame} />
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
