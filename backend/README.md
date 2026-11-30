# NetPulse API

FastAPI service for registering, listing, and deleting network devices,
updating device status, and reviewing offline alerts. Data is kept in memory
and resets when the process restarts.

From this directory:

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m pytest -q
uvicorn app.main:app --reload
```

Open http://localhost:8000/docs for Swagger UI. The API allows credentialed
requests from the Vite development origin `http://localhost:5173`.
