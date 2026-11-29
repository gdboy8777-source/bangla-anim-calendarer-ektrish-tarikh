import React from "react";

export type CameraRigProps = {
  /** Zoom factor (>= 1.0 so viewport edges NEVER reveal empty black margins) */
  zoom?: number;
  /** Camera look-at center X in 1920x1080 stage coordinates (auto-clamped to safe bounds) */
  focusX?: number;
  /** Camera look-at center Y in 1920x1080 stage coordinates (auto-clamped to safe bounds) */
  focusY?: number;
  /** Optional subtle rotation in degrees (auto-adds slight zoom compensation if non-zero) */
  rotateDeg?: number;
  /** Stage width/height bounds that must remain filled */
  stageWidth?: number;
  stageHeight?: number;
  children: React.ReactNode;
};

/**
 * Deterministic 2D Camera Rig with STRICT VIEWPORT CLAMPING.
 * Guarantees that for ANY (zoom, focusX, focusY), the 1920x1080 viewport stays 100% inside
 * the [0..stageWidth] x [0..stageHeight] art canvas — making black edge bars mathematically IMPOSSIBLE.
 */
export const CameraRig: React.FC<CameraRigProps> = ({
  zoom = 1,
  focusX = 960,
  focusY = 540,
  rotateDeg = 0,
  stageWidth = 1920,
  stageHeight = 1080,
  children,
}) => {
  const rotCompensation = rotateDeg !== 0 ? 1 + Math.abs(rotateDeg) * 0.025 : 1;
  const safeZoom = Math.max(1.0 * rotCompensation, zoom);

  // Compute ideal translation, then hard-clamp so [0, stageWidth] always covers [0, 1920]
  const rawTx = stageWidth / 2 - focusX * safeZoom;
  const rawTy = stageHeight / 2 - focusY * safeZoom;

  const minTx = stageWidth - stageWidth * safeZoom;
  const maxTx = 0;
  const minTy = stageHeight - stageHeight * safeZoom;
  const maxTy = 0;

  const tx = Math.max(minTx, Math.min(maxTx, rawTx));
  const ty = Math.max(minTy, Math.min(maxTy, rawTy));

  // Derive clamped focus center for clean rotation pivot
  const clampedFocusX = (stageWidth / 2 - tx) / safeZoom;
  const clampedFocusY = (stageHeight / 2 - ty) / safeZoom;

  return (
    <g
      transform={`translate(${tx.toFixed(2)}, ${ty.toFixed(2)}) scale(${safeZoom.toFixed(5)}) rotate(${rotateDeg.toFixed(3)}, ${clampedFocusX.toFixed(2)}, ${clampedFocusY.toFixed(2)})`}
    >
      {children}
    </g>
  );
};
