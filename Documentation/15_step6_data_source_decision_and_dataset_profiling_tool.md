# Step 6 - Data Source Decision and Dance Simulation Dataset Profiler

## Decision

- Best primary path for teaching choreography to specific songs: **video-derived choreography timelines** (the app now runs from a song-specific choreography track with explicit step cues).
- Best secondary path for improving feedback quality: **Kaggle dance simulation dataset profiling** to tune scoring thresholds and understand style/move distributions.
- Reason: the Kaggle dataset is valuable for calibration labels (`Movement_Label`, `Accuracy_Score`, `Movement_Phase`) but it is not a direct song-timeline choreography source.

## What was implemented

- Added `tools/profile_dance_simulation_dataset.py` to load and summarize the Kaggle dataset.
- Added `kagglehub` and `pandas` to `tools/requirements.txt`.
- Updated `tools/README.md` with profiler usage instructions.

## Validation run

- `python3 tools/profile_dance_simulation_dataset.py --help`: passed.
- `.venv/bin/python tools/validate_choreography_json.py tools/samples/choreography_stub.json`: passed.
- `python3 tools/validate_choreography_json.py tools/samples/choreography_stub.json`: failed (`ModuleNotFoundError: jsonschema`) because the global interpreter does not have tools dependencies installed.

## Line-by-line explanation

### File: `tools/profile_dance_simulation_dataset.py`

- Line 1: Adds executable shebang for CLI usage.
- Line 2: Declares script purpose for dataset profiling.
- Line 4: Enables postponed type annotations.
- Line 6: Imports argparse for CLI contract.
- Line 7: Imports json for profile output serialization.
- Line 8: Imports `Path` for optional JSON output path handling.
- Line 9: Imports `Any` for dataframe typing without hard pandas dependency at import time.
- Line 12: Defines Kaggle dataset handle constant.
- Line 13: Defines required dataset columns for profiling.
- Line 24: Declares argument parsing entrypoint.
- Line 31: Adds required dataset file path argument.
- Line 37: Adds optional dance-style filter.
- Line 43: Adds optional dance-move filter.
- Line 49: Adds optional JSON output path argument.
- Line 58: Adds dataset loader wrapper.
- Line 59: Defers `kagglehub` import to runtime.
- Line 63: Emits actionable dependency-install message if `kagglehub` is missing.
- Line 68: Loads dataframe via `KaggleDatasetAdapter.PANDAS`.
- Line 75: Adds required-column validation helper.
- Line 76: Computes missing required columns.
- Line 78: Raises explicit error when required columns are absent.
- Line 81: Adds style/move filtering helper.
- Line 83: Applies optional style filter.
- Line 85: Applies optional move-id filter.
- Line 90: Converts categorical distributions to JSON-safe dict output.
- Line 94: Converts ranked score series to rounded JSON-safe map.
- Line 99: Builds full profile summary payload.
- Line 101: Aggregates per-move mean accuracy.
- Line 102: Aggregates per-style mean accuracy.
- Line 104: Starts returned summary payload.
- Line 105: Adds total row count.
- Line 106: Adds unique user count.
- Line 107: Adds unique move count.
- Line 108: Adds unique style count.
- Line 109: Adds movement phase distribution.
- Line 112: Adds posture alignment distribution.
- Line 115: Adds movement label distribution.
- Line 118: Adds accuracy score statistics block.
- Line 126: Adds top move accuracy ranking.
- Line 127: Adds top style accuracy ranking.
- Line 131: Adds optional summary file writer helper.
- Line 136: Declares script main entrypoint.
- Line 138: Loads dataset frame from Kaggle source.
- Line 139: Validates required columns.
- Line 141: Applies optional runtime filters.
- Line 146: Guards against empty filtered dataset.
- Line 149: Computes summary payload.
- Line 150: Stamps summary with dataset handle.
- Line 151: Stamps summary with dataset file path.
- Line 152: Stamps summary with applied filters.
- Line 157: Prints profile JSON to stdout.
- Line 159: Writes profile JSON file when output path is provided.
- Line 163: Returns success code.
- Line 166: Wires module execution to CLI entrypoint.

### File: `tools/requirements.txt`

- Line 2: Adds `kagglehub` dependency for Kaggle dataset loading.
- Line 3: Adds `pandas` dependency for dataframe profiling operations.

### File: `tools/README.md`

- Line 9: Documents new dataset-profiling script in scripts list.
- Line 33: Adds dedicated usage section for dataset profiling.
- Line 36: Adds example command for loading and profiling Kaggle dataset file.
- Line 37: Documents dataset file path argument usage.
- Line 38: Documents optional style filter usage.
- Line 39: Documents optional profile JSON output path.
