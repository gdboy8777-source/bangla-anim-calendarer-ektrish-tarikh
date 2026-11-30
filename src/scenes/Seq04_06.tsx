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
  SecretTakaSlipInsert,
  WristGrabAndFishPlateInsert,
} from "../environments/CinemaInserts";
import { MaRig } from "../characters/MaRig";
import { BoroBhabiRig, KamalRig, NatiRig, RaselRig, RunaRig } from "../characters/FamilyRigs";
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
import { ShotS04_03, ShotS04_04, ShotS04_05 } from "./PilotScenes";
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
 * Sequences 04 - 06 (S04_01 through S06_05 — v5 Rebuilt:
 * Anti-strobe sticky dialogue, Two-Shot conversations, 100% true location backdrops,
 * Shrabon monsoon rain in S05_01, NatiRig consistency, anchal sniff in S06_02, SecretTakaSlipInsert in S06_04!)
 */
export const renderSeq04To06 = (props: FullSceneProps): React.ReactNode | null => {
  const { shot, lipsync, dialogueBubblesEnabled } = props;
  const localFrame = useCurrentFrame();
  const globalFrame = shot.startFrame + localFrame;
  const dur = Math.max(1, shot.endFrame - shot.startFrame);
  const progress = localFrame / dur;
  const eased = easeInOutCubic(progress);

  // Anti-strobe sticky dialogue state (ZERO leading/trailing flash-cuts between sentences!)
  const sticky = getShotStickyDialogue(shot, globalFrame);
  const activeDlg = sticky.activeDlg;
  const framedDlg = sticky.framedDlg;

  if (shot.shot_id === "S04_03") return <ShotS04_03 {...props} />;
  if (shot.shot_id === "S04_04") return <ShotS04_04 {...props} />;
  if (shot.shot_id === "S04_05") return <ShotS04_05 {...props} />;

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
      bubbleX?: number;
      tail?: "bottom-left" | "bottom-right" | "bottom-center";
    }
  ) => {
    if (!framedDlg) return null;
    const isSpeakingNow = Boolean(activeDlg && activeDlg === framedDlg);
    const mouth = getMouthShapeAtFrame(lipsync, globalFrame, isSpeakingNow);
    const bx = opts.bubbleX ?? (opts.facing === "right" ? 1180 : 740);
    const tail = opts.tail ?? (opts.facing === "right" ? "bottom-left" : "bottom-right");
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
    case "S04_01": {
      if (isSpeakerActive(framedDlg, "boro_bhabi")) {
        return renderPortraitSpeakerCut("boro_bhabi", {
          mood: "day_muted",
          location: "verandah",
          facing: "right",
          expression: "angry",
          otsForeground: "ma",
          propHint: "hand_gesture_angry",
          cameraStyle: "dutch_tense",
        });
      }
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
      // V8 EXACT WORD-LOCKED SYNC FOR S04_01:
      // 0.00..0.50: Boro Bhabi (L036) & Runa (L037) complaining on verandah
      // 0.50..0.686 (L038): Wide verandah showing Ma exiled to bamboo chouki!
      // 0.686..1.00 (L039): FourPossessionsMontage highlighting EACH of Ma's 4 possessions on its EXACT spoken Bengali word:
      //   0.686..0.750 = all 4 intro ("মার সম্পত্তি তখন চারটা জিনিস")
      //   0.750..0.829 = 0: Dented Tin Plate ("টিনের থালা")
      //   0.829..0.876 = 1: Aluminum Mug ("অ্যালুমিনিয়ামের মগ")
      //   0.876..0.945 = 2: Rusty Horlicks Jar ("হরলিকসের কৌটা")
      //   0.945..1.000 = 3: Cloth Bundle ("কাপড়ের পুটলি")
      if (progress >= 0.686) {
        const subP = Math.min(1, (progress - 0.686) / 0.314);
        const activeIdx =
          progress < 0.750
            ? -1
            : progress < 0.829
              ? 0
              : progress < 0.876
                ? 1
                : progress < 0.945
                  ? 2
                  : 3;
        const panX =
          activeIdx < 0
            ? 960
            : activeIdx === 0
              ? 680
              : activeIdx === 1
                ? 860
                : activeIdx === 2
                  ? 1060
                  : 1240;
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={activeIdx < 0 ? 1.04 : 1.12} focusX={panX} focusY={640} frame={globalFrame} handheld={0.18}>
                <FourPossessionsMontage progress={subP} activeIndex={activeIdx} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.065} />
            </svg>
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06} focusX={920 + eased * 130} focusY={575} frame={globalFrame} handheld={0.26}>
              <VerandahSet mood="day_muted" frame={globalFrame} calendarCrossedUntil={0} calendarMonth="জুলাই • শ্রাবণ" showBundleOnFloor={true}>
                <BoroBhabiRig x={520} y={855} scale={1.52} facing="right" expression="stern" armPose="folded" frame={globalFrame} />
                <RunaRig x={885} y={855} scale={1.55} facing="right" expression="stern" armPose="neutral" frame={globalFrame} />
                <MaRig
                  x={1345}
                  y={810}
                  scale={1.52}
                  facing="left"
                  age="elderly"
                  posture="sitting"
                  seatStyle="bench"
                  expression="sad"
                  frame={globalFrame}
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
      // TWO-SHOT CONVERSATION (Kamal & Rasel in COURTYARD dividing Ma into 15-day shifts!) — ZERO single-head ping-pong!
      const kamalFramed = isSpeakerActive(framedDlg, "kamal");
      const raselFramed = isSpeakerActive(framedDlg, "rasel");
      if ((kamalFramed || raselFramed) && framedDlg) {
        const kamalMouth = getMouthShapeAtFrame(lipsync, globalFrame, isSpeakerActive(activeDlg, "kamal"));
        const raselMouth = getMouthShapeAtFrame(lipsync, globalFrame, isSpeakerActive(activeDlg, "rasel"));
        return (
          <AbsoluteFill>
            <TwoShotConversation
              leftCharacter="kamal"
              rightCharacter="rasel"
              leftExpression="stern"
              rightExpression="guilty"
              leftMouthShape={kamalMouth}
              rightMouthShape={raselMouth}
              leftPropHint={kamalFramed ? "hand_gesture_angry" : "none"}
              activeSide={kamalFramed ? "left" : "right"}
              location="courtyard"
              mood="day_muted"
              frame={globalFrame}
              handheld={0.32}
            />
            {activeDlg && (
              <DialogueBubble
                text={activeDlg.text}
                x={isSpeakerActive(activeDlg, "kamal") ? 740 : 1180}
                y={175}
                maxWidth={520}
                tail={isSpeakerActive(activeDlg, "kamal") ? "bottom-left" : "bottom-right"}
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
      if (progress >= 0.24 && progress < 0.36) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="boro_bhabi" mood="day_muted" location="courtyard" frame={globalFrame} facing="right" expression="stern" cameraStyle="pan_across" handheld={0.26} />
          </AbsoluteFill>
        );
      }
      if (progress >= 0.48 && progress < 0.6) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="runa" mood="day_muted" location="courtyard" frame={globalFrame} facing="left" expression="stern" cameraStyle="slow_push" handheld={0.26} />
          </AbsoluteFill>
        );
      }
      if (progress >= 0.7) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="ma_elderly" mood="day_muted" location="verandah" frame={globalFrame} facing="left" expression="weeping" tears={true} propHint="hand_wipe_tear" cameraStyle="slow_push" handheld={0.3} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.12 + eased * 0.1} focusX={960} focusY={620} frame={globalFrame} handheld={0.25}>
              <CourtyardTwoHouses mood="day_muted" frame={globalFrame} kamalDoorOpen={true} raselDoorOpen={true} calendarCrossedUntil={0}>
                <KamalRig x={785} y={835} scale={1.15} facing="right" expression="stern" blink={isBlinkingAtFrame(globalFrame, 17)} breathOffset={getBreathOffset(globalFrame, 4, 1.1)} />
                <RaselRig x={1135} y={835} scale={1.15} facing="left" expression="guilty" blink={isBlinkingAtFrame(globalFrame, 29)} breathOffset={getBreathOffset(globalFrame, 8, 1.1)} />
                <MaRig x={1418} y={782} scale={1.04} facing="right" age="elderly" posture="standing" armAction="clinging_pillar" expression="weeping" blink={isBlinkingAtFrame(globalFrame, 13)} breathOffset={getBreathOffset(globalFrame, 12, 1.2)} />
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S05_01": {
      // SHRABON MONSOON BUSTLING FISH MARKET (L057 — rain streaks + monsoon overcast sky + market location CU!)
      if (progress >= 0.68) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="rasel" mood="monsoon_grey" location="market" frame={globalFrame} facing="right" expression="neutral" cameraStyle="pan_across" handheld={0.34} />
          </AbsoluteFill>
        );
      }
      const isFishMacro = progress >= 0.36 && progress < 0.68;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig
              zoom={isFishMacro ? 1.62 : 1.06}
              focusX={isFishMacro ? 945 : 900 + eased * 120}
              focusY={isFishMacro ? 810 : 610}
              frame={globalFrame}
              handheld={0.38}
            >
              <g>
                <BazaarStallSet mode="fish" mood="day_muted" frame={globalFrame}>
                  <SupportingAdultRig x={1180} y={815} scale={1.16} facing="left" role="shopkeeper" expression="neutral" breathOffset={getBreathOffset(globalFrame, 3, 1.0)} />
                  <RaselRig x={680} y={830} scale={1.18} facing="right" expression="neutral" breathOffset={getBreathOffset(globalFrame, 9, 1.0)} />
                </BazaarStallSet>
                {/* Shrabon Monsoon diagonal rain streaks & grey wet atmosphere! */}
                <rect x={0} y={0} width={1920} height={1080} fill="#364652" fillOpacity={0.18} pointerEvents="none" />
                <g stroke="#CFDCE4" strokeOpacity={0.38} strokeWidth="2.2" pointerEvents="none">
                  {Array.from({ length: 42 }).map((_, i) => {
                    const rx = ((i * 197 + globalFrame * 28) % 2100) - 90;
                    const ry = ((i * 131 + globalFrame * 46) % 1200) - 80;
                    return <line key={i} x1={rx} y1={ry} x2={rx - 22} y2={ry + 68} />;
                  })}
                </g>
              </g>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S05_02": {
      if (isSpeakerActive(framedDlg, "ma")) {
        return renderPortraitSpeakerCut("ma_elderly", {
          mood: "winter_night",
          location: "dining",
          facing: "right",
          expression: "pleading",
          propHint: "din_bars",
          coldBreath: true,
          cameraStyle: "slow_push",
        });
      }
      if (isSpeakerActive(framedDlg, "runa")) {
        return renderPortraitSpeakerCut("runa", {
          mood: "dining_warm",
          location: "dining",
          facing: "left",
          expression: "angry",
          otsForeground: "rasel",
          propHint: "hand_gesture_angry",
          cameraStyle: "dutch_tense",
        });
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + eased * 0.12} focusX={900 + eased * 80} focusY={575} frame={globalFrame} handheld={0.28}>
              <DiningWindowSet view="split" frame={globalFrame} showSteam={true}>
                <MaRig x={480} y={845} scale={1.25} facing="right" age="elderly" posture="standing" expression="pleading" frame={globalFrame} />
                <RaselRig x={1110} y={850} scale={1.26} facing="right" posture="seated_chair" expression="guilty" frame={globalFrame} />
                <RunaRig x={1525} y={850} scale={1.26} facing="left" posture="seated" expression="stern" armPose="neutral" frame={globalFrame} />
              </DiningWindowSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S05_03": {
      // V8 EXACT WORD-LOCKED SYNC FOR S05_03:
      // 0.00..0.24 (L061): Rasel reaching for fish piece -> Runa grabbing his wrist right on "হাতটা ধইরা ফালাইলো" (0.15..0.20)!
      // 0.24..0.56 (L062): Runa angry portrait cut ("মাছ গুনে চার টুকরা...")!
      // 0.56..0.90 (L063): Fish head bones & thin broth dumped onto Ma's tin plate!
      // 0.90..1.00: Heartbroken Ma behind window bars CU reaction!
      if (isSpeakerActive(framedDlg, "runa")) {
        return renderPortraitSpeakerCut("runa", {
          mood: "dining_warm",
          location: "dining",
          facing: "left",
          expression: "angry",
          otsForeground: "rasel",
          propHint: "hand_gesture_angry",
          cameraStyle: "dutch_tense",
        });
      }
      if (progress < 0.24) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + (progress / 0.24) * 0.1} focusX={960} focusY={540} frame={globalFrame} handheld={0.26}>
                <WristGrabAndFishPlateInsert mode="wrist_grab" progress={Math.min(1, progress / 0.21)} frame={globalFrame} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.07} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress >= 0.56 && progress < 0.90) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + ((progress - 0.56) / 0.34) * 0.1} focusX={960} focusY={580} frame={globalFrame} handheld={0.24}>
                <WristGrabAndFishPlateInsert mode="fish_bones" progress={(progress - 0.56) / 0.34} frame={globalFrame} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.07} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress >= 0.90) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="ma_elderly"
              mood="winter_night"
              location="dining"
              propHint="din_bars"
              frame={globalFrame}
              facing="right"
              expression="sad"
              coldBreath={true}
              cameraStyle="slow_pull"
              handheld={0.3}
            />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.16 + eased * 0.14} focusX={1120} focusY={610} frame={globalFrame} handheld={0.28}>
              <DiningWindowSet view="split" frame={globalFrame} showSteam={true}>
                <MaRig x={485} y={845} scale={1.25} facing="right" age="elderly" posture="standing" expression="sad" frame={globalFrame} />
                <RaselRig x={1125} y={850} scale={1.28} facing="right" posture="seated_chair" expression="guilty" frame={globalFrame} />
                <RunaRig x={1450} y={850} scale={1.28} facing="left" posture="seated" expression="angry" armPose="pointing" frame={globalFrame} />
              </DiningWindowSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S05_04": {
      // Toothless elderly Ma ("ফোকলা দাঁতে হাসি") automatically rendered with toothless=true!
      if (isSpeakerActive(framedDlg, "ma")) {
        return renderPortraitSpeakerCut("ma_elderly", {
          mood: "winter_night",
          location: "verandah",
          facing: "left",
          expression: "tender",
          otsForeground: "rasel",
          coldBreath: true,
          cameraStyle: "slow_push",
        });
      }
      if (progress >= 0.18 && progress < 0.52) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + ((progress - 0.18) / 0.34) * 0.1} focusX={960} focusY={580} frame={globalFrame} handheld={0.22}>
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
            <PortraitCloseUp
              character="rasel"
              mood="winter_night"
              location="verandah"
              frame={globalFrame}
              facing="right"
              expression="guilty"
              tears={true}
              coldBreath={true}
              cameraStyle="slow_push"
              handheld={0.32}
            />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.16 + eased * 0.14} focusX={1140} focusY={590} frame={globalFrame} handheld={0.28}>
              <VerandahSet mood="winter_night" frame={globalFrame} calendarCrossedUntil={18} calendarMonth="জুলাই • শ্রাবণ" showBundleOnFloor={true}>
                <MaRig
                  x={1320}
                  y={810}
                  scale={1.58}
                  facing="left"
                  age="elderly"
                  posture="sitting"
                  seatStyle="bench"
                  armAction="holding_plate"
                  expression="tender"
                  frame={globalFrame}
                  showContactShadow={false}
                />
                <DentedTinPlate x={1145} y={848} scale={0.95} withFishHead={true} />
                <RaselRig x={580} y={855} scale={1.48} facing="right" expression="guilty" frame={globalFrame} />
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S05_05": {
      // Rasel choking on rice & reaching for water glass inside dining room!
      if (progress >= 0.42) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="rasel"
              mood="dining_warm"
              location="dining"
              frame={globalFrame}
              facing="left"
              expression="guilty"
              tears={true}
              propHint="rice_glass"
              cameraStyle="slow_push"
              handheld={0.32}
            />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.24 + eased * 0.14} focusX={1040} focusY={590} frame={globalFrame} handheld={0.28}>
              <DiningWindowSet view="inside_dining" frame={globalFrame} showSteam={false}>
                <RaselRig x={960} y={850} scale={1.38} facing="left" posture="seated_chair" expression="guilty" blink={isBlinkingAtFrame(globalFrame, 19)} breathOffset={getBreathOffset(globalFrame, 6, 1.2)} />
              </DiningWindowSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S06_01": {
      // TWO-SHOT for Ma & 4yo toddler Nati (consistent NatiRig striped jersey everywhere!) + Dutch CU when angry Runa interrupts!
      const maFramed = isSpeakerActive(framedDlg, "ma");
      const natiFramed = isSpeakerActive(framedDlg, "nati");
      if ((maFramed || natiFramed) && framedDlg) {
        const maMouth = getMouthShapeAtFrame(lipsync, globalFrame, isSpeakerActive(activeDlg, "ma"));
        const natiMouth = getMouthShapeAtFrame(lipsync, globalFrame, isSpeakerActive(activeDlg, "nati"));
        return (
          <AbsoluteFill>
            <TwoShotConversation
              leftCharacter="nati"
              rightCharacter="ma_elderly"
              leftExpression="tender"
              rightExpression="tender"
              leftMouthShape={natiMouth}
              rightMouthShape={maMouth}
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
      if (progress >= 0.15 && progress < 0.36) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + ((progress - 0.15) / 0.21) * 0.1} focusX={960} focusY={540} frame={globalFrame} handheld={0.18}>
                <BatashaAnchalInsert progress={(progress - 0.15) / 0.21} />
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
              <VerandahSet mood="day_muted" frame={globalFrame} calendarCrossedUntil={21} calendarMonth="নভেম্বর • অগ্রহায়ণ" showBundleOnFloor={true}>
                <RunaRig x={runaX} y={855} scale={1.55} facing="right" expression="angry" walkPhase={runaWalk} armPose={localFrame >= pullStart ? "pointing" : "neutral"} />
                {/* FIXED (#13): Consistent 4yo NatiRig orange-striped jersey matching Close-Up 100%! */}
                <NatiRig
                  x={boyX}
                  y={855}
                  scale={1.22}
                  facing={localFrame < pullStart ? "right" : "left"}
                  expression={localFrame < pullStart ? "tender" : "sad"}
                  blink={isBlinkingAtFrame(globalFrame, 17)}
                  breathOffset={getBreathOffset(globalFrame, 6, 1.0)}
                />
                <MaRig
                  x={1335}
                  y={810}
                  scale={1.54}
                  facing="left"
                  age="elderly"
                  posture="sitting"
                  seatStyle="bench"
                  armAction={localFrame < pullStart ? "offering_sweet" : "default"}
                  actionLift={0.55 + Math.sin(localFrame * 0.08) * 0.25}
                  expression={localFrame < pullStart ? "tender" : "sad"}
                  frame={globalFrame}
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
      // L073–L074: Ma quietly lifting sari anchal to nose to smell herself (`anchal_sniff`!) -> Scrubbing at tubewell -> Tearful CU!
      if (progress < 0.34) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="ma_elderly"
              mood="day_muted"
              location="courtyard"
              frame={globalFrame}
              facing="left"
              expression="sad"
              propHint="anchal_sniff"
              cameraStyle="slow_push"
              handheld={0.28}
            />
          </AbsoluteFill>
        );
      }
      if (progress >= 0.68) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="ma_elderly"
              mood="day_muted"
              location="courtyard"
              frame={globalFrame}
              facing="right"
              expression="weeping"
              tears={true}
              propHint="hand_wipe_tear"
              cameraStyle="slow_pull"
              handheld={0.3}
            />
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
      if (isSpeakerActive(framedDlg, "runa")) {
        return renderPortraitSpeakerCut("runa", {
          mood: "day_muted",
          location: "courtyard",
          facing: "left",
          expression: "angry",
          otsForeground: "rasel",
          propHint: "hand_gesture_angry",
          cameraStyle: "dutch_tense",
        });
      }
      if (isSpeakerActive(framedDlg, "kamal")) {
        return renderPortraitSpeakerCut("kamal", {
          mood: "day_muted",
          location: "courtyard",
          facing: "right",
          expression: "angry",
          otsForeground: "rasel",
          propHint: "hand_gesture_angry",
          cameraStyle: "dutch_tense",
        });
      }
      if (progress >= 0.4 && progress < 0.66) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="rasel"
              mood="day_muted"
              location="courtyard"
              frame={globalFrame}
              facing="left"
              expression="guilty"
              propHint="inhaler"
              cameraStyle="slow_push"
              handheld={0.28}
            />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.12} focusX={900 + eased * 120} focusY={620} frame={globalFrame} handheld={0.3}>
              <CourtyardTwoHouses mood="day_muted" frame={globalFrame} kamalDoorOpen={true} raselDoorOpen={true} calendarCrossedUntil={22}>
                <KamalRig x={520} y={820} scale={1.1} facing="right" expression="angry" breathOffset={getBreathOffset(globalFrame, 4, 1.2)} />
                <RaselRig x={960} y={835} scale={1.12} facing={localFrame < dur * 0.55 ? "right" : "left"} expression="guilty" breathOffset={getBreathOffset(globalFrame, 9, 1.0)} />
                <RunaRig x={1365} y={820} scale={1.1} facing="left" expression="angry" armPose="pointing" breathOffset={getBreathOffset(globalFrame, 15, 1.1)} />
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S06_04": {
      // V8 EXACT WORD-LOCKED SYNC FOR S06_04:
      // 0.00..0.22 (L078): SecretTakaSlipInsert ("মার হাতে বিশ টাকা, পঞ্চাশ টাকা গুঁইজা দিতাম")!
      // 0.22..0.38 (L079): Rasel watching noticing Ma doesn't buy medicine!
      // 0.38..0.78 (L080): Night verandah Ma seated on bench using old asthma inhaler straight to her lips!
      // 0.78..1.00 (L081): Poignant Ma portrait CU holding inhaler ("মা সেই টাকা দিয়া কী করতো")!
      const isNight = progress >= 0.38;
      if (progress < 0.22) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + (progress / 0.22) * 0.12} focusX={960} focusY={545} frame={globalFrame} handheld={0.24}>
                <SecretTakaSlipInsert progress={progress / 0.22} isWinterFog={false} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.065} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress >= 0.78) {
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
              handheld={0.55}
            />
          </AbsoluteFill>
        );
      }
      const puffLift = isNight ? 0.35 + Math.abs(Math.sin(localFrame * 0.14)) * 0.65 : 0;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.1 + eased * 0.16} focusX={1160} focusY={585} frame={globalFrame} handheld={0.32}>
              <VerandahSet mood={isNight ? "winter_night" : "day_muted"} frame={globalFrame} calendarCrossedUntil={24} calendarMonth="নভেম্বর • অগ্রহায়ণ" showBundleOnFloor={true}>
                {!isNight && <RaselRig x={920} y={855} scale={1.54} facing="right" expression="guilty" frame={globalFrame} />}
                <MaRig
                  x={1325}
                  y={810}
                  scale={1.56}
                  facing="left"
                  age="elderly"
                  posture="sitting"
                  seatStyle="bench"
                  armAction={isNight ? "holding_inhaler" : "default"}
                  actionLift={puffLift}
                  expression={isNight ? "weary" : "tender"}
                  frame={globalFrame}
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
      if (isSpeakerActive(framedDlg, "boro_bhabi")) {
        return renderPortraitSpeakerCut("boro_bhabi", {
          mood: "day_muted",
          location: "verandah",
          facing: "right",
          expression: "angry",
          otsForeground: "ma",
          propHint: "hand_gesture_angry",
          cameraStyle: "dutch_tense",
        });
      }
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
      if (isSpeakerActive(framedDlg, "rasel")) {
        return renderPortraitSpeakerCut("rasel", {
          mood: "day_muted",
          location: "verandah",
          facing: "right",
          expression: "angry",
          otsForeground: "ma",
        });
      }
      if (isSpeakerActive(framedDlg, "ma")) {
        return renderPortraitSpeakerCut("ma_elderly", {
          mood: "day_muted",
          location: "verandah",
          facing: "left",
          expression: "pleading",
          tears: true,
          propHint: "bundle",
          cameraStyle: "handheld_raw",
        });
      }
      if (progress >= 0.3 && progress < 0.44) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="ma_elderly" mood="day_muted" location="verandah" frame={globalFrame} facing="left" expression="sad" propHint="bundle" cameraStyle="slow_push" handheld={0.28} />
          </AbsoluteFill>
        );
      }
      if (progress >= 0.66 && progress < 0.8) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="rasel" mood="day_muted" location="verandah" frame={globalFrame} facing="right" expression="guilty" cameraStyle="slow_pull" handheld={0.28} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06} focusX={920 + eased * 120} focusY={590} frame={globalFrame} handheld={0.28}>
              <VerandahSet mood="day_muted" frame={globalFrame} calendarCrossedUntil={25} calendarMonth="নভেম্বর • অগ্রহায়ণ" showBundleOnFloor={false}>
                <BoroBhabiRig x={430} y={855} scale={1.5} facing="right" expression="stern" armPose="folded" frame={globalFrame} />
                <RunaRig x={725} y={855} scale={1.52} facing="right" expression="stern" armPose="neutral" frame={globalFrame} />
                <RaselRig x={985} y={855} scale={1.52} facing="right" expression="guilty" frame={globalFrame} />
                <MaRig
                  x={1355}
                  y={810}
                  scale={1.54}
                  facing="left"
                  age="elderly"
                  posture="sitting"
                  seatStyle="bench"
                  holdingBundle={true}
                  bundleFuller={false}
                  expression="sad"
                  frame={globalFrame}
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
