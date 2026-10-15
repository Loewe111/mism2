from datetime import datetime
from pathlib import Path
from fastapi import FastAPI, WebSocket, HTTPException, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
import spotipy
import json, uuid
from contextlib import asynccontextmanager
from . import config, models
from . import database, spotify_cache
from .services.spotify_poller import SpotifyPoller
from .services.websocket_manager import WebSocketManager

@asynccontextmanager
async def lifespan(app: FastAPI):
    for poller in spotify_pollers.values():
        poller.start()

    yield

    for poller in spotify_pollers.values():
        await poller.stop()

app = FastAPI(lifespan=lifespan)
ws_manager = WebSocketManager()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

metadata: models.MetadataDatabase = database.load_database()

def on_play(uri: str):
    if uri not in metadata.history:
        metadata.history[uri] = models.MetadataHistory(lastPlayed=datetime.now())
    else:
        metadata.history[uri].lastPlayed = datetime.now()
    database.save_database(metadata)

spotify_instances: dict[str, spotipy.Spotify] = {}

spotify_live_cache_handler = spotipy.CacheFileHandler(cache_path=Path(__file__).resolve().parent / ".live.cache")
spotify_instances['live'] = spotipy.Spotify(auth_manager=spotipy.SpotifyOAuth(
    client_id=config.CLIENT_ID,
    client_secret=config.CLIENT_SECRET,
    redirect_uri='http://127.0.0.1:8080/callback/',
    scope=config.SPOTIFY_SCOPES,
    cache_handler=spotify_live_cache_handler
))

spotify_live_cache_handler = spotipy.CacheFileHandler(cache_path=Path(__file__).resolve().parent / ".preview.cache")
spotify_instances['preview'] = spotipy.Spotify(auth_manager=spotipy.SpotifyOAuth(
    client_id=config.CLIENT_ID,
    client_secret=config.CLIENT_SECRET,
    redirect_uri='http://127.0.0.1:8080/callback/',
    scope=config.SPOTIFY_SCOPES,
    cache_handler=spotify_live_cache_handler
))

spotify_pollers = {
    name: SpotifyPoller(name, instance, ws_manager)
    for name, instance in spotify_instances.items()
}
spotify_pollers["live"].on_play = on_play

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await ws_manager.connect(websocket)

    try:
        while True:
            # Wait for messages from the client
            # (we'll ignore them for now)
            await websocket.receive_text()

    except WebSocketDisconnect:
        ws_manager.disconnect(websocket)

@app.post("/api/test")
async def api_test():
    await ws_manager.broadcast({
        "type": "test",
        "message": "Hello World"
    })

    return {"ok": True}

@app.get("/api/status")
def api_status():
    return {
        "live": spotify_instances['live'].current_user(),
        "preview": spotify_instances['preview'].current_user(),
    }

@app.get("/api/track/{track_id}")
def api_tracks(track_id: str):
    try:
        results = spotify_instances['live'].track(track_id=track_id)
        return results
    except spotipy.exceptions.SpotifyException as e:
        raise HTTPException(status_code=500, detail=f"Spotify Error: {e.msg}")

    
@app.get("/api/library_playlists")
def api_library_playlists():
    try:
        playlists = []
        results = spotify_instances['live'].current_user_playlists()
        playlists.extend(results['items'])
        while (results['next']):
            results = spotify_instances['live'].current_user_playlists(offset=results['limit'] + results['offset'] + 1)
            playlists.extend(results['items'])

        return playlists
    except spotipy.exceptions.SpotifyException as e:
        raise HTTPException(status_code=500, detail=f"Spotify Error: {e.msg}")

@app.get("/api/playlist/{playlist_id}")
def api_playlist(playlist_id: str):
    try:
        items = []
        results = spotify_instances['live'].playlist_items(playlist_id)
        items.extend(results['items'])
        while (results['next']):
            results = spotify_instances['live'].next(results)
            items.extend(results['items'])

        return [a["item"] for a in items]
    except spotipy.exceptions.SpotifyException as e:
        raise HTTPException(status_code=500, detail=f"Spotify Error: {e.msg}")

# TODO Add other options for play
@app.post("/api/play/{instance}")
def api_play(uri: str, instance: str):
    try:
        if instance in spotify_instances:
            spotify_instances[instance].start_playback(uris=[uri])
        else:
            raise HTTPException(status_code=400, detail=f"Instance invalid")

    except spotipy.exceptions.SpotifyException:
        pass

@app.post("/api/queue/{instance}")
def api_queue(uri: str, instance: str):
    try:
        if instance in spotify_instances:
            spotify_instances[instance].add_to_queue(uri=uri)
        else:
            raise HTTPException(status_code=400, detail=f"Instance invalid")
    except spotipy.exceptions.SpotifyException as e:
        raise HTTPException(status_code=500, detail=f"Spotify Error: {e.msg}")

@app.get("/api/search")
def api_spotify_search(query: str):
    try:
        results = spotify_instances['live'].search(q=query, type="track", limit=10)
        return results['tracks']['items']
    except spotipy.exceptions.SpotifyException as e:
        raise HTTPException(status_code=500, detail=f"Spotify Error: {e.msg}")

@app.get("/api/playback/{instance}")
def api_spotify_playback(instance: str):
    try:
        if instance in spotify_instances:
            return spotify_pollers[instance].current
        else:
            raise HTTPException(status_code=400, detail=f"Instance invalid")
    except spotipy.exceptions.SpotifyException as e:
        raise HTTPException(status_code=500, detail=f"Spotify Error: {e.msg}")

@app.post("/api/playback/{instance}/pause")
def api_spotify_pause(instance: str):
    try:
        if instance in spotify_instances:
            spotify_instances[instance].pause_playback()
            spotify_pollers[instance].invalidate()
        else:
            raise HTTPException(status_code=400, detail=f"Instance invalid")
    except spotipy.exceptions.SpotifyException as e:
        raise HTTPException(status_code=500, detail=f"Spotify Error: {e.msg}")

@app.post("/api/playback/{instance}/play")
def api_spotify_play(instance: str):
    try:
        if instance in spotify_instances:
            spotify_instances[instance].start_playback()
            spotify_pollers[instance].invalidate()
        else:
            raise HTTPException(status_code=400, detail=f"Instance invalid")
    except spotipy.exceptions.SpotifyException as e:
        raise HTTPException(status_code=500, detail=f"Spotify Error: {e.msg}")

@app.post("/api/playback/{instance}/next")
def api_spotify_next(instance: str):
    try:
        if instance in spotify_instances:
            spotify_instances[instance].next_track()
            spotify_pollers[instance].invalidate()
        else:
            raise HTTPException(status_code=400, detail=f"Instance invalid")
    except spotipy.exceptions.SpotifyException as e:
        raise HTTPException(status_code=500, detail=f"Spotify Error: {e.msg}")

@app.post("/api/playback/{instance}/previous")
def api_spotify_previous(instance: str):
    try:
        if instance in spotify_instances:
            spotify_instances[instance].previous_track()
            spotify_pollers[instance].invalidate()
        else:
            raise HTTPException(status_code=400, detail=f"Instance invalid")
    except spotipy.exceptions.SpotifyException as e:
        raise HTTPException(status_code=500, detail=f"Spotify Error: {e.msg}")

# Metadata
@app.get("/api/metadata")
def api_metadata_get():
    return metadata

@app.get("/api/metadata/tags")
def api_metadata_tags_get():
    return list(metadata.tags.values())

@app.post("/api/metadata/tags")
def api_metadata_tag_create(request: models.CreateTagRequest):
    tag = models.MetadataTag(
        id = str(uuid.uuid4()),
        label = request.label
    )
    if (request.color is not None): tag.color = request.color
    if (request.icon is not None): tag.icon = request.icon
    metadata.tags[tag.id] = tag
    database.save_database(metadata)
    return tag

@app.patch("/api/metadata/tags/{tag_id}")
def api_metadata_tag_patch(tag_id: str, request: models.EditTagRequest):
    if tag_id not in metadata.tags:
        raise HTTPException(status_code=404, detail="Tag not found")
    
    if request.label is not None:
        metadata.tags[tag_id].label = request.label

    if request.color is not None:
        metadata.tags[tag_id].color = request.color

    if request.icon is not None:
        metadata.tags[tag_id].icon = request.icon

    database.save_database(metadata)

@app.delete("/api/metadata/tags/{tag_id}")
def api_metadata_tag_delete(tag_id: str):
    if tag_id not in metadata.tags:
        raise HTTPException(status_code=404, detail="Tag not found")

    for song in metadata.songs:
        while tag_id in metadata.songs[song].tagIds:
            metadata.songs[song].tagIds.remove(tag_id)
    
    del metadata.tags[tag_id]

    database.save_database(metadata)

@app.get("/api/metadata/songs")
def api_metadata_songs_get():
    return metadata.songs

@app.post("/api/metadata/songs/{uri}")
@app.put("/api/metadata/songs/{uri}")
@app.patch("/api/metadata/songs/{uri}")
def api_metadata_songs_set(uri: str, request: models.SetSongRequest):
    if not spotify_instances['live']._is_uri(uri):
        raise HTTPException(status_code=400, detail="Invalid URI")

    if uri not in metadata.songs:
        metadata.songs[uri] = models.MetadataRecord()
    
    if request.rating is not None:
        metadata.songs[uri].rating = request.rating

    if request.tagIds is not None:
        for id in request.tagIds:
            if id not in metadata.tags:
                raise HTTPException(status_code=400, detail=f"Tag {id} in tagIds does not exist")
        metadata.songs[uri].tagIds = request.tagIds

    if request.notes is not None:
        metadata.songs[uri].notes = request.notes

    database.save_database(metadata)

@app.delete("/api/metadata/songs/{uri}")
def api_metadata_songs_delete(uri: str):
    if not spotify_instances['live']._is_uri(uri):
        raise HTTPException(status_code=400, detail="Invalid URI")

    if uri in metadata.songs:
        del metadata.songs[uri]

    database.save_database(metadata)

@app.get("/api/metadata/history")
def api_metadata_history_get():
    return metadata.history

@app.delete("/api/metadata/history")
def api_metadata_history_get():
    metadata.history = {}
    database.save_database(metadata)

# Get Spotify Tracks for songs in metadata
@app.get("/api/library/")
def api_library_get():
    result = []
    uncached_tracks = []

    for uri, data in metadata.songs.items():
        cached = spotify_cache.get_cached(uri=uri)
        if cached:
            result.append(cached)

        else:
            uncached_tracks.append(uri)

    if uncached_tracks:
        for chunk in spotify_cache.chunk_list(uncached_tracks, 50):
            tracks = spotify_instances['live'].tracks(
                chunk
            )

            for track in tracks['tracks']:
                uri = track['uri']
                spotify_cache.set_cached(uri=uri, track=track)

                result.append(track)

    return result

# Frontend Serving

FRONTEND_DIST = ( Path(__file__).resolve().parents[2] / "frontend" / "dist")

@app.get("/")
async def frontend():
    return FileResponse(FRONTEND_DIST / "index.html")

app.mount(
    "/",
    StaticFiles(directory=FRONTEND_DIST),
    name="dist",
)