from typing import Any, Mapping, NotRequired, TypedDict

from pymongo import ASCENDING
from pymongo.database import Database

from app.config import settings
from app.models import (
    AlertResponse,
    DeviceCreate,
    DeviceResponse,
)


class DeviceDocument(TypedDict):
    device_id: str
    name: str
    device_type: str
    ip_address: str
    status: str
    location: NotRequired[str | None]


class AlertDocument(TypedDict):
    device_id: str
    message: str
    timestamp: Any


def serialize_device(device: DeviceCreate | DeviceResponse) -> dict[str, Any]:
    """Convert a Pydantic device model into a MongoDB document."""
    return device.model_dump(mode="python")


def deserialize_device(document: Mapping[str, Any]) -> DeviceResponse:
    """Convert a MongoDB device document into the API response model."""
    data = {key: value for key, value in document.items() if key != "_id"}
    data.setdefault("location", None)
    return DeviceResponse.model_validate(
        data
    )


def serialize_alert(alert: AlertResponse) -> dict[str, Any]:
    """Convert a Pydantic alert model into a MongoDB document."""
    return alert.model_dump(mode="python")


def deserialize_alert(document: Mapping[str, Any]) -> AlertResponse:
    """Convert a MongoDB alert document into the API response model."""
    return AlertResponse.model_validate(
        {
            key: value
            for key, value in document.items()
            if key != "_id"
        }
    )


def ensure_indexes(db: Database) -> None:
    """Create the required collection indexes if they do not already exist."""
    db[settings.devices_collection].create_index(
        [("device_id", ASCENDING)],
        unique=True,
        name="device_id_unique",
    )

    alerts = db[settings.alerts_collection]
    alerts.create_index(
        [("device_id", ASCENDING)],
        name="alert_device_id",
    )
    alerts.create_index(
        [("timestamp", ASCENDING)],
        name="alert_timestamp",
    )
