# Step 5 - Gameplay State Machine (Idle -> Countdown -> Playing -> Results)

## What was implemented

- Replaced static game-state label with a full state model and pure transition function.
- Added gameplay orchestration hook to drive countdown/playing timing and result capture.
- Integrated gameplay controls into the app UI (`Start Round`, `Reset`).
- Wired scoring session boundaries into the live pose hook via `scoringSessionId` and `scoringEnabled`.
- Added state transition tests for the game-state module.

## Validation run

- `npm run lint`: passed.
- `npm run build`: passed.
- `npm run test`: passed (`11/11` tests).

## Line-by-line explanation

### File: `frontend/src/features/game/state/gameState.ts`

- Line 1: Keeps the canonical game phase union (`idle`, `countdown`, `playing`, `results`).
- Line 3: Adds typed result payload for completed rounds.
- Line 4: Adds final score field for results.
- Line 5: Adds final combo field for results.
- Line 8: Adds aggregate gameplay state type.
- Line 9: Stores current phase.
- Line 10: Stores remaining countdown seconds.
- Line 11: Stores elapsed playing duration.
- Line 12: Stores scoring session id for round resets.
- Line 13: Stores optional final result snapshot.
- Line 16: Adds typed transition event union.
- Line 18: Adds `start-countdown` event type.
- Line 19: Carries configured countdown duration.
- Line 22: Adds `countdown-tick` event type.
- Line 23: Carries updated countdown seconds.
- Line 26: Adds `countdown-complete` event type.
- Line 29: Adds `playing-tick` event type.
- Line 30: Carries elapsed play time.
- Line 33: Adds `playing-complete` event type.
- Line 34: Carries final score value.
- Line 35: Carries final combo value.
- Line 38: Adds `reset` event type.
- Line 41: Adds initializer for default gameplay state.
- Line 43: Sets initial phase to `idle`.
- Line 44: Sets initial countdown to zero.
- Line 45: Sets initial elapsed play time to zero.
- Line 46: Sets initial session id.
- Line 47: Sets initial result to `null`.
- Line 51: Adds pure transition function for state evolution.
- Line 55: Starts switch for event-driven transitions.
- Line 56: Handles start-countdown transition.
- Line 57: Guards against starting while already in active round phases.
- Line 62: Switches phase to `countdown`.
- Line 63: Initializes countdown seconds from event payload.
- Line 64: Resets elapsed play time on new round start.
- Line 65: Increments session id to reset scoring stream.
- Line 66: Clears previous result snapshot.
- Line 70: Handles periodic countdown ticks.
- Line 71: Ignores countdown ticks outside countdown phase.
- Line 77: Writes current countdown seconds.
- Line 81: Handles transition from countdown to playing.
- Line 82: Guards completion event by phase.
- Line 88: Switches phase to `playing`.
- Line 89: Clears countdown counter.
- Line 90: Resets elapsed playing time at round start.
- Line 94: Handles periodic playing ticks.
- Line 95: Ignores playing ticks outside playing phase.
- Line 101: Stores elapsed playing milliseconds.
- Line 105: Handles transition from playing to results.
- Line 106: Guards completion event by phase.
- Line 112: Switches phase to `results`.
- Line 113: Starts immutable final-result object.
- Line 114: Stores final score from completion event.
- Line 115: Stores final combo from completion event.
- Line 120: Handles explicit reset event.
- Line 122: Rehydrates defaults from initializer.
- Line 123: Preserves session id across reset.

### File: `frontend/src/features/game/services/useGameplayStateMachine.ts`

- Line 1: Imports React hooks used for orchestration and memoized commands.
- Line 3: Imports state initializer and transition reducer.
- Line 9: Defines countdown duration constant.
- Line 10: Defines fixed playing round duration.
- Line 11: Defines interval tick cadence for phase timing.
- Line 13: Adds hook input type for live score/combo.
- Line 14: Accepts current live score.
- Line 15: Accepts current live combo.
- Line 18: Adds returned snapshot type for UI consumption.
- Line 19: Exposes full gameplay state.
- Line 20: Exposes start-button availability.
- Line 21: Exposes reset-button availability.
- Line 22: Exposes phase-aligned scoring flag.
- Line 23: Exposes round progress ratio.
- Line 24: Exposes countdown duration for display.
- Line 25: Exposes round duration for display.
- Line 26: Exposes start command.
- Line 27: Exposes reset command.
- Line 30: Declares orchestration hook.
- Line 34: Initializes gameplay state storage.
- Line 35: Stores phase start timestamp.
- Line 36: Stores latest score in ref for timer closure safety.
- Line 37: Stores latest combo in ref for timer closure safety.
- Line 39: Syncs score/combo refs on each score update.
- Line 44: Declares `startRound` command.
- Line 45: Sets phase-start timestamp at command time.
- Line 46: Dispatches `start-countdown` transition.
- Line 48: Uses state transition event identifier for countdown start.
- Line 49: Passes countdown duration constant.
- Line 54: Declares `resetRound` command.
- Line 55: Clears phase-start timestamp on reset.
- Line 56: Dispatches reset transition event.
- Line 59: Starts timing effect for countdown/playing phases.
- Line 60: Exits effect when phase is idle/results.
- Line 64: Initializes phase-start timestamp when missing.
- Line 68: Starts fixed-interval phase ticker.
- Line 69: Captures current time each tick.
- Line 70: Resolves phase-start reference value.
- Line 72: Branches countdown timing path.
- Line 73: Computes elapsed countdown duration.
- Line 74: Computes remaining countdown duration.
- Line 75: Converts remaining milliseconds to display seconds.
- Line 77: Dispatches countdown tick transition.
- Line 79: Uses countdown-tick event type.
- Line 80: Passes computed countdown value.
- Line 84: Detects countdown completion boundary.
- Line 85: Resets phase-start timestamp for playing phase origin.
- Line 86: Dispatches countdown-complete transition.
- Line 93: Computes elapsed play duration.
- Line 94: Dispatches playing tick transition.
- Line 96: Uses playing-tick event type.
- Line 97: Passes elapsed play duration.
- Line 101: Detects end-of-round threshold.
- Line 102: Clears phase start timestamp after completion.
- Line 103: Dispatches playing-complete transition.
- Line 105: Uses playing-complete event type.
- Line 106: Stores score captured from live score ref.
- Line 107: Stores combo captured from live combo ref.
- Line 111: Uses configured timer cadence.
- Line 113: Cleans interval on phase change/unmount.
- Line 118: Computes memoized round progress ratio.
- Line 119: Returns zero progress when not in playing phase.
- Line 123: Caps progress ratio at 100%.
- Line 126: Returns state machine snapshot for UI.
- Line 128: Enables start only in idle/results.
- Line 129: Enables reset outside idle.
- Line 130: Enables scoring only while playing.
- Line 131: Exposes computed progress ratio.
- Line 132: Exposes countdown duration constant.
- Line 133: Exposes round duration constant.
- Line 134: Exposes start command reference.
- Line 135: Exposes reset command reference.

### File: `frontend/src/app/App.tsx` (modified lines)

- Line 1: Imports `useState` for scoring snapshot storage.
- Line 4: Imports gameplay orchestration hook.
- Line 5: Imports live scoring snapshot type.
- Line 10: Adds local state for latest scoring snapshot from camera module.
- Line 11: Initializes fallback judgment.
- Line 12: Initializes score.
- Line 13: Initializes combo.
- Line 14: Initializes raw similarity.
- Line 15: Initializes smoothed similarity.
- Line 17: Instantiates gameplay state machine from live score/combo.
- Line 18: Passes live score into state machine.
- Line 19: Passes live combo into state machine.
- Line 45: Binds displayed phase to state machine phase.
- Line 48: Adds countdown status row.
- Line 50: Shows countdown seconds only while in countdown phase.
- Line 56: Adds round progress status row.
- Line 58: Displays percentage progress.
- Line 60: Displays elapsed/total seconds.
- Line 65: Adds round result status row.
- Line 67: Shows final score/combo in results phase.
- Line 69: Shows fallback text when no round is completed.
- Line 74: Adds control row container.
- Line 75: Adds `Start Round` control button.
- Line 78: Disables start based on state machine guard.
- Line 79: Triggers `startRound` command.
- Line 83: Adds `Reset` control button.
- Line 86: Disables reset based on state machine guard.
- Line 87: Triggers `resetRound` command.
- Line 94: Passes scoring enablement flag to camera module.
- Line 96: Passes scoring session id to camera module.
- Line 97: Subscribes to live scoring updates from camera module.

### File: `frontend/src/features/camera/ui/CameraPreviewPane.tsx` (modified lines)

- Line 4: Converts pose hook import into value+type import group.
- Line 9: Adds camera pane prop contract.
- Line 10: Adds phase-driven scoring enablement prop.
- Line 11: Adds scoring session id prop.
- Line 12: Adds optional scoring callback prop.
- Line 16: Reads scoring enablement prop.
- Line 17: Reads scoring session id prop.
- Line 18: Reads scoring callback prop.
- Line 33: Passes scoring enablement into pose hook.
- Line 34: Passes scoring session id into pose hook.
- Line 50: Adds scoring callback synchronization effect.
- Line 51: Emits latest scoring snapshot to parent app state.

### File: `frontend/src/features/pose/hooks/useLivePoseEstimation.ts` (modified lines)

- Line 1: Adds `useCallback` for stable scoring reset helper.
- Line 35: Adds `scoringEnabled` runtime parameter.
- Line 36: Adds `scoringSessionId` reset parameter.
- Line 64: Reads scoring enablement flag from parameters.
- Line 65: Reads session id from parameters.
- Line 77: Stores latest scoring-enabled state in a ref.
- Line 101: Synchronizes scoring-enabled ref with prop updates.
- Line 102: Writes latest scoring enabled state.
- Line 105: Adds effect that resets scoring metrics when session id changes.
- Line 106: Resets internal scoring refs for a new round.
- Line 107: Publishes cleared scoring snapshot to UI.
- Line 109: Replaces scoring payload with initialized values.
- Line 178: Gates scoring execution by both pose availability and gameplay phase.
- Line 200: Restricts no-pose fallback behavior to actual missing pose data.
- Line 285: Adds stable scoring reset helper to effect dependency list.

### File: `frontend/src/app/global.css` (modified lines)

- Line 95: Adds game control row layout class.
- Line 96: Adds top spacing for control row.
- Line 97: Uses flexible row layout for controls.
- Line 98: Sets spacing between control buttons.
- Line 99: Allows wrapping on small screens.
- Line 102: Adds reusable session control button class.
- Line 103: Styles button border to match existing control palette.
- Line 104: Styles button background.
- Line 105: Styles button text color.
- Line 106: Uses pill border radius.
- Line 107: Sets button padding.
- Line 108: Inherits font family from app theme.
- Line 109: Sets button font size.
- Line 110: Keeps pointer cursor for enabled state.
- Line 113: Adds hover style for enabled state.
- Line 114: Increases hover background emphasis.
- Line 117: Adds disabled button style.
- Line 118: Reduces opacity when disabled.
- Line 119: Uses not-allowed cursor on disabled controls.

### File: `frontend/src/features/game/state/gameState.test.ts`

- Line 1: Imports Vitest test helpers.
- Line 3: Imports state initializer and transition reducer.
- Line 8: Starts transition reducer test suite.
- Line 9: Adds full lifecycle transition test.
- Line 11: Dispatches `start-countdown` event.
- Line 15: Dispatches `countdown-complete` event.
- Line 16: Dispatches `playing-complete` event.
- Line 22: Verifies countdown phase reached.
- Line 23: Verifies countdown value is stored.
- Line 24: Verifies playing phase reached.
- Line 25: Verifies results phase reached.
- Line 26: Verifies result payload contents.
- Line 29: Adds invalid transition guard test.
- Line 31: Dispatches invalid `playing-complete` from idle.
- Line 37: Verifies state remains unchanged.
- Line 40: Adds reset behavior test.
- Line 41: Creates countdown state with incremented session id.
- Line 45: Dispatches reset event.
- Line 47: Verifies reset phase returns to idle.
- Line 48: Verifies session id is preserved across reset.
- Line 49: Verifies result is cleared on reset.
