import { currentGameStateLabel } from "../features/game/state/gameState";
import { useEnvironmentSnapshot } from "./useEnvironmentSnapshot";

export function App(): JSX.Element {
  const environmentSnapshot = useEnvironmentSnapshot();

  return (
    <main className="application-shell">
      <section className="hero-panel">
        <p className="eyebrow-text">PostureDancer MVP</p>
        <h1>Real-time browser dance scoring</h1>
        <p>
          The frontend scaffold is ready. Next commit will connect webcam pose detection and score feedback loops.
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
            <dd>{currentGameStateLabel}</dd>
          </div>
        </dl>
      </section>
    </main>
  );
}
