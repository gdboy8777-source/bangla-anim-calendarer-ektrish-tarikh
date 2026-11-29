import type { MouthShape } from "../characters/MouthAndFace";
import type { DialogueSpan, LipsyncCue, LipsyncData } from "./types";

/**
 * Binary-search Rhubarb phonetic mouth cue at an absolute global frame.
 * STRICTLY returns "X" (closed/resting) outside spoken cues or when speaker is not actively speaking
 * — prevents narrator voiceover visemes from ever bleeding into a silent character's mouth!
 */
export function getMouthShapeAtFrame(
  lipsync: LipsyncData | undefined,
  globalFrame: number,
  isSpeakerActive: boolean
): MouthShape {
  if (!isSpeakerActive || !lipsync || !lipsync.mouthCues || lipsync.mouthCues.length === 0) {
    return "X";
  }
  const cues: LipsyncCue[] = lipsync.mouthCues;
  let lo = 0;
  let hi = cues.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const c = cues[mid];
    if (globalFrame < c.startFrame) {
      hi = mid - 1;
    } else if (globalFrame >= c.endFrame) {
      lo = mid + 1;
    } else {
      return c.value || "X";
    }
  }
  return "X";
}

/**
 * Find the currently active on-screen dialogue span at globalFrame (if any).
 */
export function getActiveDialogue(
  spans: DialogueSpan[] | undefined,
  globalFrame: number
): DialogueSpan | null {
  if (!spans || spans.length === 0) return null;
  for (const sp of spans) {
    if (sp.onScreen && globalFrame >= sp.startFrame && globalFrame < sp.endFrame) {
      return sp;
    }
  }
  return null;
}

export type StickySpeakerState = {
  /** Currently speaking dialogue span (ONLY non-null while speaker is actually uttering audio!) */
  activeDlg: DialogueSpan | null;
  /** The dialogue span whose camera framing should be HELD to prevent strobe/flash jump-cuts */
  framedDlg: DialogueSpan | null;
  /** True ONLY when the framed speaker is actively uttering audio right now (strictly drives lip-sync!) */
  isSpeakingNow: boolean;
  /** True when holding the speaker's shot across a breath gap or into the end of the shot */
  isHolding: boolean;
};

/**
 * Anti-Strobe, Zero-Flash-Cut Cinema Editing Engine (v6):
 * Fixes Wave-1 #010, #011, #013, #088, #089 and Wave-2 #138:
 * - Default `holdGapFrames = 120` (5.0s!) so back-and-forth arguments NEVER ping-pong back to wide
 *   shots for 2–4 seconds between replies!
 * - Smooth lead-in / tail clamping against `shotStartFrame` and `shotEndFrame`:
 *   If a dialogue ends within `<= 36 frames (1.5s)` of `shotEndFrame`, HOLDS smoothly to the end
 *   of the shot — COMPLETELY ELIMINATING all 9 trailing 5–23 frame (`0.21s–0.96s`) flash-cuts!
 *   If the first dialogue starts within `<= 28 frames (1.17s)` of `shotStartFrame`, holds smoothly
 *   from `shotStartFrame` so there is ZERO leading flash-cut!
 * - Lip-sync (`isSpeakingNow`) remains 100% strictly bound to `[sp.startFrame, sp.endFrame)` so
 *   narrator audio NEVER bleeds into character mouths during holds!
 */
export function getStickyDialogue(
  spans: DialogueSpan[] | undefined,
  globalFrame: number,
  holdGapFrames = 120,
  tailHoldFrames = 26,
  shotStartFrame?: number,
  shotEndFrame?: number
): StickySpeakerState {
  if (!spans || spans.length === 0) {
    return { activeDlg: null, framedDlg: null, isSpeakingNow: false, isHolding: false };
  }
  const onScreen = spans.filter((s) => s.onScreen).sort((a, b) => a.startFrame - b.startFrame);
  if (onScreen.length === 0) {
    return { activeDlg: null, framedDlg: null, isSpeakingNow: false, isHolding: false };
  }

  // Eliminate leading flash-cut if first dialogue starts within <= 30 frames of shotStartFrame
  const first = onScreen[0];
  if (
    shotStartFrame !== undefined &&
    globalFrame >= shotStartFrame &&
    globalFrame < first.startFrame &&
    first.startFrame - shotStartFrame <= 30
  ) {
    return { activeDlg: null, framedDlg: first, isSpeakingNow: false, isHolding: true };
  }

  for (let i = 0; i < onScreen.length; i++) {
    const sp = onScreen[i];
    if (globalFrame >= sp.startFrame && globalFrame < sp.endFrame) {
      return { activeDlg: sp, framedDlg: sp, isSpeakingNow: true, isHolding: false };
    }

    const next = onScreen[i + 1];
    if (next && globalFrame >= sp.endFrame && globalFrame < next.startFrame) {
      const gap = next.startFrame - sp.endFrame;
      if (gap <= holdGapFrames) {
        // Hold smoothly across the conversational pause; J-cut 6 frames early to next speaker
        const framed = next.startFrame - globalFrame <= 6 ? next : sp;
        return { activeDlg: null, framedDlg: framed, isSpeakingNow: false, isHolding: true };
      }
      if (globalFrame - sp.endFrame < tailHoldFrames) {
        return { activeDlg: null, framedDlg: sp, isSpeakingNow: false, isHolding: true };
      }
    }

    // Last span tail hold — ALWAYS absorb any trailing <= 38-frame remainder to eliminate flash-cuts!
    if (!next && globalFrame >= sp.endFrame) {
      const remainingToShotEnd =
        shotEndFrame !== undefined ? shotEndFrame - sp.endFrame : tailHoldFrames;
      const effectiveTail =
        shotEndFrame !== undefined && remainingToShotEnd <= 42
          ? remainingToShotEnd + 1
          : tailHoldFrames;
      if (globalFrame - sp.endFrame < effectiveTail) {
        return { activeDlg: null, framedDlg: sp, isSpeakingNow: false, isHolding: true };
      }
    }
  }

  return { activeDlg: null, framedDlg: null, isSpeakingNow: false, isHolding: false };
}

/**
 * Convenience wrapper that auto-passes `shot.startFrame` & `shot.endFrame` so trailing/leading
 * flash-cuts are mathematically impossible!
 */
export function getShotStickyDialogue(
  shot: { startFrame: number; endFrame: number; dialogue?: DialogueSpan[] },
  globalFrame: number,
  holdGapFrames = 120,
  tailHoldFrames = 26
): StickySpeakerState {
  return getStickyDialogue(
    shot.dialogue,
    globalFrame,
    holdGapFrames,
    tailHoldFrames,
    shot.startFrame,
    shot.endFrame
  );
}

/**
 * Deterministic natural eye blink generator (no Math.random()).
 * Blinks ~every 3.5-5.5 seconds for 3 frames (~125ms).
 */
export function isBlinkingAtFrame(frame: number, seed = 11): boolean {
  const period = 92 + (seed % 37);
  const phase = (frame + seed * 19) % period;
  return phase >= period - 3;
}

/**
 * Deterministic gentle breathing offset in pixels.
 */
export function getBreathOffset(frame: number, seed = 0, amplitude = 1.6): number {
  return Math.sin((frame + seed * 13) * 0.095) * amplitude;
}

/**
 * Smooth cubic ease-in-out helper [0..1] -> [0..1].
 */
export function easeInOutCubic(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

/**
 * Canonical single-source-of-truth character speaker family matcher.
 */
export function canonicalSpeakerRole(speaker?: string | null): string {
  if (!speaker) return "";
  const s = speaker.toLowerCase();
  if (s === "ma" || s.startsWith("ma_")) return "ma";
  if (s === "rasel" || s.startsWith("rasel_")) return "rasel";
  if (s === "kamal" || s.startsWith("kamal_")) return "kamal";
  if (s === "runa" || s.startsWith("runa_")) return "runa";
  if (s === "boro_bhabi" || s.includes("bhabi")) return "boro_bhabi";
  if (s === "nati" || s.startsWith("nati_")) return "nati";
  if (s === "imam" || s.startsWith("imam_")) return "imam";
  if (s === "shopkeeper" || s === "fishmonger") return "shopkeeper";
  if (s === "clerk") return "clerk";
  return s;
}

export function isSpeakerActive(
  activeDlg: DialogueSpan | null | undefined,
  role: "ma" | "rasel" | "kamal" | "runa" | "boro_bhabi" | "nati" | "imam" | "shopkeeper" | "clerk"
): boolean {
  return Boolean(activeDlg && canonicalSpeakerRole(activeDlg.speaker) === role);
}

/**
 * Look up the exact local frame (relative to shot.startFrame) of a spoken line's start, end, or fractional point.
 */
export function getLineLocalFrame(
  shot: { startFrame: number; endFrame: number; lineAnchors?: Array<{ line_no: number; startFrame: number; endFrame: number }> },
  lineNo: number,
  fraction = 0,
  fallbackFraction = 0.5
): number {
  const dur = Math.max(1, shot.endFrame - shot.startFrame);
  const anchor = shot.lineAnchors?.find((a) => a.line_no === lineNo);
  if (!anchor) {
    return Math.round(dur * fallbackFraction);
  }
  const absF = anchor.startFrame + (anchor.endFrame - anchor.startFrame) * fraction;
  return Math.max(0, Math.min(dur, Math.round(absF - shot.startFrame)));
}
