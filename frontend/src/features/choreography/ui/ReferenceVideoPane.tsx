import { useEffect, useRef } from "react";

export type ReferenceVideoPaneProps = {
  songTitle: string;
  artist: string;
  videoSourcePath: string;
  playbackSessionId: number;
  shouldAutoPlay: boolean;
};

export function ReferenceVideoPane({
  songTitle,
  artist,
  videoSourcePath,
  playbackSessionId,
  shouldAutoPlay,
}: ReferenceVideoPaneProps): JSX.Element {
  const videoElementReference = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!shouldAutoPlay) {
      return;
    }

    const videoElement = videoElementReference.current;
    if (!videoElement) {
      return;
    }

    videoElement.currentTime = 0;
    void videoElement.play().catch((error) => {
      console.warn("Reference video autoplay failed.", error);
    });
  }, [playbackSessionId, shouldAutoPlay]);

  useEffect(() => {
    if (shouldAutoPlay) {
      return;
    }

    const videoElement = videoElementReference.current;
    if (!videoElement) {
      return;
    }

    videoElement.pause();
    videoElement.currentTime = 0;
  }, [shouldAutoPlay]);

  return (
    <section className="reference-video-panel">
      <h2>Reference Video</h2>
      <p className="reference-video-metadata">
        {songTitle} | {artist}
      </p>
      <video
        ref={videoElementReference}
        className="reference-video-player"
        controls
        loop
        playsInline
        preload="metadata"
        src={videoSourcePath}
      />
      <p className="reference-video-caption">
        Play this clip as your movement target while your webcam feed is scored in real time.
      </p>
    </section>
  );
}
