# Step 3 - Tools Pipeline Kickoff (Preprocessing Skeleton + Schema Validator)

## What was implemented

- Added `tools/preprocess_choreography.py` as a CLI-first preprocessing skeleton.
- Added `tools/validate_choreography_json.py` for schema-based choreography frame validation.
- Added `tools/requirements.txt` with `jsonschema` dependency.
- Added `tools/samples/choreography_stub.json` as a valid sample payload.
- Updated `tools/README.md` with setup and usage commands.

## Validation run

- `.venv/bin/python tools/preprocess_choreography.py --generate-stub-data --output-json /tmp/posturedancer_choreo_stub_generated.json`: passed.
- `.venv/bin/python tools/validate_choreography_json.py tools/samples/choreography_stub.json`: passed.
- `.venv/bin/python tools/validate_choreography_json.py /tmp/posturedancer_choreo_stub_generated.json`: passed.

## Line-by-line explanation

### File: `tools/preprocess_choreography.py`

- Line 1: Adds executable shebang for direct CLI execution.
- Line 2: Declares script purpose and current skeleton status.
- Line 9: Enables postponed annotation evaluation for clean type hints.
- Line 11: Imports argparse for CLI parsing.
- Line 12: Imports json for output serialization.
- Line 13: Imports `dataclass` for typed frame containers.
- Line 14: Imports `Path` for filesystem-safe path handling.
- Line 15: Imports `Any` for JSON payload typing.
- Line 18: Declares immutable raw landmark type.
- Line 20: Adds x coordinate field.
- Line 21: Adds y coordinate field.
- Line 22: Adds z coordinate field.
- Line 23: Adds visibility confidence field.
- Line 26: Declares immutable raw frame type.
- Line 28: Adds frame timestamp field.
- Line 29: Adds landmark list field.
- Line 32: Declares CLI argument parsing function.
- Line 33: Creates parser with preprocessing description.
- Line 36: Adds optional `--input-video` argument for future extraction stage.
- Line 42: Adds required `--output-json` argument.
- Line 48: Adds `--target-fps` extraction cadence option.
- Line 54: Adds schema-version marker option.
- Line 60: Adds `--generate-stub-data` flag for deterministic placeholder output.
- Line 68: Adds deterministic stub-frame generator.
- Line 69: Creates baseline 33-landmark pose payload.
- Line 73: Returns two sample frames with timestamps.
- Line 79: Adds extraction stage placeholder function.
- Line 80: Marks `target_fps` currently unused in skeleton.
- Line 81: Guards against missing input path when stub mode is off.
- Line 84: Guards against non-existent input video path.
- Line 87: Raises explicit `NotImplementedError` for pending extraction work.
- Line 93: Adds transformation stage from raw frames to choreography schema shape.
- Line 97: Initializes transformed frame accumulator.
- Line 99: Iterates raw frames for per-frame conversion.
- Line 102: Writes schema-compatible `timestamp_ms`.
- Line 103: Starts schema-compatible `landmarks` array emission.
- Line 105: Writes landmark x value.
- Line 106: Writes landmark y value.
- Line 107: Writes landmark z value.
- Line 108: Writes landmark visibility value.
- Line 112: Writes frame schema version marker.
- Line 119: Adds JSON output writer stage.
- Line 120: Ensures parent directories exist before write.
- Line 121: Writes formatted JSON payload to output file.
- Line 124: Declares CLI entrypoint function.
- Line 125: Parses runtime arguments.
- Line 127: Chooses stub generation vs extraction stage.
- Line 133: Runs transformation stage.
- Line 137: Writes transformed output to disk.
- Line 139: Prints generated frame count and output path.
- Line 142: Returns success exit code.
- Line 145: Wires module execution to CLI entrypoint.

### File: `tools/validate_choreography_json.py`

- Line 1: Adds executable shebang for direct CLI execution.
- Line 2: Declares validator script purpose.
- Line 4: Enables postponed annotation evaluation.
- Line 6: Imports argparse for CLI parsing.
- Line 7: Imports json for payload and schema loading.
- Line 8: Imports `Path` for filesystem-safe path handling.
- Line 9: Imports `Any` for generic JSON typing.
- Line 11: Imports Draft 2020-12 validator implementation.
- Line 14: Resolves repository root relative to script path.
- Line 15: Sets default schema path to shared choreography schema.
- Line 18: Declares CLI parser function.
- Line 22: Adds required input JSON argument.
- Line 27: Adds optional schema override argument.
- Line 36: Adds shared JSON loader utility.
- Line 40: Adds normalizer for supported frame payload shapes.
- Line 41: Accepts top-level frame arrays.
- Line 44: Accepts object payloads with `frames` array.
- Line 47: Accepts single-frame object payloads.
- Line 50: Raises explicit type error for unsupported payload shapes.
- Line 53: Adds schema validation loop for frame lists.
- Line 54: Creates Draft 2020-12 validator instance.
- Line 55: Initializes error accumulator.
- Line 57: Iterates frames with index context.
- Line 58: Iterates per-frame schema validation errors.
- Line 59: Resolves structured error path segments.
- Line 60: Formats path suffix for readable error output.
- Line 61: Adds contextualized error string to output list.
- Line 68: Declares CLI entrypoint function.
- Line 69: Parses runtime arguments.
- Line 71: Guards against missing input JSON file.
- Line 74: Guards against missing schema file.
- Line 77: Loads input payload.
- Line 78: Loads schema payload.
- Line 79: Normalizes payload into frame list.
- Line 81: Executes validation and collects errors.
- Line 82: Branches into failure reporting path when errors exist.
- Line 83: Prints validation failure header.
- Line 84: Prints each collected validation error.
- Line 86: Returns non-zero exit code on validation failure.
- Line 88: Prints success summary with frame count and schema path.
- Line 91: Returns success exit code.
- Line 94: Wires module execution to CLI entrypoint.

### File: `tools/requirements.txt`

- Line 1: Pins `jsonschema` version used by choreography validator.

### File: `tools/samples/choreography_stub.json`

- Line 1: Declares top-level frame array payload.
- Line 3: Sets sample frame timestamp.
- Line 4: Starts sample landmark list.
- Line 5: Adds first schema-aligned landmark object.
- Line 16: Adds left shoulder landmark.
- Line 17: Adds right shoulder landmark.
- Line 18: Adds left elbow landmark.
- Line 19: Adds right elbow landmark.
- Line 20: Adds left wrist landmark.
- Line 21: Adds right wrist landmark.
- Line 28: Adds left hip landmark.
- Line 29: Adds right hip landmark.
- Line 32: Adds left ankle landmark.
- Line 33: Adds right ankle landmark.
- Line 39: Sets sample choreography schema version.

### File: `tools/README.md`

- Line 5: Adds scripts section heading.
- Line 7: Documents preprocessing skeleton script role.
- Line 8: Documents schema validator script role.
- Line 10: Adds setup section heading.
- Line 13: Adds dependency install command.
- Line 16: Adds usage section heading.
- Line 18: Adds stub-generation usage label.
- Line 21: Adds stub generation command.
- Line 26: Adds validation usage label.
- Line 29: Adds validation command.
