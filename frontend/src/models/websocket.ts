import type { SpotifyPlayback } from "./spotify/playback";

export interface WSPlaybackMessage {
    type: "playback";
    instance: "live" | "preview";
    state: SpotifyPlayback | null;
}