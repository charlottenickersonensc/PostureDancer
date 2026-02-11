# Step 1 - Linting and Formatting Tooling

## What was implemented

- Added frontend lint and formatting scripts.
- Added frontend ESLint flat config and Prettier config.
- Added backend Ruff/Black configuration.
- Added a root `.gitignore` to prevent generated files from polluting commits.
- Updated backend README with quality check commands.

## Line-by-line explanation

### File: `frontend/package.json`

- Line 1: Opens JSON object for package metadata.
- Line 2: Declares package name.
- Line 3: Keeps package private.
- Line 4: Stores semantic version.
- Line 5: Uses ES module mode.
- Line 6: Starts scripts map.
- Line 7: Keeps Vite development script.
- Line 8: Keeps build script with type build + Vite build.
- Line 9: Keeps preview script.
- Line 10: Adds frontend lint script using ESLint.
- Line 11: Adds formatter write script using Prettier.
- Line 12: Adds formatter check-only script.
- Line 13: Closes scripts map.
- Line 14: Starts runtime dependencies.
- Line 15: Keeps React runtime dependency.
- Line 16: Keeps React DOM dependency.
- Line 17: Closes runtime dependencies.
- Line 18: Starts development dependencies.
- Line 19: Adds base ESLint rule package.
- Line 20: Keeps React type definitions.
- Line 21: Keeps React DOM type definitions.
- Line 22: Adds ESLint engine.
- Line 23: Adds compatibility layer between ESLint and Prettier.
- Line 24: Adds React hooks lint plugin.
- Line 25: Adds React refresh safety plugin.
- Line 26: Adds standard browser global variables map.
- Line 27: Adds Prettier formatter.
- Line 28: Keeps TypeScript compiler.
- Line 29: Adds TypeScript-aware ESLint package.
- Line 30: Keeps Vite bundler.
- Line 31: Closes dev dependency map.
- Line 32: Closes package manifest object.

### File: `frontend/eslint.config.js`

- Line 1: Imports base JavaScript recommended rules.
- Line 2: Imports browser global symbol definitions.
- Line 3: Imports React hooks lint plugin.
- Line 4: Imports React refresh lint plugin.
- Line 5: Imports TypeScript ESLint config helper.
- Line 6: Adds spacing before export.
- Line 7: Exports combined flat config.
- Line 8: Starts ignore-only config fragment.
- Line 9: Ignores generated build directory.
- Line 10: Closes ignore fragment.
- Line 11: Starts source lint config fragment.
- Line 12: Limits linting to TypeScript source files.
- Line 13: Extends JS and TS recommended rule sets.
- Line 14: Starts language option overrides.
- Line 15: Targets modern ECMAScript parsing.
- Line 16: Injects browser globals to avoid false undefined errors.
- Line 17: Closes language options block.
- Line 18: Starts plugin registration block.
- Line 19: Registers React hooks plugin under rule namespace.
- Line 20: Registers React refresh plugin.
- Line 21: Closes plugins block.
- Line 22: Starts rule overrides block.
- Line 23: Spreads official React hooks recommended rules.
- Line 24: Starts React refresh export safety rule configuration.
- Line 25: Sets rule severity to warning.
- Line 26: Allows constant exports to reduce noise.
- Line 27: Closes rule options array.
- Line 28: Closes rules block.
- Line 29: Closes TypeScript files fragment.
- Line 30: Closes overall config expression.

### File: `frontend/.prettierrc.json`

- Line 1: Opens Prettier configuration object.
- Line 2: Sets double-quote style.
- Line 3: Enables trailing commas where valid.
- Line 4: Sets preferred line width.
- Line 5: Enforces semicolon usage.
- Line 6: Closes configuration object.

### File: `frontend/.prettierignore`

- Line 1: Excludes build output from formatting checks.
- Line 2: Excludes dependency directory from formatting checks.

### File: `backend/pyproject.toml`

- Line 1: Opens Black formatter configuration section.
- Line 2: Sets maximum line length to 100 for backend.
- Line 3: Targets Python 3.13 syntax in formatter behavior.
- Line 4: Adds blank line between tool sections.
- Line 5: Opens Ruff global configuration section.
- Line 6: Sets Ruff line length to match Black.
- Line 7: Targets Python 3.13 in Ruff parsing rules.
- Line 8: Adds spacing before lint-specific options.
- Line 9: Opens Ruff lint rules section.
- Line 10: Selects core rule families for correctness/style/modernization.
- Line 11: Leaves ignore list empty so selected rules stay active.
- Line 12: Adds spacing before Ruff formatter options.
- Line 13: Opens Ruff formatter section.
- Line 14: Sets double-quote output style.
- Line 15: Sets space-based indentation style.

### File: `backend/README.md`

- Line 1: Keeps backend heading.
- Line 2: Keeps markdown spacing.
- Line 3: Keeps local run section heading.
- Line 4: Keeps spacing before command block.
- Line 5: Opens bash command block.
- Line 6: Keeps virtual environment creation command.
- Line 7: Keeps virtual environment activation command.
- Line 8: Keeps dependency installation command.
- Line 9: Keeps backend startup command.
- Line 10: Closes run command block.
- Line 11: Adds spacing before new section.
- Line 12: Adds new section heading for quality checks.
- Line 13: Adds spacing before command block.
- Line 14: Opens bash command block.
- Line 15: Adds Ruff lint command.
- Line 16: Adds Black formatting check command.
- Line 17: Adds pytest test command.
- Line 18: Closes quality command block.

### File: `.gitignore`

- Line 1: Adds section label for Python ignores.
- Line 2: Ignores Python bytecode cache directories.
- Line 3: Ignores compiled Python bytecode files.
- Line 4: Ignores pytest cache directory.
- Line 5: Ignores local virtual environment directories.
- Line 6: Adds spacing before next section.
- Line 7: Adds section label for JavaScript ignores.
- Line 8: Ignores dependency directories.
- Line 9: Ignores built frontend output.
- Line 10: Adds spacing before final section.
- Line 11: Adds section label for OS/tooling files.
- Line 12: Ignores macOS Finder metadata files.

## Validation notes

- Configuration files were added without running external package installation.
- Full lint/format execution will be enabled once dependencies are installed.
