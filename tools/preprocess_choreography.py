#!/usr/bin/env python3
"""Skeleton choreography preprocessing pipeline.

This script defines the CLI contract and processing stages for converting raw
pose extraction output into choreography frame JSON. Video decoding and
landmark extraction stages are intentionally left as TODO work.
"""

from __future__ import annotations

import argparse
import json
from dataclasses import dataclass
from pathlib import Path
from typing import Any


@dataclass(frozen=True)
class RawPoseLandmark:
    x: float
    y: float
    z: float
    visibility: float


@dataclass(frozen=True)
class RawPoseFrame:
    timestamp_ms: int
    landmarks: list[RawPoseLandmark]


def parse_arguments() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Preprocess choreography pose data into schema-aligned JSON frames.",
    )
    parser.add_argument(
        "--input-video",
        type=Path,
        required=False,
        help="Source dance video path (future extraction stage input).",
    )
    parser.add_argument(
        "--output-json",
        type=Path,
        required=True,
        help="Output choreography frame JSON file path.",
    )
    parser.add_argument(
        "--target-fps",
        type=int,
        default=30,
        help="Target sampling FPS for frame extraction.",
    )
    parser.add_argument(
        "--schema-version",
        type=str,
        default="v1.0",
        help="Choreography schema version marker stored in each frame.",
    )
    parser.add_argument(
        "--generate-stub-data",
        action="store_true",
        help="Emit deterministic placeholder frames until extraction is implemented.",
    )
    return parser.parse_args()


def create_stub_frames() -> list[RawPoseFrame]:
    base_landmarks = [
        RawPoseLandmark(x=0.5, y=0.5, z=0.0, visibility=1.0)
        for _ in range(33)
    ]
    return [
        RawPoseFrame(timestamp_ms=0, landmarks=base_landmarks),
        RawPoseFrame(timestamp_ms=33, landmarks=base_landmarks),
    ]


def extract_raw_pose_frames(input_video_path: Path | None, target_fps: int) -> list[RawPoseFrame]:
    _ = target_fps
    if input_video_path is None:
        raise ValueError("--input-video is required unless --generate-stub-data is provided.")

    if not input_video_path.exists():
        raise FileNotFoundError(f"Input video not found: {input_video_path}")

    raise NotImplementedError(
        "Video decoding + landmark extraction is not implemented yet. "
        "Use --generate-stub-data until Step 3 extraction work is completed."
    )


def transform_raw_frames_to_choreography(
    raw_pose_frames: list[RawPoseFrame],
    schema_version: str,
) -> list[dict[str, Any]]:
    transformed_frames: list[dict[str, Any]] = []

    for frame in raw_pose_frames:
        transformed_frames.append(
            {
                "timestamp_ms": frame.timestamp_ms,
                "landmarks": [
                    {
                        "x": landmark.x,
                        "y": landmark.y,
                        "z": landmark.z,
                        "visibility": landmark.visibility,
                    }
                    for landmark in frame.landmarks
                ],
                "choreo_schema_version": schema_version,
            }
        )

    return transformed_frames


def write_json_output(output_path: Path, payload: list[dict[str, Any]]) -> None:
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(json.dumps(payload, indent=2), encoding="utf-8")


def main() -> int:
    arguments = parse_arguments()

    raw_pose_frames = (
        create_stub_frames()
        if arguments.generate_stub_data
        else extract_raw_pose_frames(arguments.input_video, arguments.target_fps)
    )

    choreography_frames = transform_raw_frames_to_choreography(
        raw_pose_frames,
        schema_version=arguments.schema_version,
    )
    write_json_output(arguments.output_json, choreography_frames)

    print(
        f"Wrote {len(choreography_frames)} choreography frame(s) to {arguments.output_json}"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
