from datetime import datetime, timezone
from typing import Protocol

from app.models import AlertResponse


class AlertRepository(Protocol):
    def save_alert(self, alert: AlertResponse) -> AlertResponse:
        """Save an alert through the repository."""


def create_offline_alert(repository: AlertRepository, device_id: str) -> None:
    alert = AlertResponse(
        device_id=device_id,
        message=f"Device {device_id} changed from online to offline.",
        timestamp=datetime.now(timezone.utc),
    )
    repository.save_alert(alert)
