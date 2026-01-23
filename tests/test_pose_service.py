import unittest
from unittest.mock import Mock, patch

import numpy as np
import tensorflow as tf

from posture_dancer.services.pose_service import PoseDetectorService


class TestPoseDetectorService(unittest.TestCase):
    def test_detect_scales_keypoints_to_frame(self):
        fake_output = np.zeros((1, 1, 17, 3), dtype=np.float32)
        fake_output[0, 0, 0] = [0.5, 0.25, 0.9]
        fake_output[0, 0, 1] = [0.1, 0.9, 0.8]

        def fake_signature(_):
            return {"output_0": tf.constant(fake_output)}

        fake_model = Mock()
        fake_model.signatures = {"serving_default": fake_signature}

        with patch("posture_dancer.services.pose_service.hub.load", return_value=fake_model):
            service = PoseDetectorService()
            frame = np.zeros((480, 640, 3), dtype=np.uint8)
            keypoints = service.detect(frame)

        self.assertEqual(keypoints.shape, (17, 3))
        self.assertTrue(np.isclose(keypoints[0, 0], 240.0))
        self.assertTrue(np.isclose(keypoints[0, 1], 160.0))
        self.assertTrue(np.isclose(keypoints[1, 0], 48.0))
        self.assertTrue(np.isclose(keypoints[1, 1], 576.0))


if __name__ == "__main__":
    unittest.main()
