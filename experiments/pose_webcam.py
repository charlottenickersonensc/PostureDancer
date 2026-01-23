import time

import cv2
import tensorflow as tf
import tensorflow_hub as hub

MODEL_URL = "https://tfhub.dev/google/movenet/singlepose/lightning/4"
INPUT_SIZE = 192
KEYPOINT_EDGES = [
    (0, 1),
    (0, 2),
    (1, 3),
    (2, 4),
    (0, 5),
    (0, 6),
    (5, 7),
    (7, 9),
    (6, 8),
    (8, 10),
    (5, 6),
    (5, 11),
    (6, 12),
    (11, 12),
    (11, 13),
    (13, 15),
    (12, 14),
    (14, 16),
]
KEYPOINT_NAMES = [
    "nose",
    "left_eye",
    "right_eye",
    "left_ear",
    "right_ear",
    "left_shoulder",
    "right_shoulder",
    "left_elbow",
    "right_elbow",
    "left_wrist",
    "right_wrist",
    "left_hip",
    "right_hip",
    "left_knee",
    "right_knee",
    "left_ankle",
    "right_ankle",
]


class PoseDetector:
    def __init__(self):
        self.model = hub.load(MODEL_URL)
        self.signature = self.model.signatures["serving_default"]

    def detect(self, frame_bgr):
        height, width, _ = frame_bgr.shape
        frame_rgb = cv2.cvtColor(frame_bgr, cv2.COLOR_BGR2RGB)
        resized = cv2.resize(frame_rgb, (INPUT_SIZE, INPUT_SIZE))
        input_tensor = tf.convert_to_tensor(resized, dtype=tf.int32)
        input_tensor = tf.expand_dims(input_tensor, axis=0)
        outputs = self.signature(input_tensor)
        keypoints = outputs["output_0"].numpy()[0, 0, :, :]
        keypoints[:, 0] *= height
        keypoints[:, 1] *= width
        return keypoints


def draw_skeleton(frame, keypoints, threshold=0.3):
    for index, (y, x, score) in enumerate(keypoints):
        if score < threshold:
            continue
        cv2.circle(frame, (int(x), int(y)), 4, (0, 255, 0), -1)
        cv2.putText(
            frame,
            str(index),
            (int(x) + 4, int(y) - 4),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.4,
            (0, 255, 0),
            1,
            cv2.LINE_AA,
        )

    for start, end in KEYPOINT_EDGES:
        y1, x1, score1 = keypoints[start]
        y2, x2, score2 = keypoints[end]
        if score1 < threshold or score2 < threshold:
            continue
        cv2.line(
            frame,
            (int(x1), int(y1)),
            (int(x2), int(y2)),
            (255, 0, 0),
            2,
        )


def print_keypoints(keypoints, threshold=0.3):
    lines = []
    for index, (y, x, score) in enumerate(keypoints):
        if score < threshold:
            continue
        name = KEYPOINT_NAMES[index] if index < len(KEYPOINT_NAMES) else str(index)
        lines.append(f"{name}: x={int(x)} y={int(y)} s={score:.2f}")

    if not lines:
        return

    print(" | ".join(lines))


def run_webcam():
    cap = cv2.VideoCapture(0)
    if not cap.isOpened():
        raise RuntimeError("Could not open webcam.")

    detector = PoseDetector()
    last_time = time.time()
    last_print = 0.0

    while True:
        ret, frame = cap.read()
        if not ret:
            break

        now = time.time()

        keypoints = detector.detect(frame)
        draw_skeleton(frame, keypoints)
        if now - last_print >= 0.5:
            print_keypoints(keypoints)
            last_print = now

    
        fps = 1.0 / max(now - last_time, 1e-6)
        last_time = now
        cv2.putText(
            frame,
            f"FPS: {fps:.1f}",
            (10, 30),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.7,
            (0, 255, 255),
            2,
            cv2.LINE_AA,
        )

        cv2.imshow("Posture Dancer", frame)
        if cv2.waitKey(1) & 0xFF == 27:
            break

    cap.release()
    cv2.destroyAllWindows()


if __name__ == "__main__":
    run_webcam()
