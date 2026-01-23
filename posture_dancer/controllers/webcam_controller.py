import time

import cv2

from posture_dancer.domain.constants import KEYPOINT_EDGES, KEYPOINT_NAMES
from posture_dancer.services.pose_service import PoseDetectorService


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

    detector = PoseDetectorService()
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
