# NetPulse Frontend

React + TypeScript frontend scaffolded with Vite. Start the FastAPI backend
first, then run:

```bash
npm install
cp .env.example .env
npm run dev
```

Set `VITE_API_BASE_URL` in `.env` to the FastAPI origin. The local default is
`http://localhost:8000`. Run `npm run lint` and `npm run build` to validate
frontend changes.
