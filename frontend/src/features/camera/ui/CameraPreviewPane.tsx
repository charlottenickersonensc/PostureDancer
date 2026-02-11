import { useEffect, useRef } from "react";

import { useUserCameraStream } from "../hooks/useUserCameraStream";

export function CameraPreviewPane(): JSX.Element {
  const videoElementReference = useRef<HTMLVideoElement>(null);
  const cameraStreamSnapshot = useUserCameraStream();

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

  return (
    <section className="camera-panel">
      <div className="camera-feed-shell">
        <video
          ref={videoElementReference}
          className="camera-feed"
          autoPlay
          muted
          playsInline
          aria-label="Webcam preview"
        />
      </div>
      <div className="camera-status-row">
        <span className="status-chip">Camera: {cameraStreamSnapshot.permissionStatus}</span>
        {cameraStreamSnapshot.errorMessage ? <span>{cameraStreamSnapshot.errorMessage}</span> : null}
      </div>
    </section>
  );
}
