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
import { AsthmaInhaler, BlueWoolSweater, ClothBundle, DentedTinPlate, HorlicksJar } from "../props/HeroProps";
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
 * Sequences 10 - 14 (S10_01 through S14_03 — 22 shots, including the Blue Sweater Reveal Climax & Final Hold)
 */
export const renderSeq10To14 = ({ shot, lipsync, dialogueBubblesEnabled }: FullSceneProps): React.ReactNode | null => {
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
        maxWidth={530}
        tail={pos.tail}
        localFrame={globalFrame - activeDlg.startFrame}
        durationFrames={activeDlg.endFrame - activeDlg.startFrame}
        avoidRects={avoidRects}
        enabled={dialogueBubblesEnabled}
      />
    );
  };

  switch (shot.shot_id) {
    case "S10_01": {
      const raselX = interpolate(localFrame, [0, dur], [520, 1140], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const walkPhase = ((raselX - 520) / 48) * Math.PI;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + eased * 0.1} focusX={840 + eased * 240} focusY={610}>
              <VillageRoadNightSet mood="winter_night" frame={globalFrame} showFlashlight={true} flashlightOrigin={{ x: raselX + 35, y: 710 }}>
                <RaselRig x={raselX} y={865} scale={1.16} facing="right" walkPhase={walkPhase} expression="guilty" />
              </VillageRoadNightSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.075} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S10_02": {
      const raselX = interpolate(localFrame, [0, dur * 0.45, dur], [1340, 1280, 620], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const walkPhase = ((1340 - raselX) / 48) * Math.PI;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.12} focusX={1240 - eased * 540} focusY={620}>
              <CourtyardTwoHouses mood="winter_night" frame={globalFrame} kamalDoorOpen={false} raselDoorOpen={false} calendarCrossedUntil={30}>
                <polygon
                  points={`${raselX - 20},710 ${raselX - 420},590 ${raselX - 420},820`}
                  fill="#FFF2C6"
                  fillOpacity="0.2"
                  filter="url(#softMistBlur)"
                />
                <RaselRig x={raselX} y={845} scale={1.08} facing="left" walkPhase={walkPhase} expression="guilty" />
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.075} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S10_03": {
      const raselX = interpolate(localFrame, [0, dur], [1320, 960], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const walkPhase = ((1320 - raselX) / 46) * Math.PI;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.08 + eased * 0.28} focusX={960} focusY={550}>
              <CourtyardTwoHouses mood="winter_night" frame={globalFrame} kamalDoorOpen={false} raselDoorOpen={false} calendarCrossedUntil={30}>
                <polygon
                  points={`${raselX - 15},700 840,460 1120,460`}
                  fill="#FFF2C6"
                  fillOpacity="0.24"
                  filter="url(#softMistBlur)"
                />
                <RaselRig x={raselX} y={845} scale={1.06} facing="left" walkPhase={walkPhase} expression="shocked" />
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
            <CameraRig zoom={1.04 + eased * 0.22} focusX={950} focusY={710}>
              <DhekighorSet mood="winter_night" frame={globalFrame} showTorchBeam={true}>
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
                <RaselRig x={raselX} y={860} scale={1.4} facing="left" walkPhase={walkPhase} expression="shocked" />
              </DhekighorSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.075} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S10_05": {
      const raselSpk = isSpeakerActive(activeDlg, "rasel");
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.16 + eased * 0.16} focusX={990} focusY={705}>
              <DhekighorSet mood="winter_night" frame={globalFrame} showTorchBeam={true}>
                <MaRig
                  x={895}
                  y={848}
                  scale={1.62}
                  facing="right"
                  age="elderly"
                  posture="curled"
                  expression="still_dead"
                  holdingBundle={true}
                  bundleFuller={true}
                  coldTint={true}
                />
                <RaselRig
                  x={1165}
                  y={875}
                  scale={1.48}
                  facing="left"
                  posture="kneeling"
                  expression="crying"
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, raselSpk)}
                />
              </DhekighorSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.075} />
          </svg>
          {renderBubble({ rasel: { x: 1180, y: 215, tail: "bottom-right" } }, [{ x: 1020, y: 480, w: 280, h: 360 }])}
        </AbsoluteFill>
      );
    }

    case "S11_01": {
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.04 + eased * 0.18} focusX={960} focusY={650}>
              <CourtyardTwoHouses mood="winter_dawn" frame={globalFrame} kamalDoorOpen={true} raselDoorOpen={true} calendarCrossedUntil={30}>
                {/* Quiet village onlookers gathered across dawn courtyard */}
                <SupportingAdultRig x={430} y={795} scale={0.95} facing="right" role="villager" outfitColor="#5A6368" />
                <SupportingAdultRig x={545} y={810} scale={0.98} facing="right" role="auntie" outfitColor="#6A5F69" />
                <SupportingAdultRig x={1380} y={810} scale={0.98} facing="left" role="auntie" outfitColor="#5E6964" />
                <SupportingAdultRig x={1495} y={795} scale={0.95} facing="left" role="villager" outfitColor="#625C57" />
                <KamalRig x={740} y={830} scale={1.06} facing="right" expression="crying" />
                <RaselRig x={1185} y={830} scale={1.06} facing="left" expression="crying" />
                {/* Ma's shrouded cot center with rigid fingers clutching bundle */}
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
            <CameraRig zoom={1.18 + eased * 0.16} focusX={960} focusY={580}>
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
            <CameraRig zoom={1.04 + eased * 0.14} focusX={960} focusY={580}>
              <ShroudRevealSet mode="jar_spill" />
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S11_04": {
      const puffLift = 0.4 + Math.abs(Math.sin(localFrame * 0.14)) * 0.55;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.2 + eased * 0.18} focusX={1210} focusY={585}>
              <VerandahSet mood="winter_night" frame={globalFrame} calendarCrossedUntil={28} bundleFuller={true} showBundleOnFloor={true}>
                <MaRig
                  x={1275}
                  y={776}
                  scale={1.58}
                  facing="left"
                  age="elderly"
                  posture="sitting"
                  armAction="holding_inhaler"
                  actionLift={puffLift}
                  expression="weary"
                  coldTint={true}
                  breathOffset={getBreathOffset(globalFrame, 2, 3.0)}
                  showContactShadow={false}
                />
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
            <CameraRig zoom={1.06 + eased * 0.16} focusX={980} focusY={580}>
              <ShroudRevealSet mode="notes_receipt" />
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S11_06": {
      const imamSpk = isSpeakerActive(activeDlg, "imam");
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.14 + eased * 0.14} focusX={960} focusY={610}>
              <CourtyardTwoHouses mood="winter_dawn" frame={globalFrame} kamalDoorOpen={true} raselDoorOpen={true} calendarCrossedUntil={30}>
                <KamalRig x={660} y={830} scale={1.08} facing="right" expression="crying" />
                <SupportingAdultRig
                  x={960}
                  y={845}
                  scale={1.16}
                  facing="right"
                  role="imam"
                  holdingPaper={true}
                  expression="sad"
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, imamSpk)}
                />
                <RaselRig x={1255} y={830} scale={1.08} facing="left" expression="crying" />
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
          {renderBubble(
            { imam: { x: 960, y: 205, tail: "bottom-center" } },
            [{ x: 850, y: 480, w: 220, h: 350 }]
          )}
        </AbsoluteFill>
      );
    }

    case "S11_07": {
      // 5-beat letter flashback montage cleanly cut across the 66s duration (ZERO ghost fades!)
      const beat = Math.min(4, Math.floor((localFrame / dur) * 5));
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.04 + (localFrame % 300) / 3000} focusX={960} focusY={580}>
              {beat === 0 && (
                <CourtyardTwoHouses mood="day_muted" frame={globalFrame} kamalDoorOpen={true} raselDoorOpen={false} calendarCrossedUntil={26}>
                  <MaRig x={620} y={835} scale={1.08} facing="left" age="elderly" posture="standing" expression="tender" />
                </CourtyardTwoHouses>
              )}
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
              {beat === 3 && <ShroudRevealSet mode="sweater_reveal" revealProgress={0.65} />}
              {beat === 4 && <ShroudRevealSet mode="sweater_reveal" revealProgress={1.0} />}
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
          {renderBubble(
            {
              ma: { x: 960, y: 195, tail: "bottom-center" },
              imam: { x: 960, y: 195, tail: "bottom-center" },
            },
            [{ x: 760, y: 420, w: 400, h: 320 }]
          )}
        </AbsoluteFill>
      );
    }

    case "S12_01": {
      const revealP = easeInOutCubic(interpolate(localFrame, [12, dur - 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.0 + eased * 0.14} focusX={960} focusY={555}>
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
            <CameraRig zoom={1.14 + eased * 0.24} focusX={910} focusY={560}>
              <ShroudRevealSet mode="sweater_reveal" revealProgress={1.0} showRaselHand={true} />
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S12_03": {
      const raselSpk = isSpeakerActive(activeDlg, "rasel");
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.08 + eased * 0.14} focusX={960} focusY={635}>
              <CourtyardTwoHouses mood="winter_dawn" frame={globalFrame} kamalDoorOpen={true} raselDoorOpen={true} calendarCrossedUntil={30}>
                {/* Kamal broken against left brick wall */}
                <KamalRig x={430} y={815} scale={1.08} facing="left" expression="crying" />
                {/* Shrouded cot center & Rasel kneeling while clutching the new blue sweater weeping */}
                <rect x={800} y={825} width={300} height={44} rx={6} fill="#EAE7DF" stroke="#2D3034" strokeWidth="2.5" />
                <RaselRig
                  x={1155}
                  y={848}
                  scale={1.16}
                  facing="left"
                  posture="kneeling"
                  wearingBlueSweater={false}
                  expression="crying"
                  mouthShape={getMouthShapeAtFrame(lipsync, globalFrame, raselSpk)}
                />
                <BlueWoolSweater x={1105} y={760} scale={0.78} folded={true} />
              </CourtyardTwoHouses>
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
          {renderBubble(
            { rasel: { x: 1180, y: 210, tail: "bottom-right" } },
            [{ x: 1050, y: 500, w: 220, h: 340 }]
          )}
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
              <CameraRig zoom={1.05 + (localFrame / cutGrave) * 0.1} focusX={960} focusY={540}>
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
            <CameraRig zoom={1.0 + gT * 0.1} focusX={960} focusY={610}>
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
            <CameraRig zoom={1.02 + eased * 0.08} focusX={960} focusY={600}>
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
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + eased * 0.14} focusX={960} focusY={660}>
              <DhekighorSet mood="winter_night" frame={globalFrame} showTorchBeam={false}>
                {/* Rasel seated wearing the Blue Wool Sweater & Kamal seated beside the cold chula with 2 untouched rice & fish-head plates */}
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
            <CameraRig zoom={1.16} focusX={1240 - eased * 420} focusY={615}>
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
            <CameraRig zoom={1.06 + eased * 0.22} focusX={960 + eased * 45} focusY={555 + eased * 90}>
              <WallCalendarCloseUpSet
                mood="winter_night"
                frame={globalFrame}
                crossedUntil={30}
                highlightDay31={true}
                fadeCrossesProgress={eased}
              />
            </CameraRig>
            <PaperGrainOverlay opacity={0.07} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S14_02": {
      // Warm golden morning memory of Ma seated on verandah chouki (clean cut to empty courtyard on final 25%)
      const isEmpty = localFrame > dur * 0.72;
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.06 + eased * 0.1} focusX={1120} focusY={610}>
              <VerandahSet mood={isEmpty ? "winter_night" : "memory_warm"} frame={globalFrame} calendarCrossedUntil={30} showBundleOnFloor={false}>
                {!isEmpty && (
                  <MaRig
                    x={1275}
                    y={776}
                    scale={1.54}
                    facing="left"
                    age="elderly"
                    posture="sitting"
                    expression="tender"
                    blink={isBlinkingAtFrame(globalFrame, 17)}
                    breathOffset={getBreathOffset(globalFrame, 2, 1.1)}
                    showContactShadow={false}
                  />
                )}
              </VerandahSet>
            </CameraRig>
            <PaperGrainOverlay opacity={0.065} />
          </svg>
        </AbsoluteFill>
      );
    }

    case "S14_03": {
      // Wide final shot of the two houses, empty courtyard, corner dhekighor — gentle pull back and clean fade to black ONLY in final 1.2s!
      const fadeOut = interpolate(localFrame, [dur - 28, dur - 2], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      return (
        <AbsoluteFill>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SharedTextureDefs />
            <CameraRig zoom={1.16 - eased * 0.16} focusX={960} focusY={580}>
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
