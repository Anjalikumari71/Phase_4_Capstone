from pymongo import ReturnDocument
from pymongo.database import Database
from pymongo.errors import DuplicateKeyError

from app.config import settings
from app.db.collections import (
    deserialize_alert,
    deserialize_device,
    serialize_alert,
    serialize_device,
)
from app.db.mongo import get_database
from app.models import AlertResponse, DeviceCreate, DeviceResponse, DeviceStatus
from app.services.device_service import DeviceAlreadyExistsError


class MongoDeviceRepository:
    def __init__(self, db: Database | None = None) -> None:
        self._db = db if db is not None else get_database()
        self._devices = self._db[settings.devices_collection]
        self._alerts = self._db[settings.alerts_collection]

    def add_device(self, device: DeviceCreate) -> DeviceResponse:
        document = serialize_device(device)
        try:
            self._devices.insert_one(document)
        except DuplicateKeyError as exc:
            raise DeviceAlreadyExistsError(device.device_id) from exc

        saved = self._devices.find_one({"device_id": device.device_id})
        if saved is None:
            raise RuntimeError("Inserted device could not be read back")
        return deserialize_device(saved)

    def list_devices(self) -> list[DeviceResponse]:
        return [
            deserialize_device(document)
            for document in self._devices.find({})
        ]

    def get_device(self, device_id: str) -> DeviceResponse | None:
        document = self._devices.find_one({"device_id": device_id})
        return deserialize_device(document) if document is not None else None

    def update_status(
        self, device_id: str, status: DeviceStatus
    ) -> DeviceResponse | None:
        document = self._devices.find_one_and_update(
            {"device_id": device_id},
            {"$set": {"status": status}},
            return_document=ReturnDocument.AFTER,
        )
        return deserialize_device(document) if document is not None else None

    def save_alert(self, alert: AlertResponse) -> AlertResponse:
        document = serialize_alert(alert)
        self._alerts.insert_one(document)
        return alert.model_copy(deep=True)

    def list_alerts(self) -> list[AlertResponse]:
        return [
            deserialize_alert(document)
            for document in self._alerts.find({}).sort("timestamp", 1)
        ]
