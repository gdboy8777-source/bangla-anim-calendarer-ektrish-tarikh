#!/usr/bin/env python3
"""
Deterministic subtle low-level rural ambience & foley SFX synthesizer.
Follows Skill Stage P:
- Master narration audio remains 100% untouched; SFX are mixed very quietly underneath.
- Zero Math.random() / unseeded randomness: seeded deterministic LCG noise + physical filtering.
- Emits both a 24kHz mono WAV bed (matching timeline frame window) and sound_cues.json.
"""
import json
import math
import struct
import sys
import wave


def db_to_lin(db: float) -> float:
    return 10.0 ** (db / 20.0)


class SeededRng:
    def __init__(self, seed: int = 1337):
        self.state = seed & 0xFFFFFFFF

    def next_float(self) -> float:
        self.state = (1664525 * self.state + 1013904223) & 0xFFFFFFFF
        return (self.state / 2147483648.0) - 1.0


def add_filtered_noise_burst(
    buf, sr, start_sec, dur_sec, gain_db, cutoff_alpha, fade_in=0.05, fade_out=0.12, seed=42
):
    n0 = max(0, int(start_sec * sr))
    n1 = min(len(buf), int((start_sec + dur_sec) * sr))
    if n1 <= n0:
        return
    rng = SeededRng(seed)
    gain = db_to_lin(gain_db)
    fi = max(1, int(fade_in * sr))
    fo = max(1, int(fade_out * sr))
    y = 0.0
    total = n1 - n0
    for i in range(total):
        x = rng.next_float()
        y = y + cutoff_alpha * (x - y)
        env = 1.0
        if i < fi:
            env = i / fi
        elif i > total - fo:
            env = max(0.0, (total - i) / fo)
        buf[n0 + i] += y * gain * env


def add_soft_thud(buf, sr, start_sec, dur_sec, freq_hz, gain_db, seed=99):
    n0 = max(0, int(start_sec * sr))
    n1 = min(len(buf), int((start_sec + dur_sec) * sr))
    if n1 <= n0:
        return
    rng = SeededRng(seed)
    gain = db_to_lin(gain_db)
    total = n1 - n0
    y = 0.0
    for i in range(total):
        t = i / sr
        decay = math.exp(-t * (6.5 / max(0.05, dur_sec)))
        tone = math.sin(2.0 * math.pi * freq_hz * t) * 0.55
        y = y + 0.08 * (rng.next_float() - y)
        buf[n0 + i] += (tone + y * 0.6) * decay * gain


def add_metallic_clink(buf, sr, start_sec, dur_sec, gain_db):
    n0 = max(0, int(start_sec * sr))
    n1 = min(len(buf), int((start_sec + dur_sec) * sr))
    if n1 <= n0:
        return
    gain = db_to_lin(gain_db)
    for i in range(n1 - n0):
        t = i / sr
        decay = math.exp(-t * 14.0)
        sig = (
            math.sin(2.0 * math.pi * 1180.0 * t) * 0.5
            + math.sin(2.0 * math.pi * 1790.0 * t) * 0.32
            + math.sin(2.0 * math.pi * 2410.0 * t) * 0.18
        )
        buf[n0 + i] += sig * decay * gain


def main():
    if len(sys.argv) < 6:
        print(
            "Usage: build_sfx.py <timeline.json> <range_start_frame> <range_end_frame> <out_sfx.wav> <out_cues.json>",
            file=sys.stderr,
        )
        sys.exit(2)

    tl_path, start_f_s, end_f_s, out_wav, out_cues = sys.argv[1:6]
    range_start_f = int(start_f_s)
    range_end_f = int(end_f_s)

    with open(tl_path, "r", encoding="utf-8") as f:
        tl = json.load(f)

    fps = int(tl.get("fps", 24))
    sr = 24000
    dur_sec = (range_end_f - range_start_f) / fps
    total_samples = max(1, int(round(dur_sec * sr)))
    buf = [0.0] * total_samples
    cues = []

    def add_cue(cue_id, abs_sf, abs_ef, asset, gain_db, fi_f, fo_f, perspective, reason):
        if abs_ef <= range_start_f or abs_sf >= range_end_f:
            return
        cues.append(
            {
                "cue_id": cue_id,
                "start_frame": abs_sf,
                "end_frame": abs_ef,
                "asset": asset,
                "source": "deterministic-procedural-foley",
                "gain_db": gain_db,
                "fade_in_frames": fi_f,
                "fade_out_frames": fo_f,
                "pan": 0.0,
                "perspective": perspective,
                "reason": reason,
                "approved": True,
            }
        )

    # Very subtle rural air / room tone bed (-38 dB: felt subconsciously, zero speech interference)
    add_filtered_noise_burst(
        buf, sr, 0.0, dur_sec, gain_db=-38.0, cutoff_alpha=0.025, fade_in=1.0, fade_out=1.0, seed=101
    )
    add_cue(
        "sfx_room_tone",
        range_start_f,
        range_end_f,
        "rural_air_bed",
        -38.0,
        24,
        24,
        "distant_ambience",
        "Subtle continuous rural open-air/verandah room tone",
    )

    for s in tl.get("shots", []):
        sf = int(s["startFrame"])
        ef = int(s["endFrame"])
        if ef <= range_start_f or sf >= range_end_f:
            continue
        sid = s["shot_id"]
        sdur = ef - sf

        def rel_sec(abs_frame):
            return (abs_frame - range_start_f) / fps

        # Subtle night/fog wind hush in winter night & Poush fog shots
        tod = s.get("time_of_day", "")
        if "winter_night" in tod or "poush_fog" in tod or "winter_midnight" in tod:
            add_filtered_noise_burst(
                buf,
                sr,
                max(0.0, rel_sec(sf)),
                min(dur_sec, rel_sec(ef)) - max(0.0, rel_sec(sf)),
                gain_db=-34.0,
                cutoff_alpha=0.018,
                fade_in=0.6,
                fade_out=0.6,
                seed=sf + 7,
            )
            add_cue(
                f"sfx_wind_{sid}",
                sf,
                ef,
                "poush_winter_breeze",
                -34.0,
                14,
                14,
                "distant_ambience",
                "Subtle cold Poush winter air hush",
            )

        # Shot-specific physically matched foley cues (Pilot + key story moments)
        if sid == "S04_03":
            # Subtle pen scratch on paper calendar while Runa marks the red X
            d0 = sf + int(sdur * 0.30)
            d1 = sf + int(sdur * 0.44)
            add_filtered_noise_burst(
                buf, sr, rel_sec(d0), (d1 - d0) / fps, gain_db=-30.0, cutoff_alpha=0.22, fade_in=0.04, fade_out=0.08, seed=403
            )
            add_cue(
                "sfx_s04_03_pen_cross",
                d0,
                d1,
                "pen_paper_scratch",
                -30.0,
                2,
                3,
                "near_action",
                "Soft red-pen strokes across wall calendar date 11",
            )

        elif sid == "S04_04":
            # Bundle thud + faint tin plate clink on courtyard earth
            drop_f = sf + int(sdur * 0.34)
            add_soft_thud(buf, sr, rel_sec(drop_f), 0.24, 92.0, gain_db=-28.0, seed=404)
            add_metallic_clink(buf, sr, rel_sec(drop_f + 3), 0.32, gain_db=-31.0)
            add_cue(
                "sfx_s04_04_bundle_plate_drop",
                drop_f,
                drop_f + 10,
                "cloth_thud_tin_clink",
                -28.0,
                1,
                4,
                "mid_courtyard",
                "Cloth bundle and dented tin plate set down on earthen courtyard",
            )
            # Gentle walking-stick earth taps matching Ma's slow walk L->R
            w0 = sf + int(sdur * 0.64)
            w1 = ef - 8
            step_interval = 28
            for step_idx, st_f in enumerate(range(w0 + 10, w1 - 6, step_interval)):
                add_soft_thud(buf, sr, rel_sec(st_f), 0.12, 130.0, gain_db=-32.0, seed=500 + step_idx)
            add_cue(
                "sfx_s04_04_stick_steps",
                w0,
                w1,
                "bamboo_stick_earth_taps",
                -32.0,
                4,
                6,
                "mid_courtyard",
                "Quiet weight-shifted walking stick taps across earthen courtyard",
            )

        elif sid == "S04_05":
            # Subtle cold water trickle from tube-well into aluminum mug
            wat0 = sf + int(sdur * 0.66)
            wat1 = wat0 + 68
            add_filtered_noise_burst(
                buf,
                sr,
                rel_sec(wat0),
                (wat1 - wat0) / fps,
                gain_db=-29.0,
                cutoff_alpha=0.30,
                fade_in=0.18,
                fade_out=0.25,
                seed=405,
            )
            add_cue(
                "sfx_s04_05_tubewell_water",
                wat0,
                wat1,
                "tubewell_water_trickle",
                -29.0,
                4,
                6,
                "near_action",
                "Gentle cold tube-well water pouring into aluminum mug",
            )

        elif sid == "S09_05":
            # Wooden window shutter slam (restrained, realistic)
            slam_f = sf + int(sdur * 0.78)
            add_soft_thud(buf, sr, rel_sec(slam_f), 0.22, 110.0, gain_db=-25.0, seed=905)
            add_cue(
                "sfx_s09_05_shutter_close",
                slam_f,
                slam_f + 8,
                "wood_shutter_close",
                -25.0,
                1,
                3,
                "mid_verandah",
                "Wooden window shutter closing firmly",
            )

        elif sid == "S11_03":
            # Rusted Horlicks jar drop onto earth
            jar_f = sf + int(sdur * 0.35)
            add_soft_thud(buf, sr, rel_sec(jar_f), 0.18, 125.0, gain_db=-27.0, seed=1103)
            add_metallic_clink(buf, sr, rel_sec(jar_f + 2), 0.25, gain_db=-30.0)
            add_cue(
                "sfx_s11_03_jar_drop",
                jar_f,
                jar_f + 8,
                "tin_jar_drop",
                -27.0,
                1,
                3,
                "near_ground",
                "Horlicks jar slipping onto courtyard earth",
            )

    # Write 16-bit mono PCM WAV (safely clamped well below clipping)
    with wave.open(out_wav, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        frames_bytes = bytearray(total_samples * 2)
        for i, sample in enumerate(buf):
            clamped = max(-0.5, min(0.5, sample))
            struct.pack_into("<h", frames_bytes, i * 2, int(clamped * 32767.0))
        wf.writeframes(bytes(frames_bytes))

    with open(out_cues, "w", encoding="utf-8") as f:
        json.dump(
            {
                "schema": "bangla-anim.sound_cues.v1",
                "fps": fps,
                "rangeStartFrame": range_start_f,
                "rangeEndFrame": range_end_f,
                "cueCount": len(cues),
                "cues": cues,
            },
            f,
            indent=2,
            ensure_ascii=False,
        )
    print(f"build_sfx: duration={dur_sec:.2f}s cues={len(cues)}")


if __name__ == "__main__":
    main()
