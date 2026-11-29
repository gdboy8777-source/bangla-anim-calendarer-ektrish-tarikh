#!/usr/bin/env python3
"""
Forced-align Bengali script lines against master audio using MMS_FA + uroman +
two-pass banded CTC Viterbi alignment.
Privacy rule: NEVER print script text to stdout/stderr.
"""
import ctypes
import json
import math
import os
import re
import subprocess
import sys
import numpy as np
import torch
import torchaudio


def compile_ctc_lib():
    here = os.path.dirname(os.path.abspath(__file__))
    c_src = os.path.join(here, "ctc_band.c")
    so_out = "/tmp/libctc_band.so"
    subprocess.run(["gcc", "-O3", "-shared", "-fPIC", c_src, "-o", so_out, "-lm"], check=True)
    lib = ctypes.CDLL(so_out)
    lib.ctc_banded_align.argtypes = [
        ctypes.POINTER(ctypes.c_float),
        ctypes.c_int,
        ctypes.c_int,
        ctypes.POINTER(ctypes.c_int32),
        ctypes.c_int,
        ctypes.POINTER(ctypes.c_int32),
        ctypes.c_int,
        ctypes.POINTER(ctypes.c_int32),
    ]
    lib.ctc_banded_align.restype = ctypes.c_float
    return lib


def romanize_word(word: str, uroman_obj, valid_chars: set) -> str:
    rom = uroman_obj.romanize_string(word, lcode="ben").lower()
    cleaned = "".join(ch for ch in rom if ch in valid_chars)
    if not cleaned:
        cleaned = "a"
    return cleaned


def compute_emissions(wav_path: str, bundle, chunk_sec: float = 30.0, pad_sec: float = 2.0):
    model = bundle.get_model()
    model.eval()
    target_sr = bundle.sample_rate  # 16000

    waveform, sr = torchaudio.load(wav_path)
    if waveform.shape[0] > 1:
        waveform = waveform.mean(dim=0, keepdim=True)
    if sr != target_sr:
        waveform = torchaudio.functional.resample(waveform, sr, target_sr)

    total_samples = waveform.shape[1]
    duration_sec = total_samples / float(target_sr)
    chunk_samples = int(chunk_sec * target_sr)
    pad_samples = int(pad_sec * target_sr)

    emission_chunks = []
    pos = 0
    chunk_idx = 0
    with torch.inference_mode():
        while pos < total_samples:
            core_end = min(total_samples, pos + chunk_samples)
            win_start = max(0, pos - pad_samples)
            win_end = min(total_samples, core_end + pad_samples)
            seg = waveform[:, win_start:win_end]
            em, _ = model(seg)
            em = torch.log_softmax(em[0], dim=-1)  # (T_win, V)

            # Trim padding frames proportionally
            win_len = win_end - win_start
            t_win = em.shape[0]
            f_start = int(round((pos - win_start) / float(win_len) * t_win))
            f_end = int(round((core_end - win_start) / float(win_len) * t_win))
            f_end = max(f_start + 1, min(t_win, f_end))
            emission_chunks.append(em[f_start:f_end].cpu().numpy().astype(np.float32))
            pos = core_end
            chunk_idx += 1

    emissions = np.concatenate(emission_chunks, axis=0)
    emissions = np.ascontiguousarray(emissions, dtype=np.float32)
    print(f"align: computed MMS_FA emissions chunks={chunk_idx} frames={emissions.shape[0]} vocab={emissions.shape[1]}")
    return emissions, duration_sec


def main():
    if len(sys.argv) < 4:
        print("Usage: align.py <audio_wav> <script_lines_json> <out_timing_json> [fps]", file=sys.stderr)
        sys.exit(2)

    audio_path, lines_path, out_path = sys.argv[1], sys.argv[2], sys.argv[3]
    fps = int(sys.argv[4]) if len(sys.argv) > 4 else 24

    with open(lines_path, "r", encoding="utf-8") as f:
        script_data = json.load(f)
    lines = script_data["lines"]

    import uroman as ur
    uroman_obj = ur.Uroman()

    bundle = torchaudio.pipelines.MMS_FA
    dictionary = bundle.get_dict()
    valid_chars = {k for k in dictionary.keys() if k != "-"}

    # Tokenize all words and track word/line token spans
    tokens = []
    word_records = []
    for line in lines:
        raw_words = [w for w in re.split(r"\s+", line["text"].strip()) if w]
        for wi, w in enumerate(raw_words):
            rom = romanize_word(w, uroman_obj, valid_chars)
            tok_start = len(tokens)
            for ch in rom:
                tokens.append(dictionary[ch])
            tok_end = len(tokens)
            word_records.append({
                "line_no": line["line_no"],
                "word_index": wi,
                "text": w,
                "tok_start": tok_start,
                "tok_end": tok_end,
            })

    L = len(tokens)
    S = 2 * L + 1
    states = np.zeros(S, dtype=np.int32)
    for i, tid in enumerate(tokens):
        states[2 * i + 1] = tid

    emissions, duration_sec = compute_emissions(audio_path, bundle)
    T, V = emissions.shape
    sec_per_frame = duration_sec / float(T)

    lib = compile_ctc_lib()

    # Pass 1: linear diagonal with wide band (+/- 2400 states ~ +/- 1200 chars ~ +/- 2+ min)
    center1 = np.linspace(0, S - 1, T).round().astype(np.int32)
    path1 = np.zeros(T, dtype=np.int32)
    band1 = min(S, 3000)
    score1 = lib.ctc_banded_align(
        emissions.ctypes.data_as(ctypes.POINTER(ctypes.c_float)),
        T, V,
        states.ctypes.data_as(ctypes.POINTER(ctypes.c_int32)),
        S,
        center1.ctypes.data_as(ctypes.POINTER(ctypes.c_int32)),
        band1,
        path1.ctypes.data_as(ctypes.POINTER(ctypes.c_int32)),
    )

    # Pass 2: refine around Pass 1 path with +/- 1200 states to catch any band-edge touches
    path2 = np.zeros(T, dtype=np.int32)
    band2 = min(S, 1500)
    score2 = lib.ctc_banded_align(
        emissions.ctypes.data_as(ctypes.POINTER(ctypes.c_float)),
        T, V,
        states.ctypes.data_as(ctypes.POINTER(ctypes.c_int32)),
        S,
        path1.ctypes.data_as(ctypes.POINTER(ctypes.c_int32)),
        band2,
        path2.ctypes.data_as(ctypes.POINTER(ctypes.c_int32)),
    )
    path = path2 if score2 >= score1 else path1
    print(f"align: ctc_pass1={score1:.1f} ctc_pass2={score2:.1f} L={L} T={T}")

    # Extract per-token frame spans and confidence
    tok_first = np.full(L, -1, dtype=np.int32)
    tok_last = np.full(L, -1, dtype=np.int32)
    tok_prob_sum = np.zeros(L, dtype=np.float64)
    tok_prob_cnt = np.zeros(L, dtype=np.int32)

    for t in range(T):
        s = int(path[t])
        if (s & 1) == 1:
            idx = s >> 1
            if tok_first[idx] == -1:
                tok_first[idx] = t
            tok_last[idx] = t
            tok_prob_sum[idx] += math.exp(float(emissions[t, states[s]]))
            tok_prob_cnt[idx] += 1

    # Interpolate any skipped tokens monotonically
    last_known = 0
    for i in range(L):
        if tok_first[i] == -1:
            tok_first[i] = last_known
            tok_last[i] = last_known
        else:
            last_known = int(tok_last[i])

    # Build word timings
    words_out = []
    for wr in word_records:
        ts, te = wr["tok_start"], wr["tok_end"]
        f0 = int(tok_first[ts])
        f1 = int(tok_last[te - 1]) + 1
        probs = [tok_prob_sum[i] / max(1, tok_prob_cnt[i]) for i in range(ts, te)]
        conf = float(sum(probs) / max(1, len(probs)))
        start_s = f0 * sec_per_frame
        end_s = min(duration_sec, f1 * sec_per_frame)
        words_out.append({
            "line_no": wr["line_no"],
            "word_index": wr["word_index"],
            "text": wr["text"],
            "start": round(start_s, 4),
            "end": round(end_s, 4),
            "startFrame": int(round(start_s * fps)),
            "endFrame": int(round(end_s * fps)),
            "confidence": round(conf, 4),
        })

    # Aggregate to line/utterance level
    utterances = []
    low_conf_lines = []
    words_by_line = {}
    for w in words_out:
        words_by_line.setdefault(w["line_no"], []).append(w)

    for line in lines:
        lno = line["line_no"]
        ws = words_by_line.get(lno, [])
        if not ws:
            continue
        start_s = ws[0]["start"]
        end_s = ws[-1]["end"]
        conf = round(sum(w["confidence"] for w in ws) / len(ws), 4)
        if conf < 0.35:
            low_conf_lines.append(lno)
        utterances.append({
            "utterance_id": f"L{lno:03d}",
            "line_no": lno,
            "source_line_no": line["source_line_no"],
            "speaker": "narrator",
            "text": line["text"],
            "start": round(start_s, 4),
            "end": round(end_s, 4),
            "startFrame": int(round(start_s * fps)),
            "endFrame": int(round(end_s * fps)),
            "confidence": conf,
            "correction_status": "auto_aligned",
            "words": ws,
        })

    avg_conf = round(sum(u["confidence"] for u in utterances) / max(1, len(utterances)), 4)
    total_frames = math.ceil(duration_sec * fps)

    timing = {
        "schema": "bangla-anim.timing.v1",
        "fps": fps,
        "audioDurationSeconds": round(duration_sec, 6),
        "totalFrames": total_frames,
        "aligner": "torchaudio.pipelines.MMS_FA+uroman+ctc_banded_2pass",
        "averageConfidence": avg_conf,
        "lowConfidenceLineCount": len(low_conf_lines),
        "lowConfidenceLines": low_conf_lines,
        "utterances": utterances,
    }
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(timing, f, indent=2, ensure_ascii=False)

    print(
        f"align: done utterances={len(utterances)} avg_conf={avg_conf} "
        f"low_conf_count={len(low_conf_lines)} total_frames={total_frames}"
    )


if __name__ == "__main__":
    main()
