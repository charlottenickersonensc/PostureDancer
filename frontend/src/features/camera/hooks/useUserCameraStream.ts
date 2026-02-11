import { useEffect, useState } from "react";

export type CameraPermissionStatus = "idle" | "requesting" | "granted" | "denied" | "error";

export type CameraStreamSnapshot = {
  permissionStatus: CameraPermissionStatus;
  stream: MediaStream | null;
  errorMessage: string | null;
};

const userFacingVideoConstraints: MediaTrackConstraints = {
  facingMode: "user",
  width: { ideal: 1280 },
  height: { ideal: 720 },
  frameRate: { ideal: 30, min: 24 },
};

export function useUserCameraStream(): CameraStreamSnapshot {
  const [permissionStatus, setPermissionStatus] = useState<CameraPermissionStatus>("idle");
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;
    let localStream: MediaStream | null = null;

    async function requestCameraStream(): Promise<void> {
      if (!navigator.mediaDevices?.getUserMedia) {
        setPermissionStatus("error");
        setErrorMessage("This browser does not support webcam access.");
        return;
      }

      setPermissionStatus("requesting");

      try {
        localStream = await navigator.mediaDevices.getUserMedia({
          video: userFacingVideoConstraints,
          audio: false,
        });

        if (isCancelled) {
          localStream.getTracks().forEach((track) => track.stop());
          return;
        }

        setStream(localStream);
        setPermissionStatus("granted");
      } catch (error) {
        if (isCancelled) {
          return;
        }

        const formattedErrorMessage =
          error instanceof Error ? error.message : "Unknown camera error occurred.";

        if (formattedErrorMessage.toLowerCase().includes("denied")) {
          setPermissionStatus("denied");
        } else {
          setPermissionStatus("error");
        }

        setErrorMessage(formattedErrorMessage);
      }
    }

    void requestCameraStream();

    return () => {
      isCancelled = true;
      if (localStream) {
        localStream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  return {
    permissionStatus,
    stream,
    errorMessage,
  };
}
