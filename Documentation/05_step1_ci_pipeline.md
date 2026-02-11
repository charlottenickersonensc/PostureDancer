# Step 1 - CI Pipeline

## What was implemented

- Added GitHub Actions workflow at `.github/workflows/ci.yml`.
- Added separate `backend` and `frontend` jobs.
- Configured backend job to run dependency install, lint, format check, and tests.
- Configured frontend job to run dependency install, lint, and build.

## Line-by-line explanation

### File: `.github/workflows/ci.yml`

- Line 1: Sets workflow name shown in GitHub Actions UI.
- Line 2: Adds spacing before trigger configuration.
- Line 3: Starts workflow trigger definitions.
- Line 4: Enables runs on every push event.
- Line 5: Starts push branch filter list.
- Line 6: Matches all branches so every feature branch is validated.
- Line 7: Closes branch filter list.
- Line 8: Enables runs on pull request events.
- Line 9: Adds spacing before jobs section.
- Line 10: Starts jobs map.
- Line 11: Declares backend job identifier.
- Line 12: Uses latest Ubuntu runner image.
- Line 13: Starts default command settings.
- Line 14: Starts run defaults.
- Line 15: Sets backend as working directory for all backend commands.
- Line 16: Closes run defaults.
- Line 17: Starts backend job step list.
- Line 18: Adds checkout step label.
- Line 19: Uses official checkout action.
- Line 20: Adds spacing between steps.
- Line 21: Adds Python setup step label.
- Line 22: Uses official Python setup action.
- Line 23: Starts action input mapping.
- Line 24: Pins Python version to 3.13.
- Line 25: Closes Python setup inputs.
- Line 26: Adds spacing between steps.
- Line 27: Adds backend dependency install step label.
- Line 28: Installs pinned backend requirements.
- Line 29: Adds spacing between steps.
- Line 30: Adds Ruff lint step label.
- Line 31: Runs Ruff lint over backend directory contents.
- Line 32: Adds spacing between steps.
- Line 33: Adds Black format-check step label.
- Line 34: Validates formatting without modifying files.
- Line 35: Adds spacing between steps.
- Line 36: Adds backend test execution step label.
- Line 37: Runs backend tests with pytest.
- Line 38: Adds spacing before frontend job.
- Line 39: Declares frontend job identifier.
- Line 40: Uses latest Ubuntu runner image.
- Line 41: Starts default command settings.
- Line 42: Starts run defaults block.
- Line 43: Sets frontend as working directory for frontend commands.
- Line 44: Closes run defaults block.
- Line 45: Starts frontend job step list.
- Line 46: Adds checkout step label.
- Line 47: Uses official checkout action.
- Line 48: Adds spacing between steps.
- Line 49: Adds Node setup step label.
- Line 50: Uses official Node setup action.
- Line 51: Starts action input mapping.
- Line 52: Pins Node.js version to 22.
- Line 53: Closes Node setup inputs.
- Line 54: Adds spacing between steps.
- Line 55: Adds frontend dependency installation step label.
- Line 56: Installs frontend dependencies.
- Line 57: Adds spacing between steps.
- Line 58: Adds frontend lint step label.
- Line 59: Runs frontend lint script.
- Line 60: Adds spacing between steps.
- Line 61: Adds frontend build step label.
- Line 62: Runs frontend production build.

## Validation notes

- Workflow syntax and structure were added locally; full execution occurs on GitHub Actions.
