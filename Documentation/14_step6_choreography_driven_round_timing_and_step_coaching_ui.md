# Step 6 - Choreography-Driven Round Timing and Step Coaching UI

## What was implemented

- Updated gameplay orchestration so round length can come from choreography metadata instead of a fixed constant.
- Wired the camera/pose scoring pipeline to accept an injected choreography frame source.
- Connected the app shell to the salsa choreography track and surfaced live step coaching details in the runtime panel.

## Validation run

- `npm run lint`: passed.
- `npm run test`: passed (`13/13` tests).

## Line-by-line explanation

### File: `frontend/src/features/game/services/useGameplayStateMachine.ts`

- Line 10: Renames fixed duration constant to default round duration value.
- Line 16: Adds optional `roundDurationMs` input in hook parameters.
- Line 34: Reads configured round duration from hook input.
- Line 36: Resolves active round duration with fallback to default.
- Line 104: Uses resolved round duration for playing completion boundary.
- Line 119: Adds resolved duration as timer effect dependency.
- Line 126: Uses resolved duration for progress-ratio calculation.
- Line 127: Adds resolved duration to progress memo dependencies.
- Line 136: Returns resolved round duration in hook snapshot.

### File: `frontend/src/features/pose/hooks/useLivePoseEstimation.ts`

- Line 37: Adds injected reference choreography source to hook contract.
- Line 67: Reads reference choreography source from hook parameters.
- Line 80: Initializes source ref from injected choreography source.
- Line 107: Adds synchronization effect for source changes.
- Line 108: Updates internal source ref when choreography source changes.
- Line 109: Resets live scoring metrics when source changes.

### File: `frontend/src/features/camera/ui/CameraPreviewPane.tsx`

- Line 8: Imports choreography frame source type.
- Line 13: Adds required choreography source prop to camera pane contract.
- Line 20: Reads choreography source from props.
- Line 38: Passes choreography source through to pose estimation hook.

### File: `frontend/src/app/App.tsx`

- Line 1: Adds `useMemo` import for stable choreography source instantiation.
- Line 4: Imports default salsa choreography track.
- Line 7: Imports reference choreography frame source class.
- Line 12: Creates a stable choreography source instance.
- Line 15: Reads selected choreography track metadata for UI display.
- Line 26: Drives gameplay round duration from choreography source metadata.
- Line 28: Derives active choreography timestamp from gameplay elapsed time.
- Line 32: Resolves active step for the current choreography timestamp.
- Line 33: Computes progress ratio inside the active step window.
- Line 51: Updates hero copy to reflect choreography tracking integration.
- Line 71: Adds song metadata row in runtime snapshot panel.
- Line 75: Adds artist metadata row in runtime snapshot panel.
- Line 79: Adds current step label row.
- Line 83: Adds coaching cue row.
- Line 87: Adds step progress row.
- Line 90: Restricts step-progress display to active playing phase.
- Line 145: Passes choreography frame source into camera pane for scoring alignment.
