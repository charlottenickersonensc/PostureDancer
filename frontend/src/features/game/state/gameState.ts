export type GamePhase = "idle" | "countdown" | "playing" | "results";

export type GameResultSnapshot = {
  finalScore: number;
  finalCombo: number;
};

export type GameplayState = {
  phase: GamePhase;
  countdownRemainingSeconds: number;
  elapsedPlayingMs: number;
  sessionId: number;
  result: GameResultSnapshot | null;
};

export type GameStateTransitionEvent =
  | {
      type: "start-countdown";
      countdownSeconds: number;
    }
  | {
      type: "countdown-tick";
      countdownRemainingSeconds: number;
    }
  | {
      type: "countdown-complete";
    }
  | {
      type: "playing-tick";
      elapsedPlayingMs: number;
    }
  | {
      type: "playing-complete";
      finalScore: number;
      finalCombo: number;
    }
  | {
      type: "reset";
    };

export function createInitialGameplayState(): GameplayState {
  return {
    phase: "idle",
    countdownRemainingSeconds: 0,
    elapsedPlayingMs: 0,
    sessionId: 0,
    result: null,
  };
}

export function transitionGameplayState(
  currentState: GameplayState,
  transitionEvent: GameStateTransitionEvent,
): GameplayState {
  switch (transitionEvent.type) {
    case "start-countdown": {
      if (currentState.phase !== "idle" && currentState.phase !== "results") {
        return currentState;
      }

      return {
        phase: "countdown",
        countdownRemainingSeconds: transitionEvent.countdownSeconds,
        elapsedPlayingMs: 0,
        sessionId: currentState.sessionId + 1,
        result: null,
      };
    }

    case "countdown-tick": {
      if (currentState.phase !== "countdown") {
        return currentState;
      }

      return {
        ...currentState,
        countdownRemainingSeconds: transitionEvent.countdownRemainingSeconds,
      };
    }

    case "countdown-complete": {
      if (currentState.phase !== "countdown") {
        return currentState;
      }

      return {
        ...currentState,
        phase: "playing",
        countdownRemainingSeconds: 0,
        elapsedPlayingMs: 0,
      };
    }

    case "playing-tick": {
      if (currentState.phase !== "playing") {
        return currentState;
      }

      return {
        ...currentState,
        elapsedPlayingMs: transitionEvent.elapsedPlayingMs,
      };
    }

    case "playing-complete": {
      if (currentState.phase !== "playing") {
        return currentState;
      }

      return {
        ...currentState,
        phase: "results",
        result: {
          finalScore: transitionEvent.finalScore,
          finalCombo: transitionEvent.finalCombo,
        },
      };
    }

    case "reset": {
      return {
        ...createInitialGameplayState(),
        sessionId: currentState.sessionId,
      };
    }
  }
}
