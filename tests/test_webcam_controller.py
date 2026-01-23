import io
import unittest
from contextlib import redirect_stdout
from unittest.mock import Mock, patch

import numpy as np

from posture_dancer.controllers import webcam_controller


class TestWebcamController(unittest.TestCase):
    def test_print_keypoints_formats_output(self):
        keypoints = np.zeros((17, 3), dtype=np.float32)
        keypoints[0] = [100.0, 50.0, 0.9]
        keypoints[5] = [200.0, 150.0, 0.8]

        buffer = io.StringIO()
        with redirect_stdout(buffer):
            webcam_controller.print_keypoints(keypoints, threshold=0.3)

        output = buffer.getvalue().strip()
        self.assertIn("nose", output)
        self.assertIn("left_shoulder", output)
        self.assertIn("x=50", output)
        self.assertIn("y=100", output)

    def test_draw_skeleton_calls_cv2_for_visible_keypoints(self):
        frame = np.zeros((480, 640, 3), dtype=np.uint8)
        keypoints = np.zeros((17, 3), dtype=np.float32)
        keypoints[0] = [100.0, 50.0, 0.9]
        keypoints[1] = [120.0, 70.0, 0.9]

        with patch("posture_dancer.controllers.webcam_controller.cv2.circle") as circle_mock, \
            patch("posture_dancer.controllers.webcam_controller.cv2.line") as line_mock:
            webcam_controller.draw_skeleton(frame, keypoints, threshold=0.3)

        self.assertGreaterEqual(circle_mock.call_count, 2)
        self.assertGreaterEqual(line_mock.call_count, 1)

    def test_run_webcam_smoke(self):
        frame = np.zeros((480, 640, 3), dtype=np.uint8)
        keypoints = np.zeros((17, 3), dtype=np.float32)
        keypoints[0] = [100.0, 50.0, 0.9]

        fake_cap = Mock()
        fake_cap.isOpened.return_value = True
        fake_cap.read.side_effect = [(True, frame), (False, None)]

        fake_detector = Mock()
        fake_detector.detect.return_value = keypoints

        with patch("posture_dancer.controllers.webcam_controller.cv2.VideoCapture", return_value=fake_cap), \
            patch("posture_dancer.controllers.webcam_controller.PoseDetectorService", return_value=fake_detector), \
            patch("posture_dancer.controllers.webcam_controller.cv2.imshow"), \
            patch("posture_dancer.controllers.webcam_controller.cv2.waitKey", return_value=27), \
            patch("posture_dancer.controllers.webcam_controller.cv2.destroyAllWindows"), \
            patch("posture_dancer.controllers.webcam_controller.time.time", side_effect=[1.0, 1.1]):
            webcam_controller.run_webcam()

        fake_detector.detect.assert_called_once()
        fake_cap.release.assert_called_once()


if __name__ == "__main__":
    unittest.main()
