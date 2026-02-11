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

    expect(loopedFrame.landmarks[15].x).toBeCloseTo(startFrame.landmarks[15].x, 5);
    expect(loopedFrame.landmarks[15].y).toBeCloseTo(startFrame.landmarks[15].y, 5);
    expect(loopedFrame.landmarks[24].x).toBeCloseTo(startFrame.landmarks[24].x, 5);
    expect(loopedFrame.landmarks[24].y).toBeCloseTo(startFrame.landmarks[24].y, 5);
  });

  it("returns the active choreography step by timestamp", () => {
    const frameSource = new ReferenceChoreographyFrameSource();

    const firstStep = frameSource.getStepAt(500);
    const thirdStep = frameSource.getStepAt(4500);

    expect(firstStep?.id).toBe("left-back-break");
    expect(thirdStep?.id).toBe("right-back-break");
  });

  it("interpolates between neighboring reference frames", () => {
    const frameSource = new ReferenceChoreographyFrameSource();

    const frameAt1000 = frameSource.getFrameAt(1000);
    const frameAt1250 = frameSource.getFrameAt(1250);
    const frameAt1500 = frameSource.getFrameAt(1500);

    expect(frameAt1250.landmarks[27].x).toBeGreaterThanOrEqual(
      Math.min(frameAt1000.landmarks[27].x, frameAt1500.landmarks[27].x),
    );
    expect(frameAt1250.landmarks[27].x).toBeLessThanOrEqual(
      Math.max(frameAt1000.landmarks[27].x, frameAt1500.landmarks[27].x),
    );
  });
});
