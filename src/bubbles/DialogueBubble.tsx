import React from "react";
import { interpolate } from "remotion";
import { PROJECT_CONFIG } from "../config/project";
import { FONT_BENGALI_SANS } from "../styles/fonts";

export type BubbleTailDirection =
  | "bottom-left"
  | "bottom-right"
  | "bottom-center"
  | "top-left"
  | "top-right";

export type ScreenRect = {
  x: number;
  y: number;
  w: number;
  h: number;
};

export type DialogueBubbleProps = {
  text: string;
  /** Preferred center X of the bubble on 1920x1080 canvas */
  x: number;
  /** Preferred center Y of the bubble on 1920x1080 canvas */
  y: number;
  /** Max width in px (defaults to 580) */
  maxWidth?: number;
  tail?: BubbleTailDirection;
  /** Local frame relative to this dialogue span's start */
  localFrame?: number;
  /** Total frame length of this dialogue span */
  durationFrames?: number;
  /** Protected head/face rectangles to never overlap */
  avoidRects?: ScreenRect[];
  /** Optional override for global toggle */
  enabled?: boolean;
};

function overlaps(a: ScreenRect, b: ScreenRect): boolean {
  return !(a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y);
}

function estimateBubbleSize(text: string, maxWidth: number): { w: number; h: number } {
  // Bengali conjuncts & matras render slightly wider (~19px avg at 31px font)
  const approxLineChars = Math.max(11, Math.floor((maxWidth - 52) / 19));
  const lines = Math.max(1, Math.ceil(text.length / approxLineChars));
  const estW = Math.min(maxWidth, Math.max(220, text.length * 19 + 60));
  const estH = lines * 46 + 44;
  return { w: estW, h: estH };
}

function estimateBubbleBox(cx: number, cy: number, text: string, maxWidth: number): ScreenRect {
  const { w, h } = estimateBubbleSize(text, maxWidth);
  return { x: cx - w / 2, y: cy - h / 2, w, h };
}

/**
 * DialogueBubble (v6 Cinema Typography & Safe-Bounds Rebuild):
 * Fixes Wave-1 #115 and Wave-2 #144 & #145:
 * - Dynamic top-edge safe margin (`cy >= estH/2 + 34`): multi-line Bangla bubbles NEVER clip
 *   off the top pixel edge of the 1080p screen!
 * - Dynamic speaker-tracking tail: if `avoidRects` relocates the bubble away from `(x, y)`,
 *   the tail automatically re-orients toward the speaker instead of pointing into empty air!
 * - Refined warm cinematic parchment translucent styling (`fontSize: 31`, softer ink border)
 *   that harmonizes with moody Poush night & dawn lighting.
 */
export const DialogueBubble: React.FC<DialogueBubbleProps> = ({
  text,
  x,
  y,
  maxWidth = 580,
  tail = "bottom-left",
  localFrame = 12,
  durationFrames = 120,
  avoidRects = [],
  enabled = PROJECT_CONFIG.dialogueBubbles.enabled,
}) => {
  if (!enabled || !text.trim()) {
    return null;
  }

  const fadeIn = interpolate(localFrame, [0, 4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    localFrame,
    [Math.max(5, durationFrames - 4), Math.max(6, durationFrames)],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const opacity = Math.min(fadeIn, fadeOut);
  const riseY = interpolate(localFrame, [0, 5], [5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const { w: estW, h: estH } = estimateBubbleSize(text, maxWidth);
  const minSafeCy = Math.max(112, Math.ceil(estH / 2) + 36);
  const maxSafeCy = Math.min(935, 1080 - Math.ceil(estH / 2) - 42);
  const minSafeCx = Math.max(Math.ceil(estW / 2) + 52, 220);
  const maxSafeCx = Math.min(1920 - Math.ceil(estW / 2) - 52, 1700);

  const clampPos = (cx: number, cy: number) => ({
    cx: Math.max(minSafeCx, Math.min(maxSafeCx, cx)),
    cy: Math.max(minSafeCy, Math.min(maxSafeCy, cy)),
  });

  // Collision-avoidance search around preferred anchor (always respecting safe top margin!)
  const candidates: Array<[number, number]> = [
    [x, y],
    [x, Math.max(minSafeCy, y - 72)],
    [x + 130, Math.max(minSafeCy, y - 40)],
    [x - 130, Math.max(minSafeCy, y - 40)],
    [x + 220, Math.max(minSafeCy, y - 60)],
    [x - 220, Math.max(minSafeCy, y - 60)],
    [960, Math.max(minSafeCy, 168)],
    [520, Math.max(minSafeCy, 168)],
    [1400, Math.max(minSafeCy, 168)],
  ];

  let chosen = clampPos(x, y);
  let relocated = false;
  if (avoidRects.length > 0) {
    for (let i = 0; i < candidates.length; i++) {
      const [candX, candY] = candidates[i];
      const clamped = clampPos(candX, candY);
      const box = estimateBubbleBox(clamped.cx, clamped.cy, text, maxWidth);
      if (!avoidRects.some((r) => overlaps(box, r))) {
        chosen = clamped;
        relocated = i > 0;
        break;
      }
    }
  }

  // Re-orient tail toward the actual speaker if avoidRects moved the bubble horizontally
  let effectiveTail: BubbleTailDirection = tail;
  if (relocated) {
    const dxToSpeaker = x - chosen.cx;
    const isBottom = !tail.startsWith("top");
    if (dxToSpeaker > 75) {
      effectiveTail = isBottom ? "bottom-right" : "top-right";
    } else if (dxToSpeaker < -75) {
      effectiveTail = isBottom ? "bottom-left" : "top-left";
    } else {
      effectiveTail = isBottom ? "bottom-center" : "top-left";
    }
  }

  const tailOffsetStyle: React.CSSProperties =
    effectiveTail === "bottom-left"
      ? { left: 46, bottom: -16 }
      : effectiveTail === "bottom-right"
        ? { right: 46, bottom: -16 }
        : effectiveTail === "bottom-center"
          ? { left: "50%", marginLeft: -12, bottom: -16 }
          : effectiveTail === "top-left"
            ? { left: 46, top: -16, transform: "scaleY(-1)" }
            : { right: 46, top: -16, transform: "scaleY(-1)" };

  return (
    <div
      style={{
        position: "absolute",
        left: chosen.cx,
        top: chosen.cy + riseY,
        transform: "translate(-50%, -50%)",
        maxWidth,
        minWidth: 180,
        opacity,
        pointerEvents: "none",
        zIndex: 40,
      }}
    >
      <div
        style={{
          position: "relative",
          background: "linear-gradient(180deg, rgba(250,244,232,0.93) 0%, rgba(238,229,213,0.92) 100%)",
          border: "2px solid rgba(40, 32, 26, 0.85)",
          borderRadius: 18,
          padding: "14px 24px",
          boxShadow: "0 10px 28px rgba(10, 14, 20, 0.36), inset 0 1px 0 rgba(255,255,255,0.68)",
          fontFamily: FONT_BENGALI_SANS,
          fontSize: 31,
          fontWeight: 600,
          lineHeight: 1.44,
          color: "#1B1612",
          textAlign: "left",
          whiteSpace: "normal",
          wordBreak: "keep-all",
        }}
      >
        {text}

        <svg
          width="24"
          height="17"
          viewBox="0 0 26 19"
          style={{
            position: "absolute",
            overflow: "visible",
            ...tailOffsetStyle,
          }}
        >
          <path
            d={
              effectiveTail.includes("right")
                ? "M4 0 C9 7, 16 14, 23 18 C20 11, 19 5, 22 0 Z"
                : "M22 0 C17 7, 10 14, 3 18 C6 11, 7 5, 4 0 Z"
            }
            fill="rgba(238,229,213,0.93)"
            stroke="rgba(40, 32, 26, 0.85)"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <line x1="4" y1="0" x2="22" y2="0" stroke="rgba(238,229,213,0.95)" strokeWidth="4" />
        </svg>
      </div>
    </div>
  );
};
