import { describe, expect, it } from "vitest";

import {
  ReferenceChoreographyFrameSource,
  referenceChoreographyLoopDurationMs,
} from "../services/referenceChoreographyFrameSource";

describe("ReferenceChoreographyFrameSource", () => {
  it("returns a normalized choreography frame with 33 landmarks", () => {
    const frameSource = new ReferenceChoreographyFrameSource();

    const frame = frameSource.getFrameAt(750);

    expect(frame.landmarks).toHaveLength(33);
    for (const landmark of frame.landmarks) {
      expect(landmark.x).toBeGreaterThanOrEqual(0);
      expect(landmark.x).toBeLessThanOrEqual(1);
      expect(landmark.y).toBeGreaterThanOrEqual(0);
      expect(landmark.y).toBeLessThanOrEqual(1);
      expect(landmark.visibility).toBe(1);
    }
  });

  it("loops consistently across choreography duration", () => {
    const frameSource = new ReferenceChoreographyFrameSource();

    const startFrame = frameSource.getFrameAt(250);
    const loopedFrame = frameSource.getFrameAt(250 + referenceChoreographyLoopDurationMs);

    expect(loopedFrame.landmarks[15].x).toBeCloseTo(startFrame.landmarks[15].x, 6);
    expect(loopedFrame.landmarks[15].y).toBeCloseTo(startFrame.landmarks[15].y, 6);
    expect(loopedFrame.landmarks[24].x).toBeCloseTo(startFrame.landmarks[24].x, 6);
    expect(loopedFrame.landmarks[24].y).toBeCloseTo(startFrame.landmarks[24].y, 6);
  });
});
