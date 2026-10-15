import type { SpotifyTrack } from "./spotify/track";
import type { SongHistory, SongMetadata } from "./songMetadata";

/** Spotify Track & Metadata */
export interface Song {
    track: SpotifyTrack;
    metadata: SongMetadata;
    history: SongHistory;
}