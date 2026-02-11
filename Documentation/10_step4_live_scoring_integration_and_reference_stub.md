# Step 4 - Live Scoring Integration and Reference Choreography Stub

## What was implemented

- Added a MediaPipe landmark adapter that maps detected pose landmarks into scoring engine input.
- Added a deterministic reference choreography frame source stub that emits animated landmark frames over time.
- Integrated scoring engine execution into the live pose loop.
- Exposed live scoring metrics in UI (`Judgment`, `Score`, `Combo`, `Similarity`).
- Added focused unit tests for adapter and reference frame source behavior.

## Validation run

- `npm run lint`: passed.
- `npm run build`: passed.
- `npm run test`: passed (`8/8` tests).

## Line-by-line explanation

### File: `frontend/src/features/scoring/adapters/mapPoseLandmarkerResultToPoseLandmarks.ts`

- Line 1: Imports MediaPipe pose-result type for typed adapter input.
- Line 3: Imports scoring `PoseLandmark` type for adapter output.
- Line 5: Defines minimum landmark count required before scoring.
- Line 7: Declares adapter function from MediaPipe result to scoring landmarks.
- Line 10: Reads first detected pose (single-player scoring path).
- Line 12: Guards against absent or too-short landmark arrays.
- Line 13: Returns `null` when scoring input is not reliable.
- Line 16: Maps each MediaPipe landmark to scoring landmark shape.
- Line 17: Copies normalized x coordinate.
- Line 18: Copies normalized y coordinate.
- Line 19: Copies z depth value.
- Line 20: Defaults visibility to zero when MediaPipe omits it.

### File: `frontend/src/features/scoring/services/referenceChoreographyFrameSource.ts`

- Line 3: Sets landmark array size to MediaPipe pose landmark cardinality.
- Line 4: Defines lower normalization bound for x/y.
- Line 5: Defines upper normalization bound for x/y.
- Line 6: Exposes choreography loop duration for reuse and tests.
- Line 8: Declares frame payload type returned by the source.
- Line 9: Adds frame timestamp field.
- Line 10: Adds frame landmarks payload field.
- Line 13: Declares coordinate clamp helper.
- Line 14: Constrains x/y to schema-compatible normalized range.
- Line 17: Declares base-frame constructor.
- Line 18: Allocates full landmark list for consistent indexing.
- Line 19: Seeds default x coordinate.
- Line 20: Seeds default y coordinate.
- Line 21: Seeds default z coordinate.
- Line 22: Seeds fully visible confidence for reference frames.
- Line 26: Declares landmark write helper.
- Line 33: Writes clamped x coordinate into target landmark.
- Line 34: Writes clamped y coordinate into target landmark.
- Line 36: Writes z depth value.
- Line 37: Writes full visibility confidence.
- Line 41: Declares reference source class boundary.
- Line 42: Declares time-indexed frame accessor.
- Line 43: Normalizes incoming timestamp into looping choreography window.
- Line 46: Converts loop timestamp to `[0,1]` cycle progress.
- Line 47: Converts progress to trigonometric phase angle.
- Line 49: Computes lateral sway offset.
- Line 50: Computes shoulder bounce modulation.
- Line 51: Computes left-arm lift modulation.
- Line 52: Computes right-arm lift modulation.
- Line 53: Computes knee bend modulation.
- Line 55: Instantiates base landmarks before joint overrides.
- Line 57: Sets left shoulder animated position.
- Line 58: Sets right shoulder animated position.
- Line 59: Sets left elbow animated position.
- Line 60: Sets right elbow animated position.
- Line 61: Sets left wrist animated position.
- Line 62: Sets right wrist animated position.
- Line 63: Sets left hip animated position.
- Line 64: Sets right hip animated position.
- Line 65: Sets left knee animated position.
- Line 66: Sets right knee animated position.
- Line 67: Sets left ankle animated position.
- Line 68: Sets right ankle animated position.
- Line 70: Starts frame payload return.
- Line 71: Returns timestamp associated with generated reference frame.
- Line 72: Returns generated landmark list.

### File: `frontend/src/features/pose/hooks/useLivePoseEstimation.ts` (modified lines)

- Line 5: Imports MediaPipe-to-scoring landmark adapter.
- Line 6: Imports scoring `Judgment` type.
- Line 7: Imports core scoring engine.
- Line 8: Imports reference choreography frame source.
- Line 11: Adds live-judgment union with fallback `N/A` state.
- Line 13: Introduces grouped live scoring snapshot type.
- Line 14: Adds judgment field.
- Line 15: Adds accumulated score field.
- Line 16: Adds combo field.
- Line 17: Adds raw similarity field.
- Line 18: Adds smoothed similarity field.
- Line 27: Adds scoring payload to pose snapshot contract.
- Line 47: Initializes scoring payload in default snapshot.
- Line 48: Sets initial judgment to `N/A`.
- Line 49: Sets initial score to zero.
- Line 50: Sets initial combo to zero.
- Line 51: Sets initial raw similarity to zero.
- Line 52: Sets initial smoothed similarity to zero.
- Line 73: Adds long-lived reference choreography source instance.
- Line 76: Adds choreography start-time reference.
- Line 77: Adds latest judgment reference.
- Line 78: Adds accumulated score reference.
- Line 79: Adds latest combo reference.
- Line 80: Adds latest raw similarity reference.
- Line 81: Adds latest smoothed similarity reference.
- Line 83: Adds helper to reset scoring state between sessions.
- Line 84: Clears choreography start timestamp.
- Line 85: Resets judgment fallback state.
- Line 86: Resets score accumulator.
- Line 87: Resets combo value.
- Line 88: Resets raw similarity.
- Line 89: Resets smoothed similarity.
- Line 105: Resets scoring references whenever pose loop is disabled.
- Line 160: Maps live MediaPipe output into scoring landmarks.
- Line 161: Gates scoring to frames with valid landmark data.
- Line 162: Initializes choreography clock on first valid frame.
- Line 166: Computes elapsed choreography time.
- Line 168: Requests reference frame for current elapsed time.
- Line 171: Scores current player frame against reference frame.
- Line 173: Passes reference choreography landmarks to scoring engine.
- Line 174: Uses previous smoothed similarity for temporal smoothing.
- Line 175: Uses current combo for combo-aware scoring.
- Line 178: Stores current frame judgment.
- Line 179: Stores combo after current frame scoring.
- Line 180: Stores raw similarity output.
- Line 181: Stores smoothed similarity output.
- Line 182: Accumulates score delta into total score.
- Line 184: Falls back to `N/A` when no valid player pose is detected.
- Line 185: Clears raw similarity for no-pose frames.
- Line 210: Publishes scoring payload with pose metrics.
- Line 211: Publishes latest judgment.
- Line 212: Publishes total score.
- Line 213: Publishes combo.
- Line 214: Publishes raw similarity.
- Line 215: Publishes smoothed similarity.
- Line 263: Resets scoring references during cleanup.

### File: `frontend/src/features/camera/ui/CameraPreviewPane.tsx` (modified lines)

- Line 59: Adds live judgment chip.
- Line 60: Adds accumulated score chip.
- Line 61: Adds combo chip.
- Line 63: Adds similarity chip using smoothed similarity percentage.

### File: `frontend/src/features/scoring/tests/mapPoseLandmarkerResultToPoseLandmarks.test.ts`

- Line 1: Imports MediaPipe result type for typed test fixtures.
- Line 2: Imports Vitest test helpers.
- Line 4: Imports adapter under test.
- Line 6: Adds fixture helper for mock landmark arrays.
- Line 15: Starts adapter test suite.
- Line 16: Adds test for successful mapping path.
- Line 17: Builds mock pose result fixture.
- Line 21: Executes adapter mapping.
- Line 23: Verifies non-null mapping output.
- Line 24: Verifies full landmark count is preserved.
- Line 25: Verifies coordinate and visibility mapping for first landmark.
- Line 33: Adds test for no-pose fallback path.
- Line 34: Builds empty-pose fixture.
- Line 36: Executes adapter on empty fixture.
- Line 38: Verifies null result when no reliable pose exists.

### File: `frontend/src/features/scoring/tests/referenceChoreographyFrameSource.test.ts`

- Line 1: Imports Vitest test helpers.
- Line 3: Imports source class and loop-duration constant.
- Line 8: Starts reference source test suite.
- Line 9: Adds normalization and shape test.
- Line 10: Instantiates source under test.
- Line 12: Requests sample choreography frame.
- Line 14: Verifies expected 33-landmark frame shape.
- Line 15: Iterates landmarks for bound assertions.
- Line 16: Verifies lower x bound.
- Line 17: Verifies upper x bound.
- Line 18: Verifies lower y bound.
- Line 19: Verifies upper y bound.
- Line 20: Verifies visibility is fully confident.
- Line 24: Adds loop-consistency test.
- Line 27: Requests baseline frame.
- Line 28: Requests frame one full loop later.
- Line 30: Verifies left wrist x loops exactly.
- Line 31: Verifies left wrist y loops exactly.
- Line 32: Verifies right hip x loops exactly.
- Line 33: Verifies right hip y loops exactly.
