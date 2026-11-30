# Project Architecture & Coding Standards

## Stack
- Backend: Python FastAPI located in `/backend` (runs on `http://localhost:8000`).
- Frontend: React + Vite located in `/frontend` (runs on `http://localhost:5173`).
- The backend uses an in-memory repository; device and alert data resets when it restarts.

## Frontend Conventions
- Keep API calls centralized in `frontend/src/api/` and use `import.meta.env.VITE_API_BASE_URL`.
- Match request and response payloads strictly to Pydantic models in `backend/app/models.py` and endpoints in `backend/app/routes/devices.py`.
- Use functional components, React hooks, and explicit loading and error states for API calls.
- Never hardcode `http://localhost:8000` inside UI components.
- Never commit `.env` files; update `.env.example` when adding environment variables.
- Use React Router for navigation and validate user input before sending requests.

## Contract-First Prompting
Attach `#file:backend/app/models.py` and `#file:backend/app/routes/devices.py` when generating API integrations. Keep typed wrappers in `frontend/src/api/`.
