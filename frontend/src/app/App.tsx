import { useMemo, useState } from "react";

import { CameraPreviewPane } from "../features/camera/ui/CameraPreviewPane";
import { salsaStepOneChoreography } from "../features/choreography/data/salsaStepOneChoreography";
import { ReferenceVideoPane } from "../features/choreography/ui/ReferenceVideoPane";
import { useGameplayStateMachine } from "../features/game/services/useGameplayStateMachine";
import type { LiveScoringSnapshot } from "../features/pose/hooks/useLivePoseEstimation";
import { ReferenceChoreographyFrameSource } from "../features/scoring/services/referenceChoreographyFrameSource";
import { useEnvironmentSnapshot } from "./useEnvironmentSnapshot";

export function App(): JSX.Element {
  const environmentSnapshot = useEnvironmentSnapshot();
  const referenceChoreographyFrameSource = useMemo(() => {
    return new ReferenceChoreographyFrameSource(salsaStepOneChoreography);
  }, []);
  const choreographyTrack = referenceChoreographyFrameSource.getTrack();
  const referenceVideoSourcePath = "/Salsa_Step_1.mp4";
  const [liveScoringSnapshot, setLiveScoringSnapshot] = useState<LiveScoringSnapshot>({
    judgment: "N/A",
    totalScore: 0,
    combo: 0,
    rawSimilarity: 0,
    smoothedSimilarity: 0,
  });
  const gameplayStateMachine = useGameplayStateMachine({
    liveScore: liveScoringSnapshot.totalScore,
    liveCombo: liveScoringSnapshot.combo,
    roundDurationMs: referenceChoreographyFrameSource.getDurationMs(),
  });
  const choreographyTimestampMs =
    gameplayStateMachine.gameplayState.phase === "playing"
      ? gameplayStateMachine.gameplayState.elapsedPlayingMs
      : 0;
  const activeChoreographyStep = referenceChoreographyFrameSource.getStepAt(choreographyTimestampMs);
  const activeStepProgressRatio =
    activeChoreographyStep && activeChoreographyStep.endMs > activeChoreographyStep.startMs
      ? Math.min(
          1,
          Math.max(
            0,
            (choreographyTimestampMs - activeChoreographyStep.startMs) /
              (activeChoreographyStep.endMs - activeChoreographyStep.startMs),
          ),
        )
      : 0;
  const shouldAutoPlayReferenceVideo =
    gameplayStateMachine.gameplayState.phase === "countdown" ||
    gameplayStateMachine.gameplayState.phase === "playing";

  return (
    <main className="application-shell">
      <section className="hero-panel">
        <p className="eyebrow-text">PostureDancer MVP</p>
        <h1>Real-time browser dance scoring</h1>
        <p>
          Webcam capture, choreography tracking, and real-time pose scoring now run directly in-browser
          with MediaPipe.
        </p>
      </section>

      <section className="status-panel">
        <h2>Runtime Snapshot</h2>
        <dl>
          <div>
            <dt>API Base URL</dt>
            <dd>{environmentSnapshot.apiBaseUrl}</dd>
          </div>
          <div>
            <dt>Client Version</dt>
            <dd>{environmentSnapshot.clientVersion}</dd>
          </div>
          <div>
            <dt>Current Game State</dt>
            <dd>{gameplayStateMachine.gameplayState.phase}</dd>
          </div>
          <div>
            <dt>Song</dt>
            <dd>{choreographyTrack.songTitle}</dd>
          </div>
          <div>
            <dt>Artist</dt>
            <dd>{choreographyTrack.artist}</dd>
          </div>
          <div>
            <dt>Current Step</dt>
            <dd>{activeChoreographyStep?.label ?? "No step available"}</dd>
          </div>
          <div>
            <dt>Coaching Cue</dt>
            <dd>{activeChoreographyStep?.cue ?? "No cue available"}</dd>
          </div>
          <div>
            <dt>Step Progress</dt>
            <dd>
              {gameplayStateMachine.gameplayState.phase === "playing"
                ? `${(activeStepProgressRatio * 100).toFixed(0)}%`
                : "-"}
            </dd>
          </div>
          <div>
            <dt>Countdown</dt>
            <dd>
              {gameplayStateMachine.gameplayState.phase === "countdown"
                ? `${gameplayStateMachine.gameplayState.countdownRemainingSeconds}s`
                : "-"}
            </dd>
          </div>
          <div>
            <dt>Round Progress</dt>
            <dd>
              {(gameplayStateMachine.roundProgressRatio * 100).toFixed(0)}%
              {" "}
              ({(gameplayStateMachine.gameplayState.elapsedPlayingMs / 1000).toFixed(1)}s /{" "}
              {(gameplayStateMachine.roundDurationMs / 1000).toFixed(0)}s)
            </dd>
          </div>
          <div>
            <dt>Round Result</dt>
            <dd>
              {gameplayStateMachine.gameplayState.result
                ? `Score ${gameplayStateMachine.gameplayState.result.finalScore} | Combo ${gameplayStateMachine.gameplayState.result.finalCombo}`
                : "No round completed"}
            </dd>
          </div>
        </dl>

        <div className="game-control-row">
          <button
            className="session-control-button"
            type="button"
            disabled={!gameplayStateMachine.canStartRound}
            onClick={gameplayStateMachine.startRound}
          >
            Start Round
          </button>
          <button
            className="session-control-button"
            type="button"
            disabled={!gameplayStateMachine.canResetRound}
            onClick={gameplayStateMachine.resetRound}
          >
            Reset
          </button>
        </div>
      </section>

      <section className="training-surface-grid">
        <ReferenceVideoPane
          songTitle={choreographyTrack.songTitle}
          artist={choreographyTrack.artist}
          videoSourcePath={referenceVideoSourcePath}
          playbackSessionId={gameplayStateMachine.gameplayState.sessionId}
          shouldAutoPlay={shouldAutoPlayReferenceVideo}
        />
        <CameraPreviewPane
          scoringEnabled={gameplayStateMachine.isScoringEnabled}
          scoringSessionId={gameplayStateMachine.gameplayState.sessionId}
          referenceChoreographyFrameSource={referenceChoreographyFrameSource}
          onScoringSnapshotChange={setLiveScoringSnapshot}
        />
      </section>
    </main>
  );
}
