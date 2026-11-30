import os

from dotenv import load_dotenv


load_dotenv()


class Settings:
    mongodb_uri: str = os.getenv("MONGODB_URI", "mongodb://localhost:27017")
    mongodb_db_name: str = os.getenv("MONGODB_DB_NAME", "netpulse")
    devices_collection: str = os.getenv("DEVICES_COLLECTION", "devices")
    alerts_collection: str = os.getenv("ALERTS_COLLECTION", "alerts")
    repository_type: str = os.getenv("REPOSITORY_TYPE", "mongo").lower()


settings = Settings()
