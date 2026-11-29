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
 * Canonical single-source-of-truth character speaker family matcher (v3 Upgrade 12 & Section 2).
 * Maps age/variant speaker IDs (e.g. "ma_elderly", "rasel_adult", "nati_4yo", "imam_saheb")
 * to canonical role keys ("ma", "rasel", "kamal", "runa", "boro_bhabi", "nati", "imam", "shopkeeper", "clerk").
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
 * Ensures every visual beat syncs 1:1 with the real forced-aligned narration timestamps.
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

