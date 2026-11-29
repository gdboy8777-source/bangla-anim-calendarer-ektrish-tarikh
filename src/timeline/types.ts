import type { MouthShape } from "../characters/MouthAndFace";

export type DialogueSpan = {
  utterance_id: string;
  speaker: string;
  text: string;
  startFrame: number;
  endFrame: number;
  onScreen: boolean;
};

export type LipsyncCue = {
  start: number;
  end: number;
  startFrame: number;
  endFrame: number;
  value: MouthShape;
};

export type LipsyncData = {
  schema: string;
  fps: number;
  source: string;
  audioDurationSeconds: number;
  totalFrames: number;
  cueCount: number;
  mouthCues: LipsyncCue[];
};

export type LineAnchor = {
  line_no: number;
  startFrame: number;
  endFrame: number;
};

export type ShotRecord = {
  shot_id: string;
  scene_id: string;
  title?: string;
  location_id: string;
  time_of_day: string;
  startFrame: number;
  endFrame: number;
  framing: string;
  camera_move: string;
  characters: string[];
  action: string;
  visual_beat?: string;
  props?: string[];
  demoLabel?: string;
  dialogue?: DialogueSpan[];
  lineAnchors?: LineAnchor[];
  gaze?: Record<string, string>;
  mood?: string;
  notes?: string;
  inPilot?: boolean;
};

export type TimelineData = {
  schema: string;
  fps: number;
  durationFrames: number;
  audioDurationSeconds?: number;
  isDemo?: boolean;
  dialogueBubblesEnabled?: boolean;
  shots: ShotRecord[];
};

export type FilmProps = {
  dataSource: "demo" | "private";
  dialogueBubblesEnabled?: boolean;
  timeline?: TimelineData;
  lipsync?: LipsyncData;
};

export type ScenePreviewProps = {
  dataSource: "demo" | "private";
  shotId: string;
  dialogueBubblesEnabled?: boolean;
  timeline?: TimelineData;
  lipsync?: LipsyncData;
};

export type ModelSheetProps = {
  sheetId: string;
};
