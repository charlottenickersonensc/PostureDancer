export type ReferenceVideoPaneProps = {
  songTitle: string;
  artist: string;
  videoSourcePath: string;
};

export function ReferenceVideoPane({
  songTitle,
  artist,
  videoSourcePath,
}: ReferenceVideoPaneProps): JSX.Element {
  return (
    <section className="reference-video-panel">
      <h2>Reference Video</h2>
      <p className="reference-video-metadata">
        {songTitle} | {artist}
      </p>
      <video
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
