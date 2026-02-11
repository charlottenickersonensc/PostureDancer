import type { ChoreographyTrack } from "../domain/choreographyTypes";
import type { PoseLandmark } from "../../scoring/domain/scoringTypes";

const totalLandmarkCount = 33;
const choreographyDurationMs = 8000;
const samplingIntervalMs = 250;

function clampToNormalizedCoordinate(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function createBaseLandmarks(): PoseLandmark[] {
  return Array.from({ length: totalLandmarkCount }, () => ({
    x: 0.5,
    y: 0.5,
    z: 0,
    visibility: 1,
  }));
}

function setLandmark(
  landmarks: PoseLandmark[],
  landmarkIndex: number,
  x: number,
  y: number,
  z: number,
): void {
  landmarks[landmarkIndex] = {
    x: clampToNormalizedCoordinate(x),
    y: clampToNormalizedCoordinate(y),
    z,
    visibility: 1,
  };
}

function createSalsaReferenceLandmarks(timestampMs: number): PoseLandmark[] {
  const beatPhase = (timestampMs / choreographyDurationMs) * Math.PI * 2;
  const torsoShift = Math.sin(beatPhase) * 0.035;
  const shoulderBounce = Math.sin(beatPhase * 2) * 0.015;
  const leftStepBackIntensity = Math.max(0, Math.sin(beatPhase));
  const rightStepBackIntensity = Math.max(0, Math.sin(beatPhase + Math.PI));
  const leftArmLift = (Math.sin(beatPhase + Math.PI / 2) + 1) * 0.05;
  const rightArmLift = (Math.sin(beatPhase + Math.PI + Math.PI / 2) + 1) * 0.05;

  const landmarks = createBaseLandmarks();

  setLandmark(landmarks, 11, 0.39 + torsoShift, 0.27 + shoulderBounce, 0);
  setLandmark(landmarks, 12, 0.61 + torsoShift, 0.27 - shoulderBounce, 0);
  setLandmark(landmarks, 13, 0.35 + torsoShift, 0.43 - leftArmLift * 0.4, 0);
  setLandmark(landmarks, 14, 0.65 + torsoShift, 0.43 - rightArmLift * 0.4, 0);
  setLandmark(landmarks, 15, 0.3 + torsoShift, 0.58 - leftArmLift, 0);
  setLandmark(landmarks, 16, 0.7 + torsoShift, 0.58 - rightArmLift, 0);
  setLandmark(landmarks, 23, 0.44 + torsoShift, 0.6, 0);
  setLandmark(landmarks, 24, 0.56 + torsoShift, 0.6, 0);
  setLandmark(
    landmarks,
    25,
    0.43 + torsoShift - leftStepBackIntensity * 0.03,
    0.79 - leftStepBackIntensity * 0.05,
    0,
  );
  setLandmark(
    landmarks,
    26,
    0.57 + torsoShift + rightStepBackIntensity * 0.03,
    0.79 - rightStepBackIntensity * 0.05,
    0,
  );
  setLandmark(
    landmarks,
    27,
    0.42 + torsoShift - leftStepBackIntensity * 0.05,
    0.95 - leftStepBackIntensity * 0.08,
    0,
  );
  setLandmark(
    landmarks,
    28,
    0.58 + torsoShift + rightStepBackIntensity * 0.05,
    0.95 - rightStepBackIntensity * 0.08,
    0,
  );

  return landmarks;
}

function createReferenceFrames(): ChoreographyTrack["frames"] {
  const frames: ChoreographyTrack["frames"] = [];
  for (let timestampMs = 0; timestampMs <= choreographyDurationMs; timestampMs += samplingIntervalMs) {
    frames.push({
      timestampMs,
      landmarks: createSalsaReferenceLandmarks(timestampMs),
    });
  }
  return frames;
}

export const salsaStepOneChoreography: ChoreographyTrack = {
  id: "salsa-step-1",
  songTitle: "Salsa Step 1 Practice",
  artist: "PostureDancer Coach",
  durationMs: choreographyDurationMs,
  shouldLoop: true,
  steps: [
    {
      id: "left-back-break",
      label: "Left Back Break",
      cue: "Step your left foot back and keep your torso lifted.",
      startMs: 0,
      endMs: 2000,
    },
    {
      id: "recover-center",
      label: "Recover to Center",
      cue: "Bring weight back to center before the opposite side.",
      startMs: 2000,
      endMs: 4000,
    },
    {
      id: "right-back-break",
      label: "Right Back Break",
      cue: "Step your right foot back and keep the hips controlled.",
      startMs: 4000,
      endMs: 6000,
    },
    {
      id: "reset-groove",
      label: "Reset Groove",
      cue: "Return to center and prepare to repeat on beat.",
      startMs: 6000,
      endMs: choreographyDurationMs,
    },
  ],
  frames: createReferenceFrames(),
};
