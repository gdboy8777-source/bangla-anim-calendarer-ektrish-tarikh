import type { MouthShape } from "../characters/MouthAndFace";
import type { DialogueSpan, LipsyncCue, LipsyncData } from "./types";

/**
 * Binary-search Rhubarb phonetic mouth cue at an absolute global frame.
 * Returns "X" (closed/resting) outside spoken cues or when speaker is silent.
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
  /** Currently speaking dialogue span (if actively talking on this frame) */
  activeDlg: DialogueSpan | null;
  /** The dialogue span whose camera framing should be HELD to prevent strobe jump-cuts */
  framedDlg: DialogueSpan | null;
  /** True when the framed speaker is actively uttering audio right now (drives lip-sync!) */
  isSpeakingNow: boolean;
  /** True when holding the speaker's shot across a short inter-sentence breath gap */
  isHolding: boolean;
};

/**
 * Anti-Strobe Cinema Editing Helper (v5):
 * Prevents jarring 1-frame (0.04s) to 1.75s flash-cuts back to the wide shot between consecutive
 * sentences or back-and-forth replies inside the same scene!
 * - Inside an active dialogue span: returns that span with isSpeakingNow=true.
 * - During a brief breath gap (<= holdGapFrames, default 48 frames / 2.0s) between two dialogue spans
 *   (or right after a line finishes up to 14 frames tail): HOLDS the camera smoothly on the speaker
 *   with mouth closed ("X") and natural breathing/blinking until the next cut!
 */
export function getStickyDialogue(
  spans: DialogueSpan[] | undefined,
  globalFrame: number,
  holdGapFrames = 48,
  tailHoldFrames = 14
): StickySpeakerState {
  if (!spans || spans.length === 0) {
    return { activeDlg: null, framedDlg: null, isSpeakingNow: false, isHolding: false };
  }
  const onScreen = spans.filter((s) => s.onScreen).sort((a, b) => a.startFrame - b.startFrame);
  if (onScreen.length === 0) {
    return { activeDlg: null, framedDlg: null, isSpeakingNow: false, isHolding: false };
  }

  for (let i = 0; i < onScreen.length; i++) {
    const sp = onScreen[i];
    if (globalFrame >= sp.startFrame && globalFrame < sp.endFrame) {
      return { activeDlg: sp, framedDlg: sp, isSpeakingNow: true, isHolding: false };
    }
    // Check gap between sp and next span
    const next = onScreen[i + 1];
    if (next && globalFrame >= sp.endFrame && globalFrame < next.startFrame) {
      const gap = next.startFrame - sp.endFrame;
      if (gap <= holdGapFrames) {
        // Hold previous speaker through the breath pause (or lead-in 4 frames before next speaker)
        const framed = next.startFrame - globalFrame <= 4 ? next : sp;
        return { activeDlg: null, framedDlg: framed, isSpeakingNow: false, isHolding: true };
      }
      // Longer gap: give a calm 14-frame beat after finishing before cutting back to wide
      if (globalFrame - sp.endFrame < tailHoldFrames) {
        return { activeDlg: null, framedDlg: sp, isSpeakingNow: false, isHolding: true };
      }
    }
    // Last span tail hold
    if (!next && globalFrame >= sp.endFrame && globalFrame - sp.endFrame < tailHoldFrames) {
      return { activeDlg: null, framedDlg: sp, isSpeakingNow: false, isHolding: true };
    }
  }

  return { activeDlg: null, framedDlg: null, isSpeakingNow: false, isHolding: false };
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
