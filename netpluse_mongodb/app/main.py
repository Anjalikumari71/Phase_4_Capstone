from contextlib import asynccontextmanager

from fastapi import FastAPI

from app.db.collections import ensure_indexes
from app.db.mongo import close_mongo_client, get_database
from app.routes.devices import router as devices_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    ensure_indexes(get_database())
    yield
    close_mongo_client()


app = FastAPI(
    title="NetPulse",
    description="A small in-memory network device API.",
    lifespan=lifespan,
)
app.include_router(devices_router)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
