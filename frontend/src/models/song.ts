import type { SpotifyTrack } from "./spotify/track";
import type { SongMetadata } from "./songMetadata";

/** Spotify Track & Metadata */
export interface Song {
    track: SpotifyTrack;
    metadata: SongMetadata;
}