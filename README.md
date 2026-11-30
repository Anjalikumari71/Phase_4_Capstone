# NetPulse Full Stack

NetPulse is a FastAPI network-device API with a React + Vite management
interface.

## Backend baseline

The backend is in `backend/` and stores devices in memory for the lifetime of
the process.

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m pytest -q
uvicorn app.main:app --reload
```

The API documentation is available at http://localhost:8000/docs and health
checks at http://localhost:8000/health.

## Versioning

`VERSION` tracks the application version. Git tags mark the verified backend
baseline and later full-stack release.
