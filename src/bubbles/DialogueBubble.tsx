import React from "react";
import { interpolate } from "remotion";
import { PROJECT_CONFIG } from "../config/project";
import { FONT_BENGALI_SANS } from "../styles/fonts";

export type TailDirection = "bottom-left" | "bottom-right" | "bottom-center" | "top-left" | "top-right";

export type ScreenRect = {
  x: number;
  y: number;
  w: number;
  h: number;
};

export type DialogueBubbleProps = {
  text: string;
  /** Preferred center-X in 1920x1080 stage coordinates */
  x: number;
  /** Preferred center-Y in 1920x1080 stage coordinates */
  y: number;
  maxWidth?: number;
  tail?: TailDirection;
  /** Local frame inside the active dialogue span */
  localFrame?: number;
  durationFrames?: number;
  /** Screen-space bounding boxes (faces, calendar, key props) the bubble must NOT cover */
  avoidRects?: ScreenRect[];
  /** Optional explicit override; defaults to PROJECT_CONFIG.dialogueBubbles.enabled */
  enabled?: boolean;
};

function overlaps(a: ScreenRect, b: ScreenRect): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function estimateBubbleBox(cx: number, cy: number, text: string, maxWidth: number): ScreenRect {
  const approxLineChars = Math.max(12, Math.floor((maxWidth - 48) / 17));
  const lines = Math.max(1, Math.min(4, Math.ceil(text.length / approxLineChars)));
  const estW = Math.min(maxWidth, Math.max(220, text.length * 17 + 56));
  const estH = lines * 44 + 38;
  return { x: cx - estW / 2, y: cy - estH / 2, w: estW, h: estH };
}

/**
 * Hand-drawn literary Bangla dialogue bubble with automatic safe-margin and collision avoidance.
 * Controlled by ONE global toggle: PROJECT_CONFIG.dialogueBubbles.enabled.
 * When disabled, returns null with zero layout reservation.
 */
export const DialogueBubble: React.FC<DialogueBubbleProps> = ({
  text,
  x,
  y,
  maxWidth = 520,
  tail = "bottom-left",
  localFrame = 12,
  durationFrames = 120,
  avoidRects = [],
  enabled = PROJECT_CONFIG.dialogueBubbles.enabled,
}) => {
  if (!enabled || !text.trim()) {
    return null;
  }

  // Crisp 3-frame fade in/out so bubbles stay sharp & readable (never lingering semi-transparent)
  const fadeIn = interpolate(localFrame, [0, 3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    localFrame,
    [Math.max(4, durationFrames - 4), Math.max(5, durationFrames)],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const opacity = Math.min(fadeIn, fadeOut);
  const riseY = interpolate(localFrame, [0, 4], [5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const clampPos = (cx: number, cy: number) => ({
    cx: Math.max(maxWidth / 2 + 56, Math.min(1920 - maxWidth / 2 - 56, cx)),
    cy: Math.max(96, Math.min(930, cy)),
  });

  // Collision-avoidance search around preferred anchor
  const candidates: Array<[number, number]> = [
    [x, y],
    [x, y - 90],
    [x + 120, y - 50],
    [x - 120, y - 50],
    [x + 210, y - 100],
    [x - 210, y - 100],
    [960, 165],
    [520, 165],
    [1400, 165],
  ];

  let chosen = clampPos(x, y);
  if (avoidRects.length > 0) {
    for (const [candX, candY] of candidates) {
      const clamped = clampPos(candX, candY);
      const box = estimateBubbleBox(clamped.cx, clamped.cy, text, maxWidth);
      if (!avoidRects.some((r) => overlaps(box, r))) {
        chosen = clamped;
        break;
      }
    }
  }

  const tailOffsetStyle: React.CSSProperties =
    tail === "bottom-left"
      ? { left: 42, bottom: -17 }
      : tail === "bottom-right"
        ? { right: 42, bottom: -17 }
        : tail === "bottom-center"
          ? { left: "50%", marginLeft: -12, bottom: -17 }
          : tail === "top-left"
            ? { left: 42, top: -17, transform: "scaleY(-1)" }
            : { right: 42, top: -17, transform: "scaleY(-1)" };

  return (
    <div
      style={{
        position: "absolute",
        left: chosen.cx,
        top: chosen.cy + riseY,
        transform: "translate(-50%, -50%)",
        maxWidth,
        minWidth: 160,
        opacity,
        pointerEvents: "none",
        zIndex: 40,
      }}
    >
      <div
        style={{
          position: "relative",
          background: "linear-gradient(180deg, rgba(253,249,240,0.97) 0%, rgba(244,237,223,0.96) 100%)",
          border: "2.5px solid #241E1A",
          borderRadius: 20,
          padding: "15px 23px",
          boxShadow: "0 8px 22px rgba(15, 20, 26, 0.30), inset 0 1px 0 rgba(255,255,255,0.75)",
          fontFamily: FONT_BENGALI_SANS,
          fontSize: 29,
          fontWeight: 600,
          lineHeight: 1.46,
          color: "#1B1714",
          textAlign: "left",
          whiteSpace: "normal",
          wordBreak: "keep-all",
        }}
      >
        {text}

        <svg
          width="26"
          height="19"
          viewBox="0 0 26 19"
          style={{
            position: "absolute",
            overflow: "visible",
            ...tailOffsetStyle,
          }}
        >
          <path
            d={
              tail.includes("right")
                ? "M4 0 C9 7, 16 14, 23 18 C20 11, 19 5, 22 0 Z"
                : "M22 0 C17 7, 10 14, 3 18 C6 11, 7 5, 4 0 Z"
            }
            fill="#F4EDDF"
            stroke="#241E1A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <line x1="4" y1="0" x2="22" y2="0" stroke="#F4EDDF" strokeWidth="4" />
        </svg>
      </div>
    </div>
  );
};
