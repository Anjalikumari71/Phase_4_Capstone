# NetPulse Full Stack

NetPulse is a FastAPI network-device API with a React + Vite operations
dashboard. The frontend supports device registration, inventory, deletion,
backend health, and alert history.

## Backend

The backend is in `backend/` and uses in-memory storage, so devices and alerts
are cleared when the API process restarts.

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

## Frontend

In another terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:5173. `VITE_API_BASE_URL` configures the backend URL.
Cross-origin requests from the Vite development origin are enabled in FastAPI.

## Checks

```bash
cd frontend
npm run lint
npm run build
```

## Contract-first workflow

When using Copilot to extend the frontend, attach
`#file:backend/app/models.py` and `#file:backend/app/routes/devices.py`.
Implement API wrappers under `frontend/src/api/` before connecting them to
pages, and keep loading and error states explicit.

## Versioning and Git

`VERSION` and `frontend/package.json` carry the application version. The
verified backend baseline is tagged `v1.0.0-backend`; the integrated app is
tagged `v1.1.0`. The app is stored in the `FastAPI_React/` directory of the
`Anjalikumari71/Phase_4_Capstone` repository. From the repository root, stage
and push changes with:

```bash
git add FastAPI_React
git commit -m "feat: update FastAPI React application"
git push origin main --tags
```

The `origin` remote should point to
`https://github.com/Anjalikumari71/Phase_4_Capstone.git`.
