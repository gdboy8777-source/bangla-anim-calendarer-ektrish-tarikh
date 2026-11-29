#!/usr/bin/env python3
"""
Deterministic cinema BGM bed builder for Calendarer Ektrish Tarikh (v6):
- Smoothly crossfade-loops the sad violin score (4s triangular crossfade) across any target duration.
- Shapes tone (warm highpass 70 Hz, gentle lowpass 6000 Hz) so violin never competes with voice sibilance.
- Mixes at ultra-gentle cinema bed level (-24 dB baseline; further sidechain-ducked ~4 dB under narration).
- Applies a quiet emotional breath dip during S10_04 (t=1012..1044s) when Ma is discovered in the dhekighor.
- Applies graceful fade-in (3.5s) and fade-out (6.0s).
"""
import json
import math
import subprocess
import sys


def probe_duration(path: str) -> float:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            path,
        ],
        text=True,
    ).strip()
    return float(out)


def main():
    if len(sys.argv) < 5:
        print(
            "Usage: build_bgm_bed.py <bgm_main.mp3> <start_sec> <dur_sec> <out_bgm_bed.wav>",
            file=sys.stderr,
        )
        sys.exit(2)

    bgm_in = sys.argv[1]
    start_sec = float(sys.argv[2])
    dur_sec = float(sys.argv[3])
    out_wav = sys.argv[4]

    src_dur = probe_duration(bgm_in)
    xfade = min(4.0, max(1.0, src_dur * 0.05))
    needed = start_sec + dur_sec + 12.0
    copies = max(1, int(math.ceil((needed - xfade) / max(1.0, src_dur - xfade))))

    cmd = ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error"]
    for _ in range(copies):
        cmd.extend(["-i", bgm_in])

    filters = []
    if copies == 1:
        filters.append("[0:a]aformat=sample_rates=48000:channel_layouts=stereo[looped]")
    else:
        for i in range(copies):
            filters.append(f"[{i}:a]aformat=sample_rates=48000:channel_layouts=stereo[s{i}]")
        prev = "s0"
        for i in range(1, copies):
            out_lbl = "looped" if i == copies - 1 else f"x{i}"
            filters.append(f"[{prev}][s{i}]acrossfade=d={xfade:.2f}:c1=tri:c2=tri[{out_lbl}]")
            prev = out_lbl

    # Trim to exact render window, warm cinema EQ, ultra-gentle volume (~ -24 dB), S10_04 silence dip, and smooth fades
    fade_in = min(3.5, dur_sec * 0.25)
    fade_out = min(6.0, dur_sec * 0.25)
    fade_out_st = max(0.0, dur_sec - fade_out)

    # Emotional quiet dip during S10_04 (absolute film time 1012s..1044s)
    dip_start = 1012.0 - start_sec
    dip_end = 1044.0 - start_sec
    vol_expr = "0.062"
    if dip_end > 0.0 and dip_start < dur_sec:
        ds = max(0.0, dip_start)
        de = min(dur_sec, dip_end)
        if de - ds > 6.5:
            # Smooth 3s ramp down to 25% of baseline inside S10_04 discovery silence, then 3s ramp back
            vol_expr = (
                f"0.062*(1-0.75*between(t,{ds:.2f},{de:.2f})*clip(min((t-{ds:.2f})/3,({de:.2f}-t)/3),0,1))"
            )

    filters.append(
        f"[looped]atrim=start={start_sec:.6f}:duration={dur_sec:.6f},asetpts=PTS-STARTPTS,"
        f"highpass=f=70,lowpass=f=6000,"
        f"volume='{vol_expr}':eval=frame,"
        f"afade=t=in:st=0:d={fade_in:.2f},"
        f"afade=t=out:st={fade_out_st:.2f}:d={fade_out:.2f}[bgm_out]"
    )

    cmd.extend(
        [
            "-filter_complex",
            ";".join(filters),
            "-map",
            "[bgm_out]",
            "-c:a",
            "pcm_s16le",
            "-ar",
            "48000",
            "-ac",
            "2",
            out_wav,
        ]
    )

    subprocess.run(cmd, check=True)
    print(f"build_bgm_bed: copies={copies} start={start_sec:.2f}s dur={dur_sec:.2f}s -> {out_wav}")


if __name__ == "__main__":
    main()
