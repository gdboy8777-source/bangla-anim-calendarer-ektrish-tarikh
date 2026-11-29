#!/usr/bin/env bash
set -euo pipefail

# Generate Rhubarb phonetic mouth cues in parallel chunks (4 CPUs)
# Usage: lipsync.sh <audio_wav> <out_lipsync_json> [fps]

AUDIO="$1"
OUT_JSON="$2"
FPS="${3:-24}"
WORK_DIR="/tmp/rhubarb_work"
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
CHUNKS=4

python3 - "$AUDIO" "$WORK_DIR" "$DURATION" "$CHUNKS" << 'PY'
import math, subprocess, sys
audio, work_dir, dur, chunks = sys.argv[1], sys.argv[2], float(sys.argv[3]), int(sys.argv[4])
step = dur / chunks
for i in range(chunks):
    s = i * step
    d = min(step, dur - s)
    out_wav = f"{work_dir}/part_{i}.wav"
    subprocess.run([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
        "-ss", f"{s:.6f}", "-t", f"{d:.6f}", "-i", audio,
        "-ac", "1", "-ar", "16000", "-sample_fmt", "s16", out_wav
    ], check=True)
    with open(f"{work_dir}/part_{i}.offset", "w") as f:
        f.write(f"{s:.6f}\n")
print(f"lipsync: split into {chunks} chunks (duration={dur:.2f}s)")
PY

seq 0 $((CHUNKS - 1)) | xargs -P "$CHUNKS" -I {} bash -c '
  i="{}"
  "'"$RHUBARB_BIN"'" -r phonetic -f json --quiet -o "'"$WORK_DIR"'/part_${i}.json" "'"$WORK_DIR"'/part_${i}.wav"
  echo "lipsync: finished chunk ${i}"
'

python3 - "$WORK_DIR" "$OUT_JSON" "$CHUNKS" "$FPS" "$DURATION" << 'PY'
import json, math, sys
work_dir, out_json, chunks, fps, dur = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), float(sys.argv[5])
all_cues = []
for i in range(chunks):
    with open(f"{work_dir}/part_{i}.offset") as f:
        offset = float(f.read().strip())
    with open(f"{work_dir}/part_{i}.json") as f:
        data = json.load(f)
    for cue in data.get("mouthCues", []):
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

out = {
    "schema": "bangla-anim.lipsync.v1",
    "fps": fps,
    "source": "rhubarb-phonetic",
    "audioDurationSeconds": round(dur, 6),
    "totalFrames": math.ceil(dur * fps),
    "cueCount": len(all_cues),
    "mouthCues": all_cues,
}
with open(out_json, "w", encoding="utf-8") as f:
    json.dump(out, f, indent=2)
print(f"lipsync: merged {len(all_cues)} cues")
PY

rm -rf "$WORK_DIR"
