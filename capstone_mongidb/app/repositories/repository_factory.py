from app.config import settings
from app.db.mongo import get_database
from app.repositories.device_repository import InMemoryDeviceRepository
from app.repositories.mongo_device_repository import MongoDeviceRepository


def create_repository() -> InMemoryDeviceRepository | MongoDeviceRepository:
    if settings.repository_type == "memory" or settings.repository_type == "inmemory":
        return InMemoryDeviceRepository()
    if settings.repository_type == "mongo":
        return MongoDeviceRepository(get_database())
    raise ValueError(
        "REPOSITORY_TYPE must be 'mongo' or 'memory'"
    )
