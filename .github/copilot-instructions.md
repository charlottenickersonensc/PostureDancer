# Posture Dancer

## How to Build It
let's start with the ML model for pose detection and evaluation. We can use TensorFlow.js with the MoveNet model for real-time pose estimation in the browser. The model will provide us with keypoints representing the user's body joints. We'll need to preprocess these keypoints to compare them with the reference choreography (do not do the reference choreography yet). We'll implement a similarity metric, such as cosine similarity or Euclidean distance, to evaluate how closely the user's pose matches the reference at each frame. my goal for this stage is for you to be able to successfully draw the skeleton on a video feed from the user's webcam using the MoveNet model.

your goal is to help me implement the pose detection system using TensorFlow and MoveNet. python will be the language you must write in. You will provide code snippets, explanations, and best practices to ensure accurate and efficient pose matching in real-time. Please minimize the numer of external dependencies and focus on leveraging TensorFlow.js capabilities. Please also minimize the number of compments you write and focus on creating the most readable code possible.

### Workspace Setup
Please use the preexisting virtual environment. my git repo is here: git@github.com:charlottenickersonensc/PostureDancer.git