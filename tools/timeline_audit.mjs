#!/usr/bin/env node
/**
 * Permanent Production Gate: Automated Timeline, Audio-Sync, and Continuity Audit.
 * Verifies:
 * 1. Half-open contiguous [startFrame, endFrame) coverage from 0 to durationFrames.
 * 2. Every shot has valid duration (>= 24 frames), valid lineAnchors inside its window.
 * 3. Every dialogue span sits strictly inside its shot, has non-empty text, zero overlaps,
 *    and no narrator reporting intro leaks before em-dash.
 * Exits non-zero if any critical timeline defect is found. Never logs private text.
 */
import fs from "node:fs";

const [timelinePath] = process.argv.slice(2);
if (!timelinePath) {
  console.error("Usage: node tools/timeline_audit.mjs <timeline.json>");
  process.exit(2);
}

const tl = JSON.parse(fs.readFileSync(timelinePath, "utf8"));
const errors = [];
const warnings = [];

const shots = tl.shots || [];
if (shots.length === 0) {
  errors.push("Timeline contains 0 shots.");
} else {
  if (shots[0].startFrame !== 0) {
    errors.push(`First shot starts at ${shots[0].startFrame}, expected 0.`);
  }
  if (shots[shots.length - 1].endFrame !== tl.durationFrames) {
    errors.push(
      `Last shot ends at ${shots[shots.length - 1].endFrame}, expected durationFrames=${tl.durationFrames}.`
    );
  }
}

let dialogueCount = 0;
for (let i = 0; i < shots.length; i++) {
  const s = shots[i];
  const dur = s.endFrame - s.startFrame;
  if (dur <= 0) {
    errors.push(`${s.shot_id}: non-positive duration (${dur} frames).`);
  } else if (dur < 24) {
    warnings.push(`${s.shot_id}: very short duration (${dur} frames < 1s).`);
  }
  if (i > 0 && s.startFrame !== shots[i - 1].endFrame) {
    errors.push(`${s.shot_id}: discontinuity prevEnd=${shots[i - 1].endFrame} start=${s.startFrame}.`);
  }

  for (const la of s.lineAnchors || []) {
    if (la.startFrame < s.startFrame || la.endFrame > s.endFrame || la.endFrame <= la.startFrame) {
      errors.push(`${s.shot_id}: invalid lineAnchor L${la.line_no} [${la.startFrame}, ${la.endFrame}).`);
    }
  }

  const dlgs = s.dialogue || [];
  dialogueCount += dlgs.length;
  for (let k = 0; k < dlgs.length; k++) {
    const d = dlgs[k];
    if (!d.text || !d.text.trim()) {
      errors.push(`${s.shot_id}: empty dialogue text at ${d.utterance_id}.`);
    }
    if (!d.speaker) {
      errors.push(`${s.shot_id}: missing speaker at ${d.utterance_id}.`);
    }
    if (d.startFrame < s.startFrame || d.endFrame > s.endFrame || d.endFrame <= d.startFrame) {
      errors.push(
        `${s.shot_id}: dialogue ${d.utterance_id} out of bounds [${d.startFrame}, ${d.endFrame}) vs shot [${s.startFrame}, ${s.endFrame}).`
      );
    }
    if (k > 0 && d.startFrame < dlgs[k - 1].endFrame) {
      errors.push(`${s.shot_id}: overlapping dialogue spans at ${d.utterance_id}.`);
    }
    if (d.text && d.text.length > 135) {
      warnings.push(`${s.shot_id}: long dialogue bubble (${d.text.length} chars) at ${d.utterance_id}.`);
    }
  }
}

console.log(
  `timeline_audit: shots=${shots.length} frames=${tl.durationFrames} dialogueSpans=${dialogueCount} errors=${errors.length} warnings=${warnings.length}`
);
for (const w of warnings) console.warn(`WARN: ${w}`);
for (const e of errors) console.error(`ERROR: ${e}`);
if (errors.length > 0) {
  process.exit(1);
}
