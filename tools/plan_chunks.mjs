#!/usr/bin/env node
/**
 * Plan shot-aligned half-open [startFrame, endFrame) chunks for parallel rendering.
 */
import fs from "node:fs";

const [timelinePath, rangeSpec, maxChunksArg, outPath] = process.argv.slice(2);
if (!timelinePath || !rangeSpec || !outPath) {
  console.error("Usage: node tools/plan_chunks.mjs <timeline.json> <rangeSpec> <maxChunks> <out.json>");
  process.exit(2);
}

const timeline = JSON.parse(fs.readFileSync(timelinePath, "utf8"));
const maxChunks = Math.max(1, Math.min(16, parseInt(maxChunksArg || "8", 10)));
const shots = timeline.shots || [];

let selectedShots = shots;
if (rangeSpec === "pilot") {
  // Default pilot: ~90 seconds (2160 frames) or explicit pilot shots tagged in shots.json
  const tagged = shots.filter((s) => s.inPilot);
  if (tagged.length > 0) {
    selectedShots = tagged;
  } else {
    const cap = Math.min(timeline.durationFrames, (timeline.fps || 24) * 90);
    selectedShots = shots.filter((s) => s.startFrame < cap);
  }
} else if (rangeSpec.startsWith("shots:")) {
  const spec = rangeSpec.slice("shots:".length);
  const [a, b] = spec.split("-").map((x) => parseInt(x, 10));
  selectedShots = shots.slice(Math.max(0, a - 1), b);
}

if (selectedShots.length === 0) {
  throw new Error(`No shots selected for range=${rangeSpec}`);
}

const rangeStart = selectedShots[0].startFrame;
const rangeEnd = selectedShots[selectedShots.length - 1].endFrame;
const totalFrames = rangeEnd - rangeStart;
const targetPerChunk = Math.ceil(totalFrames / maxChunks);

const chunks = [];
let curStart = rangeStart;
let curShots = [];
for (let i = 0; i < selectedShots.length; i++) {
  const s = selectedShots[i];
  curShots.push(s.shot_id);
  const curLen = s.endFrame - curStart;
  const isLast = i === selectedShots.length - 1;
  if (isLast || (curLen >= targetPerChunk && chunks.length < maxChunks - 1)) {
    chunks.push({
      chunk_id: chunks.length,
      startFrame: curStart,
      endFrame: s.endFrame,
      cliEndFrameInclusive: s.endFrame - 1,
      frameCount: s.endFrame - curStart,
      shotCount: curShots.length,
    });
    curStart = s.endFrame;
    curShots = [];
  }
}

const plan = {
  schema: "bangla-anim.chunk_plan.v1",
  fps: timeline.fps || 24,
  range: rangeSpec,
  rangeStartFrame: rangeStart,
  rangeEndFrame: rangeEnd,
  totalFrames,
  chunkCount: chunks.length,
  chunks,
};
fs.writeFileSync(outPath, JSON.stringify(plan, null, 2));
console.log(`plan_chunks: range=${rangeSpec} totalFrames=${totalFrames} chunks=${chunks.length}`);
