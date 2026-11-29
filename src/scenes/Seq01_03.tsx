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
import {
  ClaySoraRiceStarchInsert,
  CrackedHeelsOilInsert,
  HandInAshMacro,
  JewelryUnclaspMacro,
  RigidFingersSweaterMacro,
  ThumbprintDeedMacro,
} from "../environments/CinemaInserts";
import { MaRig } from "../characters/MaRig";
import { BoroBhabiRig, KamalRig, RaselRig, RunaRig } from "../characters/FamilyRigs";
import { ChildBoyRig, SupportingAdultRig } from "../characters/SupportingRigs";
import { PortraitCloseUp, TwoShotConversation } from "../characters/PortraitCloseUp";
import { ClothBundle } from "../props/HeroProps";
import { DialogueBubble, ScreenRect } from "../bubbles/DialogueBubble";
import {
  canonicalSpeakerRole,
  easeInOutCubic,
  getActiveDialogue,
  getBreathOffset,
  getLineLocalFrame,
  getMouthShapeAtFrame,
  getShotStickyDialogue,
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
  const sticky = getShotStickyDialogue(shot, globalFrame);
  const activeDlg = sticky.activeDlg;
  const framedDlg = sticky.framedDlg;

  switch (shot.shot_id) {
    case "S01_01": {
      // V7 3-CUT HIGH-EMOTION HOOK OPENING: Moonlit calendar 1..30 -> Warm contrasting memory flash of gentle Ma -> Snap push on 30/31!
      if (progress >= 0.42 && progress < 0.72) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="ma_elderly"
              mood="memory_warm"
              location="verandah"
              frame={globalFrame}
              facing="right"
              expression="tender"
              cameraStyle="slow_push"
              handheld={0.22}
            />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig
              zoom={progress >= 0.72 ? 1.24 + ((progress - 0.72) / 0.28) * 0.16 : 1.04 + progress * 0.28}
              focusX={960 + eased * 45}
              focusY={progress >= 0.72 ? 645 : 555 + eased * 65}
              frame={globalFrame}
              handheld={0.24}
            >
              <WallCalendarCloseUpSet mood="winter_night" frame={globalFrame} crossedUntil={30} highlightDay31={true} />
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S01_02": {
      // V7 3-CUT HOOK (ZERO FLIP-LEFT/FLIP-RIGHT!):
      // Cut 1 (0..36%): Kamal's warmly lit LEFT house (days 1-15) — Ma walking smoothly LEFT toward Kamal's doorway!
      if (progress < 0.36) {
        const p1 = progress / 0.36;
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.22 + p1 * 0.08} focusX={740 - p1 * 110} focusY={610} frame={globalFrame} handheld={0.28}>
                <CourtyardTwoHouses
                  mood="winter_night"
                  frame={globalFrame}
                  kamalLightOn={true}
                  raselLightOn={false}
                  kamalDoorOpen={true}
                  raselDoorOpen={false}
                  calendarCrossedUntil={15}
                >
                  <MaRig
                    x={860 - p1 * 185}
                    y={852}
                    scale={1.04}
                    facing="left"
                    age="elderly"
                    posture="walking"
                    walkPhase={localFrame * 0.16}
                    expression="weary"
                    holdingStick={true}
                    holdingBundle={true}
                    bundleFuller={false}
                    coldTint={true}
                    frame={globalFrame}
                  />
                </CourtyardTwoHouses>
              </CameraRig>
              <PaperGrainOverlay opacity={0.07} />
            </svg>
          </AbsoluteFill>
        );
      }
      // Cut 2 (36..72%): Match-cut to Rasel's warmly lit RIGHT house (days 16-30) — Ma walking smoothly RIGHT toward Rasel's steps!
      if (progress < 0.72) {
        const p2 = (progress - 0.36) / 0.36;
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.22 + p2 * 0.08} focusX={1180 + p2 * 110} focusY={610} frame={globalFrame} handheld={0.28}>
                <CourtyardTwoHouses
                  mood="winter_night"
                  frame={globalFrame}
                  kamalLightOn={false}
                  raselLightOn={true}
                  kamalDoorOpen={false}
                  raselDoorOpen={true}
                  calendarCrossedUntil={30}
                >
                  <MaRig
                    x={1060 + p2 * 185}
                    y={852}
                    scale={1.04}
                    facing="right"
                    age="elderly"
                    posture="walking"
                    walkPhase={localFrame * 0.16}
                    expression="weary"
                    holdingStick={true}
                    holdingBundle={true}
                    bundleFuller={false}
                    coldTint={true}
                    frame={globalFrame}
                  />
                </CourtyardTwoHouses>
              </CameraRig>
              <PaperGrainOverlay opacity={0.07} />
            </svg>
          </AbsoluteFill>
        );
      }
      // Cut 3 (72..100%): Cold courtroom-scale symmetry wide framing BOTH lit houses equally ("হিসাব পরিষ্কার, কোনো ঝামেলা নাই।")
      const p3 = (progress - 0.72) / 0.28;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + p3 * 0.08} focusX={960} focusY={565} frame={globalFrame} handheld={0.22}>
              <CourtyardTwoHouses
                mood="winter_night"
                frame={globalFrame}
                kamalLightOn={true}
                raselLightOn={true}
                kamalDoorOpen={false}
                raselDoorOpen={false}
                calendarCrossedUntil={30}
              />
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S01_03": {
      // V7 3-CUT HOOK: Snap push on stark red Day 31 -> BOTH house lights slam BLACK stranding Ma -> Trembling tearful CU!
      if (progress < 0.36) {
        const p1 = progress / 0.36;
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.26 + p1 * 0.32} focusX={1040} focusY={685} frame={globalFrame} handheld={0.3}>
                <WallCalendarCloseUpSet mood="winter_night" frame={globalFrame} crossedUntil={30} highlightDay31={true} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.075} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress < 0.68) {
        const p2 = (progress - 0.36) / 0.32;
        const leftStillOn = p2 < 0.22;
        const rightStillOn = p2 < 0.48;
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.14 + p2 * 0.14} focusX={960} focusY={640} frame={globalFrame} handheld={0.34}>
                <CourtyardTwoHouses
                  mood="winter_night"
                  frame={globalFrame}
                  kamalLightOn={leftStillOn}
                  raselLightOn={rightStillOn}
                  kamalDoorOpen={false}
                  raselDoorOpen={false}
                  calendarCrossedUntil={30}
                >
                  <MaRig
                    x={960}
                    y={855}
                    scale={1.08}
                    facing="right"
                    age="elderly"
                    posture="standing"
                    expression="weary"
                    blink={isBlinkingAtFrame(globalFrame, 21)}
                    breathOffset={getBreathOffset(globalFrame, 6, 1.5)}
                    holdingStick={true}
                    holdingBundle={true}
                    bundleFuller={true}
                    coldTint={true}
                    frame={globalFrame}
                  />
                </CourtyardTwoHouses>
              </CameraRig>
              <PaperGrainOverlay opacity={0.075} />
            </svg>
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <PortraitCloseUp
            character="ma_elderly"
            mood="winter_night"
            location="courtyard"
            frame={globalFrame}
            facing="right"
            expression="weary"
            tears={true}
            coldBreath={true}
            coldBlueLips={true}
            propHint="bundle"
            cameraStyle="slow_push"
            handheld={0.44}
          />
        </AbsoluteFill>
      );
    }

    case "S01_04": {
      // V7 4-CUT HIGH-TENSION REVEAL (4.4s avg — ZERO 10s static hold!):
      // (1) Sweeping fog push across dark courtyard toward dhekighor -> (2) Curled Ma in moonlit dhekighor
      // -> (3) Studio 5-fingered HandInAshMacro -> (4) Cold still close-up of Ma's pale face!
      const ashCutFrame = getLineLocalFrame(shot, 5, 0.0, 0.50);
      if (progress < 0.24) {
        const p1 = progress / 0.24;
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.08 + p1 * 0.28} focusX={960} focusY={540 - p1 * 45} frame={globalFrame} handheld={0.38}>
                <CourtyardTwoHouses mood="winter_night" frame={globalFrame} kamalLightOn={false} raselLightOn={false} kamalDoorOpen={false} raselDoorOpen={false} calendarCrossedUntil={30} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.075} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (localFrame < ashCutFrame) {
        const p2 = (localFrame - dur * 0.24) / Math.max(1, ashCutFrame - dur * 0.24);
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.16 + p2 * 0.26} focusX={885} focusY={775} frame={globalFrame} handheld={0.28}>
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
      if (progress < 0.78) {
        const ashP = (localFrame - ashCutFrame) / Math.max(1, dur * 0.78 - ashCutFrame);
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + ashP * 0.16} focusX={980 - ashP * 55} focusY={595} frame={globalFrame} handheld={0.2}>
                <HandInAshMacro frame={globalFrame} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.075} />
            </svg>
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <PortraitCloseUp
            character="ma_elderly"
            mood="winter_night"
            location="dhekighor"
            frame={globalFrame}
            facing="left"
            expression="still_half_open"
            coldBlueLips={true}
            cameraStyle="slow_push"
            handheld={0.18}
          />
        </AbsoluteFill>
      );
    }

    case "S01_05": {
      // V7 5-CUT DEVASTATING HOOK CLIMAX (4.6s avg per cut!):
      // (1) Tight tilt onto clutched bundle -> (2) Studio 5-fingered RigidFingersSweaterMacro -> (3) Tragic contrast CU of Ma shivering in thin sari
      // -> (4) Haunted present-day Rasel in THAT EXACT BLUE SWEATER -> (5) Tight tearful confessional CU ("আমার নাম রাসেল।")
      const cutToRasel = getLineLocalFrame(shot, 9, 0.0, 0.66);
      const cutToRaselTight = getLineLocalFrame(shot, 10, 0.0, 0.82);
      if (localFrame >= cutToRaselTight) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="rasel_present"
              mood="winter_night"
              location="courtyard"
              frame={globalFrame}
              facing="left"
              expression="guilty"
              tears={true}
              coldBreath={true}
              cameraStyle="slow_push"
              handheld={0.36}
            />
          </AbsoluteFill>
        );
      }
      if (localFrame >= cutToRasel) {
        const p4 = (localFrame - cutToRasel) / Math.max(1, cutToRaselTight - cutToRasel);
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.24 + p4 * 0.16} focusX={960} focusY={650} frame={globalFrame} handheld={0.3}>
                <CourtyardTwoHouses mood="winter_night" frame={globalFrame} kamalLightOn={false} raselLightOn={false} kamalDoorOpen={false} raselDoorOpen={false} calendarCrossedUntil={30}>
                  <RaselRig
                    x={960}
                    y={875}
                    scale={1.36}
                    facing="left"
                    age="present"
                    wearingBlueSweater={true}
                    expression="guilty"
                    headTiltDeg={6 + p4 * 6}
                    frame={globalFrame}
                  />
                </CourtyardTwoHouses>
              </CameraRig>
              <PaperGrainOverlay opacity={0.075} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress >= 0.48) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="ma_elderly"
              mood="winter_night"
              location="dhekighor"
              frame={globalFrame}
              facing="right"
              expression="weary"
              coldBreath={true}
              coldBlueLips={true}
              tears={true}
              propHint="bundle"
              cameraStyle="slow_pull"
              handheld={0.38}
            />
          </AbsoluteFill>
        );
      }
      if (progress >= 0.20) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.0 + ((progress - 0.2) / 0.28) * 0.16} focusX={960} focusY={545} frame={globalFrame} handheld={0.16}>
                <RigidFingersSweaterMacro frame={globalFrame} progress={Math.min(1, (progress - 0.2) / 0.26)} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.075} />
            </svg>
          </AbsoluteFill>
        );
      }
      const p1 = easeInOutCubic(progress / 0.2);
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.36 + p1 * 0.26} focusX={935} focusY={785} frame={globalFrame} handheld={0.25}>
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
                <path d="M978 785 L1004 776 L1008 796 L982 802 Z" fill="#2B5C8F" fillOpacity="0.92" />
              </DhekighorSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.075} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S02_01": {
      // 2-CUT: Golden Nostalgic Rural Homestead Pan -> Intimate Portrait CU of Rasel remembering!
      if (progress >= 0.62) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="rasel_present"
              mood="memory_warm"
              location="old_hut"
              frame={globalFrame}
              facing="right"
              expression="sad"
              cameraStyle="slow_pull"
              handheld={0.28}
            />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.12} focusX={860 + eased * 140} focusY={580} frame={globalFrame} handheld={0.28}>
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
      // 3-CUT: Bereavement Interior (father's white shroud clearly visible!) -> Portrait CU of grieving Young Widow Ma -> Quiet Wide!
      if (progress >= 0.36 && progress < 0.7) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="ma_young"
              mood="day_muted"
              location="old_hut"
              frame={globalFrame}
              facing="left"
              expression="sad"
              tears={true}
              propHint="hand_wipe_tear"
              handheld={0.32}
            />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.08 + eased * 0.1} focusX={880 + eased * 110} focusY={650} frame={globalFrame} handheld={0.25}>
              <OldHutSet variant="interior" mood="day_muted" frame={globalFrame} showKupiLamp={false}>
                {/* Father's TB white kafon shroud resting on woven bamboo mat in background */}
                <g transform="translate(390, 815)">
                  <rect x={-230} y={14} width={460} height={24} rx={4} fill="#8C7654" stroke="#2D2216" strokeWidth="2.5" />
                  <path d="M-210 18 C-190 -42, -95 -62, 15 -58 C125 -54, 195 -28, 215 18 Z" fill="#EFECE4" stroke="#3F3C37" strokeWidth="3" />
                  <path d="M-145 -44 L-145 18 M-12 -58 L-12 18 M126 -38 L126 18" stroke="#BDB7AA" strokeWidth="2.6" />
                </g>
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
                <ChildBoyRig x={925} y={848} scale={1.15} facing="right" posture="sitting" shirtColor="#8A998E" expression="sad" breathOffset={getBreathOffset(globalFrame, 9, 0.9)} />
                <ChildBoyRig x={1095} y={848} scale={1.32} facing="left" posture="sitting" shirtColor="#7D8FA3" expression="sad" breathOffset={getBreathOffset(globalFrame, 15, 0.9)} />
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
              location="old_hut"
              frame={globalFrame}
              facing="right"
              expression="tender"
              cameraStyle="slow_pull"
              handheld={0.28}
            />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.16 - eased * 0.1} focusX={920 + eased * 80} focusY={620} frame={globalFrame} handheld={0.26}>
              <OldHutSet variant="exterior" mood="memory_warm" frame={globalFrame}>
                <MaRig x={890} y={845} scale={1.04} facing="right" age="young_widow" posture="standing" expression="tender" breathOffset={getBreathOffset(globalFrame, 5, 1.1)} />
                <ChildBoyRig x={1010} y={850} scale={0.96} facing="left" shirtColor="#8A998E" expression="neutral" breathOffset={getBreathOffset(globalFrame, 11, 0.9)} />
                <ChildBoyRig x={1100} y={848} scale={1.12} facing="left" shirtColor="#7D8FA3" expression="neutral" breathOffset={getBreathOffset(globalFrame, 17, 0.9)} />
              </OldHutSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S02_04": {
      if (progress >= 0.42 && progress < 0.72) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="ma_young"
              mood="winter_dawn"
              location="dhekighor"
              frame={globalFrame}
              facing="left"
              expression="weary"
              coldBreath={true}
              cameraStyle="handheld_raw"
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
      // NEW BESPOKE VISUAL (L016): Macro CrackedHeelsOilInsert (mustard oil & salt by kupi lamp!) -> Ma wincing silently CU -> Sleeping boys!
      if (progress < 0.46) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + progress * 0.14} focusX={960} focusY={555} frame={globalFrame} handheld={0.26}>
                <CrackedHeelsOilInsert frame={globalFrame} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.07} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress >= 0.46 && progress < 0.74) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="ma_young"
              mood="memory_warm"
              location="old_hut"
              frame={globalFrame}
              facing="right"
              expression="sad"
              tears={true}
              cameraStyle="slow_push"
              handheld={0.28}
            />
          </AbsoluteFill>
        );
      }
      const rubX = Math.sin(globalFrame * 0.22) * 14;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.16} focusX={1080 + eased * 60} focusY={680} frame={globalFrame} handheld={0.22}>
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
                <g transform={`translate(${995 + rubX * 0.3}, 856)`}>
                  <ellipse cx={0} cy={12} rx={24} ry={9} fill="#9C7532" stroke="#2D1E0C" strokeWidth="2.4" />
                  <ellipse cx={0} cy={8} rx={18} ry={6} fill="#E0B642" />
                  <circle cx={-30 + rubX} cy={-4} r={18} fill="#E0B642" fillOpacity={0.35} filter="url(#lampGlowBlur)" />
                </g>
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
      // NEW BESPOKE VISUAL (L017–L020): Steaming Clay Sora Rice-Starch + Salt Insert -> Anti-Strobe TWO-SHOT Conversation (Ma & 7yo Rasel)!
      const maFramed = isSpeakerActive(framedDlg, "ma");
      const boyFramed = isSpeakerActive(framedDlg, "rasel") || isSpeakerActive(framedDlg, "kamal");
      const maSpeaking = isSpeakerActive(activeDlg, "ma");
      const boySpeaking = isSpeakerActive(activeDlg, "rasel") || isSpeakerActive(activeDlg, "kamal");
      const maMouth = getMouthShapeAtFrame(lipsync, globalFrame, maSpeaking);
      const boyMouth = getMouthShapeAtFrame(lipsync, globalFrame, boySpeaking);

      if ((maFramed || boyFramed) && framedDlg) {
        return (
          <AbsoluteFill>
            <TwoShotConversation
              leftCharacter="ma_young"
              rightCharacter="child_boy"
              leftExpression="sad"
              rightExpression="sad"
              leftTears={true}
              leftMouthShape={maMouth}
              rightMouthShape={boyMouth}
              activeSide={maFramed ? "left" : "right"}
              location="old_hut"
              mood="memory_warm"
              frame={globalFrame}
              handheld={0.36}
            />
            {activeDlg && (
              <DialogueBubble
                text={activeDlg.text}
                x={maSpeaking ? 720 : 1180}
                y={175}
                maxWidth={510}
                tail={maSpeaking ? "bottom-left" : "bottom-right"}
                localFrame={globalFrame - activeDlg.startFrame}
                durationFrames={activeDlg.endFrame - activeDlg.startFrame}
                avoidRects={[
                  { x: 320, y: 310, w: 380, h: 420 },
                  { x: 1180, y: 350, w: 380, h: 420 },
                ]}
                enabled={dialogueBubblesEnabled}
              />
            )}
          </AbsoluteFill>
        );
      }

      if (progress < 0.28) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + progress * 0.2} focusX={960} focusY={545} frame={globalFrame} handheld={0.2}>
                <ClaySoraRiceStarchInsert frame={globalFrame} progress={Math.min(1, progress / 0.28)} />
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
            <CameraRig zoom={1.12 + eased * 0.1} focusX={980} focusY={670} frame={globalFrame} handheld={0.24}>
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
                  expression="sad"
                  mouthShape={maMouth}
                  frame={globalFrame}
                />
                <ChildBoyRig x={1135} y={855} scale={1.2} facing="left" posture="sitting" shirtColor="#8A998E" expression="sad" mouthShape={boyMouth} frame={globalFrame} />
                <ChildBoyRig x={1285} y={855} scale={1.34} facing="left" posture="sitting" shirtColor="#7D8FA3" expression="sad" frame={globalFrame} />
              </OldHutSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S03_01": {
      // 3-CUT: OldHut interior -> NEW JewelryUnclaspMacro (gold nose-pin & silver bangles!) -> Ma emotional CU!
      if (progress >= 0.24 && progress < 0.66) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.0 + (progress - 0.24) * 0.14} focusX={960} focusY={540} frame={globalFrame} handheld={0.16}>
                <JewelryUnclaspMacro progress={Math.min(1, (progress - 0.24) / 0.42)} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.065} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress >= 0.66) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="ma_mid"
              mood="memory_warm"
              location="old_hut"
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
              </OldHutSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S03_02": {
      if (progress >= 0.62) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="kamal" mood="memory_warm" location="market" frame={globalFrame} facing="left" expression="neutral" handheld={0.25} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.04 + eased * 0.12} focusX={960} focusY={585} frame={globalFrame} handheld={0.24}>
              <BazaarStallSet
                mode="grocery"
                mood="memory_warm"
                frame={globalFrame}
                foregroundChildren={
                  <MaRig x={625} y={1045} scale={1.58} facing="right" age="mid_age" posture="standing" expression="tender" frame={globalFrame} />
                }
              >
                {/* Kamal stands proudly BEHIND his authentic Bangladeshi mudir dokan wooden counter! */}
                <KamalRig x={1115} y={885} scale={1.45} facing="left" age="adult" expression="tender" frame={globalFrame} />
              </BazaarStallSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S03_03": {
      // V7 FIXED: Chair-seated Rasel leaning forward writing in notebook under brass desk lamp (ZERO cut-in-half floating torso!)
      if (progress >= 0.44 && progress < 0.72) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="rasel" mood="memory_warm" location="bedroom" frame={globalFrame} facing="left" expression="neutral" propHint="paper" handheld={0.22} />
          </AbsoluteFill>
        );
      }
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={progress >= 0.72 ? 1.24 : 1.04 + eased * 0.12} focusX={progress >= 0.72 ? 640 : 880} focusY={570} frame={globalFrame} handheld={0.22}>
              <SimpleRoomSet mode="mess" mood="memory_warm" frame={globalFrame}>
                <RaselRig
                  x={736}
                  y={832}
                  scale={1.48}
                  facing="left"
                  age="adult"
                  posture="seated_chair"
                  armPose="writing"
                  expression="neutral"
                  blink={isBlinkingAtFrame(globalFrame, 19)}
                  frame={globalFrame}
                />
                <ClothBundle x={1065} y={785} scale={0.78} />
              </SimpleRoomSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S03_04": {
      // 4-CUT ANIMATED TRANSFORMATION: Old thatched hut -> Bamboo brick scaffolding rising -> Completed two brick houses -> Proud Ma CU!
      if (progress < 0.25) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.0 + progress * 0.2} focusX={960} focusY={580} frame={globalFrame} handheld={0.2}>
                <OldHutSet variant="exterior" mood="memory_warm" frame={globalFrame}>
                  <MaRig x={920} y={845} scale={1.02} facing="right" age="mid_age" posture="standing" expression="tender" />
                </OldHutSet>
              </CameraRig>
              <PaperGrainOverlay opacity={0.065} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress < 0.56) {
        const rise = (progress - 0.25) / 0.31;
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.04 + rise * 0.08} focusX={960} focusY={560} frame={globalFrame} handheld={0.22}>
                <g>
                  <CourtyardTwoHouses mood="day_muted" frame={globalFrame} kamalDoorOpen={true} raselDoorOpen={true} calendarCrossedUntil={0}>
                    <MaRig x={960} y={845} scale={1.0} facing="right" age="mid_age" posture="standing" expression="tender" />
                  </CourtyardTwoHouses>
                  {/* Animated bamboo brick-house construction scaffolding & masonry dust! */}
                  <g opacity={1 - rise * 0.55}>
                    {[180, 340, 500, 1420, 1580, 1740].map((sx) => (
                      <rect key={sx} x={sx} y={240} width={14} height={540} fill="#7B623C" stroke="#2B2012" strokeWidth="2" />
                    ))}
                    {[380, 540, 680].map((sy) => (
                      <g key={sy}>
                        <line x1={160} y1={sy} x2={540} y2={sy} stroke="#8D734A" strokeWidth="8" />
                        <line x1={1400} y1={sy} x2={1780} y2={sy} stroke="#8D734A" strokeWidth="8" />
                      </g>
                    ))}
                    <ellipse cx={380} cy={780} rx={240} ry={45} fill="#C8BCA6" fillOpacity="0.42" filter="url(#softMistBlur)" />
                    <ellipse cx={1560} cy={780} rx={240} ry={45} fill="#C8BCA6" fillOpacity="0.42" filter="url(#softMistBlur)" />
                  </g>
                </g>
              </CameraRig>
              <PaperGrainOverlay opacity={0.065} />
            </svg>
          </AbsoluteFill>
        );
      }
      if (progress >= 0.76) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp character="ma_mid" mood="day_muted" location="courtyard" frame={globalFrame} facing="right" expression="tender" handheld={0.25} />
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
            <PortraitCloseUp character="ma_mid" mood="day_muted" location="courtyard" frame={globalFrame} facing="right" expression="sad" cameraStyle="slow_pull" handheld={0.36} />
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
            <CameraRig zoom={1.04 + eased * 0.16} focusX={960} focusY={610} frame={globalFrame} handheld={0.34}>
              <CourtyardTwoHouses mood="day_muted" frame={globalFrame} kamalDoorOpen={doorsOpen} raselDoorOpen={doorsOpen} calendarCrossedUntil={0}>
                <g clipPath="url(#s0305CourtyardClip)">
                  {kamalX > 150 && <KamalRig x={kamalX} y={775} scale={0.98} facing="left" walkPhase={kamalWalk} expression="neutral" frame={globalFrame} />}
                  {raselX < 1775 && <RaselRig x={raselX} y={775} scale={0.98} facing="right" walkPhase={raselWalk} expression="neutral" frame={globalFrame} />}
                </g>
                <MaRig x={960} y={850} scale={1.04} facing="right" age="mid_age" posture="standing" expression="sad" frame={globalFrame} />
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S03_06": {
      // V6 8-CUT SEQUENCE: Anti-Strobe Sticky Dialogue + Mid-Age Ma consistency + Courtyard Wedding Intro + Registry + Animated ThumbprintDeedMacro + Ink-Stained Thumb Walk Home!
      const stampFrame = getLineLocalFrame(shot, 30, 0.35, 0.52);
      const maFramed = isSpeakerActive(framedDlg, "ma");
      const clerkFramed = isSpeakerActive(framedDlg, "clerk");
      const maSpeaking = isSpeakerActive(activeDlg, "ma");
      const clerkSpeaking = isSpeakerActive(activeDlg, "clerk");
      const maMouth = getMouthShapeAtFrame(lipsync, globalFrame, maSpeaking);
      const clerkMouth = getMouthShapeAtFrame(lipsync, globalFrame, clerkSpeaking);

      if (maFramed && framedDlg) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="ma_mid"
              mood="day_muted"
              location="registry"
              frame={globalFrame}
              facing="right"
              expression="tender"
              mouthShape={maMouth}
              otsForeground="kamal"
              handheld={0.34}
            />
            {activeDlg && (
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
            )}
          </AbsoluteFill>
        );
      }

      if (clerkFramed && framedDlg) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="clerk"
              mood="day_muted"
              location="registry"
              frame={globalFrame}
              facing="left"
              expression="stern"
              mouthShape={clerkMouth}
              otsForeground="ma"
              propHint="paper"
              cameraStyle="dutch_tense"
              handheld={0.36}
            />
            {activeDlg && (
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
            )}
          </AbsoluteFill>
        );
      }

      // CUT 1 (0–13%): Both sons & newlywed wives (Boro Bhabi & Runa) standing by their two houses while mid-age Ma smiles!
      if (progress < 0.13) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.06} focusX={890 + (progress / 0.13) * 140} focusY={590} frame={globalFrame} handheld={0.32}>
                <CourtyardTwoHouses mood="day_muted" frame={globalFrame} kamalDoorOpen={true} raselDoorOpen={true} calendarCrossedUntil={0}>
                  <KamalRig x={480} y={838} scale={0.96} facing="right" expression="neutral" frame={globalFrame} />
                  <BoroBhabiRig x={625} y={842} scale={0.94} facing="right" expression="stern" frame={globalFrame} />
                  <RunaRig x={1295} y={842} scale={0.94} facing="left" expression="stern" frame={globalFrame} />
                  <RaselRig x={1440} y={838} scale={0.96} facing="left" expression="neutral" frame={globalFrame} />
                  <MaRig x={960} y={850} scale={0.98} facing="right" age="mid_age" posture="standing" expression="tender" frame={globalFrame} />
                </CourtyardTwoHouses>
              </CameraRig>
              <PaperGrainOverlay opacity={0.065} />
            </svg>
          </AbsoluteFill>
        );
      }

      // CUT 3 (26–38%): Kamal's calculating persuasive reaction CU at registry desk
      if (progress >= 0.26 && progress < 0.38) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="kamal"
              mood="day_muted"
              location="registry"
              frame={globalFrame}
              facing="right"
              expression="stern"
              otsForeground="ma"
              handheld={0.32}
            />
          </AbsoluteFill>
        );
      }

      // CUT 5 (around stampFrame): ANIMATED THUMBPRINT ON LAND DEED MACRO (`বসতভিটা বণ্টন দলিল`)!
      if (localFrame >= stampFrame - 24 && localFrame < stampFrame + 190) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.0 + ((localFrame - (stampFrame - 24)) / 214) * 0.12} focusX={960} focusY={540} frame={globalFrame} handheld={0.22}>
                <ThumbprintDeedMacro progress={Math.min(1, (localFrame - (stampFrame - 24)) / 180)} frame={globalFrame} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.065} />
            </svg>
          </AbsoluteFill>
        );
      }

      // CUT 6 (64–75%): L031 Clerk & Kamal smug smirk reaction two-shot -> Rasel's guilty downcast CU!
      if (progress >= 0.64 && progress < 0.70) {
        return (
          <AbsoluteFill>
            <TwoShotConversation
              leftCharacter="kamal"
              rightCharacter="clerk"
              mood="day_muted"
              location="registry"
              frame={globalFrame}
              leftExpression="tender"
              rightExpression="stern"
              handheld={0.3}
            />
          </AbsoluteFill>
        );
      }
      if (progress >= 0.70 && progress < 0.76) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="rasel"
              mood="day_muted"
              location="registry"
              frame={globalFrame}
              facing="left"
              expression="guilty"
              handheld={0.32}
            />
          </AbsoluteFill>
        );
      }

      // CUT 7 (76–89%): INK-STAINED THUMB WALKING HOME MACRO (5-fingered open palm on sunlit village road!)
      if (progress >= 0.76 && progress < 0.89) {
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.02 + ((progress - 0.76) / 0.13) * 0.12} focusX={960} focusY={540} frame={globalFrame} handheld={0.34}>
                <ThumbprintDeedMacro progress={1} inkThumbWalkMode={true} frame={globalFrame} />
              </CameraRig>
              <PaperGrainOverlay opacity={0.065} />
            </svg>
          </AbsoluteFill>
        );
      }

      // CUT 8 (89–100%): Final poignant Portrait CU on Ma walking home along rural road!
      if (progress >= 0.89) {
        return (
          <AbsoluteFill>
            <PortraitCloseUp
              character="ma_mid"
              mood="day_muted"
              location="road"
              frame={globalFrame}
              facing="left"
              expression="sad"
              handheld={0.36}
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
              zoom={isStampingTight ? 1.38 : 1.06 + eased * 0.12}
              focusX={isStampingTight ? 970 : 960}
              focusY={isStampingTight ? 670 : 605}
              frame={globalFrame}
              handheld={0.32}
            >
              <RegistryOfficeSet mood="day_muted" frame={globalFrame} thumbStamped={localFrame >= stampFrame}>
                {/* Natural staggered cinematic depth (NO flat equal-height cardboard lineup!) */}
                <RaselRig x={1510} y={736} scale={1.05} facing="left" expression="guilty" headTiltDeg={10} frame={globalFrame} />
                <KamalRig x={680} y={744} scale={1.14} facing="right" expression="stern" frame={globalFrame} />
                <SupportingAdultRig x={1235} y={738} scale={1.22} facing="left" role="clerk" expression="stern" mouthShape={clerkMouth} frame={globalFrame} />
                <MaRig
                  x={905}
                  y={766}
                  scale={1.2}
                  facing="right"
                  age="mid_age"
                  posture="standing"
                  armAction={stampReach > 0.05 ? "stamping_thumb" : "default"}
                  actionLift={stampReach}
                  expression={localFrame >= stampFrame ? "weary" : "tender"}
                  mouthShape={maMouth}
                  frame={globalFrame}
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
