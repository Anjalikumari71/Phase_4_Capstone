# NetPulse

A small modular FastAPI application for registering network devices and recording an alert when a device changes from online to offline. Storage is in memory and resets when the process restarts.

## Run

Create and activate a virtual environment, then install dependencies:

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
```

Start the API from the project root:

```bash
uvicorn app.main:app --reload
```

Open http://127.0.0.1:8000/docs for Swagger UI. Run tests with `python -m pytest -q`.

## Architecture

- Routes translate HTTP requests and service errors into API responses.
- The service enforces registration and status-transition rules.
- The repository owns in-memory device and alert storage.
- The event function creates and saves an offline alert through the repository.

The route, service, repository, and event modules run together as one deployable modular monolith. A future repository implementation could replace the in-memory implementation while keeping the service rules intact.