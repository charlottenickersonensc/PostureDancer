export type PoseLandmark = {
  x: number;
  y: number;
  z: number;
  visibility: number;
};

export type JointVectorDefinition = {
  id: string;
  startLandmarkIndex: number;
  endLandmarkIndex: number;
  weight: number;
};

export type Judgment = "Perfect" | "Good" | "Miss";

export type FrameScoringInput = {
  playerLandmarks: PoseLandmark[];
  referenceLandmarks: PoseLandmark[];
  previousSmoothedSimilarity: number;
  currentCombo: number;
};

export type FrameScoringResult = {
  rawSimilarity: number;
  smoothedSimilarity: number;
  judgment: Judgment;
  scoreDelta: number;
  updatedCombo: number;
  usedWeight: number;
};

export type ScoringConfiguration = {
  confidenceThreshold: number;
  smoothingFactor: number;
  perfectThreshold: number;
  goodThreshold: number;
};
