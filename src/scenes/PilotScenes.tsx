import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { SharedTextureDefs, PaperGrainOverlay } from "../styles/textures";
import { HERO_COLORS } from "../styles/palette";
import { CameraRig } from "../camera/CameraRig";
import { VerandahSet } from "../environments/VerandahSet";
import { CourtyardTwoHouses } from "../environments/CourtyardTwoHouses";
import { TubeWellCloseUpSet } from "../environments/TubeWellCloseUpSet";
import { MaRig } from "../characters/MaRig";
import { BoroBhabiRig, RunaRig } from "../characters/FamilyRigs";
import { ClothBundle, DentedTinPlate } from "../props/HeroProps";
import { DialogueBubble, ScreenRect } from "../bubbles/DialogueBubble";
import {
  easeInOutCubic,
  getActiveDialogue,
  getBreathOffset,
  getLineLocalFrame,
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
  const p1 = Math.min(1, progress * 2);
  const p2 = Math.max(0, (progress - 0.5) * 2);
  const cx = 760;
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
 * S04_03: ক্যালেন্ডারে প্রথম লাল ক্রস (L46-L50)
 * - Beat timings synced 1:1 to exact forced-aligned lineAnchors (L47 red cross -> L48 dialogue -> L49-L50 push-in on Ma).
 * - Strict 2-arm RunaRig holding red pen (zero extra/detached limbs).
 * - Runa walks organically off-screen right after speaking (zero ghost opacity fade).
 * - Camera clamped strictly inside 0..1920x0..1080 (zero black bars).
 */
export const ShotS04_03: React.FC<SceneProps> = ({ shot, lipsync, dialogueBubblesEnabled }) => {
  const localFrame = useCurrentFrame();
  const globalFrame = shot.startFrame + localFrame;
  const dur = Math.max(1, shot.endFrame - shot.startFrame);

  const activeDlg = getActiveDialogue(shot.dialogue, globalFrame);
  const runaSpeaking = activeDlg?.speaker === "runa";
  const runaMouth = getMouthShapeAtFrame(lipsync, globalFrame, runaSpeaking);

  // Exact audio-synced beat anchors from timing.json
  const drawStart = getLineLocalFrame(shot, 47, 0.56, 0.28);
  const drawEnd = getLineLocalFrame(shot, 47, 0.94, 0.44);
  const dlgStart = getLineLocalFrame(shot, 48, 0.0, 0.47);
  const dlgEnd = getLineLocalFrame(shot, 48, 1.0, 0.58);
  const exitStart = dlgEnd + 14;
  const exitEnd = Math.min(dur - 20, exitStart + 115);

  const drawProgress = interpolate(localFrame, [drawStart, drawEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Runa walks in smoothly from right, pauses beside calendar to mark X, speaks to Ma, then walks physically off-screen right
  const walkInStart = Math.max(0, drawStart - 75);
  const runaX = interpolate(
    localFrame,
    [0, walkInStart, drawStart - 10, exitStart, exitEnd],
    [1640, 1420, 892, 910, 2060],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const isRunaWalkingIn = localFrame >= walkInStart && localFrame < drawStart - 10;
  const isRunaWalkingOut = localFrame >= exitStart && localFrame < exitEnd;
  const runaWalkPhase = isRunaWalkingIn
    ? ((1420 - runaX) / 48) * Math.PI
    : isRunaWalkingOut
      ? ((runaX - 910) / 52) * Math.PI
      : 0;
  const runaFacing: "left" | "right" = localFrame < drawEnd + 8 ? "left" : "right";

  // Runa's single anatomical front arm moves the red pen tip cleanly across the X strokes
  const isDrawing = localFrame >= drawStart - 12 && localFrame <= drawEnd + 10;
  const penDx = isDrawing
    ? drawProgress < 0.5
      ? -8 + drawProgress * 32
      : 8 - (drawProgress - 0.5) * 32
    : 0;
  const penDy = isDrawing
    ? drawProgress < 0.5
      ? -12 + drawProgress * 26
      : -12 + (drawProgress - 0.5) * 26
    : 0;

  // Smooth clamped camera choreography
  const t1 = easeInOutCubic(localFrame / Math.max(1, drawStart));
  const t2 = easeInOutCubic((localFrame - exitStart) / Math.max(1, dur - exitStart));
  const zoom = localFrame < exitStart ? 1.0 + 0.14 * t1 : 1.14 + 0.24 * t2;
  const focusX = localFrame < exitStart ? 960 - 40 * t1 : 920 + 260 * t2;
  const focusY = localFrame < exitStart ? 540 - 10 * t1 : 530 + 60 * t2;

  const avoidRects: ScreenRect[] = [
    { x: 600, y: 170, w: 320, h: 380 }, // Wall calendar
    { x: 820, y: 390, w: 180, h: 200 }, // Runa head
    { x: 1150, y: 410, w: 220, h: 240 }, // Ma head
  ];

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
            <AnimatedRedCrossOverlay progress={drawProgress} />

            {/* Elderly Ma seated on bamboo chouki holding her tin plate directly in her rig */}
            <MaRig
              x={1270}
              y={776}
              scale={1.56}
              facing="left"
              age="elderly"
              posture="sitting"
              armAction="holding_plate"
              expression={localFrame > dlgStart ? "sad" : "weary"}
              blink={isBlinkingAtFrame(globalFrame, 17)}
              breathOffset={getBreathOffset(globalFrame, 3, 1.4)}
              showContactShadow={false}
            />

            {/* Runa with strict 2-arm ownership & real walk cycle (never opacity-faded) */}
            {runaX < 2040 && (
              <RunaRig
                x={runaX}
                y={855}
                scale={1.62}
                facing={runaFacing}
                expression={runaSpeaking ? "stern" : "neutral"}
                mouthShape={runaMouth}
                blink={isBlinkingAtFrame(globalFrame, 29)}
                breathOffset={getBreathOffset(globalFrame, 9, 1.2)}
                walkPhase={runaWalkPhase}
                armPose={isDrawing ? "holding_pen" : runaSpeaking ? "pointing" : "neutral"}
                penOffset={{ dx: penDx, dy: penDy }}
              />
            )}
          </VerandahSet>
        </CameraRig>
        <PaperGrainOverlay opacity={0.065} />
      </svg>

      {activeDlg && (
        <DialogueBubble
          text={activeDlg.text}
          x={1185}
          y={215}
          maxWidth={480}
          tail="bottom-left"
          localFrame={globalFrame - activeDlg.startFrame}
          durationFrames={activeDlg.endFrame - activeDlg.startFrame}
          avoidRects={avoidRects}
          enabled={dialogueBubblesEnabled}
        />
      )}
    </AbsoluteFill>
  );
};

/**
 * S04_04: ১৫ তারিখে পুটলি নামানো ও ২০ হাত উঠান পার হওয়া (L51-L54)
 * - L52: Boro Bhabi walks out of Kamal's open door carrying bundle/plate and sets them down on courtyard earth.
 * - L53: Boro Bhabi speaks coldly (lip-sync + collision-free bubble).
 * - L54: Ma walks physically OUT through Kamal's doorway (zero sudden pop-in!), picks up her bundle at continuous
 *   contact, and walks LEFT -> RIGHT across the 20-haat courtyard with zero foot-sliding and clamped camera track!
 */
export const ShotS04_04: React.FC<SceneProps> = ({ shot, lipsync, dialogueBubblesEnabled }) => {
  const localFrame = useCurrentFrame();
  const globalFrame = shot.startFrame + localFrame;
  const dur = Math.max(1, shot.endFrame - shot.startFrame);

  const activeDlg = getActiveDialogue(shot.dialogue, globalFrame);
  const bhabiSpeaking = activeDlg?.speaker === "boro_bhabi";
  const bhabiMouth = getMouthShapeAtFrame(lipsync, globalFrame, bhabiSpeaking);

  // Exact forced-aligned audio anchors
  const l52Start = getLineLocalFrame(shot, 52, 0.0, 0.25);
  const dropFrame = getLineLocalFrame(shot, 52, 0.68, 0.42);
  const l53Start = getLineLocalFrame(shot, 53, 0.0, 0.48);
  const l53End = getLineLocalFrame(shot, 53, 1.0, 0.67);
  const l54Start = getLineLocalFrame(shot, 54, 0.0, 0.71);
  const l54End = dur - 4;

  // Boro Bhabi walks out of Kamal's door (x=175 -> 405), lowers bundle at dropFrame, then steps back slightly
  const bhabiX = interpolate(
    localFrame,
    [0, l52Start, dropFrame - 18, dropFrame + 24],
    [175, 220, 415, 385],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const bhabiWalking = localFrame >= l52Start && localFrame < dropFrame - 18;
  const bhabiLowering = localFrame >= dropFrame - 20 && localFrame <= dropFrame + 10;
  const bhabiWalkPhase = bhabiWalking ? ((bhabiX - 220) / 36) * Math.PI : 0;

  // Ma emerges physically from Kamal's doorway during L53 (x=168 -> 468), picks up bundle at l54Start, walks L->R to x=1265
  const maEmergeStart = Math.max(dropFrame + 16, l53Start - 12);
  const maPickupFrame = l54Start;
  const maX = interpolate(
    localFrame,
    [maEmergeStart, maPickupFrame - 8, maPickupFrame + 8, l54End],
    [168, 468, 478, 1265],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const maY = interpolate(localFrame, [maEmergeStart, maPickupFrame - 10], [762, 868], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const maIsEmerging = localFrame >= maEmergeStart && localFrame < maPickupFrame - 8;
  const maIsCrossing = localFrame >= maPickupFrame + 8 && localFrame < l54End;
  const maHasPickedBundle = localFrame >= maPickupFrame;
  const maWalkPhase = maIsEmerging
    ? ((maX - 168) / 40) * Math.PI
    : maIsCrossing
      ? ((maX - 478) / 48) * Math.PI
      : 0;

  // Bundle lifecycle: carried by Bhabi -> lowered onto ground at x=495 -> picked up seamlessly by Ma at maPickupFrame
  const bundleDropped = localFrame >= dropFrame;
  const bundleOnGround = localFrame >= dropFrame - 16 && !maHasPickedBundle;
  const bundleX = localFrame < dropFrame - 16 ? bhabiX + 42 : 495;
  const bundleY =
    localFrame < dropFrame - 16
      ? 682
      : interpolate(localFrame, [dropFrame - 16, dropFrame], [718, 848], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const dustOpacity = interpolate(localFrame, [dropFrame, dropFrame + 8, dropFrame + 32], [0, 0.42, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Strictly clamped camera tracking (ZERO black edges possible!)
  const crossProgress = interpolate(localFrame, [maPickupFrame, l54End], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const trackT = easeInOutCubic(crossProgress);
  const zoom = 1.24 - trackT * 0.14;
  const focusX = 760 + trackT * 420;
  const focusY = 615 + trackT * 15;

  const avoidRects: ScreenRect[] = [
    { x: 260, y: 460, w: 220, h: 300 }, // Boro Bhabi
    { x: 420, y: 580, w: 200, h: 300 }, // Ma emerging
  ];

  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <SharedTextureDefs />
        <defs>
          {/* Doorway clip mask so characters physically emerge from inside Kamal's open door */}
          <clipPath id="kamalCourtyardClip">
            <rect x={122} y={0} width={1798} height={1080} />
          </clipPath>
        </defs>
        <CameraRig zoom={zoom} focusX={focusX} focusY={focusY}>
          <CourtyardTwoHouses
            mood="day_muted"
            frame={globalFrame}
            kamalDoorOpen={true}
            raselDoorOpen={false}
            calendarCrossedUntil={15}
          >
            <g clipPath="url(#kamalCourtyardClip)">
              {/* Boro Bhabi stepping out of Kamal's house LEFT */}
              <BoroBhabiRig
                x={bhabiX}
                y={762}
                scale={1.04}
                facing="right"
                expression={bhabiSpeaking ? "stern" : "neutral"}
                mouthShape={bhabiMouth}
                blink={isBlinkingAtFrame(globalFrame, 23)}
                breathOffset={getBreathOffset(globalFrame, 5, 1.1)}
                walkPhase={bhabiWalkPhase}
                armPose={bhabiLowering ? "lowering" : bhabiSpeaking ? "pointing" : "folded"}
              />

              {/* Bundle & plate carried by Bhabi -> lowered onto courtyard earth -> picked up cleanly by Ma */}
              {!maHasPickedBundle && localFrame >= l52Start && (
                <g>
                  {dustOpacity > 0.01 && (
                    <ellipse
                      cx={495}
                      cy={858}
                      rx={44}
                      ry={11}
                      fill="#C8BDA8"
                      opacity={dustOpacity}
                      filter="url(#softMistBlur)"
                    />
                  )}
                  <ClothBundle x={bundleX} y={bundleY} scale={0.74} fuller={false} />
                  {bundleDropped && bundleOnGround && <DentedTinPlate x={556} y={866} scale={0.8} />}
                </g>
              )}

              {/* Ma emerging physically through Kamal's door, collecting bundle, and walking L -> R */}
              {localFrame >= maEmergeStart && (
                <MaRig
                  x={maX}
                  y={maY}
                  scale={1.06}
                  facing="right"
                  age="elderly"
                  posture={maIsEmerging || maIsCrossing ? "walking" : "standing"}
                  walkPhase={maWalkPhase}
                  expression="sad"
                  blink={isBlinkingAtFrame(globalFrame, 41)}
                  breathOffset={getBreathOffset(globalFrame, 11, 1.3)}
                  holdingStick={true}
                  holdingBundle={maHasPickedBundle}
                  bundleFuller={false}
                />
              )}
            </g>
          </CourtyardTwoHouses>
        </CameraRig>
        <PaperGrainOverlay opacity={0.065} />
      </svg>

      {activeDlg && (
        <DialogueBubble
          text={activeDlg.text}
          x={680}
          y={205}
          maxWidth={530}
          tail="bottom-left"
          localFrame={globalFrame - activeDlg.startFrame}
          durationFrames={activeDlg.endFrame - activeDlg.startFrame}
          avoidRects={avoidRects}
          enabled={dialogueBubblesEnabled}
        />
      )}
    </AbsoluteFill>
  );
};

/**
 * S04_05: রাসেলের বারান্দায় প্রত্যাখ্যান ও কলের পাড়ে ঠান্ডা পানি (L55-L56)
 * - L55: Runa blocks Ma at Rasel's verandah steps (lip-sync + 2-beat collision-free dialogue bubbles).
 * - L56 Part A: Runa walks physically INSIDE Rasel's doorway (clipped cleanly behind doorframe as door shuts,
 *   ZERO ghost opacity fade!); Ma walks 2 steps and sits head-bowed on the concrete step.
 * - L56 Part B: CLEAN MOTIVATED CUT to dedicated TubeWellCloseUpSet (ZERO teleport!) where Ma's own hand
 *   fills and lifts the aluminum mug under the cold water stream to drink!
 */
export const ShotS04_05: React.FC<SceneProps> = ({ shot, lipsync, dialogueBubblesEnabled }) => {
  const localFrame = useCurrentFrame();
  const globalFrame = shot.startFrame + localFrame;
  const dur = Math.max(1, shot.endFrame - shot.startFrame);

  const activeDlg = getActiveDialogue(shot.dialogue, globalFrame);
  const runaSpeaking = activeDlg?.speaker === "runa";
  const runaMouth = getMouthShapeAtFrame(lipsync, globalFrame, runaSpeaking);

  // Exact forced-aligned audio beat boundaries
  const l55End = getLineLocalFrame(shot, 55, 1.0, 0.39);
  const l56Start = getLineLocalFrame(shot, 56, 0.0, 0.44);
  // L56 sentence 3 ("কলের পাড় থেইকা এক মগ ঠান্ডা পানি খাইয়া...") starts ~52% into L56
  const cutToTubeWell = getLineLocalFrame(shot, 56, 0.50, 0.72);

  // PART B: Dedicated intimate Tube-Well Close-Up Set (clean motivated film cut — ZERO teleport!)
  if (localFrame >= cutToTubeWell) {
    const cuLocal = localFrame - cutToTubeWell;
    const cuDur = Math.max(1, dur - cutToTubeWell);
    const waterRunning = cuLocal < Math.round(cuDur * 0.44);
    const mugLift = easeInOutCubic(
      interpolate(cuLocal, [Math.round(cuDur * 0.36), Math.round(cuDur * 0.78)], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    );
    const cuZoom = 1.0 + 0.1 * easeInOutCubic(cuLocal / cuDur);

    return (
      <AbsoluteFill>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <SharedTextureDefs />
          <CameraRig zoom={cuZoom} focusX={960} focusY={610}>
            <TubeWellCloseUpSet
              mood="day_muted"
              frame={globalFrame}
              waterFlow={waterRunning}
              showBundle={true}
              bundleFuller={false}
            >
              {/* Elderly Ma seated beside tube-well lifting aluminum mug directly in her own hand */}
              <MaRig
                x={865}
                y={882}
                scale={1.85}
                facing="right"
                age="elderly"
                posture="sitting"
                armAction="holding_mug"
                actionLift={mugLift}
                expression="weary"
                blink={isBlinkingAtFrame(globalFrame, 19)}
                breathOffset={getBreathOffset(globalFrame, 4, 1.4)}
              />
            </TubeWellCloseUpSet>
          </CameraRig>
          <PaperGrainOverlay opacity={0.065} />
        </svg>
      </AbsoluteFill>
    );
  }

  // PART A: Rasel's verandah refusal & Ma sitting head-bowed on concrete steps
  const runaExitStart = l55End + 10;
  const runaExitEnd = Math.min(cutToTubeWell - 20, runaExitStart + 58);
  const runaX = interpolate(localFrame, [0, runaExitStart, runaExitEnd], [1545, 1545, 1785], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const runaExiting = localFrame >= runaExitStart && localFrame < runaExitEnd;
  const runaWalkPhase = runaExiting ? ((runaX - 1545) / 38) * Math.PI : 0;
  const raselDoorOpen = localFrame < runaExitEnd + 6;

  // Ma walks 2 small steps forward to verandah step, then sits down head bowed
  const maSitFrame = l56Start + 8;
  const maX = interpolate(localFrame, [0, 34, maSitFrame - 12, maSitFrame], [1285, 1378, 1378, 1412], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const maWalkingIn = localFrame < 34;
  const maWalkPhase = maWalkingIn ? ((maX - 1285) / 40) * Math.PI : 0;
  const maSeated = localFrame >= maSitFrame;

  // Strictly clamped camera framing on Rasel's verandah RIGHT (ZERO black bars!)
  const pushT = easeInOutCubic(localFrame / Math.max(1, cutToTubeWell));
  const zoom = 1.38 + pushT * 0.08;

  const avoidRects: ScreenRect[] = [
    { x: 1120, y: 430, w: 220, h: 360 }, // Ma
    { x: 1380, y: 380, w: 240, h: 380 }, // Runa & calendar
  ];

  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <SharedTextureDefs />
        <defs>
          {/* Clip Runa cleanly inside Rasel's doorframe as she walks back indoors */}
          <clipPath id="raselVerandahClip">
            <rect x={0} y={0} width={1756} height={1080} />
          </clipPath>
        </defs>
        <CameraRig zoom={zoom} focusX={1420} focusY={655}>
          <CourtyardTwoHouses
            mood="day_muted"
            frame={globalFrame}
            kamalDoorOpen={false}
            raselDoorOpen={raselDoorOpen}
            calendarCrossedUntil={15}
          >
            {/* Runa walks physically inside Rasel's doorway (never opacity-faded!) */}
            <g clipPath="url(#raselVerandahClip)">
              {runaX < 1775 && (
                <RunaRig
                  x={runaX}
                  y={762}
                  scale={0.98}
                  facing={runaExiting ? "right" : "left"}
                  expression={runaSpeaking ? "angry" : "stern"}
                  mouthShape={runaMouth}
                  blink={isBlinkingAtFrame(globalFrame, 31)}
                  breathOffset={getBreathOffset(globalFrame, 7, 1.1)}
                  walkPhase={runaWalkPhase}
                  armPose={runaSpeaking ? "pointing" : "neutral"}
                />
              )}
            </g>

            {/* Ma arrives at step, then sits quietly head bowed with bundle resting beside her */}
            {maSeated && <ClothBundle x={1350} y={818} scale={0.6} fuller={false} />}
            <MaRig
              x={maX}
              y={maSeated ? 806 : 828}
              scale={1.04}
              facing="right"
              age="elderly"
              posture={maSeated ? "sitting" : maWalkingIn ? "walking" : "standing"}
              walkPhase={maWalkPhase}
              expression={maSeated ? "sad" : "pleading"}
              blink={isBlinkingAtFrame(globalFrame, 19)}
              breathOffset={getBreathOffset(globalFrame, 2, 1.3)}
              holdingStick={!maSeated}
              holdingBundle={!maSeated}
              bundleFuller={false}
            />
          </CourtyardTwoHouses>
        </CameraRig>
        <PaperGrainOverlay opacity={0.065} />
      </svg>

      {activeDlg && (
        <DialogueBubble
          text={activeDlg.text}
          x={1160}
          y={205}
          maxWidth={510}
          tail="bottom-right"
          localFrame={globalFrame - activeDlg.startFrame}
          durationFrames={activeDlg.endFrame - activeDlg.startFrame}
          avoidRects={avoidRects}
          enabled={dialogueBubblesEnabled}
        />
      )}
    </AbsoluteFill>
  );
};
