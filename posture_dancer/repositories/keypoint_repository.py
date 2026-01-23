from typing import Protocol


class KeypointRepository(Protocol):
    def save_frame(self, session_id, timestamp_ms, keypoints):
        raise NotImplementedError
