import type { SpotifyDevice } from "./device";
import type { SpotifyTrack } from "./track";

export interface SpotifyPlayback {
    device: SpotifyDevice;
    repeat_state: "off" | "track" | "context";
    shuffle_state: boolean;
    context: object;
    timestamp: number;
    progress_ms: number;
    is_playing: boolean;
    item: SpotifyTrack;
}