import React from "react";
import { AbsoluteFill } from "remotion";
import { BENGALI_SANS, BENGALI_SERIF } from "../styles/fonts";
import { ModelSheetProps } from "../timeline/types";

export const ModelSheet: React.FC<ModelSheetProps> = ({ sheetId }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F3EDE2",
        padding: 64,
        fontFamily: BENGALI_SANS,
        color: "#231E1A",
      }}
    >
      <div style={{ fontSize: 44, fontWeight: 700 }}>মডেল শিট — {sheetId}</div>
      <div style={{ fontFamily: BENGALI_SERIF, fontSize: 24, marginTop: 12, color: "#574C41" }}>
        Pure 2D Character / Location / Material Reference Sheet
      </div>
    </AbsoluteFill>
  );
};
