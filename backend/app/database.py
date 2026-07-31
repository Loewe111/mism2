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
        json.dump(db.model_dump(), f, indent=4, ensure_ascii=False)