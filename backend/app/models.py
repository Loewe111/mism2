from datetime import datetime
from pydantic import BaseModel, Field

class MetadataTag(BaseModel):
    id: str
    label: str
    color: str = "blue"
    icon: str = "tag"

class MetadataRecord(BaseModel):
    rating: int = 0
    tagIds: list[str] = Field(default_factory=list)
    notes: str = ""

class MetadataHistory(BaseModel):
    lastPlayed: datetime

class MetadataDatabase(BaseModel):
    tags: dict[str, MetadataTag] = Field(default_factory=dict)
    songs: dict[str, MetadataRecord] = Field(default_factory=dict)
    history: dict[str, MetadataHistory] = Field(default_factory=dict)

class CachedTrack(BaseModel):
    track: dict
    updated: datetime

# API Models

class CreateTagRequest(BaseModel):
    label: str
    color: str | None = None
    icon: str | None = None

class EditTagRequest(BaseModel):
    label: str | None = None
    color: str | None = None
    icon: str | None = None

class SetSongRequest(BaseModel):
    rating: int | None = None
    tagIds: list[str] | None = None
    notes: str | None = None