import type { PoseLandmark } from "../domain/scoringTypes";

const totalLandmarkCount = 33;
const minimumCoordinateValue = 0;
const maximumCoordinateValue = 1;
export const referenceChoreographyLoopDurationMs = 4000;

export type ReferenceChoreographyFrame = {
  timestampMs: number;
  landmarks: PoseLandmark[];
};

function clampToNormalizedCoordinate(value: number): number {
  return Math.max(minimumCoordinateValue, Math.min(maximumCoordinateValue, value));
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

export class ReferenceChoreographyFrameSource {
  getFrameAt(timestampMs: number): ReferenceChoreographyFrame {
    const normalizedLoopTimestampMs =
      ((timestampMs % referenceChoreographyLoopDurationMs) + referenceChoreographyLoopDurationMs) %
      referenceChoreographyLoopDurationMs;
    const cycleProgress = normalizedLoopTimestampMs / referenceChoreographyLoopDurationMs;
    const basePhase = cycleProgress * Math.PI * 2;

    const lateralSway = Math.sin(basePhase) * 0.05;
    const shoulderBounce = Math.sin(basePhase * 2) * 0.03;
    const leftArmLift = (Math.sin(basePhase) + 1) * 0.1;
    const rightArmLift = (Math.sin(basePhase + Math.PI) + 1) * 0.1;
    const kneeBend = (Math.sin(basePhase * 2 - Math.PI / 2) + 1) * 0.04;

    const landmarks = createBaseLandmarks();

    setLandmark(landmarks, 11, 0.38 + lateralSway, 0.26 + shoulderBounce, 0);
    setLandmark(landmarks, 12, 0.62 + lateralSway, 0.26 - shoulderBounce, 0);
    setLandmark(landmarks, 13, 0.33 + lateralSway, 0.44 - leftArmLift * 0.5, 0);
    setLandmark(landmarks, 14, 0.67 + lateralSway, 0.44 - rightArmLift * 0.5, 0);
    setLandmark(landmarks, 15, 0.29 + lateralSway, 0.58 - leftArmLift, 0);
    setLandmark(landmarks, 16, 0.71 + lateralSway, 0.58 - rightArmLift, 0);
    setLandmark(landmarks, 23, 0.44 + lateralSway, 0.58, 0);
    setLandmark(landmarks, 24, 0.56 + lateralSway, 0.58, 0);
    setLandmark(landmarks, 25, 0.43 + lateralSway, 0.78 - kneeBend, 0);
    setLandmark(landmarks, 26, 0.57 + lateralSway, 0.78 - kneeBend, 0);
    setLandmark(landmarks, 27, 0.42 + lateralSway, 0.95, 0);
    setLandmark(landmarks, 28, 0.58 + lateralSway, 0.95, 0);

    return {
      timestampMs,
      landmarks,
    };
  }
}
