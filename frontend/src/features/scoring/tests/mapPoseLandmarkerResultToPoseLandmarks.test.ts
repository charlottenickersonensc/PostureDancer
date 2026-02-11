import type { PoseLandmarkerResult } from "@mediapipe/tasks-vision";
import { describe, expect, it } from "vitest";

import { mapPoseLandmarkerResultToPoseLandmarks } from "../adapters/mapPoseLandmarkerResultToPoseLandmarks";

function createMockLandmarks(count: number): Array<{ x: number; y: number; z: number; visibility?: number }> {
  return Array.from({ length: count }, (_, index) => ({
    x: 0.1 + index * 0.01,
    y: 0.2 + index * 0.01,
    z: index * 0.001,
    visibility: 0.9,
  }));
}

describe("mapPoseLandmarkerResultToPoseLandmarks", () => {
  it("maps the first MediaPipe pose into scoring landmarks", () => {
    const poseResult = {
      landmarks: [createMockLandmarks(33)],
    } as unknown as PoseLandmarkerResult;

    const mappedLandmarks = mapPoseLandmarkerResultToPoseLandmarks(poseResult);

    expect(mappedLandmarks).not.toBeNull();
    expect(mappedLandmarks).toHaveLength(33);
    expect(mappedLandmarks?.[0]).toEqual({
      x: 0.1,
      y: 0.2,
      z: 0,
      visibility: 0.9,
    });
  });

  it("returns null when no reliable pose is available", () => {
    const poseResult = { landmarks: [] } as unknown as PoseLandmarkerResult;

    const mappedLandmarks = mapPoseLandmarkerResultToPoseLandmarks(poseResult);

    expect(mappedLandmarks).toBeNull();
  });
});
