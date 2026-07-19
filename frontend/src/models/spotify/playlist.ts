import type { SpotifyImage } from "./image";
import type { SpotifyUser } from "./user";

export interface SpotifyPlaylist {
    collaborative: boolean;
    description: string | null;
    href: string;
    id: string;
    images: SpotifyImage[];
    name: string;
    owner: SpotifyUser;
    public: boolean;
    snapshot_id: string;
    type: string;
    uri: string;
    items: {
        href: string;
        total: number;
    };
}