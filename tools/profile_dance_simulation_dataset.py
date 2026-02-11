#!/usr/bin/env python3
"""Profile the dance simulation dataset for scoring calibration decisions."""

from __future__ import annotations

import argparse
import json
from pathlib import Path
from typing import Any


KAGGLE_DATASET_HANDLE = "ziya07/dance-simulation-system-dataset"
REQUIRED_COLUMNS = {
    "User_ID",
    "Dance_Move_ID",
    "Dance_Style",
    "Posture_Alignment",
    "Movement_Phase",
    "Accuracy_Score",
    "Movement_Label",
}


def parse_arguments() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description=(
            "Load and summarize the dance simulation dataset so it can be used "
            "for scoring-threshold calibration."
        ),
    )
    parser.add_argument(
        "--dataset-file-path",
        type=str,
        required=True,
        help="Path argument passed to kagglehub.load_dataset for the file to profile.",
    )
    parser.add_argument(
        "--dance-style",
        type=str,
        required=False,
        help="Optional Dance_Style filter (for example: Salsa).",
    )
    parser.add_argument(
        "--dance-move-id",
        type=str,
        required=False,
        help="Optional Dance_Move_ID filter.",
    )
    parser.add_argument(
        "--output-json",
        type=Path,
        required=False,
        help="Optional output path for the computed profile summary JSON.",
    )
    return parser.parse_args()


def load_dataset_frame(dataset_file_path: str) -> Any:
    try:
        import kagglehub
        from kagglehub import KaggleDatasetAdapter
    except ModuleNotFoundError as module_error:
        raise ModuleNotFoundError(
            "kagglehub is required. Install tools dependencies with "
            "`python3 -m pip install -r tools/requirements.txt`."
        ) from module_error

    return kagglehub.load_dataset(
        KaggleDatasetAdapter.PANDAS,
        KAGGLE_DATASET_HANDLE,
        dataset_file_path,
    )


def ensure_required_columns(dataframe: Any) -> None:
    missing_columns = sorted(REQUIRED_COLUMNS - set(dataframe.columns))
    if missing_columns:
        raise ValueError(f"Dataset is missing required columns: {missing_columns}")


def apply_filters(dataframe: Any, dance_style: str | None, dance_move_id: str | None) -> Any:
    filtered_frame = dataframe
    if dance_style:
        filtered_frame = filtered_frame[filtered_frame["Dance_Style"] == dance_style]
    if dance_move_id:
        filtered_frame = filtered_frame[filtered_frame["Dance_Move_ID"].astype(str) == dance_move_id]
    return filtered_frame


def to_serializable_distribution(series: Any) -> dict[str, int]:
    return {str(label): int(count) for label, count in series.items()}


def to_serializable_score_map(series: Any, limit: int = 10) -> dict[str, float]:
    truncated = series.head(limit)
    return {str(label): round(float(value), 4) for label, value in truncated.items()}


def build_summary(dataframe: Any) -> dict[str, Any]:
    accuracy_series = dataframe["Accuracy_Score"]
    move_accuracy = dataframe.groupby("Dance_Move_ID")["Accuracy_Score"].mean().sort_values(ascending=False)
    style_accuracy = dataframe.groupby("Dance_Style")["Accuracy_Score"].mean().sort_values(ascending=False)

    return {
        "row_count": int(len(dataframe)),
        "unique_users": int(dataframe["User_ID"].nunique()),
        "unique_moves": int(dataframe["Dance_Move_ID"].nunique()),
        "unique_styles": int(dataframe["Dance_Style"].nunique()),
        "movement_phase_distribution": to_serializable_distribution(
            dataframe["Movement_Phase"].value_counts()
        ),
        "posture_alignment_distribution": to_serializable_distribution(
            dataframe["Posture_Alignment"].value_counts()
        ),
        "movement_label_distribution": to_serializable_distribution(
            dataframe["Movement_Label"].value_counts()
        ),
        "accuracy_score": {
            "min": round(float(accuracy_series.min()), 4),
            "max": round(float(accuracy_series.max()), 4),
            "mean": round(float(accuracy_series.mean()), 4),
            "median": round(float(accuracy_series.median()), 4),
            "p10": round(float(accuracy_series.quantile(0.1)), 4),
            "p90": round(float(accuracy_series.quantile(0.9)), 4),
        },
        "top_move_accuracy": to_serializable_score_map(move_accuracy),
        "top_style_accuracy": to_serializable_score_map(style_accuracy),
    }


def write_summary(output_path: Path, summary: dict[str, Any]) -> None:
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(json.dumps(summary, indent=2), encoding="utf-8")


def main() -> int:
    arguments = parse_arguments()
    dataframe = load_dataset_frame(arguments.dataset_file_path)
    ensure_required_columns(dataframe)

    filtered_frame = apply_filters(
        dataframe,
        dance_style=arguments.dance_style,
        dance_move_id=arguments.dance_move_id,
    )
    if filtered_frame.empty:
        raise ValueError("No rows matched the provided filters.")

    summary = build_summary(filtered_frame)
    summary["dataset_handle"] = KAGGLE_DATASET_HANDLE
    summary["dataset_file_path"] = arguments.dataset_file_path
    summary["applied_filters"] = {
        "dance_style": arguments.dance_style,
        "dance_move_id": arguments.dance_move_id,
    }

    print(json.dumps(summary, indent=2))

    if arguments.output_json:
        write_summary(arguments.output_json, summary)
        print(f"Wrote dataset profile to {arguments.output_json}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
