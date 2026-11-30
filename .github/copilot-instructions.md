# Phase 4 Capstone Repository

The NetPulse FastAPI + React application lives in `FastAPI_React/`.

## NetPulse stack
- Backend: FastAPI in `FastAPI_React/backend/`.
- Frontend: React + Vite in `FastAPI_React/frontend/`.
- API requests must go through `FastAPI_React/frontend/src/api/`.
- Match API payloads to the Pydantic models and routes in `FastAPI_React/backend/app/`.
- Keep explicit loading and error states in UI flows.
- Never commit `.env` files; document frontend settings in `.env.example`.
- The backend uses in-memory storage and loses devices and alerts when restarted.
