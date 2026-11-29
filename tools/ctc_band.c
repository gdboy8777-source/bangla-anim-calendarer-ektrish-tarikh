#include <stdint.h>
#include <stdlib.h>
#include <math.h>
#include <float.h>

/*
 * Banded CTC Viterbi forced alignment.
 * log_probs: float[T * V]
 * states:    int32[S] where S = 2*L + 1, even indices are blank (0), odd are token ids
 * center:    int32[T] center state index for each time step
 * half_band: int32 half bandwidth in states (window is [center-half_band, center+half_band])
 * out_path:  int32[T] aligned state index at each time step
 * Returns total log probability, or -INFINITY on failure.
 */
float ctc_banded_align(
    const float* log_probs,
    int T,
    int V,
    const int32_t* states,
    int S,
    const int32_t* center,
    int half_band,
    int32_t* out_path
) {
    int W = 2 * half_band + 1;
    if (W > S) W = S;

    float* prev = (float*)malloc((size_t)W * sizeof(float));
    float* curr = (float*)malloc((size_t)W * sizeof(float));
    uint8_t* back = (uint8_t*)malloc((size_t)T * (size_t)W * sizeof(uint8_t));
    int32_t* lo_arr = (int32_t*)malloc((size_t)T * sizeof(int32_t));
    if (!prev || !curr || !back || !lo_arr) {
        free(prev); free(curr); free(back); free(lo_arr);
        return -INFINITY;
    }

    const float NEG_INF = -1e30f;

    for (int t = 0; t < T; t++) {
        int lo = center[t] - half_band;
        if (lo < 0) lo = 0;
        if (lo + W > S) lo = S - W;
        if (lo < 0) lo = 0;
        lo_arr[t] = lo;
    }

    // t = 0: can start at state 0 (blank) or state 1 (first token)
    for (int j = 0; j < W; j++) {
        prev[j] = NEG_INF;
        back[j] = 0;
    }
    int lo0 = lo_arr[0];
    if (0 >= lo0 && 0 < lo0 + W) prev[0 - lo0] = log_probs[states[0]];
    if (S > 1 && 1 >= lo0 && 1 < lo0 + W) prev[1 - lo0] = log_probs[states[1]];

    for (int t = 1; t < T; t++) {
        int lo = lo_arr[t];
        int prev_lo = lo_arr[t - 1];
        const float* lp = log_probs + (size_t)t * (size_t)V;
        uint8_t* bp = back + (size_t)t * (size_t)W;

        for (int j = 0; j < W; j++) {
            int s = lo + j;
            if (s >= S) {
                curr[j] = NEG_INF;
                bp[j] = 0;
                continue;
            }
            float best = NEG_INF;
            uint8_t choice = 0;

            // Stay in s (step 0)
            int pj0 = s - prev_lo;
            if (pj0 >= 0 && pj0 < W && prev[pj0] > best) {
                best = prev[pj0];
                choice = 0;
            }
            // From s - 1 (step 1)
            int pj1 = (s - 1) - prev_lo;
            if (s >= 1 && pj1 >= 0 && pj1 < W && prev[pj1] > best) {
                best = prev[pj1];
                choice = 1;
            }
            // From s - 2 (step 2): allowed if s is odd (token) and states[s] != states[s-2]
            if ((s & 1) == 1 && s >= 2 && states[s] != states[s - 2]) {
                int pj2 = (s - 2) - prev_lo;
                if (pj2 >= 0 && pj2 < W && prev[pj2] > best) {
                    best = prev[pj2];
                    choice = 2;
                }
            }

            curr[j] = (best > NEG_INF * 0.5f) ? (best + lp[states[s]]) : NEG_INF;
            bp[j] = choice;
        }
        float* tmp = prev;
        prev = curr;
        curr = tmp;
    }

    // End at state S-1 (final blank) or S-2 (last token)
    int lo_last = lo_arr[T - 1];
    float best_end = NEG_INF;
    int best_s = S - 1;
    for (int cand = S - 2; cand <= S - 1; cand++) {
        if (cand < 0) continue;
        int j = cand - lo_last;
        if (j >= 0 && j < W && prev[j] > best_end) {
            best_end = prev[j];
            best_s = cand;
        }
    }

    int s = best_s;
    for (int t = T - 1; t >= 0; t--) {
        out_path[t] = s;
        if (t > 0) {
            int j = s - lo_arr[t];
            uint8_t step = (j >= 0 && j < W) ? back[(size_t)t * (size_t)W + j] : 0;
            s -= (int)step;
            if (s < 0) s = 0;
        }
    }

    free(prev);
    free(curr);
    free(back);
    free(lo_arr);
    return best_end;
}
