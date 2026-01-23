import os
import sys

PROJECT_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)

from posture_dancer.controllers.webcam_controller import run_webcam


if __name__ == "__main__":
    run_webcam()
