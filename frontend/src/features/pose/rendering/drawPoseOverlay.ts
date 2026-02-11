import type { PoseLandmarkerResult } from "@mediapipe/tasks-vision";

import { poseConnections } from "../constants/poseConnections";

const minimumVisibilityThreshold = 0.35;

type PoseLandmark = {
  x: number;
  y: number;
  visibility?: number;
};

function projectXCoordinate(landmark: PoseLandmark, canvasWidth: number, mirrorModeEnabled: boolean): number {
  const unmirroredX = landmark.x * canvasWidth;
  return mirrorModeEnabled ? canvasWidth - unmirroredX : unmirroredX;
}

function projectYCoordinate(landmark: PoseLandmark, canvasHeight: number): number {
  return landmark.y * canvasHeight;
}

function getPrimaryPose(result: PoseLandmarkerResult | null): PoseLandmark[] {
  if (!result || result.landmarks.length === 0) {
    return [];
  }

  return result.landmarks[0];
}

export function drawPoseOverlay(
  canvasElement: HTMLCanvasElement,
  referenceVideoElement: HTMLVideoElement,
  poseResult: PoseLandmarkerResult | null,
  mirrorModeEnabled: boolean,
): number {
  const canvasWidth = referenceVideoElement.videoWidth;
  const canvasHeight = referenceVideoElement.videoHeight;

  if (canvasWidth === 0 || canvasHeight === 0) {
    return 0;
  }

  if (canvasElement.width !== canvasWidth) {
    canvasElement.width = canvasWidth;
  }

  if (canvasElement.height !== canvasHeight) {
    canvasElement.height = canvasHeight;
  }

  const renderingContext = canvasElement.getContext("2d");
  if (!renderingContext) {
    return 0;
  }

  renderingContext.clearRect(0, 0, canvasWidth, canvasHeight);

  const poseLandmarks = getPrimaryPose(poseResult);
  if (poseLandmarks.length === 0) {
    return 0;
  }

  renderingContext.strokeStyle = "rgba(113, 205, 255, 0.85)";
  renderingContext.lineWidth = 2;
  renderingContext.lineCap = "round";

  for (const [sourceIndex, targetIndex] of poseConnections) {
    const sourceLandmark = poseLandmarks[sourceIndex];
    const targetLandmark = poseLandmarks[targetIndex];

    if (!sourceLandmark || !targetLandmark) {
      continue;
    }

    if ((sourceLandmark.visibility ?? 0) < minimumVisibilityThreshold) {
      continue;
    }

    if ((targetLandmark.visibility ?? 0) < minimumVisibilityThreshold) {
      continue;
    }

    const sourceX = projectXCoordinate(sourceLandmark, canvasWidth, mirrorModeEnabled);
    const sourceY = projectYCoordinate(sourceLandmark, canvasHeight);
    const targetX = projectXCoordinate(targetLandmark, canvasWidth, mirrorModeEnabled);
    const targetY = projectYCoordinate(targetLandmark, canvasHeight);

    renderingContext.beginPath();
    renderingContext.moveTo(sourceX, sourceY);
    renderingContext.lineTo(targetX, targetY);
    renderingContext.stroke();
  }

  renderingContext.fillStyle = "rgba(122, 255, 196, 0.92)";

  let visibleLandmarkCount = 0;
  for (const landmark of poseLandmarks) {
    if ((landmark.visibility ?? 0) < minimumVisibilityThreshold) {
      continue;
    }

    const landmarkX = projectXCoordinate(landmark, canvasWidth, mirrorModeEnabled);
    const landmarkY = projectYCoordinate(landmark, canvasHeight);

    renderingContext.beginPath();
    renderingContext.arc(landmarkX, landmarkY, 3.2, 0, Math.PI * 2);
    renderingContext.fill();

    visibleLandmarkCount += 1;
  }

  return visibleLandmarkCount;
}
