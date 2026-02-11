# Step 6 - Song-Specific Choreography Model and Step-Aware Frame Source

## What was implemented

- Added a choreography domain contract for tracks, frames, and coaching steps.
- Added a salsa practice choreography track with generated reference landmarks and timed step cues.
- Replaced the synthetic-only reference source with a track-driven source that supports timestamp normalization, frame interpolation, and active-step lookup.
- Expanded reference source tests to cover step lookup and interpolation behavior.

## Validation run

- `npm run lint`: passed.
- `npm run test`: passed (`13/13` tests).

## Line-by-line explanation

### File: `frontend/src/features/choreography/domain/choreographyTypes.ts`

- Line 1: Imports shared pose landmark type so choreography frames match scoring input shape.
- Line 3: Defines a single choreography step contract.
- Line 4: Adds stable step identifier field.
- Line 5: Adds UI-facing step label field.
- Line 6: Adds coaching cue text field.
- Line 7: Adds step start timestamp field.
- Line 8: Adds step end timestamp field.
- Line 11: Defines choreography frame contract.
- Line 12: Adds frame timestamp field.
- Line 13: Adds frame landmark payload field.
- Line 16: Defines choreography track contract.
- Line 17: Adds stable track identifier field.
- Line 18: Adds song title field.
- Line 19: Adds artist field.
- Line 20: Adds choreography duration field.
- Line 21: Adds loop behavior field.
- Line 22: Adds ordered step definitions field.
- Line 23: Adds frame timeline field.

### File: `frontend/src/features/choreography/data/salsaStepOneChoreography.ts`

- Line 1: Imports choreography track type.
- Line 2: Imports pose landmark type for frame payload construction.
- Line 4: Sets MediaPipe-compatible landmark count.
- Line 5: Defines salsa practice loop duration.
- Line 6: Defines frame sampling cadence for interpolation-ready timeline data.
- Line 8: Adds normalized coordinate clamp helper.
- Line 12: Adds baseline landmark array builder.
- Line 21: Adds landmark writer helper with coordinate clamping.
- Line 36: Adds salsa landmark generator keyed by timestamp.
- Line 37: Converts timestamp to beat phase for rhythmic movement.
- Line 38: Computes lateral torso sway.
- Line 39: Computes shoulder bounce variation.
- Line 40: Computes left step-back intensity.
- Line 41: Computes right step-back intensity.
- Line 42: Computes left arm lift modulation.
- Line 43: Computes right arm lift modulation.
- Line 45: Creates base landmark set per frame.
- Line 47: Writes left shoulder target.
- Line 48: Writes right shoulder target.
- Line 49: Writes left elbow target.
- Line 50: Writes right elbow target.
- Line 51: Writes left wrist target.
- Line 52: Writes right wrist target.
- Line 53: Writes left hip target.
- Line 54: Writes right hip target.
- Line 55: Writes left knee target with step-back offset.
- Line 62: Writes right knee target with step-back offset.
- Line 69: Writes left ankle target with step-back offset.
- Line 76: Writes right ankle target with step-back offset.
- Line 87: Adds frame timeline generation helper.
- Line 89: Iterates timestamps from start to end of choreography.
- Line 90: Appends generated frame object.
- Line 98: Exports default salsa choreography track.
- Line 99: Sets track id.
- Line 100: Sets practice song title.
- Line 101: Sets track artist label.
- Line 102: Assigns choreography duration.
- Line 103: Enables looping for continuous drill mode.
- Line 104: Starts step list for teaching cues.
- Line 106: Adds first step id.
- Line 107: Adds first step label.
- Line 108: Adds first step coaching cue.
- Line 109: Sets first step start.
- Line 110: Sets first step end.
- Line 113: Adds second step id.
- Line 114: Adds second step label.
- Line 115: Adds second step coaching cue.
- Line 116: Sets second step start.
- Line 117: Sets second step end.
- Line 120: Adds third step id.
- Line 121: Adds third step label.
- Line 122: Adds third step coaching cue.
- Line 123: Sets third step start.
- Line 124: Sets third step end.
- Line 127: Adds fourth step id.
- Line 128: Adds fourth step label.
- Line 129: Adds fourth step coaching cue.
- Line 130: Sets fourth step start.
- Line 131: Sets fourth step end.
- Line 134: Attaches generated frame timeline.

### File: `frontend/src/features/scoring/services/referenceChoreographyFrameSource.ts`

- Line 1: Imports default salsa choreography track.
- Line 2: Imports choreography contracts used by the source implementation.
- Line 7: Imports pose landmark type for interpolation helpers.
- Line 9: Aligns reference frame export with choreography frame contract.
- Line 10: Exposes loop duration constant from default choreography metadata.
- Line 12: Adds timestamp normalization helper for loop/non-loop tracks.
- Line 20: Adds landmark interpolation helper.
- Line 34: Adds frame interpolation helper between neighboring timestamps.
- Line 39: Computes frame timestamp delta.
- Line 47: Computes interpolation progress ratio.
- Line 49: Interpolates each landmark index in the frame.
- Line 60: Starts frame source class with injected track support.
- Line 61: Stores immutable track instance.
- Line 63: Adds constructor with default salsa track injection.
- Line 64: Guards against empty frame timelines.
- Line 68: Copies and sorts frames for deterministic lookup behavior.
- Line 76: Exposes full track metadata for UI/gameplay consumers.
- Line 80: Exposes choreography duration helper.
- Line 84: Adds active-step lookup by timestamp.
- Line 88: Selects the step interval containing normalized timestamp.
- Line 96: Adds reference frame retrieval by timestamp.
- Line 100: Handles single-frame choreography fallback.
- Line 107: Caches first and last frame references.
- Line 110: Handles timestamps before timeline start.
- Line 117: Handles timestamps after timeline end.
- Line 124: Iterates frame pairs to locate interpolation window.
- Line 132: Returns interpolated frame when matching interval is found.
- Line 136: Adds final fallback to last frame.

### File: `frontend/src/features/scoring/tests/referenceChoreographyFrameSource.test.ts`

- Line 3: Imports reference source and loop-duration constant for behavioral tests.
- Line 9: Keeps normalized frame shape test.
- Line 24: Keeps loop consistency test with updated precision tolerance.
- Line 36: Adds test for timestamp-to-step mapping behavior.
- Line 39: Verifies first step lookup in first half of choreography.
- Line 40: Verifies third step lookup in second half of choreography.
- Line 46: Adds interpolation window test between neighboring frames.
- Line 49: Samples lower bound frame.
- Line 50: Samples midpoint frame.
- Line 51: Samples upper bound frame.
- Line 53: Verifies midpoint x coordinate stays within interpolation bounds.
- Line 56: Verifies midpoint x coordinate upper bound.
