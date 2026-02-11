# Step 6 - Reference Video Panel for Choreography Practice

## What was implemented

- Added a dedicated reference-video panel so dancers can play the target choreography in the app UI while practicing.
- Updated the app layout to show the reference video and live camera scoring side by side.
- Configured Vite to serve files from the repository `Dances/` directory as frontend public assets.
- Added responsive styling for the new reference-video panel.

## Validation run

- `npm run lint`: passed.
- `npm run test`: passed (`13/13` tests).
- `npm run build`: passed.

## Line-by-line explanation

### File: `frontend/src/features/choreography/ui/ReferenceVideoPane.tsx`

- Line 1: Defines the props contract for the reference video panel.
- Line 2: Adds song title prop for panel metadata.
- Line 3: Adds artist prop for panel metadata.
- Line 4: Adds video source path prop for the video element.
- Line 7: Declares the `ReferenceVideoPane` component.
- Line 13: Renders the panel section container.
- Line 14: Renders panel heading.
- Line 15: Renders song and artist metadata line.
- Line 18: Renders the HTML video element.
- Line 20: Enables playback controls for manual replay/seek.
- Line 21: Enables looped playback for repeated practice.
- Line 22: Enables inline playback behavior on mobile.
- Line 23: Uses metadata preload to avoid unnecessary full buffering.
- Line 24: Binds the provided reference video source path.
- Line 26: Renders usage guidance for the learner.

### File: `frontend/src/app/App.tsx`

- Line 5: Imports the new reference video panel component.
- Line 17: Declares the reference video path (`/Salsa_Step_1.mp4`) served from configured public assets.
- Line 144: Adds a `training-surface-grid` container for practice surfaces.
- Line 145: Renders `ReferenceVideoPane` in the main UI.
- Line 146: Passes selected choreography song title to the video panel.
- Line 147: Passes selected choreography artist to the video panel.
- Line 148: Passes video source path to the video panel.
- Line 150: Keeps the existing camera scoring panel in the same grid.

### File: `frontend/src/app/global.css`

- Line 31: Adds `.reference-video-panel` to shared panel skin styles.
- Line 39: Adds grid layout for reference-video and camera panels.
- Line 42: Uses responsive `auto-fit` columns for desktop/mobile adaptation.
- Line 46: Adds metadata text style for song and artist line.
- Line 53: Adds video player style block.
- Line 55: Forces the player to fill panel width.
- Line 56: Rounds player corners to match app visuals.
- Line 57: Adds border styling consistent with camera feed shell.
- Line 61: Adds caption spacing and readable text size.
- Line 204: Adds `.reference-video-panel` to compact mobile padding rules.

### File: `frontend/vite.config.ts`

- Line 4: Sets `publicDir` to `../Dances` so `Salsa_Step_1.mp4` is served as a frontend public asset.
