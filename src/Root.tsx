import React from "react";
import { CalculateMetadataFunction, Composition, staticFile } from "remotion";
import demoTimeline from "../demo/demo_shots.json";
import { projectConfig } from "./config/project";
import { Film } from "./compositions/Film";
import { LookApproval } from "./compositions/LookApproval";
import { ModelSheet } from "./compositions/ModelSheet";
import { ScenePreview } from "./compositions/ScenePreview";
import { Thumbnails } from "./compositions/Thumbnails";
import { ChannelBanner, ChannelAvatar } from "./compositions/ChannelBranding";
import { FilmProps, LipsyncData, ScenePreviewProps, TimelineData } from "./timeline/types";

async function loadTimeline(dataSource: "demo" | "private"): Promise<TimelineData> {
  if (dataSource === "private") {
    const res = await fetch(staticFile("private/timeline.json"));
    if (res.ok) {
      return (await res.json()) as TimelineData;
    }
  }
  return demoTimeline as unknown as TimelineData;
}

async function loadLipsync(dataSource: "demo" | "private"): Promise<LipsyncData | undefined> {
  if (dataSource === "private") {
    try {
      const res = await fetch(staticFile("private/lipsync.json"));
      if (res.ok) {
        return (await res.json()) as LipsyncData;
      }
    } catch {
      return undefined;
    }
  }
  return undefined;
}

const calculateFilmMetadata: CalculateMetadataFunction<FilmProps> = async ({ props }) => {
  const [timeline, lipsync] = await Promise.all([
    loadTimeline(props.dataSource),
    loadLipsync(props.dataSource),
  ]);
  return {
    durationInFrames: Math.max(1, timeline.durationFrames),
    fps: timeline.fps || projectConfig.fps,
    width: projectConfig.width,
    height: projectConfig.height,
    props: {
      ...props,
      timeline,
      lipsync,
    },
  };
};

const calculateSceneMetadata: CalculateMetadataFunction<ScenePreviewProps> = async ({ props }) => {
  const [timeline, lipsync] = await Promise.all([
    loadTimeline(props.dataSource),
    loadLipsync(props.dataSource),
  ]);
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
      lipsync,
    },
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Film"
        component={Film}
        durationInFrames={demoTimeline.durationFrames}
        fps={projectConfig.fps}
        width={projectConfig.width}
        height={projectConfig.height}
        defaultProps={{
          dataSource: "demo" as const,
          dialogueBubblesEnabled: projectConfig.dialogueBubbles.enabled,
        }}
        calculateMetadata={calculateFilmMetadata}
      />
      <Composition
        id="Scene"
        component={ScenePreview}
        durationInFrames={48}
        fps={projectConfig.fps}
        width={projectConfig.width}
        height={projectConfig.height}
        defaultProps={{
          dataSource: "demo" as const,
          shotId: "DEMO-01",
          dialogueBubblesEnabled: projectConfig.dialogueBubbles.enabled,
        }}
        calculateMetadata={calculateSceneMetadata}
      />
      <Composition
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
      <Composition
        id="LookApproval"
        component={LookApproval}
        durationInFrames={6}
        fps={projectConfig.fps}
        width={projectConfig.width}
        height={projectConfig.height}
      />
      <Composition
        id="Thumbnails"
        component={Thumbnails}
        durationInFrames={10}
        fps={projectConfig.fps}
        width={projectConfig.width}
        height={projectConfig.height}
      />
      <Composition
        id="ChannelBanner"
        component={ChannelBanner}
        durationInFrames={1}
        fps={projectConfig.fps}
        width={2560}
        height={1440}
      />
      <Composition
        id="ChannelAvatar"
        component={ChannelAvatar}
        durationInFrames={2}
        fps={projectConfig.fps}
        width={1000}
        height={1000}
      />
    </>
  );
};
