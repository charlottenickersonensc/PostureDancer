# Step 1 - Baseline Structure and Shared Contracts

## What was implemented

- Created scope-aligned top-level folders: `frontend/`, `backend/`, `tools/`, and `shared/`.
- Added two initial JSON schemas under `shared/schemas/`:
  - `choreography_frame.schema.json`
  - `run_submission.schema.json`
- Added onboarding docs for cross-layer contracts and tools.

## Line-by-line explanation

### File: `shared/schemas/choreography_frame.schema.json`

| Line | Explanation |
| --- | --- |
| 1 | Opens a JSON object for the schema document. |
| 2 | Declares the JSON Schema specification version in use (Draft 2020-12). |
| 3 | Sets a stable identifier for this schema so tooling can reference it. |
| 4 | Names the contract as `ChoreographyFrame`. |
| 5 | States that each frame payload must be a JSON object. |
| 6 | Rejects unknown fields to keep the contract strict and predictable. |
| 7 | Marks `timestamp_ms` and `landmarks` as mandatory fields. |
| 8 | Starts the block defining each property and its constraints. |
| 9 | Starts the timestamp definition. |
| 10 | Requires timestamp to be an integer, avoiding floating-point drift in frame indexes. |
| 11 | Prevents negative timestamps. |
| 12 | Closes timestamp definition. |
| 13 | Starts the landmarks definition. |
| 14 | Requires landmarks to be an array. |
| 15 | Enforces at least 17 joints, matching full-body landmark expectations. |
| 16 | Starts the schema for each landmark entry. |
| 17 | Requires each entry to be an object. |
| 18 | Disallows unknown landmark fields. |
| 19 | Requires four fields per landmark: `x`, `y`, `z`, `visibility`. |
| 20 | Starts landmark property constraints. |
| 21 | Defines normalized x coordinate in range `[0,1]`. |
| 22 | Defines normalized y coordinate in range `[0,1]`. |
| 23 | Defines depth coordinate z as any numeric value. |
| 24 | Defines confidence/visibility in range `[0,1]`. |
| 25 | Closes landmark property constraints. |
| 26 | Closes single-landmark item schema. |
| 27 | Closes landmarks array definition. |
| 28 | Starts optional `joint_vectors` optimized scoring field. |
| 29 | Requires it to be an array when provided. |
| 30 | Starts schema for each vector object. |
| 31 | Requires each vector item to be an object. |
| 32 | Disallows unknown vector fields. |
| 33 | Requires vector name and x/y/z components. |
| 34 | Starts vector property rules. |
| 35 | Requires non-empty vector name. |
| 36 | Defines numeric x component. |
| 37 | Defines numeric y component. |
| 38 | Defines numeric z component. |
| 39 | Closes vector property rules. |
| 40 | Closes vector item schema. |
| 41 | Closes `joint_vectors` definition. |
| 42 | Starts schema version field definition. |
| 43 | Requires schema version to be a string. |
| 44 | Enforces semantic format like `v1.0` for controlled evolution. |
| 45 | Closes version field definition. |
| 46 | Closes properties block. |
| 47 | Closes root schema object. |

### File: `shared/schemas/run_submission.schema.json`

| Line | Explanation |
| --- | --- |
| 1 | Opens the schema object. |
| 2 | Declares JSON Schema Draft 2020-12. |
| 3 | Defines stable schema identifier for run submissions. |
| 4 | Names this contract `RunSubmission`. |
| 5 | Requires payload to be a JSON object. |
| 6 | Rejects unknown fields for stricter server validation. |
| 7 | Starts required fields list. |
| 8 | Requires `song_id`. |
| 9 | Requires `difficulty`. |
| 10 | Requires `score_total`. |
| 11 | Requires `accuracy`. |
| 12 | Requires `max_combo`. |
| 13 | Requires `client_version`. |
| 14 | Ends required fields list. |
| 15 | Starts property definitions. |
| 16 | Starts `song_id` rule. |
| 17 | Enforces string type. |
| 18 | Prevents empty IDs. |
| 19 | Closes `song_id` rule. |
| 20 | Starts `difficulty` rule. |
| 21 | Enforces string type. |
| 22 | Restricts values to known gameplay tiers. |
| 23 | Closes `difficulty` rule. |
| 24 | Starts `score_total` rule. |
| 25 | Enforces integer scoring. |
| 26 | Prevents negative score values. |
| 27 | Closes `score_total` rule. |
| 28 | Starts `accuracy` rule. |
| 29 | Enforces numeric ratio. |
| 30 | Lower bound at 0%. |
| 31 | Upper bound at 100%. |
| 32 | Closes `accuracy` rule. |
| 33 | Starts `max_combo` rule. |
| 34 | Enforces integer combo count. |
| 35 | Prevents negative combo values. |
| 36 | Closes `max_combo` rule. |
| 37 | Starts `client_version` rule. |
| 38 | Enforces string type. |
| 39 | Prevents blank versions for traceability. |
| 40 | Closes `client_version` rule. |
| 41 | Closes property definitions. |
| 42 | Closes schema root. |

### File: `shared/contracts/README.md`

| Line | Explanation |
| --- | --- |
| 1 | Markdown title naming this documentation section. |
| 2 | Blank line for readability. |
| 3 | Explains purpose: contracts used by multiple layers. |
| 4 | Blank line for list separation. |
| 5 | Lists the choreography frame schema and its role. |
| 6 | Lists the run submission schema and its role. |

### File: `tools/README.md`

| Line | Explanation |
| --- | --- |
| 1 | Markdown title for tooling directory. |
| 2 | Blank line for readability. |
| 3 | States this folder stores preprocessing and validation scripts. |

## Why this structure matters

- Shared schemas reduce drift between frontend payloads and backend validation logic.
- Strict schema definitions provide clear errors early in development.
- The dedicated `tools/` folder creates a clean home for Step 3 preprocessing work.
