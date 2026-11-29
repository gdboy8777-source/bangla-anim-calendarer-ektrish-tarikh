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
import { PortraitCloseUp } from "../characters/PortraitCloseUp";
import { ClothBundle, DentedTinPlate } from "../props/HeroProps";
import { DialogueBubble } from "../bubbles/DialogueBubble";
import {
  easeInOutCubic,
  getBreathOffset,
  getLineLocalFrame,
  getMouthShapeAtFrame,
  getShotStickyDialogue,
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
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeOpacity="0.94"
      />
      {p2 > 0 && (
        <line
          x1={cx + r}
          y1={cy - r}
          x2={cx + r - 2 * r * p2}
          y2={cy - r + 2 * r * p2}
          stroke={HERO_COLORS.calendarRed}
          strokeWidth="4.4"
          strokeLinecap="round"
          strokeOpacity="0.94"
        />
      )}
    </g>
  );
};

/**
 * S04_03: ক্যালেন্ডারে প্রথম লাল ক্রস (L46-L50) — 4-CUT FEATURE-FILM EDITING + ZERO OCCLUSION!
 * - Cut 1 (0 -> drawStart): Verandah MS as Runa walks cleanly left of Ma (x=1120 -> 888, Ma safely at x=1365 — ZERO blocking!)
 * - Cut 2 (drawStart -> drawEnd): Tight Calendar Macro Push-In showing red X drawn dramatically on day ১১!
 * - Cut 3 (activeDlg runa): Intimate OTS Portrait Close-Up of Runa speaking sternly with Ma's shoulder in blurred FG!
 * - Cut 4 (post-dialogue): Intimate Reaction Portrait Close-Up of silent elderly Ma looking down, then lonely verandah push-in!
 */
export const ShotS04_03: React.FC<SceneProps> = ({ shot, lipsync, dialogueBubblesEnabled }) => {
  const localFrame = useCurrentFrame();
  const globalFrame = shot.startFrame + localFrame;
  const dur = Math.max(1, shot.endFrame - shot.startFrame);

  const sticky = getShotStickyDialogue(shot, globalFrame);
  const activeDlg = sticky.activeDlg;
  const framedDlg = sticky.framedDlg;
  const runaFramed = framedDlg?.speaker === "runa";
  const runaSpeaking = activeDlg?.speaker === "runa";
  const runaMouth = getMouthShapeAtFrame(lipsync, globalFrame, runaSpeaking);

  const drawStart = getLineLocalFrame(shot, 47, 0.56, 0.28);
  const drawEnd = getLineLocalFrame(shot, 47, 0.94, 0.44);
  const dlgStart = getLineLocalFrame(shot, 48, 0.0, 0.47);
  const dlgEnd = getLineLocalFrame(shot, 48, 1.0, 0.58);
  const reactionStart = dlgEnd + 6;
  const reactionEnd = Math.min(dur - 48, reactionStart + Math.max(48, Math.round((dur - reactionStart) * 0.52)));

  // CUT 3: Intimate OTS Portrait Close-Up when Runa speaks harshly (sticky anti-strobe!)
  if (runaFramed && framedDlg) {
    return (
      <AbsoluteFill>
        <PortraitCloseUp
          character="runa"
          mood="day_muted"
          location="verandah"
          frame={globalFrame}
          facing="right"
          expression="stern"
          mouthShape={runaMouth}
          otsForeground="ma"
          propHint="pen"
          cameraStyle="dutch_tense"
          handheld={0.35}
        />
        {activeDlg && (
          <DialogueBubble
            text={activeDlg.text}
            x={1160}
            y={185}
            maxWidth={520}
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

  // CUT 4A: Emotional Silent Reaction Portrait Close-Up on elderly Ma right after Runa's cold words!
  if (localFrame >= reactionStart && localFrame < reactionEnd) {
    return (
      <AbsoluteFill>
        <PortraitCloseUp
          character="ma_elderly"
          mood="day_muted"
          location="verandah"
          frame={globalFrame}
          facing="left"
          expression="sad"
          cameraStyle="slow_push"
          handheld={0.25}
        />
      </AbsoluteFill>
    );
  }

  const drawProgress = interpolate(localFrame, [drawStart, drawEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ZERO OCCLUSION FIX: Runa enters from LEFT courtyard edge (x=540 -> 888) toward calendar,
  // never crossing in front of Ma (seated safely right at x=1365)!
  const walkInStart = Math.max(0, drawStart - 75);
  const exitStart = reactionEnd;
  const exitEnd = Math.min(dur - 12, exitStart + 70);
  const runaX = interpolate(
    localFrame,
    [0, walkInStart, drawStart - 8, exitStart, exitEnd],
    [540, 610, 888, 888, 420],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const isRunaWalkingIn = localFrame >= walkInStart && localFrame < drawStart - 8;
  const isRunaWalkingOut = localFrame >= exitStart && localFrame < exitEnd;
  const runaWalkPhase = isRunaWalkingIn
    ? ((runaX - 610) / 48) * Math.PI
    : isRunaWalkingOut
      ? ((888 - runaX) / 48) * Math.PI
      : 0;
  const runaFacing: "left" | "right" = isRunaWalkingIn ? "right" : localFrame <= drawEnd + 10 ? "left" : "left";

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

  // CUT 2: Tight macro framing on Wall Calendar during drawStart..drawEnd; otherwise smooth verandah push-in
  const isMacroCut = localFrame >= drawStart - 6 && localFrame <= drawEnd + 12;
  const t1 = easeInOutCubic(localFrame / Math.max(1, drawStart));
  const t2 = easeInOutCubic((localFrame - reactionEnd) / Math.max(1, dur - reactionEnd));
  const zoom = isMacroCut ? 1.62 : localFrame < reactionEnd ? 1.0 + 0.1 * t1 : 1.18 + 0.2 * t2;
  const focusX = isMacroCut ? 790 : localFrame < reactionEnd ? 960 : 1210 + 90 * t2;
  const focusY = isMacroCut ? 415 : localFrame < reactionEnd ? 560 : 590 + 30 * t2;

  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <SharedTextureDefs />
        <CameraRig zoom={zoom} focusX={focusX} focusY={focusY} frame={globalFrame} handheld={0.3}>
          <VerandahSet
            mood="day_muted"
            frame={globalFrame}
            calendarCrossedUntil={10}
            calendarMonth="জুলাই • শ্রাবণ"
            bundleFuller={false}
            showBundleOnFloor={true}
          >
            <AnimatedRedCrossOverlay progress={drawProgress} />

            {/* Elderly Ma safely seated on right side of bamboo chouki with REAL hanging legs & feet! */}
            <MaRig
              x={1365}
              y={810}
              scale={1.54}
              facing="left"
              age="elderly"
              posture="sitting"
              seatStyle="bench"
              armAction="holding_plate"
              expression={localFrame > dlgStart ? "sad" : "weary"}
              blink={isBlinkingAtFrame(globalFrame, 17)}
              breathOffset={getBreathOffset(globalFrame, 3, 1.4)}
              showContactShadow={false}
              idPrefix="s0403_ma"
            />

            {runaX > 440 && (
              <RunaRig
                x={runaX}
                y={855}
                scale={1.58}
                facing={runaFacing}
                expression="stern"
                mouthShape={runaMouth}
                blink={isBlinkingAtFrame(globalFrame, 29)}
                breathOffset={getBreathOffset(globalFrame, 9, 1.2)}
                walkPhase={runaWalkPhase}
                armPose={isDrawing ? "holding_pen" : "neutral"}
                penOffset={{ dx: penDx, dy: penDy }}
              />
            )}
          </VerandahSet>
        </CameraRig>
        <PaperGrainOverlay opacity={0.065} />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * S04_04: ১৫ তারিখে পুটলি নামানো ও ২০ হাত উঠান পার হওয়া (L51-L54) — 4-CUT CINEMATIC SEQUENCE!
 * - Cut 1: Kamal's doorway MS — Boro Bhabi carries Ma's cloth bundle out & drops it onto courtyard earth.
 * - Cut 2 (activeDlg boro_bhabi): Intimate OTS Portrait Close-Up of Boro Bhabi speaking coldly!
 * - Cut 3 (maPickup -> 65% cross): Dynamic handheld courtyard tracking shot following frail Ma across the 20-haat yard!
 * - Cut 4 (final 35% of walk): Intimate Moving Portrait Close-Up on elderly Ma clutching her bundle with sad resolve!
 */
export const ShotS04_04: React.FC<SceneProps> = ({ shot, lipsync, dialogueBubblesEnabled }) => {
  const localFrame = useCurrentFrame();
  const globalFrame = shot.startFrame + localFrame;
  const dur = Math.max(1, shot.endFrame - shot.startFrame);

  const sticky = getShotStickyDialogue(shot, globalFrame);
  const activeDlg = sticky.activeDlg;
  const framedDlg = sticky.framedDlg;
  const bhabiFramed = framedDlg?.speaker === "boro_bhabi";
  const bhabiSpeaking = activeDlg?.speaker === "boro_bhabi";
  const bhabiMouth = getMouthShapeAtFrame(lipsync, globalFrame, bhabiSpeaking);

  const l52Start = getLineLocalFrame(shot, 52, 0.0, 0.25);
  const dropFrame = getLineLocalFrame(shot, 52, 0.68, 0.42);
  const l53Start = getLineLocalFrame(shot, 53, 0.0, 0.48);
  const l54Start = getLineLocalFrame(shot, 54, 0.0, 0.71);
  const l54End = dur - 4;
  const maWalkCuStart = Math.min(dur - 48, l54Start + Math.round((l54End - l54Start) * 0.60));

  // CUT 2: Intimate OTS Portrait Close-Up on Boro Bhabi in COURTYARD (ZERO verandah teleport + anti-strobe!)
  if (bhabiFramed && framedDlg) {
    return (
      <AbsoluteFill>
        <PortraitCloseUp
          character="boro_bhabi"
          mood="day_muted"
          location="courtyard"
          frame={globalFrame}
          facing="right"
          expression="stern"
          mouthShape={bhabiMouth}
          otsForeground="ma"
          propHint="hand_gesture_angry"
          cameraStyle="dutch_tense"
          handheld={0.35}
        />
        {activeDlg && (
          <DialogueBubble
            text={activeDlg.text}
            x={1165}
            y={185}
            maxWidth={530}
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

  // CUT 4: Intimate Handheld Moving Portrait CU of elderly Ma crossing the COURTYARD!
  if (localFrame >= maWalkCuStart) {
    return (
      <AbsoluteFill>
        <PortraitCloseUp
          character="ma_elderly"
          mood="day_muted"
          location="courtyard"
          frame={globalFrame}
          facing="right"
          expression="sad"
          propHint="bundle"
          cameraStyle="handheld_raw"
          handheld={0.72}
        />
      </AbsoluteFill>
    );
  }

  const bhabiX = interpolate(
    localFrame,
    [0, l52Start, dropFrame - 18, dropFrame + 24],
    [175, 220, 415, 385],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const bhabiWalking = localFrame >= l52Start && localFrame < dropFrame - 18;
  const bhabiLowering = localFrame >= dropFrame - 20 && localFrame <= dropFrame + 10;
  const bhabiWalkPhase = bhabiWalking ? ((bhabiX - 220) / 36) * Math.PI : 0;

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

  const crossProgress = interpolate(localFrame, [maPickupFrame, l54End], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const trackT = easeInOutCubic(crossProgress);
  const zoom = 1.24 - trackT * 0.14;
  const focusX = 760 + trackT * 420;
  const focusY = 615 + trackT * 15;

  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <SharedTextureDefs />
        <defs>
          <clipPath id="kamalCourtyardClip">
            <rect x={122} y={0} width={1798} height={1080} />
          </clipPath>
        </defs>
        <CameraRig zoom={zoom} focusX={focusX} focusY={focusY} frame={globalFrame} handheld={maIsCrossing ? 0.65 : 0.25}>
          <CourtyardTwoHouses
            mood="day_muted"
            frame={globalFrame}
            kamalDoorOpen={true}
            raselDoorOpen={false}
            calendarCrossedUntil={15}
          >
            <g clipPath="url(#kamalCourtyardClip)">
              <BoroBhabiRig
                x={bhabiX}
                y={762}
                scale={1.04}
                facing="right"
                expression="stern"
                mouthShape={bhabiMouth}
                blink={isBlinkingAtFrame(globalFrame, 23)}
                breathOffset={getBreathOffset(globalFrame, 5, 1.1)}
                walkPhase={bhabiWalkPhase}
                armPose={bhabiLowering ? "lowering" : "folded"}
              />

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
    </AbsoluteFill>
  );
};

/**
 * S04_05: রাসেলের বারান্দায় প্রত্যাখ্যান ও কলের পাড়ে ঠান্ডা পানি (L55-L56) — 4-CUT CINEMATIC SEQUENCE!
 * - Cut 1: Rasel's verandah confrontation MS
 * - Cut 2 (activeDlg runa): Intimate OTS Portrait Close-Up of angry Runa blocking Ma!
 * - Cut 3: Runa shuts Rasel's door; frail Ma sits bowed on verandah steps
 * - Cut 4 (cutToTubeWell): TubeWellCloseUpSet with flowing cold water + final tight Portrait CU of weary Ma!
 */
export const ShotS04_05: React.FC<SceneProps> = ({ shot, lipsync, dialogueBubblesEnabled }) => {
  const localFrame = useCurrentFrame();
  const globalFrame = shot.startFrame + localFrame;
  const dur = Math.max(1, shot.endFrame - shot.startFrame);

  const sticky = getShotStickyDialogue(shot, globalFrame);
  const activeDlg = sticky.activeDlg;
  const framedDlg = sticky.framedDlg;
  const runaFramed = framedDlg?.speaker === "runa";
  const runaSpeaking = activeDlg?.speaker === "runa";
  const runaMouth = getMouthShapeAtFrame(lipsync, globalFrame, runaSpeaking);

  const l55End = getLineLocalFrame(shot, 55, 1.0, 0.39);
  const l56Start = getLineLocalFrame(shot, 56, 0.0, 0.44);
  const cutToTubeWell = getLineLocalFrame(shot, 56, 0.50, 0.72);

  // CUT 2: Intimate OTS Portrait Close-Up on Runa during her refusal dialogue (anti-strobe + Dutch tension!)
  if (runaFramed && framedDlg) {
    return (
      <AbsoluteFill>
        <PortraitCloseUp
          character="runa"
          mood="day_muted"
          location="verandah"
          frame={globalFrame}
          facing="left"
          expression="angry"
          mouthShape={runaMouth}
          otsForeground="ma"
          propHint="hand_gesture_angry"
          cameraStyle="dutch_tense"
          handheld={0.4}
        />
        {activeDlg && (
          <DialogueBubble
            text={activeDlg.text}
            x={740}
            y={185}
            maxWidth={520}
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

  // CUT 4: Dedicated Tube-Well Close-Up Set + closing intimate Portrait CU of weary Ma in COURTYARD!
  if (localFrame >= cutToTubeWell) {
    const cuLocal = localFrame - cutToTubeWell;
    const cuDur = Math.max(1, dur - cutToTubeWell);
    if (cuDur >= 110 && cuLocal >= Math.round(cuDur * 0.62)) {
      return (
        <AbsoluteFill>
          <PortraitCloseUp
            character="ma_elderly"
            mood="day_muted"
            location="courtyard"
            frame={globalFrame}
            facing="right"
            expression="weary"
            cameraStyle="slow_pull"
            handheld={0.3}
          />
        </AbsoluteFill>
      );
    }
    const waterRunning = cuLocal < Math.round(cuDur * 0.48);
    const mugLift = easeInOutCubic(
      interpolate(cuLocal, [Math.round(cuDur * 0.36), Math.round(cuDur * 0.72)], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    );
    const cuZoom = 1.0 + 0.12 * easeInOutCubic(cuLocal / cuDur);

    return (
      <AbsoluteFill>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <SharedTextureDefs />
          <CameraRig zoom={cuZoom} focusX={960} focusY={610} frame={globalFrame} handheld={0.3}>
            <TubeWellCloseUpSet
              mood="day_muted"
              frame={globalFrame}
              waterFlow={waterRunning}
              showBundle={true}
              bundleFuller={false}
            >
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

  // CUT 1 & CUT 3: Verandah confrontation & quiet retreat
  const runaExitStart = l55End + 10;
  const runaExitEnd = Math.min(cutToTubeWell - 20, runaExitStart + 58);
  const runaX = interpolate(localFrame, [0, runaExitStart, runaExitEnd], [1545, 1545, 1785], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const runaExiting = localFrame >= runaExitStart && localFrame < runaExitEnd;
  const runaWalkPhase = runaExiting ? ((runaX - 1545) / 38) * Math.PI : 0;
  const raselDoorOpen = localFrame < runaExitEnd + 6;

  const maSitFrame = l56Start + 8;
  const maX = interpolate(localFrame, [0, 34, maSitFrame - 12, maSitFrame], [1285, 1378, 1378, 1412], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const maWalkingIn = localFrame < 34;
  const maWalkPhase = maWalkingIn ? ((maX - 1285) / 40) * Math.PI : 0;
  const maSeated = localFrame >= maSitFrame;

  const pushT = easeInOutCubic(localFrame / Math.max(1, cutToTubeWell));
  const zoom = 1.38 + pushT * 0.08;

  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <SharedTextureDefs />
        <defs>
          <clipPath id="raselVerandahClip">
            <rect x={0} y={0} width={1756} height={1080} />
          </clipPath>
        </defs>
        <CameraRig zoom={zoom} focusX={1420} focusY={655} frame={globalFrame} handheld={0.3}>
          <CourtyardTwoHouses
            mood="day_muted"
            frame={globalFrame}
            kamalDoorOpen={false}
            raselDoorOpen={raselDoorOpen}
            calendarCrossedUntil={15}
          >
            <g clipPath="url(#raselVerandahClip)">
              {runaX < 1775 && (
                <RunaRig
                  x={runaX}
                  y={762}
                  scale={0.98}
                  facing={runaExiting ? "right" : "left"}
                  expression="stern"
                  mouthShape={runaMouth}
                  blink={isBlinkingAtFrame(globalFrame, 31)}
                  breathOffset={getBreathOffset(globalFrame, 7, 1.1)}
                  walkPhase={runaWalkPhase}
                  armPose="neutral"
                />
              )}
            </g>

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
    </AbsoluteFill>
  );
};
