import type { SpotifyArtist } from "./artist";
import type { SpotifyImage } from "./image";

export interface SpotifyAlbum {
    album_type: string;
    total_tracks: number;
    available_markets: string[];
    external_urls: {
        spotify: string;
    };
    href: string;
    id: string;
    images: SpotifyImage[];
    name: string;
    release_date: string;
    release_date_precision: "year" | "month" | "day";
    restrictions?: {
        reason: string;
    };
    type: "album";
    uri: string;
    artists: SpotifyArtist[];
}