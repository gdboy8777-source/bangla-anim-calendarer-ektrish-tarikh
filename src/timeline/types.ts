export type DialogueSpan = {
  utterance_id: string;
  speaker: string;
  text: string;
  startFrame: number;
  endFrame: number;
  onScreen: boolean;
};

export type ShotRecord = {
  shot_id: string;
  scene_id: string;
  location_id: string;
  time_of_day: string;
  startFrame: number;
  endFrame: number;
  framing: string;
  camera_move: string;
  characters: string[];
  action: string;
  demoLabel?: string;
  dialogue?: DialogueSpan[];
  gaze?: Record<string, string>;
  mood?: string;
  notes?: string;
};

export type TimelineData = {
  schema: string;
  fps: number;
  durationFrames: number;
  isDemo?: boolean;
  dialogueBubblesEnabled?: boolean;
  shots: ShotRecord[];
};

export type FilmProps = {
  dataSource: "demo" | "private";
  dialogueBubblesEnabled?: boolean;
  timeline?: TimelineData;
};

export type ScenePreviewProps = {
  dataSource: "demo" | "private";
  shotId: string;
  dialogueBubblesEnabled?: boolean;
  timeline?: TimelineData;
};

export type ModelSheetProps = {
  sheetId: string;
};
