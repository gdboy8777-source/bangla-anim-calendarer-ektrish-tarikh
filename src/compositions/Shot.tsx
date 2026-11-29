import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BENGALI_SANS, BENGALI_SERIF } from "../styles/fonts";
import { LipsyncData, ShotRecord } from "../timeline/types";
import { ShotS04_03, ShotS04_04, ShotS04_05 } from "../scenes/PilotScenes";

export type ShotComponentProps = {
  shot: ShotRecord;
  lipsync?: LipsyncData;
  dialogueBubblesEnabled: boolean;
};

/**
 * Master Shot router: dispatches bespoke hand-crafted animated scenes by shot_id,
 * with a clean Bengali fallback stage for demo smoke tests.
 */
export const Shot: React.FC<ShotComponentProps> = ({
  shot,
  lipsync,
  dialogueBubblesEnabled,
}) => {
  // Bespoke Pilot Scenes (Stop 3)
  if (shot.shot_id === "S04_03") {
    return (
      <ShotS04_03
        shot={shot}
        lipsync={lipsync}
        dialogueBubblesEnabled={dialogueBubblesEnabled}
      />
    );
  }
  if (shot.shot_id === "S04_04") {
    return (
      <ShotS04_04
        shot={shot}
        lipsync={lipsync}
        dialogueBubblesEnabled={dialogueBubblesEnabled}
      />
    );
  }
  if (shot.shot_id === "S04_05") {
    return (
      <ShotS04_05
        shot={shot}
        lipsync={lipsync}
        dialogueBubblesEnabled={dialogueBubblesEnabled}
      />
    );
  }

  // Fallback for Demo / Smoke-test composition
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const duration = Math.max(1, shot.endFrame - shot.startFrame);
  const progress = Math.min(1, frame / Math.max(1, duration - 1));
  const panX = interpolate(progress, [0, 1], [-12, 12]);
  const isDusk = shot.time_of_day === "dusk";
  const isDawn = shot.time_of_day === "dawn";

  const skyTop = isDusk ? "#2c1e2e" : isDawn ? "#253447" : "#7ca0b8";
  const skyBottom = isDusk ? "#c77d56" : isDawn ? "#a89f8f" : "#d9d4c4";
  const ground = isDusk ? "#3d332c" : isDawn ? "#595247" : "#7b6d58";

  return (
    <AbsoluteFill style={{ backgroundColor: skyTop, overflow: "hidden" }}>
      <svg
        width={width}
        height={height}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id={`sky-${shot.shot_id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={skyTop} />
            <stop offset="100%" stopColor={skyBottom} />
          </linearGradient>
          <radialGradient id={`sun-${shot.shot_id}`} cx="72%" cy="38%" r="36%">
            <stop offset="0%" stopColor="#f8d8a8" stopOpacity={isDusk ? 0.55 : 0.3} />
            <stop offset="100%" stopColor="#f8d8a8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="1920" height="720" fill={`url(#sky-${shot.shot_id})`} />
        <rect x="0" y="0" width="1920" height="720" fill={`url(#sun-${shot.shot_id})`} />

        <g transform={`translate(${panX * 0.4}, 0)`}>
          <path
            d="M -60 720 Q 220 620 460 690 T 1020 675 T 1560 650 T 1980 700 L 1980 760 L -60 760 Z"
            fill="#4d5852"
            opacity="0.72"
          />
        </g>

        <rect x="0" y="720" width="1920" height="360" fill={ground} />
        <rect x="0" y="680" width="1920" height="44" fill="#d9e0e5" opacity="0.22" />

        <g transform={`translate(${panX}, 0)`}>
          <rect x="210" y="520" width="440" height="220" fill="#c9baa4" stroke="#3c332c" strokeWidth="3" />
          <polygon points="180,520 430,450 680,520" fill="#7c4f3d" stroke="#3c332c" strokeWidth="3" />
          <rect x="380" y="600" width="90" height="140" fill="#4f3e31" />
          <ellipse cx="430" cy="744" rx="235" ry="16" fill="#1d1814" opacity="0.25" />
        </g>
      </svg>

      {shot.demoLabel && (
        <div
          style={{
            position: "absolute",
            left: 84,
            bottom: 72,
            padding: "20px 30px",
            backgroundColor: "rgba(22, 20, 18, 0.78)",
            borderRadius: 16,
            border: "1px solid rgba(255, 245, 230, 0.22)",
            color: "#f7f2e7",
            fontFamily: BENGALI_SERIF,
            fontSize: 34,
            lineHeight: 1.45,
          }}
        >
          <div>{shot.demoLabel}</div>
          <div
            style={{
              marginTop: 6,
              fontFamily: BENGALI_SANS,
              fontSize: 20,
              color: "#d4cbb8",
            }}
          >
            {`${shot.shot_id} · ${shot.framing} · frame ${frame}/${duration}`}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
