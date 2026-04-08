 The app is running locally now.

  Frontend: http://127.0.0.1:5173/
  Backend: http://127.0.0.1:8000/api/v1/health
  API docs: http://127.0.0.1:8000/api/v1/docs

  I fixed the one active backend quality issue in backend/app/api/endpoints/
  leaderboard.py:10, and the current MVP checks now pass:

  - frontend npm test
  - frontend npm run build
  - frontend npm run lint
  - backend .venv/bin/python -m pytest backend/tests
  - backend .venv/bin/python -m ruff check backend
  - backend .venv/bin/python -m black --check backend

  What’s already there:

  - The real MVP is the browser app in frontend/src/app/App.tsx:11: webcam
    preview, reference video, countdown/start/reset flow, live score/combo, and
    step coaching.
  - Pose estimation and scoring are running client-side via MediaPipe in
    frontend/src/features/pose/hooks/useLivePoseEstimation.ts:60 and frontend/
    src/features/pose/services/poseLandmarkerService.ts:12.
  - The choreography is currently one hardcoded salsa routine in frontend/src/
    features/choreography/data/salsaStepOneChoreography.ts:98.
  - The backend is mostly a scaffold with stub/demo endpoints in backend/app/
    api/endpoints/auth.py:8, backend/app/api/endpoints/songs.py:8, backend/app/
    api/endpoints/scores.py:10, and backend/app/api/endpoints/leaderboard.py:10.

  What’s left:

  - Replace backend stubs with real persistence/auth/leaderboard logic.
  - Wire the frontend to the backend for actual song loading, run submission,
    and leaderboard display. Right now the core loop works without API calls.
  - Expand beyond the single hardcoded choreography/video.
  - Add an end-to-end browser test path for camera permission + round flow.
  - Decide whether to keep or retire the older TensorFlow/OpenCV prototype in
    posture_dancer/services/pose_service.py; its root tests/ currently do not
    run in this .venv because those legacy dependencies are not installed.

  To test now, open http://127.0.0.1:5173/, allow camera access, and click Start
  Round. One caveat: the MediaPipe model/WASM is loaded from external URLs at r
  untime, so your browser needs internet access.

  If you want, I can take the next step and wire the frontend to the backend for
  real run submission and leaderboard display.
