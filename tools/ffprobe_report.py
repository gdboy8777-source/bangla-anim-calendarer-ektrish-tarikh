#!/usr/bin/env python3
"""Inspect master audio metadata, loudness/peak, and silence distribution."""
import json
import math
import re
import subprocess
import sys


def main():
    if len(sys.argv) < 3:
        print("Usage: ffprobe_report.py <audio_path> <output_json> [fps]", file=sys.stderr)
        sys.exit(2)

    audio_path = sys.argv[1]
    out_path = sys.argv[2]
    fps = int(sys.argv[3]) if len(sys.argv) > 3 else 24

    probe = subprocess.run(
        [
            "ffprobe",
            "-v", "error",
            "-print_format", "json",
            "-show_format",
            "-show_streams",
            audio_path,
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    info = json.loads(probe.stdout)
    audio_stream = next((s for s in info.get("streams", []) if s.get("codec_type") == "audio"), {})
    duration_sec = float(audio_stream.get("duration") or info.get("format", {}).get("duration", 0))
    sample_rate = int(audio_stream.get("sample_rate", 0))
    channels = int(audio_stream.get("channels", 0))
    codec = audio_stream.get("codec_name", "unknown")
    total_samples = int(round(duration_sec * sample_rate)) if sample_rate else None
    total_frames = math.ceil(duration_sec * fps)

    # Peak & mean volume
    vol = subprocess.run(
        ["ffmpeg", "-hide_banner", "-i", audio_path, "-af", "volumedetect", "-f", "null", "-"],
        capture_output=True,
        text=True,
        check=True,
    )
    mean_vol = None
    max_vol = None
    for line in vol.stderr.splitlines():
        m1 = re.search(r"mean_volume:\s*([-\d.]+)\s*dB", line)
        if m1:
            mean_vol = float(m1.group(1))
        m2 = re.search(r"max_volume:\s*([-\d.]+)\s*dB", line)
        if m2:
            max_vol = float(m2.group(1))

    # Silence detection (-40 dB, min 0.35s)
    sil = subprocess.run(
        [
            "ffmpeg", "-hide_banner", "-i", audio_path,
            "-af", "silencedetect=noise=-40dB:d=0.35",
            "-f", "null", "-",
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    silences = []
    cur_start = None
    for line in sil.stderr.splitlines():
        ms = re.search(r"silence_start:\s*([-\d.]+)", line)
        if ms:
            cur_start = float(ms.group(1))
        me = re.search(r"silence_end:\s*([-\d.]+)\s*\|\s*silence_duration:\s*([-\d.]+)", line)
        if me:
            end_t = float(me.group(1))
            dur_t = float(me.group(2))
            start_t = cur_start if cur_start is not None else max(0.0, end_t - dur_t)
            silences.append({
                "start": round(start_t, 4),
                "end": round(end_t, 4),
                "duration": round(dur_t, 4),
            })
            cur_start = None
    if cur_start is not None:
        silences.append({
            "start": round(cur_start, 4),
            "end": round(duration_sec, 4),
            "duration": round(max(0.0, duration_sec - cur_start), 4),
        })

    leading_silence = silences[0]["duration"] if silences and silences[0]["start"] <= 0.05 else 0.0
    trailing_silence = silences[-1]["duration"] if silences and abs(silences[-1]["end"] - duration_sec) <= 0.1 else 0.0

    report = {
        "schema": "bangla-anim.input_report.v1",
        "fps": fps,
        "audio": {
            "codec": codec,
            "sample_rate": sample_rate,
            "channels": channels,
            "duration_seconds": round(duration_sec, 6),
            "total_samples": total_samples,
            "total_frames_at_fps": total_frames,
            "mean_volume_db": mean_vol,
            "max_volume_db": max_vol,
            "clipping_warning": (max_vol is not None and max_vol >= -0.1),
            "leading_silence_sec": round(leading_silence, 4),
            "trailing_silence_sec": round(trailing_silence, 4),
            "silence_count": len(silences),
            "silences": silences,
        },
    }

    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2, ensure_ascii=False)

    print(
        f"ffprobe_report: duration={duration_sec:.3f}s frames={total_frames} "
        f"sr={sample_rate} ch={channels} silences={len(silences)}"
    )


if __name__ == "__main__":
    main()
