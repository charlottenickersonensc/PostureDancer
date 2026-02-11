# Backend

## Run locally

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --app-dir backend
```

## Quality checks

```bash
ruff check backend
black --check backend
pytest backend/tests
```
