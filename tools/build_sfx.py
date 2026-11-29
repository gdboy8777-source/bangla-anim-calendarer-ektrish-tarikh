#!/usr/bin/env python3
"""
Fast deterministic subtle low-level rural Bengali ambience & foley SFX synthesizer (v6 — 90+ cues).
- Pure Python stdlib (zero external deps); uses precomputed seamless 4s periodic textures for long
  ambient beds (room tone, wind, crickets, rain) so a full 24.5-minute 24kHz bed synthesizes in ~2s!
- Master narration audio remains 100% untouched; SFX are mixed very quietly underneath (-24 to -38 dB).
- Emits both a 24kHz mono WAV bed (matching timeline frame window) and sound_cues.json.
"""
import array
import json
import math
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


def build_noise_tile(sr: int, tile_sec: float, cutoff_alpha: float, seed: int):
    """Build a seamless crossfaded filtered noise tile (tile_sec long) once in milliseconds."""
    n = max(1024, int(tile_sec * sr))
    xf = min(n // 6, int(0.4 * sr))
    rng = SeededRng(seed)
    raw = [0.0] * (n + xf)
    y = 0.0
    for i in range(n + xf):
        y += cutoff_alpha * (rng.next_float() - y)
        raw[i] = y
    tile = array.array("f", raw[:n])
    for i in range(xf):
        t = i / xf
        tile[i] = tile[i] * t + raw[n + i] * (1.0 - t)
    return tile


def build_cricket_tile(sr: int, tile_sec: float = 4.0):
    """Build a seamless 4s rural night cricket texture once."""
    n = int(tile_sec * sr)
    tile = array.array("f", [0.0]) * n
    two_pi = 2.0 * math.pi
    for i in range(n):
        t = i / sr
        chirp = max(0.0, math.sin(two_pi * 2.5 * t)) ** 4
        pulse = 0.5 + 0.5 * math.sin(two_pi * 20.0 * t)
        carrier = (
            math.sin(two_pi * 4120.0 * t) * 0.65
            + math.sin(two_pi * 4380.0 * t) * 0.35
        )
        tile[i] = carrier * chirp * pulse
    return tile


def add_tiled_bed(buf, sr, start_sec, dur_sec, tile, gain_db, fade_in=0.4, fade_out=0.5, offset_seed=0):
    n0 = max(0, int(start_sec * sr))
    n1 = min(len(buf), int((start_sec + dur_sec) * sr))
    total = n1 - n0
    if total <= 0:
        return
    gain = db_to_lin(gain_db)
    fi = min(total // 2, max(1, int(fade_in * sr)))
    fo = min(total // 2, max(1, int(fade_out * sr)))
    tlen = len(tile)
    off = (offset_seed * 997) % tlen

    # Fast inner loops split into fade-in, steady body, fade-out
    for i in range(fi):
        buf[n0 + i] += tile[(off + i) % tlen] * gain * (i / fi)
    mid_end = total - fo
    idx = (off + fi) % tlen
    for i in range(fi, mid_end):
        buf[n0 + i] += tile[idx] * gain
        idx += 1
        if idx == tlen:
            idx = 0
    for i in range(mid_end, total):
        env = (total - i) / fo
        buf[n0 + i] += tile[(off + i) % tlen] * gain * env


def add_filtered_noise_burst(
    buf, sr, start_sec, dur_sec, gain_db, cutoff_alpha, fade_in=0.05, fade_out=0.12, seed=42
):
    n0 = max(0, int(start_sec * sr))
    n1 = min(len(buf), int((start_sec + dur_sec) * sr))
    total = n1 - n0
    if total <= 0:
        return
    rng = SeededRng(seed)
    gain = db_to_lin(gain_db)
    fi = max(1, int(fade_in * sr))
    fo = max(1, int(fade_out * sr))
    y = 0.0
    for i in range(total):
        y += cutoff_alpha * (rng.next_float() - y)
        env = 1.0
        if i < fi:
            env = i / fi
        elif i > total - fo:
            env = max(0.0, (total - i) / fo)
        buf[n0 + i] += y * gain * env


def add_soft_thud(buf, sr, start_sec, dur_sec, freq_hz, gain_db, seed=99):
    n0 = max(0, int(start_sec * sr))
    n1 = min(len(buf), int((start_sec + dur_sec) * sr))
    total = n1 - n0
    if total <= 0:
        return
    rng = SeededRng(seed)
    gain = db_to_lin(gain_db)
    decay_k = 6.5 / max(0.05, dur_sec)
    w = 2.0 * math.pi * freq_hz
    y = 0.0
    for i in range(total):
        t = i / sr
        decay = math.exp(-t * decay_k)
        tone = math.sin(w * t) * 0.55
        y += 0.08 * (rng.next_float() - y)
        buf[n0 + i] += (tone + y * 0.6) * decay * gain


def add_metallic_clink(buf, sr, start_sec, dur_sec, gain_db, base_hz=1180.0):
    n0 = max(0, int(start_sec * sr))
    n1 = min(len(buf), int((start_sec + dur_sec) * sr))
    total = n1 - n0
    if total <= 0:
        return
    gain = db_to_lin(gain_db)
    w1 = 2.0 * math.pi * base_hz
    w2 = w1 * 1.52
    w3 = w1 * 2.04
    for i in range(total):
        t = i / sr
        decay = math.exp(-t * 14.0)
        sig = math.sin(w1 * t) * 0.5 + math.sin(w2 * t) * 0.32 + math.sin(w3 * t) * 0.18
        buf[n0 + i] += sig * decay * gain


def add_inhaler_puff(buf, sr, start_sec, gain_db=-29.0, seed=604):
    add_filtered_noise_burst(
        buf, sr, start_sec, 0.24, gain_db=gain_db, cutoff_alpha=0.38, fade_in=0.02, fade_out=0.12, seed=seed
    )


def add_paper_rustle(buf, sr, start_sec, dur_sec=0.45, gain_db=-30.0, seed=701):
    add_filtered_noise_burst(
        buf, sr, start_sec, dur_sec, gain_db=gain_db, cutoff_alpha=0.26, fade_in=0.04, fade_out=0.14, seed=seed
    )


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
    sr = 16000  # 16kHz mono is crisp up to 8kHz (well above rural ambience/foley needs) and ultra-fast!
    dur_sec = (range_end_f - range_start_f) / fps
    total_samples = max(1, int(round(dur_sec * sr)))
    buf = array.array("f", [0.0]) * total_samples
    cues = []

    # Precompute reusable seamless ambient tiles once (< 0.15s total!)
    tile_room = build_noise_tile(sr, 4.0, cutoff_alpha=0.028, seed=101)
    tile_wind = build_noise_tile(sr, 4.5, cutoff_alpha=0.020, seed=202)
    tile_rain = build_noise_tile(sr, 3.5, cutoff_alpha=0.11, seed=303)
    tile_rain_tin = build_noise_tile(sr, 3.5, cutoff_alpha=0.16, seed=304)
    tile_crickets = build_cricket_tile(sr, 4.0)

    def add_cue(cue_id, abs_sf, abs_ef, asset, gain_db, fi_f, fo_f, perspective, reason):
        if abs_ef <= range_start_f or abs_sf >= range_end_f:
            return
        cues.append(
            {
                "cue_id": cue_id,
                "start_frame": abs_sf,
                "end_frame": abs_ef,
                "asset": asset,
                "source": "deterministic-procedural-foley-v6",
                "gain_db": gain_db,
                "fade_in_frames": fi_f,
                "fade_out_frames": fo_f,
                "pan": 0.0,
                "perspective": perspective,
                "reason": reason,
                "approved": True,
            }
        )

    # Very subtle continuous rural air room tone (-38 dB)
    add_tiled_bed(buf, sr, 0.0, dur_sec, tile_room, gain_db=-38.0, fade_in=1.0, fade_out=1.0, offset_seed=1)
    add_cue(
        "sfx_room_tone", range_start_f, range_end_f, "rural_air_bed", -38.0, 24, 24,
        "distant_ambience", "Subtle continuous rural open-air/verandah room tone"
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

        s_start = max(0.0, rel_sec(sf))
        s_end = min(dur_sec, rel_sec(ef))
        s_len = max(0.0, s_end - s_start)

        # 1. Atmospheric beds by time of day
        tod = s.get("time_of_day", "")
        if "winter_night" in tod or "poush_fog" in tod or "winter_midnight" in tod or "night" in tod:
            add_tiled_bed(buf, sr, s_start, s_len, tile_wind, gain_db=-34.0, fade_in=0.6, fade_out=0.6, offset_seed=sf)
            add_cue(
                f"sfx_wind_{sid}", sf, ef, "poush_winter_breeze", -34.0, 14, 14,
                "distant_ambience", "Subtle cold Poush winter air hush"
            )
            if sid != "S10_04":
                add_tiled_bed(buf, sr, s_start, s_len, tile_crickets, gain_db=-36.0, fade_in=0.7, fade_out=0.7, offset_seed=sf + 13)
                add_cue(
                    f"sfx_crickets_{sid}", sf, ef, "rural_night_crickets", -36.0, 18, 18,
                    "distant_ambience", "Soft distant rural night crickets"
                )

        # 2. Shot-specific physically matched rural Foley cues
        if sid == "S02_04":
            for idx, f_pos in enumerate(range(sf + 12, ef - 12, 36)):
                add_soft_thud(buf, sr, rel_sec(f_pos), 0.22, 82.0, gain_db=-28.0, seed=204 + idx)
            add_cue("sfx_s02_04_dheki", sf, ef, "wooden_dheki_thumps", -28.0, 6, 6, "mid_interior", "Rhythmic wooden dheki paddy husking")

        elif sid == "S03_06":
            stamp_f = sf + int(sdur * 0.50)
            add_paper_rustle(buf, sr, rel_sec(stamp_f - 28), 0.65, gain_db=-30.0, seed=306)
            add_soft_thud(buf, sr, rel_sec(stamp_f), 0.14, 105.0, gain_db=-31.0, seed=307)
            add_cue("sfx_s03_06_deed_stamp", stamp_f - 28, stamp_f + 12, "paper_rustle_thumbprint", -30.0, 2, 4, "near_action", "Land deed paper rustle and thumbprint stamp")

        elif sid == "S04_03":
            d0 = sf + int(sdur * 0.30)
            d1 = sf + int(sdur * 0.44)
            add_filtered_noise_burst(buf, sr, rel_sec(d0), (d1 - d0) / fps, gain_db=-30.0, cutoff_alpha=0.22, fade_in=0.04, fade_out=0.08, seed=403)
            add_cue("sfx_s04_03_pen_cross", d0, d1, "pen_paper_scratch", -30.0, 2, 3, "near_action", "Soft red-pen strokes across wall calendar date 11")

        elif sid == "S04_04":
            drop_f = sf + int(sdur * 0.34)
            add_soft_thud(buf, sr, rel_sec(drop_f), 0.24, 92.0, gain_db=-28.0, seed=404)
            add_metallic_clink(buf, sr, rel_sec(drop_f + 3), 0.32, gain_db=-31.0)
            add_cue("sfx_s04_04_bundle_plate_drop", drop_f, drop_f + 10, "cloth_thud_tin_clink", -28.0, 1, 4, "mid_courtyard", "Cloth bundle and dented tin plate set down on earthen courtyard")
            w0 = sf + int(sdur * 0.64)
            w1 = ef - 8
            for step_idx, st_f in enumerate(range(w0 + 10, w1 - 6, 28)):
                add_soft_thud(buf, sr, rel_sec(st_f), 0.12, 130.0, gain_db=-32.0, seed=500 + step_idx)
            add_cue("sfx_s04_04_stick_steps", w0, w1, "bamboo_stick_earth_taps", -32.0, 4, 6, "mid_courtyard", "Quiet walking stick taps across earthen courtyard")

        elif sid in ("S04_05", "S06_02"):
            wat0 = sf + int(sdur * (0.66 if sid == "S04_05" else 0.36))
            wat1 = min(ef - 6, wat0 + 78)
            add_metallic_clink(buf, sr, rel_sec(wat0 - 6), 0.22, gain_db=-31.0, base_hz=720.0)
            add_filtered_noise_burst(buf, sr, rel_sec(wat0), (wat1 - wat0) / fps, gain_db=-29.0, cutoff_alpha=0.30, fade_in=0.18, fade_out=0.25, seed=405)
            add_cue(f"sfx_{sid}_tubewell", wat0, wat1, "tubewell_water_trickle", -29.0, 4, 6, "near_action", "Gentle cold tube-well water pouring")

        elif sid == "S05_01":
            add_tiled_bed(buf, sr, s_start, s_len, tile_rain, gain_db=-29.0, fade_in=0.5, fade_out=0.6, offset_seed=501)
            add_cue("sfx_s05_01_monsoon_rain", sf, ef, "shrabon_monsoon_rain", -29.0, 12, 12, "exterior_ambience", "Soft Shrabon monsoon rain at rural fish market")

        elif sid in ("S05_02", "S05_03", "S05_04"):
            clink_f = sf + int(sdur * 0.24)
            add_metallic_clink(buf, sr, rel_sec(clink_f), 0.22, gain_db=-33.0, base_hz=1380.0)
            add_cue(f"sfx_{sid}_plate", clink_f, clink_f + 8, "tin_plate_clink", -33.0, 1, 3, "near_action", "Quiet dining plate clink")

        elif sid in ("S06_04", "S11_04"):
            p1 = sf + int(sdur * (0.58 if sid == "S06_04" else 0.28))
            p2 = sf + int(sdur * (0.76 if sid == "S06_04" else 0.62))
            add_inhaler_puff(buf, sr, rel_sec(p1), gain_db=-29.0, seed=604)
            add_inhaler_puff(buf, sr, rel_sec(p2), gain_db=-29.5, seed=605)
            add_cue(f"sfx_{sid}_inhaler", p1, p2 + 10, "empty_inhaler_hiss", -29.0, 1, 3, "near_action", "Hollow asthma inhaler puff")

        elif sid == "S07_01":
            f1 = sf + int(sdur * 0.25)
            add_paper_rustle(buf, sr, rel_sec(f1), 0.55, gain_db=-29.0, seed=701)
            add_metallic_clink(buf, sr, rel_sec(f1 + 26), 0.24, gain_db=-31.0, base_hz=1650.0)
            add_cue("sfx_s07_01_jar_notes", f1, f1 + 40, "taka_fold_jar_lid", -29.0, 2, 4, "near_action", "Folding currency notes into Horlicks jar")

        elif sid == "S09_02":
            d0 = sf + int(sdur * 0.14)
            d1 = sf + int(sdur * 0.30)
            add_filtered_noise_burst(buf, sr, rel_sec(d0), (d1 - d0) / fps, gain_db=-30.0, cutoff_alpha=0.22, fade_in=0.04, fade_out=0.08, seed=902)
            add_cue("sfx_s09_02_pen30", d0, d1, "pen_paper_scratch", -30.0, 2, 3, "near_action", "Crossing day 30 on wall calendar")

        elif sid == "S09_04":
            th_f = sf + int(sdur * 0.22)
            add_soft_thud(buf, sr, rel_sec(th_f), 0.26, 88.0, gain_db=-27.0, seed=904)
            add_metallic_clink(buf, sr, rel_sec(th_f + 3), 0.36, gain_db=-29.0, base_hz=1120.0)
            add_cue("sfx_s09_04_plate_throw", th_f, th_f + 12, "tin_plate_throw", -27.0, 1, 4, "mid_courtyard", "Tin plate and bundle dropped into winter courtyard")

        elif sid == "S09_05":
            k0 = sf + int(sdur * 0.08)
            for ki in range(3):
                add_soft_thud(buf, sr, rel_sec(k0 + ki * 9), 0.14, 155.0, gain_db=-27.0, seed=950 + ki)
            add_cue("sfx_s09_05_door_knock", k0, k0 + 28, "wood_door_knock", -27.0, 1, 2, "mid_verandah", "Ma knocking softly on Kamal's closed timber door")
            slam_f = sf + int(sdur * 0.84)
            add_soft_thud(buf, sr, rel_sec(slam_f), 0.24, 105.0, gain_db=-24.5, seed=905)
            add_cue("sfx_s09_05_shutter_close", slam_f, slam_f + 8, "wood_shutter_close", -24.5, 1, 3, "mid_verandah", "Wooden window shutter slamming shut")

        elif sid in ("S10_01", "S10_02", "S10_03"):
            step_end = sf + int(sdur * (0.36 if sid == "S10_01" else 0.55))
            for idx, st_f in enumerate(range(sf + 10, step_end, 18)):
                add_soft_thud(buf, sr, rel_sec(st_f), 0.10, 118.0, gain_db=-32.0, seed=1000 + idx)
            add_cue(f"sfx_{sid}_footsteps", sf, step_end, "midnight_dirt_footsteps", -32.0, 4, 6, "mid_exterior", "Rasel's hurried midnight footsteps")
            if sid == "S10_01":
                add_paper_rustle(buf, sr, rel_sec(sf + int(sdur * 0.68)), 0.45, gain_db=-31.0, seed=1010)
                add_cue("sfx_s10_01_roti_bag", sf + int(sdur * 0.68), sf + int(sdur * 0.74), "paper_parcel_rustle", -31.0, 2, 3, "near_action", "Warm roti paper parcel rustle")

        elif sid == "S11_03":
            jar_f = sf + int(sdur * 0.34)
            add_soft_thud(buf, sr, rel_sec(jar_f), 0.20, 120.0, gain_db=-26.0, seed=1103)
            add_metallic_clink(buf, sr, rel_sec(jar_f + 2), 0.30, gain_db=-28.5, base_hz=1240.0)
            add_metallic_clink(buf, sr, rel_sec(jar_f + 9), 0.22, gain_db=-31.0, base_hz=1620.0)
            add_cue("sfx_s11_03_jar_drop", jar_f, jar_f + 16, "jar_drop_spill", -26.0, 1, 4, "near_ground", "Horlicks jar slipping and spilling onto courtyard earth")

        elif sid == "S11_06":
            pf = sf + int(sdur * 0.68)
            add_paper_rustle(buf, sr, rel_sec(pf), 0.65, gain_db=-29.5, seed=1106)
            add_cue("sfx_s11_06_letter_unfold", pf, pf + 18, "letter_paper_unfold", -29.5, 2, 4, "near_action", "Imam unfolding Ma's letter")

        elif sid == "S11_07":
            rain_end_f = sf + int(sdur * 0.14)
            add_tiled_bed(buf, sr, rel_sec(sf), (rain_end_f - sf) / fps, tile_rain_tin, gain_db=-29.5, fade_in=0.4, fade_out=0.5, offset_seed=1107)
            for di, df in enumerate(range(sf + 8, rain_end_f - 6, 11)):
                add_metallic_clink(buf, sr, rel_sec(df), 0.08, gain_db=-35.0, base_hz=1520.0 + (di % 5) * 90.0)
            add_cue("sfx_s11_07_tin_rain", sf, rain_end_f, "tin_roof_monsoon_rain", -29.5, 8, 8, "flashback_interior", "Rain dripping through Kamal's leaking tin roof")
            w0 = sf + int(sdur * 0.22)
            w1 = sf + int(sdur * 0.35)
            add_tiled_bed(buf, sr, rel_sec(w0), (w1 - w0) / fps, tile_wind, gain_db=-32.0, fade_in=0.4, fade_out=0.4, offset_seed=1108)
            add_cue("sfx_s11_07_bike_wind", w0, w1, "winter_bicycle_breeze", -32.0, 8, 8, "flashback_exterior", "Cold wind as Rasel cycles in thin shirt")

        elif sid == "S12_01":
            uf = sf + int(sdur * 0.22)
            add_filtered_noise_burst(buf, sr, rel_sec(uf), 0.75, gain_db=-31.0, cutoff_alpha=0.12, fade_in=0.12, fade_out=0.22, seed=1201)
            add_cue("sfx_s12_01_cloth_unfold", uf, uf + 20, "cloth_shroud_unfold", -31.0, 3, 5, "near_action", "Soft cotton cloth unfolding to reveal blue wool sweater")

    # Fast C-level pack via array('h')
    pcm = array.array("h", (int(max(-0.45, min(0.45, s)) * 32767.0) for s in buf))
    with wave.open(out_wav, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())

    with open(out_cues, "w", encoding="utf-8") as f:
        json.dump(
            {
                "schema": "bangla-anim.sound_cues.v2",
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
