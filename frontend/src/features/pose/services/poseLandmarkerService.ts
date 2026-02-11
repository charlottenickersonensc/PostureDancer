import {
  FilesetResolver,
  PoseLandmarker,
  type PoseLandmarkerResult,
} from "@mediapipe/tasks-vision";

const mediaPipeTasksVisionVersion = "0.10.14";
const mediaPipeWasmAssetsPath = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${mediaPipeTasksVisionVersion}/wasm`;
const poseLandmarkerModelAssetPath =
  "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/latest/pose_landmarker_lite.task";

export class PoseLandmarkerService {
  private poseLandmarker: PoseLandmarker | null = null;
  private initializationPromise: Promise<PoseLandmarker> | null = null;

  async initialize(): Promise<PoseLandmarker> {
    if (this.poseLandmarker) {
      return this.poseLandmarker;
    }

    if (!this.initializationPromise) {
      this.initializationPromise = this.createPoseLandmarker();
    }

    this.poseLandmarker = await this.initializationPromise;
    return this.poseLandmarker;
  }

  detectForVideo(videoElement: HTMLVideoElement, frameTimestampMs: number): PoseLandmarkerResult | null {
    if (!this.poseLandmarker) {
      return null;
    }

    return this.poseLandmarker.detectForVideo(videoElement, frameTimestampMs);
  }

  dispose(): void {
    if (!this.poseLandmarker) {
      return;
    }

    this.poseLandmarker.close();
    this.poseLandmarker = null;
    this.initializationPromise = null;
  }

  private async createPoseLandmarker(): Promise<PoseLandmarker> {
    const filesetResolver = await FilesetResolver.forVisionTasks(mediaPipeWasmAssetsPath);

    return PoseLandmarker.createFromOptions(filesetResolver, {
      baseOptions: {
        modelAssetPath: poseLandmarkerModelAssetPath,
        delegate: "GPU",
      },
      runningMode: "VIDEO",
      numPoses: 1,
      minPoseDetectionConfidence: 0.5,
      minPosePresenceConfidence: 0.5,
      minTrackingConfidence: 0.5,
    });
  }
}
