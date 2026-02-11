#!/usr/bin/env python3
"""Validate choreography JSON against shared choreography frame schema."""

from __future__ import annotations

import argparse
import json
from pathlib import Path
from typing import Any

from jsonschema import Draft202012Validator


REPO_ROOT = Path(__file__).resolve().parents[1]
DEFAULT_SCHEMA_PATH = REPO_ROOT / "shared" / "schemas" / "choreography_frame.schema.json"


def parse_arguments() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Validate choreography frame JSON files against schema.",
    )
    parser.add_argument(
        "input_json",
        type=Path,
        help="Path to choreography JSON payload (single frame, frame list, or object with frames[]).",
    )
    parser.add_argument(
        "--schema",
        type=Path,
        default=DEFAULT_SCHEMA_PATH,
        help="Path to choreography frame JSON schema.",
    )
    return parser.parse_args()


def load_json(path: Path) -> Any:
    return json.loads(path.read_text(encoding="utf-8"))


def iter_frames(payload: Any) -> list[dict[str, Any]]:
    if isinstance(payload, list):
        return payload

    if isinstance(payload, dict) and "frames" in payload and isinstance(payload["frames"], list):
        return payload["frames"]

    if isinstance(payload, dict):
        return [payload]

    raise TypeError("Input JSON must be an object, an array of frame objects, or {\"frames\": [...]}.")


def validate_frames(schema: dict[str, Any], frames: list[dict[str, Any]]) -> list[str]:
    validator = Draft202012Validator(schema)
    validation_errors: list[str] = []

    for frame_index, frame in enumerate(frames):
        for validation_error in validator.iter_errors(frame):
            error_path = ".".join(str(segment) for segment in validation_error.path)
            path_suffix = f".{error_path}" if error_path else ""
            validation_errors.append(
                f"frame[{frame_index}]{path_suffix}: {validation_error.message}"
            )

    return validation_errors


def main() -> int:
    arguments = parse_arguments()

    if not arguments.input_json.exists():
        raise FileNotFoundError(f"Input JSON not found: {arguments.input_json}")

    if not arguments.schema.exists():
        raise FileNotFoundError(f"Schema not found: {arguments.schema}")

    payload = load_json(arguments.input_json)
    schema = load_json(arguments.schema)
    frames = iter_frames(payload)

    validation_errors = validate_frames(schema, frames)
    if validation_errors:
        print("Validation failed:")
        for error in validation_errors:
            print(f"- {error}")
        return 1

    print(
        f"Validation passed for {len(frames)} frame(s) using schema {arguments.schema}"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
