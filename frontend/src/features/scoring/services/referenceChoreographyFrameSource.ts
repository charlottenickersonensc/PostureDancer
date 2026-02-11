import { salsaStepOneChoreography } from "../../choreography/data/salsaStepOneChoreography";
import type {
  ChoreographyFrame,
  ChoreographyStep,
  ChoreographyTrack,
} from "../../choreography/domain/choreographyTypes";
import type { PoseLandmark } from "../domain/scoringTypes";

export type ReferenceChoreographyFrame = ChoreographyFrame;
export const referenceChoreographyLoopDurationMs = salsaStepOneChoreography.durationMs;

function normalizeTimestamp(track: ChoreographyTrack, timestampMs: number): number {
  if (track.shouldLoop) {
    return ((timestampMs % track.durationMs) + track.durationMs) % track.durationMs;
  }

  return Math.max(0, Math.min(track.durationMs, timestampMs));
}

function interpolatePoseLandmark(
  startLandmark: PoseLandmark,
  endLandmark: PoseLandmark,
  progressRatio: number,
): PoseLandmark {
  return {
    x: startLandmark.x + (endLandmark.x - startLandmark.x) * progressRatio,
    y: startLandmark.y + (endLandmark.y - startLandmark.y) * progressRatio,
    z: startLandmark.z + (endLandmark.z - startLandmark.z) * progressRatio,
    visibility:
      startLandmark.visibility + (endLandmark.visibility - startLandmark.visibility) * progressRatio,
  };
}

function interpolateFrame(
  normalizedTimestampMs: number,
  startFrame: ChoreographyFrame,
  endFrame: ChoreographyFrame,
): ReferenceChoreographyFrame {
  const frameTimestampDeltaMs = endFrame.timestampMs - startFrame.timestampMs;
  if (frameTimestampDeltaMs <= 0) {
    return {
      timestampMs: normalizedTimestampMs,
      landmarks: startFrame.landmarks,
    };
  }

  const frameProgressRatio =
    (normalizedTimestampMs - startFrame.timestampMs) / frameTimestampDeltaMs;
  const landmarks = startFrame.landmarks.map((startLandmark, landmarkIndex) => {
    const endLandmark = endFrame.landmarks[landmarkIndex] ?? startLandmark;
    return interpolatePoseLandmark(startLandmark, endLandmark, frameProgressRatio);
  });

  return {
    timestampMs: normalizedTimestampMs,
    landmarks,
  };
}

export class ReferenceChoreographyFrameSource {
  private readonly choreographyTrack: ChoreographyTrack;

  constructor(choreographyTrack: ChoreographyTrack = salsaStepOneChoreography) {
    if (choreographyTrack.frames.length === 0) {
      throw new Error("Reference choreography track must provide at least one frame.");
    }

    this.choreographyTrack = {
      ...choreographyTrack,
      frames: [...choreographyTrack.frames].sort((leftFrame, rightFrame) => {
        return leftFrame.timestampMs - rightFrame.timestampMs;
      }),
    };
  }

  getTrack(): ChoreographyTrack {
    return this.choreographyTrack;
  }

  getDurationMs(): number {
    return this.choreographyTrack.durationMs;
  }

  getStepAt(timestampMs: number): ChoreographyStep | null {
    const normalizedTimestampMs = normalizeTimestamp(this.choreographyTrack, timestampMs);

    return (
      this.choreographyTrack.steps.find(
        (step) =>
          normalizedTimestampMs >= step.startMs &&
          normalizedTimestampMs < step.endMs,
      ) ?? null
    );
  }

  getFrameAt(timestampMs: number): ReferenceChoreographyFrame {
    const normalizedTimestampMs = normalizeTimestamp(this.choreographyTrack, timestampMs);
    const frames = this.choreographyTrack.frames;

    if (frames.length === 1) {
      return {
        timestampMs: normalizedTimestampMs,
        landmarks: frames[0].landmarks,
      };
    }

    const firstFrame = frames[0];
    const lastFrame = frames[frames.length - 1];

    if (normalizedTimestampMs <= firstFrame.timestampMs) {
      return {
        timestampMs: normalizedTimestampMs,
        landmarks: firstFrame.landmarks,
      };
    }

    if (normalizedTimestampMs >= lastFrame.timestampMs) {
      return {
        timestampMs: normalizedTimestampMs,
        landmarks: lastFrame.landmarks,
      };
    }

    for (let frameIndex = 0; frameIndex < frames.length - 1; frameIndex += 1) {
      const currentFrame = frames[frameIndex];
      const nextFrame = frames[frameIndex + 1];

      if (
        normalizedTimestampMs >= currentFrame.timestampMs &&
        normalizedTimestampMs <= nextFrame.timestampMs
      ) {
        return interpolateFrame(normalizedTimestampMs, currentFrame, nextFrame);
      }
    }

    return {
      timestampMs: normalizedTimestampMs,
      landmarks: lastFrame.landmarks,
    };
  }
}
