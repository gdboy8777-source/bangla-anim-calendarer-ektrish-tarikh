#!/usr/bin/env node
/**
 * Build validated timeline.json from shots.json + timing.json.
 * - Half-open [startFrame, endFrame) intervals covering 0..totalFrames contiguously.
 * - Emits exact numeric lineAnchors [{ line_no, startFrame, endFrame }] per shot
 *   so every visual beat syncs directly to the actual narration timestamps (zero guesswork).
 * - Emits exact word-timed on-screen dialogue spans (stripping narrator intro clauses
 *   before em-dash and splitting long quotes into readable 1-2 line beats).
 * - Zero private story text is ever logged to stdout/stderr.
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

const REPORTING_VERBS = [
  "কইতো",
  "কইলো",
  "কইলাম",
  "কইতাম",
  "জিগাইতো",
  "ডাকলো",
  "ডাকতো",
  "দিতো",
  "দিলো",
  "উঠলো",
  "গেলো",
  "করতো",
  "বললো",
  "বলতো",
  "বলে",
  "লিখছে",
];

function extractDialogueBeats(utt, speaker, shotStartFrame, shotEndFrame) {
  const words = utt.words || [];
  let startWordIdx = 0;
  const getW = (w) => String(w?.text ?? w?.word ?? "");

  const dashIdx = words.findIndex((w) => {
    const t = getW(w);
    return t === "—" || t === "-" || t === "–";
  });
  if (dashIdx > 0 && dashIdx < words.length - 1) {
    const prevWord = getW(words[dashIdx - 1]).replace(/[।,?!:;]/g, "");
    const introRatio = dashIdx / words.length;
    if (
      REPORTING_VERBS.some((v) => prevWord.endsWith(v)) ||
      (introRatio < 0.58 && dashIdx >= 2 && dashIdx <= 14)
    ) {
      startWordIdx = dashIdx + 1;
    }
  }

  const spokenWords = words.slice(startWordIdx);
  if (spokenWords.length === 0) {
    return [
      {
        utterance_id: utt.utterance_id,
        speaker,
        text: utt.text,
        startFrame: Math.max(shotStartFrame, Math.round(utt.start * fps)),
        endFrame: Math.min(
          shotEndFrame,
          Math.max(Math.round(utt.start * fps) + 12, Math.round(utt.end * fps))
        ),
        onScreen: true,
      },
    ];
  }

  const beats = [];
  let cur = [];
  let curLen = 0;
  for (let i = 0; i < spokenWords.length; i++) {
    const w = spokenWords[i];
    const wt = getW(w);
    cur.push(w);
    curLen += wt.length + 1;
    const endsSentence = /[।?!]$/.test(wt);
    const isLast = i === spokenWords.length - 1;
    const remainingWords = spokenWords.length - 1 - i;

    if (isLast || (endsSentence && curLen >= 42 && remainingWords >= 3) || curLen >= 92) {
      const text = cur.map((x) => getW(x)).join(" ").trim();
      const sF = Math.max(shotStartFrame, Math.round(cur[0].start * fps));
      const eF = Math.min(
        shotEndFrame,
        Math.max(sF + 18, Math.round(cur[cur.length - 1].end * fps))
      );
      if (text && eF > sF) {
        beats.push({
          utterance_id: `${utt.utterance_id}_b${beats.length}`,
          line_no: utt.line_no,
          speaker,
          text,
          startFrame: sF,
          endFrame: eF,
          onScreen: true,
        });
      }
      cur = [];
      curLen = 0;
    }
  }
  return beats;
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

// Populate exact numeric lineAnchors and timed on-screen dialogue spans per shot
let totalDialogueSpans = 0;
for (const s of resolved) {
  const lineStart = s.start_anchor?.line_no;
  const lineEnd = s.end_anchor?.line_no;
  const lineAnchors = [];
  if (typeof lineStart === "number" && typeof lineEnd === "number") {
    for (let ln = lineStart; ln <= lineEnd; ln++) {
      const u = uttByLine.get(ln);
      if (!u) continue;
      const sf = Math.max(s.startFrame, Math.round(u.start * fps));
      const ef = Math.min(s.endFrame, Math.max(sf + 1, Math.round(u.end * fps)));
      lineAnchors.push({ line_no: ln, startFrame: sf, endFrame: ef });
    }
  }
  s.lineAnchors = lineAnchors;

  const spans = [];
  for (const ds of s.dialogue_speakers || []) {
    const u = uttByLine.get(ds.line_no);
    if (!u) continue;
    const beats = extractDialogueBeats(u, ds.speaker, s.startFrame, s.endFrame);
    spans.push(...beats);
  }
  spans.sort((a, b) => a.startFrame - b.startFrame);
  for (let k = 1; k < spans.length; k++) {
    if (spans[k].startFrame < spans[k - 1].endFrame) {
      spans[k - 1].endFrame = Math.max(spans[k - 1].startFrame + 6, spans[k].startFrame);
    }
  }
  s.dialogue = spans;
  totalDialogueSpans += spans.length;
}

// Strict structural validation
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
console.log(
  `timeline: shots=${resolved.length} fps=${fps} durationFrames=${totalFrames} dialogueSpans=${totalDialogueSpans}`
);
