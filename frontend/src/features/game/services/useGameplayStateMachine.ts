import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import {
  createInitialGameplayState,
  transitionGameplayState,
  type GameplayState,
} from "../state/gameState";

const countdownDurationSeconds = 3;
const defaultRoundDurationMs = 30000;
const timerTickIntervalMs = 100;

export type UseGameplayStateMachineParameters = {
  liveScore: number;
  liveCombo: number;
  roundDurationMs?: number;
};

export type GameplayStateMachineSnapshot = {
  gameplayState: GameplayState;
  canStartRound: boolean;
  canResetRound: boolean;
  isScoringEnabled: boolean;
  roundProgressRatio: number;
  countdownDurationSeconds: number;
  roundDurationMs: number;
  startRound: () => void;
  resetRound: () => void;
};

export function useGameplayStateMachine({
  liveScore,
  liveCombo,
  roundDurationMs,
}: UseGameplayStateMachineParameters): GameplayStateMachineSnapshot {
  const resolvedRoundDurationMs = roundDurationMs ?? defaultRoundDurationMs;
  const [gameplayState, setGameplayState] = useState<GameplayState>(createInitialGameplayState());
  const phaseStartedAtMsReference = useRef<number | null>(null);
  const liveScoreReference = useRef<number>(liveScore);
  const liveComboReference = useRef<number>(liveCombo);

  useEffect(() => {
    liveScoreReference.current = liveScore;
    liveComboReference.current = liveCombo;
  }, [liveCombo, liveScore]);

  const startRound = useCallback(() => {
    phaseStartedAtMsReference.current = performance.now();
    setGameplayState((currentState) =>
      transitionGameplayState(currentState, {
        type: "start-countdown",
        countdownSeconds: countdownDurationSeconds,
      }),
    );
  }, []);

  const resetRound = useCallback(() => {
    phaseStartedAtMsReference.current = null;
    setGameplayState((currentState) => transitionGameplayState(currentState, { type: "reset" }));
  }, []);

  useEffect(() => {
    if (gameplayState.phase !== "countdown" && gameplayState.phase !== "playing") {
      return;
    }

    if (phaseStartedAtMsReference.current === null) {
      phaseStartedAtMsReference.current = performance.now();
    }

    const intervalId = window.setInterval(() => {
      const now = performance.now();
      const phaseStartedAtMs = phaseStartedAtMsReference.current ?? now;

      if (gameplayState.phase === "countdown") {
        const elapsedCountdownMs = now - phaseStartedAtMs;
        const remainingCountdownMs = countdownDurationSeconds * 1000 - elapsedCountdownMs;
        const countdownRemainingSeconds = Math.max(0, Math.ceil(remainingCountdownMs / 1000));

        setGameplayState((currentState) =>
          transitionGameplayState(currentState, {
            type: "countdown-tick",
            countdownRemainingSeconds,
          }),
        );

        if (remainingCountdownMs <= 0) {
          phaseStartedAtMsReference.current = now;
          setGameplayState((currentState) =>
            transitionGameplayState(currentState, { type: "countdown-complete" }),
          );
        }
        return;
      }

      const elapsedPlayingMs = now - phaseStartedAtMs;
      setGameplayState((currentState) =>
        transitionGameplayState(currentState, {
          type: "playing-tick",
          elapsedPlayingMs,
        }),
      );

      if (elapsedPlayingMs >= resolvedRoundDurationMs) {
        phaseStartedAtMsReference.current = null;
        setGameplayState((currentState) =>
          transitionGameplayState(currentState, {
            type: "playing-complete",
            finalScore: liveScoreReference.current,
            finalCombo: liveComboReference.current,
          }),
        );
      }
    }, timerTickIntervalMs);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [gameplayState.phase, resolvedRoundDurationMs]);

  const roundProgressRatio = useMemo(() => {
    if (gameplayState.phase !== "playing") {
      return 0;
    }

    return Math.min(1, gameplayState.elapsedPlayingMs / resolvedRoundDurationMs);
  }, [gameplayState.elapsedPlayingMs, gameplayState.phase, resolvedRoundDurationMs]);

  return {
    gameplayState,
    canStartRound: gameplayState.phase === "idle" || gameplayState.phase === "results",
    canResetRound: gameplayState.phase !== "idle",
    isScoringEnabled: gameplayState.phase === "playing",
    roundProgressRatio,
    countdownDurationSeconds,
    roundDurationMs: resolvedRoundDurationMs,
    startRound,
    resetRound,
  };
}
