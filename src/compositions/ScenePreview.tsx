import React from "react";
import { AbsoluteFill } from "remotion";
import demoTimeline from "../../demo/demo_shots.json";
import { projectConfig } from "../config/project";
import { ScenePreviewProps, TimelineData } from "../timeline/types";
import { Shot } from "./Shot";

export const ScenePreview: React.FC<ScenePreviewProps> = ({
  timeline,
  lipsync,
  shotId,
  dialogueBubblesEnabled,
}) => {
  const data: TimelineData = timeline ?? (demoTimeline as unknown as TimelineData);
  const shot = data.shots.find((s) => s.shot_id === shotId) ?? data.shots[0];
  const bubblesOn =
    dialogueBubblesEnabled ?? data.dialogueBubblesEnabled ?? projectConfig.dialogueBubbles.enabled;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0E1012" }}>
      <Shot shot={shot} lipsync={lipsync} dialogueBubblesEnabled={bubblesOn} />
    </AbsoluteFill>
  );
};
