import { useState } from "react";

import { CameraPreviewPane } from "../features/camera/ui/CameraPreviewPane";
import { useGameplayStateMachine } from "../features/game/services/useGameplayStateMachine";
import type { LiveScoringSnapshot } from "../features/pose/hooks/useLivePoseEstimation";
import { useEnvironmentSnapshot } from "./useEnvironmentSnapshot";

export function App(): JSX.Element {
  const environmentSnapshot = useEnvironmentSnapshot();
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
  });

  return (
    <main className="application-shell">
      <section className="hero-panel">
        <p className="eyebrow-text">PostureDancer MVP</p>
        <h1>Real-time browser dance scoring</h1>
        <p>
          Webcam capture and real-time pose overlay are now running directly in-browser with MediaPipe.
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

      <CameraPreviewPane
        scoringEnabled={gameplayStateMachine.isScoringEnabled}
        scoringSessionId={gameplayStateMachine.gameplayState.sessionId}
        onScoringSnapshotChange={setLiveScoringSnapshot}
      />
    </main>
  );
}
