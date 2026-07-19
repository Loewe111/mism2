import type { SpotifyTrack } from "./track";
import type { SpotifyUser } from "./user";

export interface SpotifyPlaylistItem {
    added_at: string | null;
    added_by: SpotifyUser | null;
    is_local: false;
    primary_color: string | false;
    item: SpotifyTrack
}