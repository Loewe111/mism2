import json
from pathlib import Path
from . import models

DATABASE_FILE = Path(__file__).resolve().parent / "metadata.json"


def load_database() -> models.MetadataDatabase:
    if not DATABASE_FILE.exists():
        return models.MetadataDatabase()

    with DATABASE_FILE.open("r", encoding="utf-8") as f:
        data = json.load(f)

    return models.MetadataDatabase(**data)


def save_database(db: models.MetadataDatabase):
    with DATABASE_FILE.open("w", encoding="utf-8") as f:
        json_data = db.model_dump_json(indent=4)
        f.write(json_data)