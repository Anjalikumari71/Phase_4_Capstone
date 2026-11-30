from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.devices import router as devices_router


app = FastAPI(title="NetPulse", description="A small in-memory network device API.")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(devices_router)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}