#!/usr/bin/env bash
set -euo pipefail

# Generate Rhubarb phonetic mouth cues in parallel 120s chunks with strict validation
# Usage: lipsync.sh <audio_wav> <out_lipsync_json> [fps]

AUDIO="$1"
OUT_JSON="$2"
FPS="${3:-24}"
WORK_DIR="/tmp/rhubarb_work"
rm -rf "$WORK_DIR"
mkdir -p "$WORK_DIR"

RHUBARB_BIN="${RHUBARB_BIN:-/tmp/rhubarb/rhubarb}"
if [ ! -x "$RHUBARB_BIN" ]; then
  mkdir -p /tmp/rhubarb
  RHUBARB_VER="1.13.0"
  curl -sS -L "https://github.com/DanielSWolf/rhubarb-lip-sync/releases/download/v${RHUBARB_VER}/Rhubarb-Lip-Sync-${RHUBARB_VER}-Linux.zip" -o /tmp/rhubarb.zip
  unzip -q -o /tmp/rhubarb.zip -d /tmp/rhubarb_unpack
  mv /tmp/rhubarb_unpack/Rhubarb-Lip-Sync-*-Linux/* /tmp/rhubarb/
  chmod +x /tmp/rhubarb/rhubarb
  rm -rf /tmp/rhubarb.zip /tmp/rhubarb_unpack
fi

DURATION=$(ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "$AUDIO")
CHUNK_SEC=120

CHUNKS=$(python3 - "$AUDIO" "$WORK_DIR" "$DURATION" "$CHUNK_SEC" << 'PY'
import math, subprocess, sys
audio, work_dir, dur, chunk_sec = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4])
chunks = max(1, math.ceil(dur / chunk_sec))
for i in range(chunks):
    s = i * chunk_sec
    d = min(chunk_sec, dur - s)
    if d <= 0.05:
        continue
    out_wav = f"{work_dir}/part_{i}.wav"
    subprocess.run([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
        "-ss", f"{s:.6f}", "-t", f"{d:.6f}", "-i", audio,
        "-ac", "1", "-ar", "16000", "-sample_fmt", "s16", out_wav
    ], check=True)
    with open(f"{work_dir}/part_{i}.offset", "w") as f:
        f.write(f"{s:.6f}\n")
print(chunks)
PY
)

PARALLEL=$(nproc 2>/dev/null || echo 4)
seq 0 $((CHUNKS - 1)) | xargs -P "$PARALLEL" -I {} bash -c '
  set -euo pipefail
  i="{}"
  if [ -f "'"$WORK_DIR"'/part_${i}.wav" ]; then
    "'"$RHUBARB_BIN"'" -r phonetic -f json --quiet -o "'"$WORK_DIR"'/part_${i}.json" "'"$WORK_DIR"'/part_${i}.wav"
    echo "lipsync: finished chunk ${i}"
  fi
'

python3 - "$WORK_DIR" "$OUT_JSON" "$CHUNKS" "$FPS" "$DURATION" << 'PY'
import json, math, os, sys
work_dir, out_json, chunks, fps, dur = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), float(sys.argv[5])
all_cues = []
for i in range(chunks):
    off_path = f"{work_dir}/part_{i}.offset"
    json_path = f"{work_dir}/part_{i}.json"
    if not os.path.exists(off_path):
        continue
    if not os.path.exists(json_path):
        raise RuntimeError(f"lipsync: missing output for chunk {i}")
    with open(off_path) as f:
        offset = float(f.read().strip())
    with open(json_path) as f:
        data = json.load(f)
    cues = data.get("mouthCues", [])
    if len(cues) < 5:
        raise RuntimeError(f"lipsync: chunk {i} produced too few cues ({len(cues)})")
    for cue in cues:
        st = round(cue["start"] + offset, 4)
        en = round(min(dur, cue["end"] + offset), 4)
        if en <= st:
            continue
        val = cue["value"]
        if all_cues and all_cues[-1]["value"] == val and abs(all_cues[-1]["end"] - st) < 0.02:
            all_cues[-1]["end"] = en
            all_cues[-1]["endFrame"] = int(round(en * fps))
        else:
            all_cues.append({
                "start": st,
                "end": en,
                "startFrame": int(round(st * fps)),
                "endFrame": int(round(en * fps)),
                "value": val,
            })

if not all_cues or all_cues[-1]["end"] < dur - 5.0:
    raise RuntimeError(f"lipsync: truncated cues (last end={all_cues[-1]['end'] if all_cues else 0} vs dur={dur})")

out = {
    "schema": "bangla-anim.lipsync.v1",
    "fps": fps,
    "source": "rhubarb-phonetic",
    "audioDurationSeconds": round(dur, 6),
    "totalFrames": math.ceil(dur * FPS) if "FPS" in locals() else math.ceil(dur * fps),
    "cueCount": len(all_cues),
    "mouthCues": all_cues,
}
with open(out_json, "w", encoding="utf-8") as f:
    json.dump(out, f, indent=2)
print(f"lipsync: merged {len(all_cues)} cues covering 0..{all_cues[-1]['end']:.2f}s")
PY

rm -rf "$WORK_DIR"
