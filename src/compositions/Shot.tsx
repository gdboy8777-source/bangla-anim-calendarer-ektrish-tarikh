import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BENGALI_SANS, BENGALI_SERIF } from "../styles/fonts";
import { ShotRecord } from "../timeline/types";

interface ShotProps {
  shot: ShotRecord;
  dialogueBubblesEnabled: boolean;
}

const PALETTES: Record<string, { skyTop: string; skyBottom: string; ground: string; accent: string }> = {
  winter_dawn: {
    skyTop: "#243447",
    skyBottom: "#8FA8B8",
    ground: "#5A534A",
    accent: "#E3B873",
  },
  morning_soft: {
    skyTop: "#6F94A8",
    skyBottom: "#D6DFD8",
    ground: "#7B6D59",
    accent: "#D98C4A",
  },
  dusk_warm: {
    skyTop: "#2E2532",
    skyBottom: "#B56A4B",
    ground: "#3E342D",
    accent: "#F2C166",
  },
};

export const Shot: React.FC<ShotProps> = ({ shot }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const duration = Math.max(1, shot.endFrame - shot.startFrame);
  const progress = Math.min(1, Math.max(0, frame / duration));

  const palette = PALETTES[shot.time_of_day] ?? PALETTES.winter_dawn;
  const cameraScale =
    shot.camera_move === "slow_push_in"
      ? interpolate(progress, [0, 1], [1.0, 1.05], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : 1.0;
  const driftX =
    shot.camera_move === "subtle_drift"
      ? interpolate(progress, [0, 1], [-12, 12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: palette.skyTop, overflow: "hidden" }}>
      <svg
        width={width}
        height={height}
        viewBox="0 0 1920 1080"
        style={{
          transform: `translate3d(${driftX}px, 0, 0) scale(${cameraScale})`,
          transformOrigin: "center center",
        }}
      >
        <defs>
          <linearGradient id={`sky-${shot.shot_id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={palette.skyTop} />
            <stop offset="68%" stopColor={palette.skyBottom} />
            <stop offset="100%" stopColor={palette.ground} />
          </linearGradient>
          <radialGradient id={`sun-${shot.shot_id}`} cx="72%" cy="32%" r="40%">
            <stop offset="0%" stopColor={palette.accent} stopOpacity="0.45" />
            <stop offset="100%" stopColor={palette.accent} stopOpacity="0" />
          </radialGradient>
          <pattern id={`grain-${shot.shot_id}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M0 20 H40 M20 0 V40" stroke="#000000" strokeOpacity="0.035" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Background sky */}
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#sky-${shot.shot_id})`} />
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#sun-${shot.shot_id})`} />

        {/* Distant treeline silhouette */}
        <path
          d="M0 680 Q 160 610, 320 655 T 680 645 T 1040 660 T 1440 635 T 1920 665 L 1920 1080 L 0 1080 Z"
          fill="#2D3739"
          opacity={0.55}
        />

        {/* Ground plane */}
        <rect x={0} y={710} width={1920} height={370} fill={palette.ground} />
        <rect x={0} y={710} width={1920} height={370} fill={`url(#grain-${shot.shot_id})`} />

        {/* Simple architectural reference mass (public demo scaffold only) */}
        <g transform="translate(220, 420)">
          <rect x={0} y={60} width={440} height={260} fill="#B8AA96" stroke="#362F28" strokeWidth={3} />
          <polygon points="-24,60 220,-18 464,60" fill="#6E4A3B" stroke="#362F28" strokeWidth={3} />
          <rect x={165} y={135} width={110} height={185} fill="#463529" stroke="#2A2018" strokeWidth={3} />
          <ellipse cx={220} cy={328} rx={240} ry={18} fill="#1E1813" opacity={0.28} />
        </g>

        {/* Soft mist band */}
        <rect
          x={0}
          y={640}
          width={1920}
          height={110}
          fill="#E8EEF0"
          opacity={0.14 + 0.04 * Math.sin((frame / 24) * Math.PI)}
        />
      </svg>

      {shot.demoLabel ? (
        <div
          style={{
            position: "absolute",
            left: 84,
            bottom: 72,
            backgroundColor: "rgba(20, 22, 26, 0.78)",
            border: "2px solid rgba(235, 225, 206, 0.35)",
            borderRadius: 14,
            padding: "16px 28px",
            color: "#F7F2E8",
            fontFamily: BENGALI_SANS,
            fontSize: 32,
            fontWeight: 600,
          }}
        >
          <div>{shot.demoLabel}</div>
          <div style={{ fontFamily: BENGALI_SERIF, fontSize: 20, opacity: 0.82, marginTop: 6 }}>
            {shot.shot_id} · {shot.framing} · frame {frame}/{duration}
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
