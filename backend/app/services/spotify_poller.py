import spotipy
import asyncio, time
from services.websocket_manager import WebSocketManager

MIN_TIMOUT = 1
MAX_TIMEOUT = 10
DEFAULT_TIMEOUT = 20

class SpotifyPoller:
    _task: asyncio.Task | None = None
    _instance: spotipy.Spotify
    _state: dict | None = None
    _timeout: float = DEFAULT_TIMEOUT

    def __init__(self, name: str, instance: spotipy.Spotify, ws_manager: WebSocketManager):
        self._name = name
        self._instance = instance
        self._next_fetch = time.monotonic()
        self._ws_manager = ws_manager

    async def _poll(self):
        while True:
            now = time.monotonic()
            
            if now >= self._next_fetch:
                print("POLLING")
                try:
                    playback = self._instance.current_playback()

                    changed = self._state != playback

                    if changed:
                        await self._ws_manager.broadcast({
                            "type": "playback",
                            "instance": self._name,
                            "state": playback,
                        })

                    if changed and playback is not None and playback.get("item") is not None:
                        self._state = playback
                    elif self._state is not None:
                        self._state['is_playing'] = False

                    if playback and playback.get("item"):
                        remaining = (playback["item"]["duration_ms"] - playback["progress_ms"]) / 1000
                        self._timeout = max(MIN_TIMOUT, min(MAX_TIMEOUT, remaining))
                    else:
                        self._timeout = DEFAULT_TIMEOUT

                except Exception as e:
                    print(f"{e}")

                
                self._next_fetch = time.monotonic() + self._timeout

            await asyncio.sleep(0.5)

    def invalidate(self):
        self._next_fetch = time.monotonic() + 0.5

    def start(self):
        if self._task is None:
            self._task = asyncio.create_task(self._poll())

    async def stop(self):
        if self._task:
            self._task.cancel()

            try:
                await self._task
            except asyncio.CancelledError:
                pass

            self._task = None

    @property
    def current(self):
        return self._state