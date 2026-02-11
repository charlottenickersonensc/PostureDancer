import { useEffect, useRef, useState, type RefObject } from "react";

import { drawPoseOverlay } from "../rendering/drawPoseOverlay";
import { PoseLandmarkerService } from "../services/poseLandmarkerService";

export type PoseRuntimeStatus = "idle" | "loading-model" | "running" | "error";

export type PoseEstimationSnapshot = {
  status: PoseRuntimeStatus;
  framesPerSecond: number;
  inferenceLatencyMs: number;
  visibleLandmarkCount: number;
  errorMessage: string | null;
};

export type UseLivePoseEstimationParameters = {
  videoElementReference: RefObject<HTMLVideoElement>;
  overlayCanvasReference: RefObject<HTMLCanvasElement>;
  isEnabled: boolean;
  mirrorModeEnabled: boolean;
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
  };
}

export function useLivePoseEstimation({
  videoElementReference,
  overlayCanvasReference,
  isEnabled,
  mirrorModeEnabled,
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

  useEffect(() => {
    activeMirrorModeReference.current = mirrorModeEnabled;
  }, [mirrorModeEnabled]);

  useEffect(() => {
    const videoElement = videoElementReference.current;
    const overlayCanvas = overlayCanvasReference.current;

    if (!isEnabled || !videoElement || !overlayCanvas) {
      const renderingContext = overlayCanvas?.getContext("2d");
      if (renderingContext && overlayCanvas) {
        renderingContext.clearRect(0, 0, overlayCanvas.width, overlayCanvas.height);
      }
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

      const renderingContext = activeOverlayCanvas.getContext("2d");
      renderingContext?.clearRect(0, 0, activeOverlayCanvas.width, activeOverlayCanvas.height);
    };
  }, [isEnabled, overlayCanvasReference, videoElementReference]);

  return poseEstimationSnapshot;
}
