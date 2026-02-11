# Tools

This directory is reserved for preprocessing and validation scripts used in choreography generation.

## Scripts

- `preprocess_choreography.py`: skeleton preprocessing pipeline that defines CLI, frame transform stages, and stub output mode.
- `validate_choreography_json.py`: validates choreography JSON against `shared/schemas/choreography_frame.schema.json`.
- `profile_dance_simulation_dataset.py`: loads the Kaggle dance simulation dataset and outputs summary metrics for scoring calibration.

## Setup

```bash
python3 -m pip install -r tools/requirements.txt
```

## Usage

Generate stub choreography frames:

```bash
python3 tools/preprocess_choreography.py \
  --generate-stub-data \
  --output-json tools/samples/generated_choreography.json
```

Validate choreography JSON:

```bash
python3 tools/validate_choreography_json.py tools/samples/choreography_stub.json
```

Profile the Kaggle dance simulation dataset:

```bash
python3 tools/profile_dance_simulation_dataset.py \
  --dataset-file-path "dance_simulation_system_dataset.csv" \
  --dance-style "Salsa" \
  --output-json tools/samples/dance_simulation_profile.json
```
