#!/usr/bin/env node
/**
 * Build validated timeline.json from shots.json + timing.json.
 * Derives every boundary once from absolute source timestamps using half-open [startFrame, endFrame).
 */
import fs from "node:fs";

const [shotsPath, timingPath, outPath] = process.argv.slice(2);
if (!shotsPath || !timingPath || !outPath) {
  console.error("Usage: node tools/timeline.mjs <shots.json> <timing.json> <out_timeline.json>");
  process.exit(2);
}

const shotsDoc = JSON.parse(fs.readFileSync(shotsPath, "utf8"));
const timingDoc = JSON.parse(fs.readFileSync(timingPath, "utf8"));
const fps = timingDoc.fps || shotsDoc.fps || 24;
const totalFrames = timingDoc.totalFrames || Math.ceil((timingDoc.audioDurationSeconds || 0) * fps);

const uttByLine = new Map();
for (const u of timingDoc.utterances || []) {
  uttByLine.set(u.line_no, u);
}

function resolveAnchorSeconds(anchor, isEnd) {
  if (!anchor) return null;
  if (typeof anchor === "number") return anchor;
  if (anchor.type === "time") return anchor.seconds;
  if (anchor.type === "line") {
    const u = uttByLine.get(anchor.line_no);
    if (!u) throw new Error(`Missing utterance for line_no=${anchor.line_no}`);
    if (anchor.word_index !== undefined && u.words && u.words[anchor.word_index]) {
      return isEnd ? u.words[anchor.word_index].end : u.words[anchor.word_index].start;
    }
    return isEnd ? u.end : u.start;
  }
  return null;
}

const rawShots = shotsDoc.shots || [];
const resolved = [];

for (let i = 0; i < rawShots.length; i++) {
  const s = rawShots[i];
  let startSec = resolveAnchorSeconds(s.start_anchor, false);
  let endSec = resolveAnchorSeconds(s.end_anchor, true);

  if (i === 0 && (startSec === null || startSec > 0)) {
    startSec = 0;
  }
  const startFrame =
    i === 0
      ? 0
      : startSec !== null
      ? Math.round(startSec * fps)
      : resolved[i - 1].endFrame;

  const endFrame =
    i === rawShots.length - 1
      ? totalFrames
      : endSec !== null
      ? Math.round(endSec * fps)
      : startFrame + Math.max(24, Math.round((s.fallbackDurationSec || 4) * fps));

  resolved.push({
    ...s,
    startFrame,
    endFrame,
  });
}

// Enforce contiguous half-open boundaries without dropping frames
for (let i = 1; i < resolved.length; i++) {
  if (resolved[i].startFrame !== resolved[i - 1].endFrame) {
    resolved[i - 1].endFrame = resolved[i].startFrame;
  }
}
if (resolved.length > 0) {
  resolved[0].startFrame = 0;
  resolved[resolved.length - 1].endFrame = totalFrames;
}

// Validate
for (let i = 0; i < resolved.length; i++) {
  const s = resolved[i];
  if (s.endFrame <= s.startFrame) {
    throw new Error(`Invalid shot range for ${s.shot_id}: [${s.startFrame}, ${s.endFrame})`);
  }
  if (i > 0 && s.startFrame !== resolved[i - 1].endFrame) {
    throw new Error(`Discontinuity at ${s.shot_id}`);
  }
}

const timeline = {
  schema: "bangla-anim.timeline.v1",
  fps,
  durationFrames: totalFrames,
  audioDurationSeconds: timingDoc.audioDurationSeconds,
  dialogueBubblesEnabled: shotsDoc.dialogueBubblesEnabled ?? true,
  shots: resolved,
};

fs.writeFileSync(outPath, JSON.stringify(timeline, null, 2));
console.log(`timeline: shots=${resolved.length} fps=${fps} durationFrames=${totalFrames}`);
