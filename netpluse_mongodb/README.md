# NetPulse

A small modular FastAPI application for in-memory network device management.

## Start

```bash
python -m pip install -r requirements.txt
uvicorn app.main:app --reload
```

Open http://127.0.0.1:8000/docs for Swagger UI.

## MongoDB setup

Copy `.env.example` to `.env` and update the MongoDB settings if needed:

```bash
cp .env.example .env
```

Starting the API initializes the `devices` and `alerts` collections and their
indexes. With the example configuration, verify them in `mongosh`:

```text
mongosh "mongodb://localhost:27017"
use netpulse
show collections
db.devices.getIndexes()
db.alerts.getIndexes()
```

`db.devices.getIndexes()` must contain an entry named `device_id_unique` with
`unique: true`.

Set `REPOSITORY_TYPE=memory` to use the in-memory repository for local
experiments or isolated tests. The default `REPOSITORY_TYPE=mongo` uses
MongoDB through `MongoDeviceRepository`.

## Schema evolution

Devices may include an optional `location` field. Older MongoDB documents that
do not contain `location` deserialize it as `None`; no migration or required
update is needed. New and existing documents continue to use the same
`device_id_unique` index.
