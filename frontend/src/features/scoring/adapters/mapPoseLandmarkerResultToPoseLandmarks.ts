import type { PoseLandmarkerResult } from "@mediapipe/tasks-vision";

import type { PoseLandmark } from "../domain/scoringTypes";

const minimumLandmarkCount = 17;

export function mapPoseLandmarkerResultToPoseLandmarks(
  poseResult: PoseLandmarkerResult | null,
): PoseLandmark[] | null {
  const primaryPoseLandmarks = poseResult?.landmarks[0];

  if (!primaryPoseLandmarks || primaryPoseLandmarks.length < minimumLandmarkCount) {
    return null;
  }

  return primaryPoseLandmarks.map((landmark) => ({
    x: landmark.x,
    y: landmark.y,
    z: landmark.z,
    visibility: landmark.visibility ?? 0,
  }));
}
