import React from "react";
import { interpolate } from "remotion";
import { PROJECT_CONFIG } from "../config/project";
import { FONT_BENGALI_SANS } from "../styles/fonts";

export type TailDirection = "bottom-left" | "bottom-right" | "bottom-center" | "top-left" | "top-right";

export type DialogueBubbleProps = {
  text: string;
  /** Center-X in 1920x1080 stage coordinates */
  x: number;
  /** Center-Y in 1920x1080 stage coordinates */
  y: number;
  maxWidth?: number;
  tail?: TailDirection;
  /** Local progress 0..1 inside the utterance (optional; defaults to fully visible) */
  localFrame?: number;
  durationFrames?: number;
  /** Optional explicit override; defaults to PROJECT_CONFIG.dialogueBubbles.enabled */
  enabled?: boolean;
};

/**
 * Hand-drawn literary Bangla dialogue bubble.
 * Controlled by ONE global toggle: PROJECT_CONFIG.dialogueBubbles.enabled.
 * When disabled, returns null with zero layout reservation.
 * Never sets letterSpacing on Bengali; never splits graphemes.
 */
export const DialogueBubble: React.FC<DialogueBubbleProps> = ({
  text,
  x,
  y,
  maxWidth = 520,
  tail = "bottom-left",
  localFrame = 12,
  durationFrames = 120,
  enabled = PROJECT_CONFIG.dialogueBubbles.enabled,
}) => {
  if (!enabled || !text.trim()) {
    return null;
  }

  const fadeIn = interpolate(localFrame, [0, 7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    localFrame,
    [Math.max(8, durationFrames - 8), Math.max(9, durationFrames)],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const opacity = Math.min(fadeIn, fadeOut);
  const riseY = interpolate(localFrame, [0, 8], [8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Keep inside 1920x1080 title-safe margins
  const safeX = Math.max(maxWidth / 2 + 64, Math.min(1920 - maxWidth / 2 - 64, x));
  const safeY = Math.max(96, Math.min(960, y));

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
        left: safeX,
        top: safeY + riseY,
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
          background: "linear-gradient(180deg, rgba(252,248,239,0.96) 0%, rgba(242,235,221,0.95) 100%)",
          border: "2.5px solid #2A2420",
          borderRadius: 20,
          padding: "16px 24px",
          boxShadow: "0 8px 22px rgba(15, 20, 26, 0.28), inset 0 1px 0 rgba(255,255,255,0.7)",
          fontFamily: FONT_BENGALI_SANS,
          fontSize: 30,
          fontWeight: 500,
          lineHeight: 1.48,
          color: "#1F1B18",
          textAlign: "left",
          whiteSpace: "normal",
          wordBreak: "keep-all",
        }}
      >
        {text}

        {/* Hand-crafted curved speech tail */}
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
            fill="#F3ECDE"
            stroke="#2A2420"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Mask inner seam */}
          <line x1="4" y1="0" x2="22" y2="0" stroke="#F3ECDE" strokeWidth="4" />
        </svg>
      </div>
    </div>
  );
};
