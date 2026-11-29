import React from "react";

export type CameraRigProps = {
  /** Zoom factor (1.0 = full 1920x1080 frame, 1.25 = 25% push-in) */
  zoom?: number;
  /** Camera look-at center X in stage coordinates (default 960) */
  focusX?: number;
  /** Camera look-at center Y in stage coordinates (default 540) */
  focusY?: number;
  /** Optional subtle rotation in degrees (used sparingly) */
  rotateDeg?: number;
  children: React.ReactNode;
};

/**
 * Deterministic 2D Camera Rig anchored cleanly around (focusX, focusY) in 1920x1080 space.
 */
export const CameraRig: React.FC<CameraRigProps> = ({
  zoom = 1,
  focusX = 960,
  focusY = 540,
  rotateDeg = 0,
  children,
}) => {
  const tx = 960 - focusX * zoom;
  const ty = 540 - focusY * zoom;
  return (
    <g transform={`translate(${tx}, ${ty}) scale(${zoom}) rotate(${rotateDeg}, ${focusX}, ${focusY})`}>
      {children}
    </g>
  );
};
