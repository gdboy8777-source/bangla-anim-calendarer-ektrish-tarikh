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
import { BoroBhabiRig, KamalRig, RaselRig, RunaRig } from "../characters/FamilyRigs";
import { ChildBoyRig, SupportingAdultRig } from "../characters/SupportingRigs";
import { ClothBundle, BlueWoolSweater } from "../props/HeroProps";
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
 * Sequences 01 - 03 (S01_01 through S03_06 — 17 shots)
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
            <CameraRig zoom={1.0 + eased * 0.22} focusX={960 + eased * 45} focusY={555 + eased * 95}>
              <WallCalendarCloseUpSet mood="winter_night" frame={globalFrame} crossedUntil={30} highlightDay31={true} />
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S01_02": {
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.0 + eased * 0.08} focusX={960} focusY={580}>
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
                  scale={0.94}
                  facing={localFrame < dur * 0.5 ? "left" : "right"}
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
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.18 + eased * 0.24} focusX={960} focusY={700}>
              <CourtyardTwoHouses mood="winter_night" frame={globalFrame} kamalDoorOpen={false} raselDoorOpen={false} calendarCrossedUntil={30}>
                <MaRig
                  x={960}
                  y={855}
                  scale={1.08}
                  facing={localFrame < dur * 0.48 ? "left" : "right"}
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
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.04 + eased * 0.24} focusX={930 - eased * 45} focusY={735}>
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
      const cutToRasel = getLineLocalFrame(shot, 10, 0.0, 0.78);
      if (localFrame >= cutToRasel) {
        const t = easeInOutCubic((localFrame - cutToRasel) / Math.max(1, dur - cutToRasel));
        return (
          <AbsoluteFill>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <SharedTextureDefs />
              <CameraRig zoom={1.52 + t * 0.14} focusX={960} focusY={520}>
                <CourtyardTwoHouses mood="winter_night" frame={globalFrame} kamalDoorOpen={false} raselDoorOpen={false} calendarCrossedUntil={30}>
                  <RaselRig
                    x={960}
                    y={875}
                    scale={1.45}
                    facing="left"
                    age="present"
                    wearingBlueSweater={true}
                    expression="guilty"
                    blink={isBlinkingAtFrame(globalFrame, 19)}
                    breathOffset={getBreathOffset(globalFrame, 2, 1.0)}
                  />
                </CourtyardTwoHouses>
              </CameraRig>
              <PaperGrainOverlay opacity={0.07} />
            </svg>
          </AbsoluteFill>
        );
      }
      const p1 = easeInOutCubic(localFrame / Math.max(1, cutToRasel));
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.32 + p1 * 0.25} focusX={910} focusY={785}>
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
                {/* Subtle corner glimpse of blue wool fold peeking from clutched cloth bundle */}
                <path d="M978 785 L1002 778 L1005 796 L982 800 Z" fill="#2B5C8F" fillOpacity="0.88" />
              </DhekighorSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.075} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S02_01": {
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.08 - eased * 0.08} focusX={960} focusY={580}>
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
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.05 + eased * 0.09} focusX={940 + eased * 45} focusY={650}>
              <OldHutSet variant="interior" mood="day_muted" frame={globalFrame} showKupiLamp={false}>
                {/* Subtle draped white shroud background far left */}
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
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.14 - eased * 0.14} focusX={960} focusY={620}>
              <OldHutSet variant="exterior" mood="memory_warm" frame={globalFrame}>
                <MaRig x={890} y={845} scale={1.02} facing="right" age="young_widow" posture="standing" expression="neutral" />
                <ChildBoyRig x={1010} y={850} scale={0.95} facing="left" shirtColor="#8A998E" expression="neutral" />
                <ChildBoyRig x={1100} y={848} scale={1.12} facing="left" shirtColor="#7D8FA3" expression="neutral" />
              </OldHutSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S02_04": {
      const pedalCycle = Math.sin(localFrame * 0.16);
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + eased * 0.12} focusX={920 + eased * 60} focusY={650}>
              <DhekighorSet mood="winter_dawn" frame={globalFrame} showTorchBeam={false} dhekiTiltDeg={pedalCycle * 9}>
                <MaRig
                  x={1560}
                  y={848 + pedalCycle * 10}
                  scale={1.25}
                  facing="left"
                  age="young_widow"
                  posture="standing"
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
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.15 + eased * 0.14} focusX={940 + eased * 90} focusY={680}>
              <OldHutSet variant="interior" mood="memory_warm" frame={globalFrame} showKupiLamp={true}>
                <MaRig
                  x={870}
                  y={848}
                  scale={1.45}
                  facing="right"
                  age="young_widow"
                  posture="sitting"
                  expression={localFrame > dur * 0.65 ? "tender" : "weary"}
                  blink={isBlinkingAtFrame(globalFrame, 27)}
                  breathOffset={getBreathOffset(globalFrame, 6, 1.2)}
                />
                {/* Two sleeping boys under kantha quilt right */}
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
      const avoidRects: ScreenRect[] = [
        { x: 760, y: 470, w: 230, h: 260 },
        { x: 1080, y: 500, w: 280, h: 250 },
      ];
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.12 + eased * 0.12} focusX={980} focusY={670}>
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
                <ChildBoyRig
                  x={1135}
                  y={855}
                  scale={1.2}
                  facing="left"
                  posture="sitting"
                  shirtColor="#8A998E"
                  expression="neutral"
                  mouthShape={boyMouth}
                />
                <ChildBoyRig x={1285} y={855} scale={1.34} facing="left" posture="sitting" shirtColor="#7D8FA3" expression="neutral" />
              </OldHutSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
          {renderActiveBubble(
            shot,
            globalFrame,
            dialogueBubblesEnabled,
            {
              ma: { x: 640, y: 215, tail: "bottom-left" },
              rasel: { x: 1240, y: 235, tail: "bottom-right" },
              kamal: { x: 1260, y: 235, tail: "bottom-right" },
            },
            avoidRects
          )}
        </AbsoluteFill>
      );
    }

    case "S03_01": {
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.25 + eased * 0.22} focusX={960} focusY={690}>
              <OldHutSet variant="interior" mood="memory_warm" frame={globalFrame} showKupiLamp={false}>
                <MaRig x={960} y={855} scale={1.48} facing="right" age="mid_age" posture="sitting" expression="tender" />
                {/* Wrapped cloth with faint gold/silver ornaments */}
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
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.04 + eased * 0.12} focusX={960} focusY={610}>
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
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + eased * 0.1} focusX={920 - eased * 60} focusY={600}>
              <SimpleRoomSet mode="mess" mood="memory_warm">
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
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.0 + eased * 0.06} focusX={960} focusY={580}>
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
      // Sons walk physically INTO their separate doors with articulated leg/arm stride (ZERO gliding, ZERO opacity fade!)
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
            <CameraRig zoom={1.02 + eased * 0.14} focusX={960} focusY={610}>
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
      const stampFrame = getLineLocalFrame(shot, 30, 0.35, 0.52);
      const stampReach = interpolate(localFrame, [Math.max(0, stampFrame - 24), stampFrame, stampFrame + 16], [0, 1, 0.25], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const clerkSpeaking = isSpeakerActive(activeDlg, "clerk");
      const clerkMouth = getMouthShapeAtFrame(lipsync, globalFrame, clerkSpeaking);
      const avoidRects: ScreenRect[] = [
        { x: 600, y: 380, w: 300, h: 300 },
        { x: 1120, y: 380, w: 260, h: 300 },
      ];
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.04 + eased * 0.14} focusX={960} focusY={615}>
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
            avoidRects
          )}
        </AbsoluteFill>
      );
    }

    default:
      return null;
  }
};
