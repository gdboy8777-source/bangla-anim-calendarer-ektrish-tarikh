export interface DialogueSpan {
  utterance_id: string;
  speaker: string;
  text: string;
  startFrame: number;
  endFrame: number;
  onScreen: boolean;
}

export interface ShotRecord {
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
}

export interface TimelineData {
  schema: string;
  fps: number;
  durationFrames: number;
  isDemo?: boolean;
  dialogueBubblesEnabled?: boolean;
  shots: ShotRecord[];
}

export interface FilmProps {
  dataSource: "demo" | "private";
  dialogueBubblesEnabled?: boolean;
  timeline?: TimelineData;
}

export interface ScenePreviewProps {
  dataSource: "demo" | "private";
  shotId: string;
  dialogueBubblesEnabled?: boolean;
  timeline?: TimelineData;
}

export interface ModelSheetProps {
  sheetId: string;
}
