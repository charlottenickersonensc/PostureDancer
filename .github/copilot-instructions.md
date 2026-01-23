# Posture Dancer

## How to Build It
let's start with the ML model for pose detection and evaluation. We can use TensorFlow.js with the MoveNet model for real-time pose estimation in the browser. The model will provide us with keypoints representing the user's body joints. We'll need to preprocess these keypoints to compare them with the reference choreography (do not do the reference choreography yet). We'll implement a similarity metric, such as cosine similarity or Euclidean distance, to evaluate how closely the user's pose matches the reference at each frame. my goal for this stage is for you to be able to successfully draw the skeleton on a video feed from the user's webcam using the MoveNet model.

your goal is to help me implement the pose detection system using TensorFlow and MoveNet. python will be the language you must write in. You will provide code snippets, explanations, and best practices to ensure accurate and efficient pose matching in real-time. Please minimize the numer of external dependencies and focus on leveraging TensorFlow.js capabilities. Please also minimize the number of compments you write and focus on creating the most readable code possible.

### Workspace Setup
Please use the preexisting virtual environment. my git repo is here: git@github.com:charlottenickersonensc/PostureDancer.git

2. now that we've established the video feed the workspace and the skeleton, i need a feed of pose keypoints from the MoveNet model. please help me implement the code to extract and display these keypoints on top of the video feed in real-time.

i need to refactor this using best principles (SOLID, separation into layers in a database service repository controller etc). how do you suggest i do that? what design pattern should i implement? we must also make a database compatible with our keypoint data - remember the ultimate purpose is to compare against another table of data (basically will be recording of the coach dancing) to measure accuracy

Workspace
(rerun without)
Collecting workspace information

Use Clean Architecture with Repository + Service + Controller patterns. Keep the TF/MoveNet logic isolated and treat keypoints as a domain entity. Start by extracting the detection logic from PoseDetector into a service layer, and make the webcam loop in pose_webcam.py a thin controller that just orchestrates capture → detect → persist → render.

Suggested pattern

Controller: webcam/UI loop (current run_webcam).
Service: pose detection + comparison orchestration.
Repository: storage abstraction for keypoints.
DB design for keypoints (relational, SQLite-friendly)

sessions(id, type, started_at) where type ∈ {user,coach}
frames(id, session_id, timestamp_ms)
keypoints(frame_id, idx, x, y, score) with (frame_id, idx) unique
This supports efficient frame-by-frame comparison between user and coach sessions.
Why this works

You can align frames by timestamp_ms or nearest neighbor for comparison.
The repository is swappable (SQLite now, Postgres later).
The service layer can implement your similarity metric without touching storage or UI.

what tests could i realistically write at this stage to get the highest coverage possible?