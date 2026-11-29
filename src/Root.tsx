import React from "react";
import { CalculateMetadataFunction, Composition, staticFile } from "remotion";
import demoTimeline from "../demo/demo_shots.json";
import { projectConfig } from "./config/project";
import { Film } from "./compositions/Film";
import { ModelSheet } from "./compositions/ModelSheet";
import { ScenePreview } from "./compositions/ScenePreview";
import { FilmProps, ModelSheetProps, ScenePreviewProps, TimelineData } from "./timeline/types";

async function loadTimeline(dataSource: "demo" | "private"): Promise<TimelineData> {
  if (dataSource === "private") {
    const res = await fetch(staticFile("private/timeline.json"));
    if (res.ok) {
      return (await res.json()) as TimelineData;
    }
  }
  return demoTimeline as unknown as TimelineData;
}

const calculateFilmMetadata: CalculateMetadataFunction<FilmProps> = async ({ props }) => {
  const timeline = await loadTimeline(props.dataSource);
  return {
    durationInFrames: Math.max(1, timeline.durationFrames),
    fps: timeline.fps || projectConfig.fps,
    width: projectConfig.width,
    height: projectConfig.height,
    props: {
      ...props,
      timeline,
    },
  };
};

const calculateSceneMetadata: CalculateMetadataFunction<ScenePreviewProps> = async ({ props }) => {
  const timeline = await loadTimeline(props.dataSource);
  const shot = timeline.shots.find((s) => s.shot_id === props.shotId) ?? timeline.shots[0];
  const durationInFrames = Math.max(1, shot.endFrame - shot.startFrame);
  return {
    durationInFrames,
    fps: timeline.fps || projectConfig.fps,
    width: projectConfig.width,
    height: projectConfig.height,
    props: {
      ...props,
      timeline,
    },
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition<FilmProps>
        id="Film"
        component={Film}
        durationInFrames={demoTimeline.durationFrames}
        fps={projectConfig.fps}
        width={projectConfig.width}
        height={projectConfig.height}
        defaultProps={{
          dataSource: "demo",
          dialogueBubblesEnabled: projectConfig.dialogueBubbles.enabled,
        }}
        calculateMetadata={calculateFilmMetadata}
      />
      <Composition<ScenePreviewProps>
        id="Scene"
        component={ScenePreview}
        durationInFrames={48}
        fps={projectConfig.fps}
        width={projectConfig.width}
        height={projectConfig.height}
        defaultProps={{
          dataSource: "demo",
          shotId: "DEMO-01",
          dialogueBubblesEnabled: projectConfig.dialogueBubbles.enabled,
        }}
        calculateMetadata={calculateSceneMetadata}
      />
      <Composition<ModelSheetProps>
        id="Sheet"
        component={ModelSheet}
        durationInFrames={24}
        fps={projectConfig.fps}
        width={projectConfig.width}
        height={projectConfig.height}
        defaultProps={{
          sheetId: "demo-sheet",
        }}
      />
    </>
  );
};
