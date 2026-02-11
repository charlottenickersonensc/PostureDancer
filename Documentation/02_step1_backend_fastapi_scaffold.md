# Step 1 - Backend FastAPI Scaffold

## What was implemented

- Created a new `backend/` application that matches the scoped architecture.
- Added modular API routers for `auth`, `songs`, `runs`, `leaderboard`, and `health`.
- Added Pydantic request/response schemas for clean API contracts.
- Added environment configuration support with `pydantic-settings`.
- Added pytest route tests and backend dependency list.

## Line-by-line explanation

### File: `backend/.env.example`

- Line 1: Declares default backend display name for local development.
- Line 2: Declares initial API semantic version.
- Line 3: Declares API base prefix used by routes and docs.
- Line 4: Declares placeholder JWT secret to be replaced in real environments.
- Line 5: Declares default token lifetime in minutes.
- Line 6: Declares default PostgreSQL connection string template.

### File: `backend/README.md`

- Line 1: Adds a title for backend setup instructions.
- Line 2: Adds a blank line to separate markdown sections.
- Line 3: Adds a section header describing local run flow.
- Line 4: Adds spacing before code block.
- Line 5: Opens a bash-formatted command block.
- Line 6: Creates a local virtual environment.
- Line 7: Activates the virtual environment.
- Line 8: Installs backend dependencies.
- Line 9: Starts FastAPI with hot reload and explicit app directory.
- Line 10: Closes the command block.

### File: `backend/app/__init__.py`

- This file is intentionally empty so `app` is recognized as a Python package.

### File: `backend/app/api/endpoints/__init__.py`

- This file is intentionally empty so `endpoints` is recognized as a Python package.

### File: `backend/app/main.py`

- Line 1: Imports FastAPI application class.
- Line 2: Adds spacing between imports.
- Line 3: Imports the composed API router.
- Line 4: Imports runtime settings object.
- Line 5: Adds spacing before function definition.
- Line 6: Adds spacing for readability.
- Line 7: Declares app factory function returning a `FastAPI` instance.
- Line 8: Instantiates the FastAPI application with explicit metadata.
- Line 9: Sets API title from environment-backed settings.
- Line 10: Sets API version from settings.
- Line 11: Places OpenAPI JSON endpoint under versioned prefix.
- Line 12: Places interactive docs under versioned prefix.
- Line 13: Closes FastAPI constructor call.
- Line 14: Attaches all API routes under configured prefix.
- Line 15: Returns fully configured application instance.
- Line 16: Adds spacing before module-level app object.
- Line 17: Adds spacing for readability.
- Line 18: Creates ASGI app instance used by Uvicorn.

### File: `backend/app/core/config.py`

- Line 1: Imports settings base class and config helper.
- Line 2: Adds spacing before class definition.
- Line 3: Adds spacing for readability.
- Line 4: Declares typed settings model for environment configuration.
- Line 5: Defines default project name.
- Line 6: Defines default API version.
- Line 7: Defines default URL prefix.
- Line 8: Defines default JWT secret placeholder.
- Line 9: Defines default access token expiration.
- Line 10: Defines default database DSN.
- Line 11: Adds spacing before model config.
- Line 12: Configures `.env` loading behavior and ignores unknown env fields.
- Line 13: Adds spacing before singleton settings instance.
- Line 14: Adds spacing for readability.
- Line 15: Instantiates settings so app code can import one shared config object.

### File: `backend/app/api/router.py`

- Line 1: Imports API router class.
- Line 2: Adds spacing between imports.
- Line 3: Imports endpoint modules grouped by feature.
- Line 4: Adds spacing before router creation.
- Line 5: Creates root API router.
- Line 6: Registers health routes without extra prefix.
- Line 7: Registers authentication routes under `/auth`.
- Line 8: Registers song routes under `/songs`.
- Line 9: Registers run submission routes under `/runs`.
- Line 10: Registers leaderboard routes under `/leaderboard`.

### File: `backend/app/api/endpoints/auth.py`

- Line 1: Imports API router class.
- Line 2: Adds spacing between imports.
- Line 3: Imports auth request and response schemas.
- Line 4: Adds spacing before router declaration.
- Line 5: Creates feature router for auth endpoints.
- Line 6: Adds spacing before first route.
- Line 7: Adds spacing for readability.
- Line 8: Declares register endpoint and response model.
- Line 9: Defines register handler with typed request payload.
- Line 10: Returns placeholder token response based on email.
- Line 11: Adds spacing between route handlers.
- Line 12: Adds spacing for readability.
- Line 13: Declares login endpoint and response model.
- Line 14: Defines login handler with typed payload.
- Line 15: Returns placeholder login token response.
- Line 16: Adds spacing between route handlers.
- Line 17: Adds spacing for readability.
- Line 18: Declares current-user endpoint.
- Line 19: Defines `me` handler returning a typed dictionary.
- Line 20: Returns a placeholder demo identity.

### File: `backend/app/api/endpoints/health.py`

- Line 1: Imports API router class.
- Line 2: Adds spacing before router declaration.
- Line 3: Creates router for health endpoints.
- Line 4: Adds spacing before route definition.
- Line 5: Adds spacing for readability.
- Line 6: Declares health check route.
- Line 7: Defines handler returning typed dictionary.
- Line 8: Returns stable health response body.

### File: `backend/app/api/endpoints/leaderboard.py`

- Line 1: Imports `Literal` for strict period values.
- Line 2: Adds spacing between import groups.
- Line 3: Imports router and query parameter helper.
- Line 4: Adds spacing between imports.
- Line 5: Imports leaderboard response schema.
- Line 6: Adds spacing before router declaration.
- Line 7: Creates leaderboard feature router.
- Line 8: Adds spacing before route.
- Line 9: Adds spacing for readability.
- Line 10: Declares leaderboard endpoint with typed list response.
- Line 11: Defines handler with validated `period` query param (`all` or `weekly`).
- Line 12: Marks currently unused argument explicitly.
- Line 13: Returns list literal containing one seeded row.
- Line 14: Creates the seeded leaderboard entry.
- Line 15: Closes returned list.

### File: `backend/app/api/endpoints/scores.py`

- Line 1: Imports UUID generator for demo run IDs.
- Line 2: Adds spacing between imports.
- Line 3: Imports router class.
- Line 4: Adds spacing between imports.
- Line 5: Imports run submission request/response schemas.
- Line 6: Adds spacing before router declaration.
- Line 7: Creates router for run submissions.
- Line 8: Adds spacing before route definition.
- Line 9: Adds spacing for readability.
- Line 10: Declares POST endpoint for creating a run.
- Line 11: Defines handler with typed request payload.
- Line 12: Marks unused payload variable while preserving contract.
- Line 13: Returns accepted response with generated run ID.

### File: `backend/app/api/endpoints/songs.py`

- Line 1: Imports router class.
- Line 2: Adds spacing between imports.
- Line 3: Imports song response schema.
- Line 4: Adds spacing before router declaration.
- Line 5: Creates songs feature router.
- Line 6: Adds spacing before route definition.
- Line 7: Adds spacing for readability.
- Line 8: Declares list songs endpoint.
- Line 9: Defines handler returning typed song list.
- Line 10: Starts static song list return value.
- Line 11: Constructs first `SongSummary` object.
- Line 12: Sets stable song identifier.
- Line 13: Sets display title.
- Line 14: Sets artist name.
- Line 15: Sets duration in milliseconds.
- Line 16: Closes `SongSummary` construction.
- Line 17: Closes list return value.

### File: `backend/app/schemas/auth.py`

- Line 1: Imports base Pydantic model and strict email type.
- Line 2: Adds spacing before first schema.
- Line 3: Adds spacing for readability.
- Line 4: Declares register request schema.
- Line 5: Requires valid email address.
- Line 6: Requires password string.
- Line 7: Adds spacing between schema classes.
- Line 8: Adds spacing for readability.
- Line 9: Declares login request schema.
- Line 10: Requires valid email address.
- Line 11: Requires password string.
- Line 12: Adds spacing between schema classes.
- Line 13: Adds spacing for readability.
- Line 14: Declares token response schema.
- Line 15: Includes access token string.
- Line 16: Defaults token type to `bearer`.

### File: `backend/app/schemas/leaderboard.py`

- Line 1: Imports Pydantic base model and field constraints.
- Line 2: Adds spacing before schema class.
- Line 3: Adds spacing for readability.
- Line 4: Declares leaderboard entry schema.
- Line 5: Constrains rank to minimum 1.
- Line 6: Requires username.
- Line 7: Constrains score to non-negative integers.
- Line 8: Constrains accuracy ratio to `[0,1]`.
- Line 9: Constrains max combo to non-negative integers.

### File: `backend/app/schemas/run.py`

- Line 1: Imports `Literal` to constrain difficulty/status values.
- Line 2: Adds spacing between import groups.
- Line 3: Imports Pydantic model and field validators.
- Line 4: Adds spacing before schema classes.
- Line 5: Adds spacing for readability.
- Line 6: Declares request schema for posting a run.
- Line 7: Requires non-empty `song_id`.
- Line 8: Restricts `difficulty` to supported values.
- Line 9: Constrains total score to non-negative integer.
- Line 10: Constrains accuracy between 0 and 1.
- Line 11: Constrains combo to non-negative integer.
- Line 12: Requires non-empty client version.
- Line 13: Adds spacing before response schema.
- Line 14: Adds spacing for readability.
- Line 15: Declares response schema for accepted run.
- Line 16: Requires generated run ID.
- Line 17: Restricts status literal to `accepted`.

### File: `backend/app/schemas/song.py`

- Line 1: Imports Pydantic base model.
- Line 2: Adds spacing before schema class.
- Line 3: Adds spacing for readability.
- Line 4: Declares song summary schema.
- Line 5: Requires song identifier.
- Line 6: Requires song title.
- Line 7: Requires artist display string.
- Line 8: Requires duration in milliseconds.

### File: `backend/pytest.ini`

- Line 1: Opens pytest configuration section.
- Line 2: Adds backend folder to Python import path for tests.
- Line 3: Restricts automatic test discovery to `tests/`.

### File: `backend/requirements.txt`

- Line 1: Pins FastAPI web framework version.
- Line 2: Pins Uvicorn ASGI server with standard extras.
- Line 3: Pins Pydantic settings loader.
- Line 4: Pins email validation dependency used by `EmailStr`.
- Line 5: Pins pytest test runner.
- Line 6: Pins HTTPX used by FastAPI test client stack.
- Line 7: Pins Ruff lint tool.
- Line 8: Pins Black formatter.

### File: `backend/tests/test_api_routes.py`

- Line 1: Imports FastAPI test client.
- Line 2: Adds spacing between imports.
- Line 3: Imports app object under test.
- Line 4: Adds spacing before client setup.
- Line 5: Creates reusable in-memory HTTP client.
- Line 6: Adds spacing before first test.
- Line 7: Adds spacing for readability.
- Line 8: Declares health endpoint test.
- Line 9: Sends GET request to health route.
- Line 10: Asserts HTTP success status.
- Line 11: Asserts expected response body.
- Line 12: Adds spacing between tests.
- Line 13: Adds spacing for readability.
- Line 14: Declares register route test.
- Line 15: Sends POST request to register route.
- Line 16: Provides endpoint path.
- Line 17: Sends request JSON payload.
- Line 18: Closes request call.
- Line 19: Asserts HTTP success status.
- Line 20: Stores response JSON for repeated assertions.
- Line 21: Verifies token type contract.
- Line 22: Verifies access token prefix behavior.
- Line 23: Adds spacing between tests.
- Line 24: Adds spacing for readability.
- Line 25: Declares song list route test.
- Line 26: Sends GET request to songs route.
- Line 27: Asserts HTTP success status.
- Line 28: Stores parsed song list.
- Line 29: Verifies non-empty seeded catalog.
- Line 30: Verifies first song identifier.
- Line 31: Adds spacing between tests.
- Line 32: Adds spacing for readability.
- Line 33: Declares run submission route test.
- Line 34: Sends POST request to runs route.
- Line 35: Provides endpoint path.
- Line 36: Starts JSON payload object.
- Line 37: Sends song ID value.
- Line 38: Sends difficulty value.
- Line 39: Sends score value.
- Line 40: Sends accuracy value.
- Line 41: Sends max combo value.
- Line 42: Sends client version value.
- Line 43: Closes payload object.
- Line 44: Closes request call.
- Line 45: Asserts HTTP success status.
- Line 46: Stores parsed response body.
- Line 47: Verifies accepted status.
- Line 48: Verifies run ID is returned as a string.
- Line 49: Adds spacing between tests.
- Line 50: Adds spacing for readability.
- Line 51: Declares leaderboard query parameter test.
- Line 52: Sends GET with `period=weekly` query param.
- Line 53: Asserts HTTP success status.
- Line 54: Stores parsed leaderboard rows.
- Line 55: Verifies seeded rank ordering.

## Validation notes

- `python3 -m compileall backend` passed, confirming syntax validity.
- `python3 -m pytest backend/tests -q` could not run in this environment because `pytest` is not installed yet.
