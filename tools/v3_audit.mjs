#!/usr/bin/env node
/**
 * Permanent Production Gate (Bangla Remotion Animation Studio v3 Compliance Audit)
 * Runs in BOTH `check.yml` (source audit) and `render.yml` (source + timeline audit):
 * - A1/A3: 100% shot handler coverage (every shot in timeline.json has an explicit scene handler)
 * - A4: Pure spoken dialogue bubbles (ZERO Bengali narrator reporting-verb / VO leaks)
 * - A5: Canonical speaker mapping (zero raw activeDlg?.speaker === "..." mismatches in Seq*.tsx)
 * - A6: Pure-2D determinism (zero Three.js/WebGL, zero Math.random/Date.now, zero ghost opacity fades)
 * - Security/Privacy: zero leaked PAT tokens (github_pat_ / ghp_) in repository sources
 *
 * Usage: node tools/v3_audit.mjs [optional_path_to_timeline.json]
 */
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const srcDir = path.join(rootDir, "src");
const timelinePath = process.argv[2] || null;

const errors = [];
const warnings = [];

const walkFiles = (dir) => {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full));
    else if (/\.(ts|tsx|mjs|js|py|yml|yaml)$/.test(entry.name)) out.push(full);
  }
  return out;
};

const srcFiles = walkFiles(srcDir);
const allSceneTexts = [];

for (const file of srcFiles) {
  const rel = path.relative(rootDir, file);
  const txt = fs.readFileSync(file, "utf8");
  const codeOnly = txt.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");

  // 1. Pure-2D determinism & stack compliance
  if (/@remotion\/three|from\s+["']three["']|THREE\./.test(codeOnly)) {
    errors.push(`[A6 3D Forbidden] ${rel} imports 3D/Three.js`);
  }
  if (/\bMath\.random\s*\(|\bDate\.now\s*\(|\bnew\s+Date\s*\(/.test(codeOnly)) {
    errors.push(`[A6 Non-deterministic] ${rel} uses Math.random() or Date.now()`);
  }

  // 2. Security / Token leakage check
  if (/github_pat_[A-Za-z0-9_]+|ghp_[A-Za-z0-9]+/.test(txt)) {
    errors.push(`[SECURITY] ${rel} contains a GitHub PAT token!`);
  }

  // 3. Scene-specific v3 guards
  if (rel.startsWith("src/scenes/")) {
    allSceneTexts.push(txt);
    // Catch raw un-normalized speaker comparisons in Seq*.tsx
    if (/Seq\d+_\d+\.tsx$/.test(rel)) {
      const rawMatches = txt.match(/activeDlg\?\.speaker\s*===\s*["'][^"']+["']/g);
      if (rawMatches) {
        errors.push(`[A5 Speaker-ID] ${rel} uses raw activeDlg?.speaker === instead of isSpeakerActive(): ${rawMatches.join(", ")}`);
      }
    }
    // Catch character ghost opacity fades on character groups
    if (/<g[^>]*opacity=\{[^}]*(fade|ghost|alpha)[^}]*\}[^>]*>\s*<(MaRig|RaselRig|KamalRig|RunaRig|BoroBhabiRig)/.test(txt)) {
      errors.push(`[A6 Ghost Fade] ${rel} applies opacity fade to a character rig`);
    }
  }
}

// Gather all implemented shot_ids across src/scenes/*
const combinedScenes = allSceneTexts.join("\n");
const implementedShots = new Set();
for (const m of combinedScenes.matchAll(/case\s+["'](S\d+_\d+)["']\s*:/g)) {
  implementedShots.add(m[1]);
}
for (const m of combinedScenes.matchAll(/shot\.shot_id\s*===\s*["'](S\d+_\d+)["']/g)) {
  implementedShots.add(m[1]);
}

// Known canonical speaker roles
const VALID_ROLES = new Set([
  "ma",
  "rasel",
  "kamal",
  "runa",
  "boro_bhabi",
  "nati",
  "imam",
  "shopkeeper",
  "clerk",
  "narrator",
]);

const canonicalSpeakerRole = (speaker) => {
  if (!speaker) return "";
  if (speaker === "ma" || speaker.startsWith("ma_")) return "ma";
  if (speaker === "rasel" || speaker.startsWith("rasel_")) return "rasel";
  if (speaker === "kamal" || speaker.startsWith("kamal_")) return "kamal";
  if (speaker === "nati" || speaker.startsWith("nati_")) return "nati";
  if (speaker === "imam" || speaker.startsWith("imam_")) return "imam";
  if (speaker === "boro_bhabi" || speaker.includes("bhabi")) return "boro_bhabi";
  if (speaker === "runa") return "runa";
  if (speaker === "shopkeeper" || speaker.includes("shop")) return "shopkeeper";
  if (speaker === "clerk") return "clerk";
  return speaker;
};

// Bengali narrator reporting verb leak detector (inside dialogue bubble text)
const NARRATOR_LEAK_RE = /(?:^|[\s,।])(বললো|বলতো|বললেন|বললেন,|বলল|ডাকলো|ডাকলেন|ডাকতো|কইলো|জিজ্ঞেস করলো|উত্তর দিলো|মৃদু হাসি দিয়ে|আঁচলের খুঁট|কাঁপতে কাঁপতে|মাথা নিচু করে)/;

let timelineChecked = false;
let shotCount = 0;
let dialogueSpanCount = 0;

if (timelinePath && fs.existsSync(timelinePath)) {
  timelineChecked = true;
  const tl = JSON.parse(fs.readFileSync(timelinePath, "utf8"));
  const shots = tl.shots || [];
  shotCount = shots.length;

  if (shots.length !== 68) {
    warnings.push(`Expected 68 shots in full timeline, found ${shots.length}`);
  }

  for (const s of shots) {
    if (!implementedShots.has(s.shot_id)) {
      errors.push(`[A1 Coverage] Shot ${s.shot_id} has no implemented scene handler in src/scenes/`);
    }
    for (const d of s.dialogue || []) {
      dialogueSpanCount++;
      const role = canonicalSpeakerRole(d.speaker);
      if (!VALID_ROLES.has(role)) {
        errors.push(`[A5 Speaker] Shot ${s.shot_id} has unknown speaker "${d.speaker}" (canonical="${role}")`);
      }
      if (NARRATOR_LEAK_RE.test(d.text || "")) {
        errors.push(`[A4 VO-Leak] Shot ${s.shot_id} dialogue span contains narrator clause: "${d.text}"`);
      }
      if (!d.text || d.text.trim().length < 2) {
        errors.push(`[A4 Empty Bubble] Shot ${s.shot_id} has empty dialogue bubble text`);
      }
    }
  }
}

const summary = {
  schema: "bangla-anim.v3_audit.v1",
  passed: errors.length === 0,
  srcFilesChecked: srcFiles.length,
  implementedShotHandlers: implementedShots.size,
  timelineChecked,
  shotCount,
  dialogueSpanCount,
  errorCount: errors.length,
  warningCount: warnings.length,
  errors,
  warnings,
};

console.log(JSON.stringify(summary, null, 2));
if (errors.length > 0) {
  console.error(`\n[v3_audit] FAILED with ${errors.length} error(s).`);
  process.exit(1);
}
console.log(`\n[v3_audit] PASSED (0 errors, ${implementedShots.size} shot handlers verified${timelineChecked ? `, ${dialogueSpanCount} pure dialogue spans verified` : ""}).`);
