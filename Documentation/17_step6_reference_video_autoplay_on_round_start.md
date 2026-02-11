# Step 6 - Reference Video Autoplay on Round Start

## What was implemented

- Updated the reference video component to support gameplay-driven autoplay control.
- Wired gameplay state into the reference video so pressing `Start Round` automatically restarts and plays the choreography clip.
- Added stop/reset behavior for the reference video when the round is not active.

## Validation run

- `npm run lint`: passed.
- `npm run test`: passed (`13/13` tests).
- `npm run build`: passed.

## Line-by-line explanation

### File: `frontend/src/features/choreography/ui/ReferenceVideoPane.tsx`

- Line 1: Imports `useEffect` and `useRef` for imperative video playback control.
- Line 7: Adds `playbackSessionId` prop to detect new rounds.
- Line 8: Adds `shouldAutoPlay` prop to gate automatic playback.
- Line 15: Reads `playbackSessionId` prop.
- Line 16: Reads `shouldAutoPlay` prop.
- Line 18: Creates a ref to the `<video>` element.
- Line 20: Adds autoplay effect that runs when session/phase playback inputs change.
- Line 21: Exits autoplay effect when autoplay is disabled.
- Line 25: Resolves video element reference.
- Line 30: Resets video to the start of choreography.
- Line 31: Starts playback programmatically.
- Line 32: Logs warning when browser autoplay policy blocks playback.
- Line 36: Adds non-active phase effect for pause/reset behavior.
- Line 37: Skips stop effect while autoplay is active.
- Line 46: Pauses playback when round is inactive.
- Line 47: Resets playback position to frame zero when inactive.
- Line 57: Binds video element ref to the rendered `<video>`.

### File: `frontend/src/app/App.tsx`

- Line 46: Adds derived boolean for round-active video autoplay state.
- Line 47: Enables autoplay during countdown phase.
- Line 48: Enables autoplay during playing phase.
- Line 152: Passes gameplay session id to the reference video for per-round restart.
- Line 153: Passes round-active autoplay flag to reference video component.
