import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

import { drawPoseOverlay } from "../rendering/drawPoseOverlay";
import { PoseLandmarkerService } from "../services/poseLandmarkerService";
import { mapPoseLandmarkerResultToPoseLandmarks } from "../../scoring/adapters/mapPoseLandmarkerResultToPoseLandmarks";
import type { Judgment } from "../../scoring/domain/scoringTypes";
import { scorePoseFrame } from "../../scoring/services/poseScoringEngine";
import { ReferenceChoreographyFrameSource } from "../../scoring/services/referenceChoreographyFrameSource";

export type PoseRuntimeStatus = "idle" | "loading-model" | "running" | "error";
export type LiveJudgment = Judgment | "N/A";

export type LiveScoringSnapshot = {
  judgment: LiveJudgment;
  totalScore: number;
  combo: number;
  rawSimilarity: number;
  smoothedSimilarity: number;
};

export type PoseEstimationSnapshot = {
  status: PoseRuntimeStatus;
  framesPerSecond: number;
  inferenceLatencyMs: number;
  visibleLandmarkCount: number;
  errorMessage: string | null;
  scoring: LiveScoringSnapshot;
};

export type UseLivePoseEstimationParameters = {
  videoElementReference: RefObject<HTMLVideoElement>;
  overlayCanvasReference: RefObject<HTMLCanvasElement>;
  isEnabled: boolean;
  mirrorModeEnabled: boolean;
  scoringEnabled: boolean;
  scoringSessionId: number;
  referenceChoreographyFrameSource: ReferenceChoreographyFrameSource;
};

const metricsPublicationIntervalMs = 125;
const consolePerformanceLogIntervalMs = 1000;

function createInitialPoseEstimationSnapshot(): PoseEstimationSnapshot {
  return {
    status: "idle",
    framesPerSecond: 0,
    inferenceLatencyMs: 0,
    visibleLandmarkCount: 0,
    errorMessage: null,
    scoring: {
      judgment: "N/A",
      totalScore: 0,
      combo: 0,
      rawSimilarity: 0,
      smoothedSimilarity: 0,
    },
  };
}

export function useLivePoseEstimation({
  videoElementReference,
  overlayCanvasReference,
  isEnabled,
  mirrorModeEnabled,
  scoringEnabled,
  scoringSessionId,
  referenceChoreographyFrameSource,
}: UseLivePoseEstimationParameters): PoseEstimationSnapshot {
  const [poseEstimationSnapshot, setPoseEstimationSnapshot] = useState<PoseEstimationSnapshot>(
    createInitialPoseEstimationSnapshot(),
  );

  const poseLandmarkerServiceReference = useRef<PoseLandmarkerService>(new PoseLandmarkerService());
  const animationFrameRequestReference = useRef<number | null>(null);
  const lastProcessedFrameTimestampReference = useRef<number>(0);
  const lastMetricsPublicationTimestampReference = useRef<number>(0);
  const lastConsoleLogTimestampReference = useRef<number>(0);
  const activeMirrorModeReference = useRef<boolean>(mirrorModeEnabled);
  const activeScoringEnabledReference = useRef<boolean>(scoringEnabled);
  const referenceChoreographyFrameSourceReference = useRef<ReferenceChoreographyFrameSource>(
    referenceChoreographyFrameSource,
  );
  const choreographyStartTimestampReference = useRef<number | null>(null);
  const latestJudgmentReference = useRef<LiveJudgment>("N/A");
  const latestTotalScoreReference = useRef<number>(0);
  const latestComboReference = useRef<number>(0);
  const latestRawSimilarityReference = useRef<number>(0);
  const latestSmoothedSimilarityReference = useRef<number>(0);

  const resetLiveScoringMetrics = useCallback((): void => {
    choreographyStartTimestampReference.current = null;
    latestJudgmentReference.current = "N/A";
    latestTotalScoreReference.current = 0;
    latestComboReference.current = 0;
    latestRawSimilarityReference.current = 0;
    latestSmoothedSimilarityReference.current = 0;
  }, []);

  useEffect(() => {
    activeMirrorModeReference.current = mirrorModeEnabled;
  }, [mirrorModeEnabled]);

  useEffect(() => {
    activeScoringEnabledReference.current = scoringEnabled;
  }, [scoringEnabled]);

  useEffect(() => {
    referenceChoreographyFrameSourceReference.current = referenceChoreographyFrameSource;
    resetLiveScoringMetrics();
  }, [referenceChoreographyFrameSource, resetLiveScoringMetrics]);

  useEffect(() => {
    resetLiveScoringMetrics();
    setPoseEstimationSnapshot((currentSnapshot) => ({
      ...currentSnapshot,
      scoring: createInitialPoseEstimationSnapshot().scoring,
    }));
  }, [scoringSessionId, resetLiveScoringMetrics]);

  useEffect(() => {
    const videoElement = videoElementReference.current;
    const overlayCanvas = overlayCanvasReference.current;

    if (!isEnabled || !videoElement || !overlayCanvas) {
      const renderingContext = overlayCanvas?.getContext("2d");
      if (renderingContext && overlayCanvas) {
        renderingContext.clearRect(0, 0, overlayCanvas.width, overlayCanvas.height);
      }
      resetLiveScoringMetrics();
      setPoseEstimationSnapshot(createInitialPoseEstimationSnapshot());
      return;
    }

    const activeVideoElement: HTMLVideoElement = videoElement;
    const activeOverlayCanvas: HTMLCanvasElement = overlayCanvas;

    const poseLandmarkerService = poseLandmarkerServiceReference.current;
    let hasUnmounted = false;

    async function startPoseDetectionLoop(): Promise<void> {
      setPoseEstimationSnapshot((currentSnapshot) => ({
        ...currentSnapshot,
        status: "loading-model",
        errorMessage: null,
      }));

      try {
        await poseLandmarkerService.initialize();

        if (hasUnmounted) {
          return;
        }

        setPoseEstimationSnapshot((currentSnapshot) => ({
          ...currentSnapshot,
          status: "running",
          errorMessage: null,
        }));

        const processVideoFrame = (animationFrameTimestampMs: number): void => {
          if (hasUnmounted) {
            return;
          }

          if (activeVideoElement.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
            animationFrameRequestReference.current = requestAnimationFrame(processVideoFrame);
            return;
          }

          const frameProcessingStartedAtMs = performance.now();
          const poseResult = poseLandmarkerService.detectForVideo(
            activeVideoElement,
            frameProcessingStartedAtMs,
          );
          const frameProcessingEndedAtMs = performance.now();

          const visibleLandmarkCount = drawPoseOverlay(
            activeOverlayCanvas,
            activeVideoElement,
            poseResult,
            activeMirrorModeReference.current,
          );

          const playerLandmarks = mapPoseLandmarkerResultToPoseLandmarks(poseResult);
          if (playerLandmarks && activeScoringEnabledReference.current) {
            if (choreographyStartTimestampReference.current === null) {
              choreographyStartTimestampReference.current = animationFrameTimestampMs;
            }

            const choreographyElapsedTimestampMs =
              animationFrameTimestampMs - choreographyStartTimestampReference.current;
            const referenceChoreographyFrame =
              referenceChoreographyFrameSourceReference.current.getFrameAt(choreographyElapsedTimestampMs);

            const scoringResult = scorePoseFrame({
              playerLandmarks,
              referenceLandmarks: referenceChoreographyFrame.landmarks,
              previousSmoothedSimilarity: latestSmoothedSimilarityReference.current,
              currentCombo: latestComboReference.current,
            });

            latestJudgmentReference.current = scoringResult.judgment;
            latestComboReference.current = scoringResult.updatedCombo;
            latestRawSimilarityReference.current = scoringResult.rawSimilarity;
            latestSmoothedSimilarityReference.current = scoringResult.smoothedSimilarity;
            latestTotalScoreReference.current += scoringResult.scoreDelta;
          } else if (!playerLandmarks) {
            latestJudgmentReference.current = "N/A";
            latestRawSimilarityReference.current = 0;
          }

          const elapsedTimeSincePreviousFrameMs =
            lastProcessedFrameTimestampReference.current > 0
              ? animationFrameTimestampMs - lastProcessedFrameTimestampReference.current
              : 0;

          const computedFramesPerSecond =
            elapsedTimeSincePreviousFrameMs > 0 ? 1000 / elapsedTimeSincePreviousFrameMs : 0;

          const inferenceLatencyMs = frameProcessingEndedAtMs - frameProcessingStartedAtMs;

          const shouldPublishMetrics =
            animationFrameTimestampMs - lastMetricsPublicationTimestampReference.current >=
            metricsPublicationIntervalMs;

          if (shouldPublishMetrics) {
            setPoseEstimationSnapshot((currentSnapshot) => ({
              ...currentSnapshot,
              status: "running",
              framesPerSecond: computedFramesPerSecond,
              inferenceLatencyMs,
              visibleLandmarkCount,
              errorMessage: null,
              scoring: {
                judgment: latestJudgmentReference.current,
                totalScore: latestTotalScoreReference.current,
                combo: latestComboReference.current,
                rawSimilarity: latestRawSimilarityReference.current,
                smoothedSimilarity: latestSmoothedSimilarityReference.current,
              },
            }));

            lastMetricsPublicationTimestampReference.current = animationFrameTimestampMs;
          }

          if (
            animationFrameTimestampMs - lastConsoleLogTimestampReference.current >=
            consolePerformanceLogIntervalMs
          ) {
            console.info(
              `[PoseLoop] fps=${computedFramesPerSecond.toFixed(1)} latencyMs=${inferenceLatencyMs.toFixed(1)} visibleLandmarks=${visibleLandmarkCount}`,
            );
            lastConsoleLogTimestampReference.current = animationFrameTimestampMs;
          }

          lastProcessedFrameTimestampReference.current = animationFrameTimestampMs;
          animationFrameRequestReference.current = requestAnimationFrame(processVideoFrame);
        };

        animationFrameRequestReference.current = requestAnimationFrame(processVideoFrame);
      } catch (error) {
        const resolvedErrorMessage =
          error instanceof Error ? error.message : "Pose model failed to initialize.";

        setPoseEstimationSnapshot((currentSnapshot) => ({
          ...currentSnapshot,
          status: "error",
          errorMessage: resolvedErrorMessage,
        }));
      }
    }

    void startPoseDetectionLoop();

    return () => {
      hasUnmounted = true;

      if (animationFrameRequestReference.current !== null) {
        cancelAnimationFrame(animationFrameRequestReference.current);
      }

      poseLandmarkerService.dispose();

      lastProcessedFrameTimestampReference.current = 0;
      lastMetricsPublicationTimestampReference.current = 0;
      lastConsoleLogTimestampReference.current = 0;
      resetLiveScoringMetrics();

      const renderingContext = activeOverlayCanvas.getContext("2d");
      renderingContext?.clearRect(0, 0, activeOverlayCanvas.width, activeOverlayCanvas.height);
    };
  }, [isEnabled, overlayCanvasReference, resetLiveScoringMetrics, videoElementReference]);

  return poseEstimationSnapshot;
}
