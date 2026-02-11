import { useEffect, useRef, useState } from "react";

import { useUserCameraStream } from "../hooks/useUserCameraStream";
import {
  useLivePoseEstimation,
  type LiveScoringSnapshot,
} from "../../pose/hooks/useLivePoseEstimation";
import type { ReferenceChoreographyFrameSource } from "../../scoring/services/referenceChoreographyFrameSource";

export type CameraPreviewPaneProps = {
  scoringEnabled: boolean;
  scoringSessionId: number;
  referenceChoreographyFrameSource: ReferenceChoreographyFrameSource;
  onScoringSnapshotChange?: (snapshot: LiveScoringSnapshot) => void;
};

export function CameraPreviewPane({
  scoringEnabled,
  scoringSessionId,
  referenceChoreographyFrameSource,
  onScoringSnapshotChange,
}: CameraPreviewPaneProps): JSX.Element {
  const videoElementReference = useRef<HTMLVideoElement>(null);
  const overlayCanvasReference = useRef<HTMLCanvasElement>(null);
  const cameraStreamSnapshot = useUserCameraStream();
  const [mirrorModeEnabled, setMirrorModeEnabled] = useState<boolean>(true);

  const isPoseEstimationEnabled =
    cameraStreamSnapshot.permissionStatus === "granted" && cameraStreamSnapshot.stream !== null;

  const poseEstimationSnapshot = useLivePoseEstimation({
    videoElementReference,
    overlayCanvasReference,
    isEnabled: isPoseEstimationEnabled,
    mirrorModeEnabled,
    scoringEnabled,
    scoringSessionId,
    referenceChoreographyFrameSource,
  });

  useEffect(() => {
    if (!videoElementReference.current) {
      return;
    }

    if (!cameraStreamSnapshot.stream) {
      videoElementReference.current.srcObject = null;
      return;
    }

    videoElementReference.current.srcObject = cameraStreamSnapshot.stream;
  }, [cameraStreamSnapshot.stream]);

  useEffect(() => {
    onScoringSnapshotChange?.(poseEstimationSnapshot.scoring);
  }, [onScoringSnapshotChange, poseEstimationSnapshot.scoring]);

  return (
    <section className="camera-panel">
      <div className="camera-feed-shell">
        <video
          ref={videoElementReference}
          className={mirrorModeEnabled ? "camera-feed camera-feed-mirrored" : "camera-feed"}
          autoPlay
          muted
          playsInline
          aria-label="Webcam preview"
          onLoadedMetadata={(event) => {
            void event.currentTarget.play();
          }}
        />
        <canvas ref={overlayCanvasReference} className="camera-overlay-canvas" aria-hidden="true" />
      </div>
      <div className="camera-status-row">
        <span className="status-chip">Camera: {cameraStreamSnapshot.permissionStatus}</span>
        <span className="status-chip">Pose: {poseEstimationSnapshot.status}</span>
        <span className="status-chip">FPS: {poseEstimationSnapshot.framesPerSecond.toFixed(1)}</span>
        <span className="status-chip">
          Latency: {poseEstimationSnapshot.inferenceLatencyMs.toFixed(1)} ms
        </span>
        <span className="status-chip">Visible Landmarks: {poseEstimationSnapshot.visibleLandmarkCount}</span>
        <span className="status-chip">Judgment: {poseEstimationSnapshot.scoring.judgment}</span>
        <span className="status-chip">Score: {poseEstimationSnapshot.scoring.totalScore}</span>
        <span className="status-chip">Combo: {poseEstimationSnapshot.scoring.combo}</span>
        <span className="status-chip">
          Similarity: {(poseEstimationSnapshot.scoring.smoothedSimilarity * 100).toFixed(1)}%
        </span>
        <button
          className="mirror-mode-button"
          type="button"
          onClick={() => setMirrorModeEnabled((previousValue) => !previousValue)}
        >
          Mirror Mode: {mirrorModeEnabled ? "On" : "Off"}
        </button>
        {cameraStreamSnapshot.errorMessage ? <span>{cameraStreamSnapshot.errorMessage}</span> : null}
        {poseEstimationSnapshot.errorMessage ? <span>{poseEstimationSnapshot.errorMessage}</span> : null}
      </div>
    </section>
  );
}
