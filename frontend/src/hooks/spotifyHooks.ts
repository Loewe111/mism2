import { getLibraryPlaylists, getPlaylistSongs } from "@/api/spotify";
import { useQuery } from "@tanstack/react-query";

/** Get all saved playlists from Spotify */
export function useLibraryPlaylists() {
    return useQuery({
        queryKey: ["playlists"], 
        queryFn: getLibraryPlaylists, 
        staleTime: 60 * 60 * 1000
    })
}

/** Get content of playlist (Tracks) */
export function usePlaylist(playlistId: string | null) {
    return useQuery({
        queryKey: ["playlistSongs", playlistId],
        queryFn: () => getPlaylistSongs(playlistId!),
        enabled: playlistId !== null,
    });
}