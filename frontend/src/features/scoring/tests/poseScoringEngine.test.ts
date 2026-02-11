import { describe, expect, it } from "vitest";

import type { PoseLandmark } from "../domain/scoringTypes";
import { scorePoseFrame } from "../services/poseScoringEngine";

function createEmptyPoseLandmarks(): PoseLandmark[] {
  return Array.from({ length: 33 }, () => ({
    x: 0,
    y: 0,
    z: 0,
    visibility: 1,
  }));
}

function createAlignedPoses(): { playerLandmarks: PoseLandmark[]; referenceLandmarks: PoseLandmark[] } {
  const playerLandmarks = createEmptyPoseLandmarks();
  const referenceLandmarks = createEmptyPoseLandmarks();

  const sharedPosePattern: Array<[number, PoseLandmark]> = [
    [11, { x: 0.2, y: 0.25, z: 0, visibility: 0.99 }],
    [12, { x: 0.8, y: 0.25, z: 0, visibility: 0.99 }],
    [13, { x: 0.3, y: 0.4, z: 0, visibility: 0.99 }],
    [14, { x: 0.7, y: 0.4, z: 0, visibility: 0.99 }],
    [15, { x: 0.4, y: 0.55, z: 0, visibility: 0.99 }],
    [16, { x: 0.6, y: 0.55, z: 0, visibility: 0.99 }],
    [23, { x: 0.35, y: 0.55, z: 0, visibility: 0.99 }],
    [24, { x: 0.65, y: 0.55, z: 0, visibility: 0.99 }],
    [25, { x: 0.35, y: 0.75, z: 0, visibility: 0.99 }],
    [26, { x: 0.65, y: 0.75, z: 0, visibility: 0.99 }],
    [27, { x: 0.35, y: 0.95, z: 0, visibility: 0.99 }],
    [28, { x: 0.65, y: 0.95, z: 0, visibility: 0.99 }],
  ];

  for (const [landmarkIndex, landmark] of sharedPosePattern) {
    playerLandmarks[landmarkIndex] = landmark;
    referenceLandmarks[landmarkIndex] = landmark;
  }

  return { playerLandmarks, referenceLandmarks };
}

describe("scorePoseFrame", () => {
  it("returns Perfect when poses are aligned and confidence is high", () => {
    const { playerLandmarks, referenceLandmarks } = createAlignedPoses();

    const result = scorePoseFrame({
      playerLandmarks,
      referenceLandmarks,
      previousSmoothedSimilarity: 1,
      currentCombo: 10,
    });

    expect(result.judgment).toBe("Perfect");
    expect(result.rawSimilarity).toBeGreaterThanOrEqual(0.99);
    expect(result.scoreDelta).toBeGreaterThan(0);
    expect(result.updatedCombo).toBe(11);
  });

  it("returns Miss and resets combo for divergent poses", () => {
    const { playerLandmarks, referenceLandmarks } = createAlignedPoses();

    playerLandmarks[13] = { x: 0.2, y: 0.25, z: 0, visibility: 1 };
    playerLandmarks[15] = { x: 0.2, y: 0.25, z: 0, visibility: 1 };
    playerLandmarks[14] = { x: 0.8, y: 0.25, z: 0, visibility: 1 };
    playerLandmarks[16] = { x: 0.8, y: 0.25, z: 0, visibility: 1 };

    const result = scorePoseFrame(
      {
        playerLandmarks,
        referenceLandmarks,
        previousSmoothedSimilarity: 0,
        currentCombo: 19,
      },
      {
        confidenceThreshold: 0.5,
        smoothingFactor: 1,
        perfectThreshold: 0.95,
        goodThreshold: 0.85,
      },
    );

    expect(result.judgment).toBe("Miss");
    expect(result.updatedCombo).toBe(0);
    expect(result.scoreDelta).toBe(0);
  });

  it("ignores low-confidence landmarks in weighted similarity", () => {
    const { playerLandmarks, referenceLandmarks } = createAlignedPoses();

    playerLandmarks[11].visibility = 0.1;
    playerLandmarks[12].visibility = 0.1;
    referenceLandmarks[11].visibility = 0.1;
    referenceLandmarks[12].visibility = 0.1;

    const result = scorePoseFrame({
      playerLandmarks,
      referenceLandmarks,
      previousSmoothedSimilarity: 0,
      currentCombo: 0,
    });

    expect(result.usedWeight).toBeLessThan(11.5);
  });

  it("applies temporal smoothing between previous and current similarity", () => {
    const { playerLandmarks, referenceLandmarks } = createAlignedPoses();

    const result = scorePoseFrame(
      {
        playerLandmarks,
        referenceLandmarks,
        previousSmoothedSimilarity: 0,
        currentCombo: 0,
      },
      {
        confidenceThreshold: 0.5,
        smoothingFactor: 0.5,
        perfectThreshold: 0.95,
        goodThreshold: 0.85,
      },
    );

    expect(result.rawSimilarity).toBeGreaterThan(0.95);
    expect(result.smoothedSimilarity).toBeGreaterThan(0.45);
    expect(result.smoothedSimilarity).toBeLessThan(result.rawSimilarity);
  });
});
