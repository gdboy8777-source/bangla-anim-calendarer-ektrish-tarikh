import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { SharedTextureDefs, PaperGrainOverlay } from "../styles/textures";
import { CameraRig } from "../camera/CameraRig";
import { CourtyardTwoHouses } from "../environments/CourtyardTwoHouses";
import { DhekighorSet } from "../environments/DhekighorSet";
import { OldHutSet } from "../environments/OldHutSet";
import {
  BazaarStallSet,
  RegistryOfficeSet,
  SimpleRoomSet,
  WallCalendarCloseUpSet,
} from "../environments/AdditionalSets";
import { MaRig } from "../characters/MaRig";
import { KamalRig, RaselRig } from "../characters/FamilyRigs";
import { ChildBoyRig, SupportingAdultRig } from "../characters/SupportingRigs";
import { PortraitCloseUp } from "../characters/PortraitCloseUp";
import { ClothBundle } from "../props/HeroProps";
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
import type { LipsyncData, ShotRecord } from "../timeline/types";

export type FullSceneProps = {
  shot: ShotRecord;
  lipsync?: LipsyncData;
  dialogueBubblesEnabled: boolean;
};

const renderActiveBubble = (
  shot: ShotRecord,
  globalFrame: number,
  dialogueBubblesEnabled: boolean,
  speakerPos: Record<string, { x: number; y: number; tail: "bottom-left" | "bottom-right" | "bottom-center" }>,
  avoidRects: ScreenRect[]
) => {
  const dlg = getActiveDialogue(shot.dialogue, globalFrame);
  if (!dlg) return null;
  const role = canonicalSpeakerRole(dlg.speaker);
  const pos = speakerPos[dlg.speaker] ?? speakerPos[role] ?? { x: 960, y: 210, tail: "bottom-center" as const };
  return (
    <DialogueBubble
      text={dlg.text}
      x={pos.x}
      y={pos.y}
      maxWidth={510}
      tail={pos.tail}
      localFrame={globalFrame - dlg.startFrame}
      durationFrames={dlg.endFrame - dlg.startFrame}
      avoidRects={avoidRects}
      enabled={dialogueBubblesEnabled}
    />
  );
};

/**
 * Sequences 01 - 03 (S01_01 through S03_06 — 17 shots, upgraded to ~55 multi-angle cinematic cuts!)
 */
export const renderSeq01To03 = ({ shot, lipsync, dialogueBubblesEnabled }: FullSceneProps): React.ReactNode | null => {
  const localFrame = useCurrentFrame();
  const globalFrame = shot.startFrame + localFrame;
  const dur = Math.max(1, shot.endFrame - shot.startFrame);
  const progress = localFrame / dur;
  const eased = easeInOutCubic(progress);
  const activeDlg = getActiveDialogue(shot.dialogue, globalFrame);

  switch (shot.shot_id) {
    case "S01_01": {
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.0 + eased * 0.24} focusX={960 + eased * 45} focusY={555 + eased * 95} frame={globalFrame} handheld={0.22}>
              <WallCalendarCloseUpSet mood="winter_night" frame={globalFrame} crossedUntil={30} highlightDay31={true} />
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S01_02": {
      // 3-CUT PROLOGUE: Wide Misty Courtyard -> Intimate Cold-Breath CU of Ma looking left -> CU looking right!
      if (progress >= 0.42 && progress < 0.72) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="ma_elderly"
              mood="winter_night"
              frame={globalFrame}
              facing="left"
              expression="sad"
              coldBreath={true}
              propHint="bundle"
              handheld={0.35}
            />
          </AbsoluteFill>
        );
      }
      if (progress >= 0.72) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="ma_elderly"
              mood="winter_night"
              frame={globalFrame}
              facing="right"
              expression="weary"
              coldBreath={true}
              tears={true}
              propHint="bundle"
              handheld={0.35}
            />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.0 + eased * 0.14} focusX={960} focusY={585} frame={globalFrame} handheld={0.25}>
              <CourtyardTwoHouses
                mood="winter_night"
                frame={globalFrame}
                kamalLightOn={true}
                raselLightOn={true}
                kamalDoorOpen={false}
                raselDoorOpen={false}
                calendarCrossedUntil={30}
              >
                <MaRig
                  x={960}
                  y={855}
                  scale={0.96}
                  facing="left"
                  age="elderly"
                  posture="standing"
                  expression="sad"
                  blink={isBlinkingAtFrame(globalFrame, 13)}
                  breathOffset={getBreathOffset(globalFrame, 4, 1.1)}
                  holdingBundle={true}
                  bundleFuller={true}
                  coldTint={true}
                />
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S01_03": {
      // 2-CUT: Shivering Portrait CU -> Slow Pull-Back showing lone Ma between two locked brick houses!
      if (progress < 0.45) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="ma_elderly"
              mood="winter_night"
              frame={globalFrame}
              facing="left"
              expression="weary"
              coldBreath={true}
              propHint="bundle"
              handheld={0.4}
            />
          </AbsoluteFill>
        );
      }
      const p2 = easeInOutCubic((progress - 0.45) / 0.55);
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.34 - p2 * 0.24} focusX={960} focusY={680} frame={globalFrame} handheld={0.3}>
              <CourtyardTwoHouses mood="winter_night" frame={globalFrame} kamalDoorOpen={false} raselDoorOpen={false} calendarCrossedUntil={30}>
                <MaRig
                  x={960}
                  y={855}
                  scale={1.06}
                  facing="right"
                  age="elderly"
                  posture="standing"
                  expression="weary"
                  blink={isBlinkingAtFrame(globalFrame, 21)}
                  breathOffset={getBreathOffset(globalFrame, 6, 1.3)}
                  holdingBundle={true}
                  bundleFuller={true}
                  coldTint={true}
                />
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.075} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S01_04": {
      // 2-CUT: Dhekighor cold moonlight wide push-in -> tight close framing on Ma beside dead mud chula
      const isClose = progress >= 0.56;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig
              zoom={isClose ? 1.44 + (progress - 0.56) * 0.2 : 1.04 + progress * 0.2}
              focusX={isClose ? 885 : 930}
              focusY={isClose ? 780 : 720}
              frame={globalFrame}
              handheld={0.25}
            >
              <DhekighorSet mood="winter_night" frame={globalFrame} showTorchBeam={false}>
                <MaRig
                  x={890}
                  y={845}
                  scale={1.58}
                  facing="right"
                  age="elderly"
                  posture="curled"
                  expression="still_dead"
                  blink={false}
                  breathOffset={0}
                  holdingBundle={true}
                  bundleFuller={true}
                  coldTint={true}
                />
              </DhekighorSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.075} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S01_05": {
      const cutToRasel = getLineLocalFrame(shot, 10, 0.0, 0.72);
      if (localFrame >= cutToRasel) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="rasel_present"
              mood="winter_night"
              frame={globalFrame}
              facing="left"
              expression="guilty"
              tears={true}
              coldBreath={true}
              handheld={0.35}
            />
          </AbsoluteFill>
        );
      }
      const p1 = easeInOutCubic(localFrame / Math.max(1, cutToRasel));
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.34 + p1 * 0.28} focusX={935} focusY={785} frame={globalFrame} handheld={0.25}>
              <DhekighorSet mood="winter_night" frame={globalFrame} showTorchBeam={false}>
                <MaRig
                  x={890}
                  y={845}
                  scale={1.68}
                  facing="right"
                  age="elderly"
                  posture="curled"
                  expression="still_dead"
                  blink={false}
                  breathOffset={0}
                  holdingBundle={true}
                  bundleFuller={true}
                  coldTint={true}
                />
                {/* Blue wool sweater glint peeking through clutched bundle */}
                <path d="M978 785 L1004 776 L1008 796 L982 802 Z" fill="#2B5C8F" fillOpacity="0.92" />
              </DhekighorSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.075} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S02_01": {
      // 2-CUT: Golden Nostalgic Rural Homestead Wide -> Intimate Portrait CU of Rasel remembering!
      if (progress >= 0.62) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="rasel_present"
              mood="memory_warm"
              frame={globalFrame}
              facing="right"
              expression="sad"
              handheld={0.28}
            />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.12 - eased * 0.1} focusX={920} focusY={580} frame={globalFrame} handheld={0.25}>
              <OldHutSet variant="exterior" mood="memory_warm" frame={globalFrame}>
                <RaselRig
                  x={520}
                  y={860}
                  scale={1.08}
                  facing="right"
                  age="present"
                  wearingBlueSweater={true}
                  expression="sad"
                  blink={isBlinkingAtFrame(globalFrame, 25)}
                  breathOffset={getBreathOffset(globalFrame, 5, 1.0)}
                />
              </OldHutSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S02_02": {
      // 3-CUT: Bereavement Interior Wide -> Portrait CU of grieving Young Widow Ma -> Quiet Wide Two-Shot!
      if (progress >= 0.36 && progress < 0.7) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="ma_young"
              mood="day_muted"
              frame={globalFrame}
              facing="left"
              expression="sad"
              tears={true}
              handheld={0.28}
            />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.05 + eased * 0.12} focusX={940 + eased * 45} focusY={650} frame={globalFrame} handheld={0.2}>
              <OldHutSet variant="interior" mood="day_muted" frame={globalFrame} showKupiLamp={false}>
                <path d="M180 790 Q360 725 560 795 L570 845 L170 845 Z" fill="#E6E3DC" stroke="#4D4A45" strokeWidth="2.5" opacity={0.85} />
                <MaRig
                  x={1010}
                  y={845}
                  scale={1.32}
                  facing="left"
                  age="young_widow"
                  posture="sitting"
                  expression="sad"
                  blink={isBlinkingAtFrame(globalFrame, 11)}
                  breathOffset={getBreathOffset(globalFrame, 3, 1.1)}
                />
                <ChildBoyRig x={875} y={845} scale={1.15} facing="right" posture="sitting" shirtColor="#8A998E" expression="sad" />
                <ChildBoyRig x={1125} y={845} scale={1.32} facing="left" posture="sitting" shirtColor="#7D8FA3" expression="sad" />
              </OldHutSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S02_03": {
      if (progress >= 0.56) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="ma_young"
              mood="memory_warm"
              frame={globalFrame}
              facing="right"
              expression="tender"
              handheld={0.28}
            />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.16 - eased * 0.14} focusX={960} focusY={620} frame={globalFrame} handheld={0.25}>
              <OldHutSet variant="exterior" mood="memory_warm" frame={globalFrame}>
                <MaRig x={890} y={845} scale={1.04} facing="right" age="young_widow" posture="standing" expression="tender" />
                <ChildBoyRig x={1010} y={850} scale={0.96} facing="left" shirtColor="#8A998E" expression="neutral" />
                <ChildBoyRig x={1100} y={848} scale={1.12} facing="left" shirtColor="#7D8FA3" expression="neutral" />
              </OldHutSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S02_04": {
      // FIXED DHEKI PEDALING + 3-CUT MONTAGE!
      // Authentic bamboo grab-rail crossbar + burlap paddy sack + golden paddy mound + Ma gripping rail with armAction="pedaling_dheki"!
      if (progress >= 0.42 && progress < 0.72) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="ma_young"
              mood="winter_dawn"
              frame={globalFrame}
              facing="left"
              expression="weary"
              coldBreath={true}
              handheld={0.58}
            />
          </AbsoluteFill>
        );
      }
      const pedalCycle = Math.sin(localFrame * 0.16);
      const isTightPounder = progress >= 0.72;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig
              zoom={isTightPounder ? 1.38 : 1.06 + eased * 0.12}
              focusX={isTightPounder ? 1050 : 1090}
              focusY={isTightPounder ? 695 : 645}
              frame={globalFrame}
              handheld={0.45}
            >
              <DhekighorSet
                mood="winter_dawn"
                frame={globalFrame}
                showTorchBeam={false}
                dhekiTiltDeg={pedalCycle * 9}
                showHuskingProps={true}
              >
                <MaRig
                  x={1635}
                  y={808 + pedalCycle * 11}
                  scale={1.26}
                  facing="left"
                  age="young_widow"
                  posture="standing"
                  armAction="pedaling_dheki"
                  walkPhase={localFrame * 0.16}
                  expression="weary"
                  blink={isBlinkingAtFrame(globalFrame, 19)}
                  breathOffset={getBreathOffset(globalFrame, 2, 1.5)}
                />
              </DhekighorSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S02_05": {
      if (progress >= 0.52) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="ma_young"
              mood="memory_warm"
              frame={globalFrame}
              facing="right"
              expression="tender"
              handheld={0.25}
            />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.15 + eased * 0.14} focusX={940 + eased * 90} focusY={680} frame={globalFrame} handheld={0.22}>
              <OldHutSet variant="interior" mood="memory_warm" frame={globalFrame} showKupiLamp={true}>
                <MaRig
                  x={870}
                  y={848}
                  scale={1.45}
                  facing="right"
                  age="young_widow"
                  posture="sitting"
                  expression="weary"
                  blink={isBlinkingAtFrame(globalFrame, 27)}
                  breathOffset={getBreathOffset(globalFrame, 6, 1.2)}
                />
                <ellipse cx={1280} cy={835} rx={165} ry={44} fill="#8A6E58" stroke="#282019" strokeWidth="2.5" />
                <circle cx={1160} cy={820} r={22} fill="#C69878" stroke="#282019" strokeWidth="2" />
                <circle cx={1230} cy={812} r={25} fill="#C29474" stroke="#282019" strokeWidth="2" />
              </OldHutSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S02_06": {
      const maSpeaking = isSpeakerActive(activeDlg, "ma");
      const boySpeaking = isSpeakerActive(activeDlg, "rasel") || isSpeakerActive(activeDlg, "kamal");
      const maMouth = getMouthShapeAtFrame(lipsync, globalFrame, maSpeaking);
      const boyMouth = getMouthShapeAtFrame(lipsync, globalFrame, boySpeaking);

      // ACTIVE SPEAKER OTS PORTRAIT CUTS!
      if (maSpeaking && activeDlg) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="ma_young"
              mood="memory_warm"
              frame={globalFrame}
              facing="right"
              expression="tender"
              mouthShape={maMouth}
              handheld={0.28}
            />
            <DialogueBubble
              text={activeDlg.text}
              x={1180}
              y={190}
              maxWidth={520}
              tail="bottom-left"
              localFrame={globalFrame - activeDlg.startFrame}
              durationFrames={activeDlg.endFrame - activeDlg.startFrame}
              avoidRects={[{ x: 640, y: 260, w: 480, h: 520 }]}
              enabled={dialogueBubblesEnabled}
            />
          </AbsoluteFill>
        );
      }
      if (boySpeaking && activeDlg) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="child_boy"
              mood="memory_warm"
              frame={globalFrame}
              facing="left"
              expression="tender"
              mouthShape={boyMouth}
              otsForeground="ma"
              handheld={0.28}
            />
            <DialogueBubble
              text={activeDlg.text}
              x={740}
              y={190}
              maxWidth={510}
              tail="bottom-right"
              localFrame={globalFrame - activeDlg.startFrame}
              durationFrames={activeDlg.endFrame - activeDlg.startFrame}
              avoidRects={[{ x: 740, y: 260, w: 480, h: 520 }]}
              enabled={dialogueBubblesEnabled}
            />
          </AbsoluteFill>
        );
      }

      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.12 + eased * 0.12} focusX={980} focusY={670} frame={globalFrame} handheld={0.22}>
              <OldHutSet variant="interior" mood="memory_warm" frame={globalFrame} showKupiLamp={true}>
                <MaRig
                  x={840}
                  y={855}
                  scale={1.42}
                  facing="right"
                  age="young_widow"
                  posture="sitting"
                  armAction="holding_mug"
                  actionLift={0.35 + Math.sin(localFrame * 0.04) * 0.25}
                  expression="tender"
                  mouthShape={maMouth}
                  blink={isBlinkingAtFrame(globalFrame, 17)}
                />
                <ChildBoyRig x={1135} y={855} scale={1.2} facing="left" posture="sitting" shirtColor="#8A998E" expression="neutral" />
                <ChildBoyRig x={1285} y={855} scale={1.34} facing="left" posture="sitting" shirtColor="#7D8FA3" expression="neutral" />
              </OldHutSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S03_01": {
      if (progress >= 0.56) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="ma_mid"
              mood="memory_warm"
              frame={globalFrame}
              facing="right"
              expression="tender"
              handheld={0.25}
            />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.25 + eased * 0.22} focusX={960} focusY={690} frame={globalFrame} handheld={0.22}>
              <OldHutSet variant="interior" mood="memory_warm" frame={globalFrame} showKupiLamp={false}>
                <MaRig x={960} y={855} scale={1.48} facing="right" age="mid_age" posture="sitting" expression="tender" />
                <ellipse cx={1045} cy={795} rx={48} ry={22} fill="#DCD3C1" stroke="#3A342B" strokeWidth="2.5" />
                <circle cx={1035} cy={792} r={9} fill="none" stroke="#C7A24B" strokeWidth="3.5" />
                <circle cx={1056} cy={796} r={11} fill="none" stroke="#C5C9CC" strokeWidth="3" />
              </OldHutSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S03_02": {
      if (progress >= 0.58) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="kamal" mood="memory_warm" frame={globalFrame} facing="left" expression="neutral" handheld={0.25} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.04 + eased * 0.14} focusX={960} focusY={610} frame={globalFrame} handheld={0.25}>
              <BazaarStallSet mode="grocery" mood="memory_warm" frame={globalFrame}>
                <KamalRig x={1120} y={830} scale={1.16} facing="left" age="adult" expression="neutral" />
                <MaRig x={740} y={845} scale={1.14} facing="right" age="mid_age" posture="standing" expression="tender" />
              </BazaarStallSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S03_03": {
      if (progress >= 0.58) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="rasel" mood="memory_warm" frame={globalFrame} facing="left" expression="neutral" handheld={0.25} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + eased * 0.12} focusX={920 - eased * 60} focusY={600} frame={globalFrame} handheld={0.22}>
              <SimpleRoomSet mode="mess" mood="memory_warm" frame={globalFrame}>
                <RaselRig x={790} y={845} scale={1.24} facing="left" age="adult" expression="neutral" />
                <ClothBundle x={560} y={705} scale={0.72} />
              </SimpleRoomSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S03_04": {
      if (progress >= 0.62) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="ma_mid" mood="day_muted" frame={globalFrame} facing="right" expression="tender" handheld={0.25} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.0 + eased * 0.08} focusX={960} focusY={580} frame={globalFrame} handheld={0.2}>
              <CourtyardTwoHouses mood="day_muted" frame={globalFrame} kamalDoorOpen={true} raselDoorOpen={true} calendarCrossedUntil={0}>
                <KamalRig x={460} y={785} scale={0.98} facing="right" expression="neutral" />
                <RaselRig x={1440} y={785} scale={0.98} facing="left" expression="neutral" />
                <MaRig x={960} y={845} scale={1.02} facing="right" age="mid_age" posture="standing" expression="tender" />
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S03_05": {
      if (progress >= 0.72) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="ma_elderly" mood="day_muted" frame={globalFrame} facing="right" expression="sad" handheld={0.28} />
          </AbsoluteFill>
        );
      }
      const kamalX = interpolate(localFrame, [0, dur * 0.65], [460, 145], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const raselX = interpolate(localFrame, [0, dur * 0.65], [1460, 1785], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const kamalWalk = localFrame < dur * 0.65 ? ((460 - kamalX) / 44) * Math.PI : 0;
      const raselWalk = localFrame < dur * 0.65 ? ((raselX - 1460) / 44) * Math.PI : 0;
      const doorsOpen = localFrame < dur * 0.68;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <defs>
              <clipPath id="s0305CourtyardClip">
                <rect x={125} y={0} width={1670} height={1080} />
              </clipPath>
            </defs>
            <CameraRig zoom={1.02 + eased * 0.14} focusX={960} focusY={610} frame={globalFrame} handheld={0.25}>
              <CourtyardTwoHouses mood="day_muted" frame={globalFrame} kamalDoorOpen={doorsOpen} raselDoorOpen={doorsOpen} calendarCrossedUntil={0}>
                <g clipPath="url(#s0305CourtyardClip)">
                  {kamalX > 150 && <KamalRig x={kamalX} y={775} scale={0.98} facing="left" walkPhase={kamalWalk} expression="neutral" />}
                  {raselX < 1775 && <RaselRig x={raselX} y={775} scale={0.98} facing="right" walkPhase={raselWalk} expression="neutral" />}
                </g>
                <MaRig x={960} y={850} scale={1.04} facing="right" age="elderly" posture="standing" expression="sad" />
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S03_06": {
      // FIXED 3/4 PERSPECTIVE DESK + SHADED THUMB-STAMPING ARM + 3-CUT SEQUENCE!
      const stampFrame = getLineLocalFrame(shot, 30, 0.35, 0.52);
      const maSpeaking = isSpeakerActive(activeDlg, "ma");
      const clerkSpeaking = isSpeakerActive(activeDlg, "clerk");
      const maMouth = getMouthShapeAtFrame(lipsync, globalFrame, maSpeaking);
      const clerkMouth = getMouthShapeAtFrame(lipsync, globalFrame, clerkSpeaking);

      // CUT 2A: Intimate Portrait Close-Up when elderly Ma speaks softly ("আমি তো লেখাপড়া জানি না।")!
      if (maSpeaking && activeDlg) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="ma_elderly"
              mood="day_muted"
              frame={globalFrame}
              facing="right"
              expression="tender"
              mouthShape={maMouth}
              handheld={0.28}
            />
            <DialogueBubble
              text={activeDlg.text}
              x={1180}
              y={185}
              maxWidth={510}
              tail="bottom-left"
              localFrame={globalFrame - activeDlg.startFrame}
              durationFrames={activeDlg.endFrame - activeDlg.startFrame}
              avoidRects={[{ x: 640, y: 260, w: 480, h: 520 }]}
              enabled={dialogueBubblesEnabled}
            />
          </AbsoluteFill>
        );
      }

      // CUT 2B: OTS Portrait Close-Up when Registry Clerk speaks!
      if (clerkSpeaking && activeDlg) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="clerk"
              mood="day_muted"
              frame={globalFrame}
              facing="left"
              expression="stern"
              mouthShape={clerkMouth}
              otsForeground="ma"
              propHint="paper"
              handheld={0.28}
            />
            <DialogueBubble
              text={activeDlg.text}
              x={740}
              y={185}
              maxWidth={510}
              tail="bottom-right"
              localFrame={globalFrame - activeDlg.startFrame}
              durationFrames={activeDlg.endFrame - activeDlg.startFrame}
              avoidRects={[{ x: 740, y: 260, w: 480, h: 520 }]}
              enabled={dialogueBubblesEnabled}
            />
          </AbsoluteFill>
        );
      }

      // CUT 3: Final poignant Portrait CU on elderly Ma's trusting face after giving away her land!
      if (localFrame >= stampFrame + 55) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="ma_elderly"
              mood="day_muted"
              frame={globalFrame}
              facing="right"
              expression="weary"
              handheld={0.25}
            />
          </AbsoluteFill>
        );
      }

      const stampReach = interpolate(localFrame, [Math.max(0, stampFrame - 24), stampFrame, stampFrame + 16], [0, 1, 0.3], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const isStampingTight = localFrame >= stampFrame - 20 && localFrame <= stampFrame + 35;

      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig
              zoom={isStampingTight ? 1.38 : 1.04 + eased * 0.14}
              focusX={isStampingTight ? 970 : 960}
              focusY={isStampingTight ? 670 : 615}
              frame={globalFrame}
              handheld={0.25}
            >
              <RegistryOfficeSet mood="day_muted" frame={globalFrame} thumbStamped={localFrame >= stampFrame}>
                <SupportingAdultRig x={1240} y={740} scale={1.16} facing="left" role="clerk" expression="stern" mouthShape={clerkMouth} />
                <KamalRig x={540} y={748} scale={1.12} facing="right" expression="stern" />
                <RaselRig x={1485} y={752} scale={1.12} facing="left" expression="guilty" />
                <MaRig
                  x={920}
                  y={760}
                  scale={1.18}
                  facing="right"
                  age="elderly"
                  posture="standing"
                  armAction={stampReach > 0.05 ? "stamping_thumb" : "default"}
                  actionLift={stampReach}
                  expression={localFrame >= stampFrame ? "weary" : "tender"}
                  blink={isBlinkingAtFrame(globalFrame, 23)}
                />
              </RegistryOfficeSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
          {renderActiveBubble(
            shot,
            globalFrame,
            dialogueBubblesEnabled,
            { clerk: { x: 1180, y: 210, tail: "bottom-right" } },
            [{ x: 600, y: 380, w: 300, h: 300 }]
          )}
        </AbsoluteFill>
      );
    }

    default:
      return null;
  }
};
