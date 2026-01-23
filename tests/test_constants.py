import unittest

from posture_dancer.domain import constants


class TestConstants(unittest.TestCase):
    def test_keypoint_counts(self):
        self.assertEqual(len(constants.KEYPOINT_NAMES), 17)

    def test_keypoint_edges_in_bounds(self):
        max_index = len(constants.KEYPOINT_NAMES) - 1
        for start, end in constants.KEYPOINT_EDGES:
            self.assertGreaterEqual(start, 0)
            self.assertGreaterEqual(end, 0)
            self.assertLessEqual(start, max_index)
            self.assertLessEqual(end, max_index)


if __name__ == "__main__":
    unittest.main()
