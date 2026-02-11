import { describe, expect, it } from "vitest";

import {
  createInitialGameplayState,
  transitionGameplayState,
} from "./gameState";

describe("transitionGameplayState", () => {
  it("progresses through idle -> countdown -> playing -> results", () => {
    const initialState = createInitialGameplayState();
    const countdownState = transitionGameplayState(initialState, {
      type: "start-countdown",
      countdownSeconds: 3,
    });
    const playingState = transitionGameplayState(countdownState, { type: "countdown-complete" });
    const resultsState = transitionGameplayState(playingState, {
      type: "playing-complete",
      finalScore: 4200,
      finalCombo: 8,
    });

    expect(countdownState.phase).toBe("countdown");
    expect(countdownState.countdownRemainingSeconds).toBe(3);
    expect(playingState.phase).toBe("playing");
    expect(resultsState.phase).toBe("results");
    expect(resultsState.result).toEqual({ finalScore: 4200, finalCombo: 8 });
  });

  it("ignores invalid transitions for the active phase", () => {
    const initialState = createInitialGameplayState();
    const unchangedState = transitionGameplayState(initialState, {
      type: "playing-complete",
      finalScore: 1,
      finalCombo: 1,
    });

    expect(unchangedState).toEqual(initialState);
  });

  it("resets to idle while preserving the latest session id", () => {
    const countdownState = transitionGameplayState(createInitialGameplayState(), {
      type: "start-countdown",
      countdownSeconds: 3,
    });
    const resetState = transitionGameplayState(countdownState, { type: "reset" });

    expect(resetState.phase).toBe("idle");
    expect(resetState.sessionId).toBe(countdownState.sessionId);
    expect(resetState.result).toBeNull();
  });
});
