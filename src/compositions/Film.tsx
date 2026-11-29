import React from "react";
import { AbsoluteFill, Series } from "remotion";
import demoTimeline from "../../demo/demo_shots.json";
import { projectConfig } from "../config/project";
import { FilmProps, TimelineData } from "../timeline/types";
import { Shot } from "./Shot";

export const Film: React.FC<FilmProps> = ({ timeline, lipsync, dialogueBubblesEnabled }) => {
  const data: TimelineData = timeline ?? (demoTimeline as unknown as TimelineData);
  const bubblesOn =
    dialogueBubblesEnabled ?? data.dialogueBubblesEnabled ?? projectConfig.dialogueBubbles.enabled;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0E1012" }}>
      <Series>
        {data.shots.map((shot) => {
          const durationInFrames = Math.max(1, shot.endFrame - shot.startFrame);
          return (
            <Series.Sequence key={shot.shot_id} durationInFrames={durationInFrames}>
              <Shot
                shot={shot}
                lipsync={lipsync}
                dialogueBubblesEnabled={bubblesOn}
              />
            </Series.Sequence>
          );
        })}
      </Series>
    </AbsoluteFill>
  );
};
