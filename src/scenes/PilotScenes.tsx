import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { SharedTextureDefs, PaperGrainOverlay } from "../styles/textures";
import { HERO_COLORS } from "../styles/palette";
import { CameraRig } from "../camera/CameraRig";
import { VerandahSet } from "../environments/VerandahSet";
import { CourtyardTwoHouses } from "../environments/CourtyardTwoHouses";
import { MaRig } from "../characters/MaRig";
import { BoroBhabiRig, RunaRig } from "../characters/FamilyRigs";
import {
  AluminumMug,
  ClothBundle,
  DentedTinPlate,
  TubeWellProp,
} from "../props/HeroProps";
import { DialogueBubble, TailDirection } from "../bubbles/DialogueBubble";
import {
  easeInOutCubic,
  getActiveDialogue,
  getBreathOffset,
  getMouthShapeAtFrame,
  isBlinkingAtFrame,
} from "../timeline/lipsync";
import type { LipsyncData, ShotRecord } from "../timeline/types";

type SceneProps = {
  shot: ShotRecord;
  lipsync?: LipsyncData;
  dialogueBubblesEnabled: boolean;
};

/**
 * Animated red-ink X mark drawn smoothly over day 11 of the verandah wall calendar in S04_03.
 * Calendar in VerandahSet is at (760, 360) scale 1.45; day 11 = col 3, row 1 -> local cx=0, cy=14.
 */
const AnimatedRedCrossOverlay: React.FC<{ progress: number }> = ({ progress }) => {
  if (progress <= 0) return null;
  // Stroke 1: top-left to bottom-right (0..0.5), Stroke 2: top-right to bottom-left (0.5..1)
  const p1 = Math.min(1, progress * 2);
  const p2 = Math.max(0, (progress - 0.5) * 2);
  // World position of date 11 on VerandahSet calendar (760, 360, scale 1.45)
  const cx = 760 + 0 * 1.45;
  const cy = 360 + 14 * 1.45;
  const r = 11.5;

  return (
    <g>
      <line
        x1={cx - r}
        y1={cy - r}
        x2={cx - r + 2 * r * p1}
        y2={cy - r + 2 * r * p1}
        stroke={HERO_COLORS.calendarRed}
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeOpacity="0.92"
      />
      {p2 > 0 && (
        <line
          x1={cx + r}
          y1={cy - r}
          x2={cx + r - 2 * r * p2}
          y2={cy - r + 2 * r * p2}
          stroke={HERO_COLORS.calendarRed}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeOpacity="0.92"
        />
      )}
    </g>
  );
};

/**
 * S04_03: ক্যালেন্ডারে প্রথম লাল ক্রস (35.21s)
 * Runa draws red X over date 11 with red pen, speaks sharply to Ma (lip-sync + bubble),
 * then slow emotional push-in onto Ma seated on bamboo chouki with her dented tin plate.
 */
export const ShotS04_03: React.FC<SceneProps> = ({ shot, lipsync, dialogueBubblesEnabled }) => {
  const localFrame = useCurrentFrame();
  const globalFrame = shot.startFrame + localFrame;
  const dur = Math.max(1, shot.endFrame - shot.startFrame);

  const activeDlg = getActiveDialogue(shot.dialogue, globalFrame);
  const runaSpeaking = activeDlg?.speaker === "runa";
  const runaMouth = getMouthShapeAtFrame(lipsync, globalFrame, runaSpeaking);

  // Beat timings (relative to S04_03 duration ~845 frames)
  const drawStart = Math.round(dur * 0.30);
  const drawEnd = Math.round(dur * 0.44);
  const dlgStart = Math.round(dur * 0.47);
  const dlgEnd = Math.round(dur * 0.58);

  const drawProgress = interpolate(localFrame, [drawStart, drawEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Runa enters from right side of calendar, draws red X, turns to Ma to speak, then exits slowly
  const runaX = interpolate(
    localFrame,
    [0, drawStart - 35, drawStart, dlgEnd + 25, dlgEnd + 140],
    [1045, 920, 885, 915, 1120],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const runaOpacity = interpolate(localFrame, [dlgEnd + 95, dlgEnd + 150], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const runaFacing: "left" | "right" = localFrame < drawEnd + 10 ? "left" : "right";

  // Smooth camera choreography:
  // 0..drawStart: gentle push toward calendar
  // drawStart..dlgEnd: hold two-shot of calendar, Runa, and Ma
  // dlgEnd..dur: slow emotional rack push-in onto Ma holding tin plate on chouki
  const t1 = easeInOutCubic(localFrame / Math.max(1, drawStart));
  const t2 = easeInOutCubic((localFrame - dlgEnd) / Math.max(1, dur - dlgEnd));

  const zoom = localFrame < dlgEnd ? 1.0 + 0.16 * t1 : 1.16 + 0.28 * t2;
  const focusX = localFrame < dlgEnd ? 960 - 65 * t1 : 895 + 345 * t2;
  const focusY = localFrame < dlgEnd ? 540 - 25 * t1 : 515 + 75 * t2;

  const maBlink = isBlinkingAtFrame(globalFrame, 17);
  const runaBlink = isBlinkingAtFrame(globalFrame, 29);

  // Subtle pen motion while drawing X
  const penTipX = 760 + (drawProgress < 0.5 ? -10 + drawProgress * 40 : 10 - (drawProgress - 0.5) * 40);
  const penTipY = 380 + (drawProgress < 0.5 ? -10 + drawProgress * 40 : -10 + (drawProgress - 0.5) * 40);

  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <SharedTextureDefs />
        <CameraRig zoom={zoom} focusX={focusX} focusY={focusY}>
          <VerandahSet
            mood="day_muted"
            frame={globalFrame}
            calendarCrossedUntil={10}
            bundleFuller={false}
            showBundleOnFloor={true}
          >
            {/* Animated fresh red X stroke drawn on date 11 */}
            <AnimatedRedCrossOverlay progress={drawProgress} />

            {/* Elderly Ma seated quietly on bamboo chouki holding her tin plate in lap */}
            <MaRig
              x={1265}
              y={776}
              scale={1.56}
              facing="left"
              age="elderly"
              posture="sitting"
              expression={localFrame > dlgStart ? "sad" : "weary"}
              blink={maBlink}
              breathOffset={getBreathOffset(globalFrame, 3, 1.4)}
              showContactShadow={false}
            />
            {/* Dented tin plate resting gently on Ma's lap */}
            <DentedTinPlate x={1210} y={718} scale={0.95} />

            {/* Runa stepping up with red pen & speaking sharply */}
            {runaOpacity > 0.01 && (
              <g opacity={runaOpacity}>
                <RunaRig
                  x={runaX}
                  y={855}
                  scale={1.62}
                  facing={runaFacing}
                  expression={runaSpeaking ? "stern" : "neutral"}
                  mouthShape={runaMouth}
                  blink={runaBlink}
                  breathOffset={getBreathOffset(globalFrame, 9, 1.2)}
                  armPose={runaSpeaking ? "pointing" : "neutral"}
                />
                {/* Red pen held in Runa's hand while crossing date 11 */}
                {localFrame >= drawStart - 20 && localFrame <= drawEnd + 18 && (
                  <g>
                    <line
                      x1={runaX - 42}
                      y1={515}
                      x2={penTipX + 26}
                      y2={penTipY + 18}
                      stroke="#CFA07E"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    <line
                      x1={penTipX}
                      y1={penTipY}
                      x2={penTipX + 38}
                      y2={penTipY + 26}
                      stroke="#A9241E"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                    />
                  </g>
                )}
              </g>
            )}
          </VerandahSet>
        </CameraRig>
        <PaperGrainOverlay opacity={0.065} />
      </svg>

      {activeDlg && (
        <DialogueBubble
          text={activeDlg.text}
          x={1080}
          y={255}
          maxWidth={490}
          tail="bottom-left"
          localFrame={globalFrame - activeDlg.startFrame}
          durationFrames={activeDlg.endFrame - activeDlg.startFrame}
          enabled={dialogueBubblesEnabled}
        />
      )}
    </AbsoluteFill>
  );
};

/**
 * S04_04: ১৫ তারিখে পুটলি নামানো (26.17s)
 * 10 AM on the 15th: Boro Bhabi sets Ma's bundle & tin plate into courtyard from Kamal's house LEFT,
 * speaks coldly (lip-sync + bubble), then smooth lateral tracking shot follows elderly Ma leaning on
 * her bamboo walking stick crossing the 20-haat courtyard LEFT -> RIGHT.
 */
export const ShotS04_04: React.FC<SceneProps> = ({ shot, lipsync, dialogueBubblesEnabled }) => {
  const localFrame = useCurrentFrame();
  const globalFrame = shot.startFrame + localFrame;
  const dur = Math.max(1, shot.endFrame - shot.startFrame);

  const activeDlg = getActiveDialogue(shot.dialogue, globalFrame);
  const bhabiSpeaking = activeDlg?.speaker === "boro_bhabi";
  const bhabiMouth = getMouthShapeAtFrame(lipsync, globalFrame, bhabiSpeaking);

  const dropFrame = Math.round(dur * 0.34);
  const walkStart = Math.round(dur * 0.64);
  const walkEnd = dur - 8;

  // Bundle drops from Boro Bhabi's hands at Kamal's step onto courtyard earth, then Ma picks it up
  const bundleDropped = localFrame >= dropFrame;
  const maHasPickedBundle = localFrame >= walkStart - 18;
  const dropY = interpolate(localFrame, [dropFrame - 24, dropFrame], [735, 845], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dustOpacity = interpolate(localFrame, [dropFrame, dropFrame + 10, dropFrame + 38], [0, 0.45, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Ma's weight-shifted walking progression LEFT (x=545) -> RIGHT (x=1225) across 20-haat courtyard
  const walkProgress = interpolate(localFrame, [walkStart, walkEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const maX = 545 + walkProgress * 680;
  // Walk phase strictly tied to distance traveled (zero foot sliding!)
  const walkPhase = walkProgress * Math.PI * 13.5;
  const maVisible = localFrame >= dropFrame + 18;
  const isWalking = localFrame >= walkStart && localFrame < walkEnd;

  // Smooth lateral tracking camera following Ma LEFT -> RIGHT
  const trackT = easeInOutCubic(walkProgress);
  const focusX = 590 + trackT * 645;
  const focusY = 640 + trackT * 28;
  const zoom = 1.24 - trackT * 0.1;

  // Boro Bhabi steps out of Kamal's front door onto verandah
  const bhabiX = interpolate(localFrame, [0, 75], [220, 395], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <SharedTextureDefs />
        <CameraRig zoom={zoom} focusX={focusX} focusY={focusY}>
          <CourtyardTwoHouses
            mood="day_muted"
            frame={globalFrame}
            kamalDoorOpen={true}
            raselDoorOpen={false}
            calendarCrossedUntil={15}
          >
            {/* Boro Bhabi on Kamal's verandah LEFT */}
            <BoroBhabiRig
              x={bhabiX}
              y={762}
              scale={1.04}
              facing="right"
              expression={bhabiSpeaking ? "stern" : "neutral"}
              mouthShape={bhabiMouth}
              blink={isBlinkingAtFrame(globalFrame, 23)}
              breathOffset={getBreathOffset(globalFrame, 5, 1.1)}
            />

            {/* Dropped cloth bundle & dented tin plate on courtyard earth before Ma picks them up */}
            {!maHasPickedBundle && localFrame >= dropFrame - 24 && (
              <g>
                {dustOpacity > 0.01 && (
                  <g opacity={dustOpacity}>
                    <ellipse cx={515} cy={856} rx={48} ry={12} fill="#C8BDA8" filter="url(#softMistBlur)" />
                  </g>
                )}
                <ClothBundle x={515} y={dropY} scale={0.78} fuller={false} />
                {bundleDropped && <DentedTinPlate x={578} y={864} scale={0.82} />}
              </g>
            )}

            {/* Elderly Ma leaning on bamboo walking stick crossing 20-haat courtyard LEFT -> RIGHT */}
            {maVisible && (
              <MaRig
                x={maX}
                y={868}
                scale={1.08}
                facing="right"
                age="elderly"
                posture={isWalking ? "walking" : "standing"}
                walkPhase={walkPhase}
                expression="sad"
                blink={isBlinkingAtFrame(globalFrame, 41)}
                breathOffset={getBreathOffset(globalFrame, 11, 1.3)}
                holdingStick={true}
                holdingBundle={maHasPickedBundle}
                bundleFuller={false}
              />
            )}
          </CourtyardTwoHouses>
        </CameraRig>
        <PaperGrainOverlay opacity={0.065} />
      </svg>

      {activeDlg && (
        <DialogueBubble
          text={activeDlg.text}
          x={680}
          y={275}
          maxWidth={530}
          tail="bottom-left"
          localFrame={globalFrame - activeDlg.startFrame}
          durationFrames={activeDlg.endFrame - activeDlg.startFrame}
          enabled={dialogueBubblesEnabled}
        />
      )}
    </AbsoluteFill>
  );
};

/**
 * S04_05: রাসেলের বারান্দায় প্রত্যাখ্যান ও কলের পাড়ে ঠান্ডা পানি (20.79s)
 * Beat 1: Runa refuses Ma at Rasel's verandah steps (lip-sync + 2-beat dialogue bubbles).
 * Beat 2: Ma bows head sitting quietly on concrete step.
 * Beat 3: Camera pans to tube-well (কলের পাড়) as Ma drinks cold water from her aluminum mug.
 */
export const ShotS04_05: React.FC<SceneProps> = ({ shot, lipsync, dialogueBubblesEnabled }) => {
  const localFrame = useCurrentFrame();
  const globalFrame = shot.startFrame + localFrame;
  const dur = Math.max(1, shot.endFrame - shot.startFrame);

  const activeDlg = getActiveDialogue(shot.dialogue, globalFrame);
  const runaSpeaking = activeDlg?.speaker === "runa";
  const runaMouth = getMouthShapeAtFrame(lipsync, globalFrame, runaSpeaking);

  const sitStart = Math.round(dur * 0.42);
  const waterStart = Math.round(dur * 0.66);

  // Beat transitions
  const inWaterBeat = localFrame >= waterStart;
  const waterT = easeInOutCubic((localFrame - waterStart) / Math.max(1, dur - waterStart));

  // Runa stands blocking verandah during Beat 1, then retreats inside house
  const runaX = interpolate(localFrame, [0, sitStart - 12, sitStart + 40], [1545, 1545, 1720], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const runaOpacity = interpolate(localFrame, [sitStart + 18, sitStart + 45], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Camera framing:
  // Beat 1 & 2: Medium 2-shot of Rasel's verandah steps & tube-well
  // Beat 3: Smooth emotional push-in onto tube-well (কলের পাড়) where Ma drinks cold water
  const focusX = inWaterBeat ? 1470 - 185 * waterT : 1470;
  const focusY = inWaterBeat ? 685 + 25 * waterT : 685;
  const zoom = inWaterBeat ? 1.46 + 0.34 * waterT : 1.46;

  // Aluminum mug lifts gently toward Ma during Beat 3
  const mugLift = interpolate(localFrame, [waterStart + 35, waterStart + 95, dur - 18], [0, 1, 0.85], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const tailDir: TailDirection = "bottom-right";

  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <SharedTextureDefs />
        <CameraRig zoom={zoom} focusX={focusX} focusY={focusY}>
          <CourtyardTwoHouses
            mood="day_muted"
            frame={globalFrame}
            kamalDoorOpen={false}
            raselDoorOpen={localFrame < sitStart + 35}
            calendarCrossedUntil={15}
          >
            {/* Active flowing water at tube-well during Beat 3 */}
            {inWaterBeat && (
              <TubeWellProp
                x={1272}
                y={726}
                scale={0.78}
                waterFlow={localFrame >= waterStart && localFrame <= waterStart + 65}
              />
            )}

            {/* Runa blocking Rasel's verandah steps */}
            {runaOpacity > 0.01 && (
              <g opacity={runaOpacity}>
                <RunaRig
                  x={runaX}
                  y={762}
                  scale={0.98}
                  facing="left"
                  expression={runaSpeaking ? "angry" : "stern"}
                  mouthShape={runaMouth}
                  blink={isBlinkingAtFrame(globalFrame, 31)}
                  breathOffset={getBreathOffset(globalFrame, 7, 1.1)}
                  armPose={runaSpeaking ? "pointing" : "neutral"}
                />
              </g>
            )}

            {/* Ma: Beat 1 standing exhausted -> Beat 2 seated head-down on step -> Beat 3 drinking water at tube-well */}
            {!inWaterBeat ? (
              <g>
                <MaRig
                  x={localFrame < sitStart ? 1388 : 1412}
                  y={localFrame < sitStart ? 824 : 806}
                  scale={1.04}
                  facing="right"
                  age="elderly"
                  posture={localFrame < sitStart ? "standing" : "sitting"}
                  expression={localFrame < sitStart ? "pleading" : "sad"}
                  blink={isBlinkingAtFrame(globalFrame, 19)}
                  breathOffset={getBreathOffset(globalFrame, 2, 1.3)}
                  holdingStick={localFrame < sitStart}
                  holdingBundle={localFrame < sitStart}
                  bundleFuller={false}
                />
                {localFrame >= sitStart && (
                  <ClothBundle x={1355} y={812} scale={0.62} fuller={false} />
                )}
              </g>
            ) : (
              <g>
                <ClothBundle x={1348} y={766} scale={0.58} fuller={false} />
                <MaRig
                  x={1242}
                  y={762}
                  scale={0.98}
                  facing="right"
                  age="elderly"
                  posture="sitting"
                  expression="weary"
                  blink={isBlinkingAtFrame(globalFrame, 19)}
                  breathOffset={getBreathOffset(globalFrame, 4, 1.1)}
                />
                {/* Aluminum mug filling under spout and lifting gently toward Ma's lips */}
                <AluminumMug
                  x={1248 + (1 - mugLift) * 18}
                  y={710 - mugLift * 68}
                  scale={0.82}
                />
              </g>
            )}
          </CourtyardTwoHouses>
        </CameraRig>
        <PaperGrainOverlay opacity={0.065} />
      </svg>

      {activeDlg && (
        <DialogueBubble
          text={activeDlg.text}
          x={1265}
          y={255}
          maxWidth={510}
          tail={tailDir}
          localFrame={globalFrame - activeDlg.startFrame}
          durationFrames={activeDlg.endFrame - activeDlg.startFrame}
          enabled={dialogueBubblesEnabled}
        />
      )}
    </AbsoluteFill>
  );
};
