import spotipy
import asyncio

MIN_TIMOUT = 1
MAX_TIMEOUT = 10
DEFAULT_TIMEOUT = 20

class SpotifyPoller:
    _task: asyncio.Task | None = None
    _instance: spotipy.Spotify
    _state: dict = {}
    _timeout: float = DEFAULT_TIMEOUT

    def __init__(self, instance: spotipy.Spotify):
        self._instance = instance

    async def _poll(self):
        while True:
            try:
                playback = self._instance.current_playback()

                # old_uri = self._state["item"]["uri"] if self._state and self._state.get("item") else None
                # new_uri = playback["item"]["uri"] if playback and playback.get("item") else None

                # if old_uri != new_uri:
                #     self._state = playback

                self._state = playback

                if playback and playback.get("item"):
                    remaining = (playback["item"]["duration_ms"] - playback["progress_ms"]) / 1000

                    self._timeout = max(MIN_TIMOUT, min(MAX_TIMEOUT, remaining))
                else:
                    self._timeout = DEFAULT_TIMEOUT

            except Exception as e:
                print(f"{e}")

            await asyncio.sleep(self._timeout)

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