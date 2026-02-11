import type { PoseLandmark } from "../../scoring/domain/scoringTypes";

export type ChoreographyStep = {
  id: string;
  label: string;
  cue: string;
  startMs: number;
  endMs: number;
};

export type ChoreographyFrame = {
  timestampMs: number;
  landmarks: PoseLandmark[];
};

export type ChoreographyTrack = {
  id: string;
  songTitle: string;
  artist: string;
  durationMs: number;
  shouldLoop: boolean;
  steps: ChoreographyStep[];
  frames: ChoreographyFrame[];
};
