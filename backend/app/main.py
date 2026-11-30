from fastapi import FastAPI

from app.routes.devices import router as devices_router


app = FastAPI(title="NetPulse", description="A small in-memory network device API.")
app.include_router(devices_router)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}