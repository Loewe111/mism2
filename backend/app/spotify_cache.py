from datetime import datetime, timedelta
from .models import CachedTrack

spotify_cache: dict[str, CachedTrack] = {}

def get_cached(uri: str):
    cached = spotify_cache.get(uri)

    if not cached:
        return None

    if datetime.now() - cached.updated > timedelta(hours=24):
        return None

    return cached.track

def set_cached(uri: str, track: dict):
    spotify_cache[uri] = CachedTrack(track=track, updated=datetime.now())

def chunk_list(items: list, size: int):
    for i in range(0, len(items), size):
        yield items[i:i + size]