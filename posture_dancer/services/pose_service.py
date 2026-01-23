import cv2
import tensorflow as tf
import tensorflow_hub as hub

from posture_dancer.domain.constants import INPUT_SIZE, MODEL_URL


class PoseDetectorService:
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
