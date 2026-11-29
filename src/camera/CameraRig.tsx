import React from "react";

export type CameraRigProps = {
  /** Zoom factor (>= 1.0 so viewport edges NEVER reveal empty black margins) */
  zoom?: number;
  /** Camera look-at center X in 1920x1080 stage coordinates (auto-clamped to safe bounds) */
  focusX?: number;
  /** Camera look-at center Y in 1920x1080 stage coordinates (auto-clamped to safe bounds) */
  focusY?: number;
  /** Optional subtle rotation / Dutch tilt in degrees (auto-adds zoom compensation) */
  rotateDeg?: number;
  /** Subtle organic cinema handheld/breathing amplitude (0 = locked tripod, 0.35 = intimate handheld, 0.7 = tense drama) */
  handheld?: number;
  /** Frame counter driving deterministic organic handheld sway */
  frame?: number;
  /** Stage width/height bounds that must remain filled */
  stageWidth?: number;
  stageHeight?: number;
  children: React.ReactNode;
};

/**
 * Deterministic Feature-Film 2D Camera Rig (v5 Upgraded).
 * FIXES the v4 `zoom = 1.0` pan/handheld clamp-freeze bug:
 * - Automatically guarantees enough zoom overscan margin whenever panning (`focusX != 960 || focusY != 540`)
 *   or handheld sway (`handheld > 0`) or Dutch tilt (`rotateDeg != 0`) is active, so smooth camera pans,
 *   tilts, and organic handheld breathing ACTUALLY MOVE instead of clamping to 0px, while STILL mathematically
 *   guaranteeing ZERO black edge bars!
 */
export const CameraRig: React.FC<CameraRigProps> = ({
  zoom = 1,
  focusX = 960,
  focusY = 540,
  rotateDeg = 0,
  handheld = 0,
  frame = 0,
  stageWidth = 1920,
  stageHeight = 1080,
  children,
}) => {
  // Subtle organic handheld sway (pure trig, 100% deterministic)
  const hh = Math.max(0, Math.min(1, handheld));
  const hhDx = hh > 0 ? (Math.sin(frame * 0.053) * 11 + Math.cos(frame * 0.027) * 6.5) * hh : 0;
  const hhDy = hh > 0 ? (Math.cos(frame * 0.043) * 7 + Math.sin(frame * 0.021) * 4.5) * hh : 0;
  const hhRot = hh > 0 ? Math.sin(frame * 0.033) * 0.36 * hh : 0;

  const totalRot = rotateDeg + hhRot;
  const rotCompensation = totalRot !== 0 ? 1 + Math.abs(totalRot) * 0.032 : 1;
  const hhZoomCompensation = hh > 0 ? 1 + hh * 0.035 : 1;

  // Ensure panning/tilting away from center ALWAYS has real travel room instead of clamping to 0!
  const panOffX = Math.abs(focusX - stageWidth / 2);
  const panOffY = Math.abs(focusY - stageHeight / 2);
  const panRoomZoom =
    panOffX > 2 || panOffY > 2
      ? 1 + Math.min(0.14, Math.max(panOffX / (stageWidth * 0.5), panOffY / (stageHeight * 0.5)) * 0.16)
      : 1;

  const minSafeZoom = Math.max(rotCompensation * hhZoomCompensation, panRoomZoom);
  const safeZoom = Math.max(minSafeZoom, zoom);

  const effFocusX = focusX + hhDx;
  const effFocusY = focusY + hhDy;

  // Compute ideal translation, then hard-clamp so [0, stageWidth] always covers [0, 1920]
  const rawTx = stageWidth / 2 - effFocusX * safeZoom;
  const rawTy = stageHeight / 2 - effFocusY * safeZoom;

  const minTx = stageWidth - stageWidth * safeZoom;
  const maxTx = 0;
  const minTy = stageHeight - stageHeight * safeZoom;
  const maxTy = 0;

  const tx = Math.max(minTx, Math.min(maxTx, rawTx));
  const ty = Math.max(minTy, Math.min(maxTy, rawTy));

  const clampedFocusX = (stageWidth / 2 - tx) / safeZoom;
  const clampedFocusY = (stageHeight / 2 - ty) / safeZoom;

  return (
    <g
      transform={`translate(${tx.toFixed(2)}, ${ty.toFixed(2)}) scale(${safeZoom.toFixed(5)}) rotate(${totalRot.toFixed(3)}, ${clampedFocusX.toFixed(2)}, ${clampedFocusY.toFixed(2)})`}
    >
      {children}
    </g>
  );
};

/**
 * Multi-Layer Parallax Depth Wrapper (v5):
 * Shifts background (`depth < 0`), midground (`depth = 0`), and foreground (`depth > 0`) layers
 * proportionally to camera progress `p` (0..1) and horizontal/vertical pan direction for real 2.5D film depth.
 */
export const ParallaxLayer: React.FC<{
  /** Parallax depth factor: -0.45 = far sky/trees, 0 = hero plane, +0.55 = near pillar/foliage foreground */
  depth: number;
  /** Horizontal pan travel in px (e.g. -60..+60 across shot) */
  panX?: number;
  /** Vertical tilt travel in px */
  panY?: number;
  children: React.ReactNode;
}> = ({ depth, panX = 0, panY = 0, children }) => {
  const dx = panX * depth;
  const dy = panY * depth;
  return <g transform={`translate(${dx.toFixed(2)}, ${dy.toFixed(2)})`}>{children}</g>;
};
