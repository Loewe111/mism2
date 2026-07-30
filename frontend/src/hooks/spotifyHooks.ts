import { getLibrary, getLibraryPlaylists, getPlayback, getPlaylistSongs, getSearch } from "@/api/spotify";
import { useQuery } from "@tanstack/react-query";

/** Get all saved playlists from Spotify */
export function useLibraryPlaylists() {
    return useQuery({
        queryKey: ["spotify", "playlists"], 
        queryFn: getLibraryPlaylists, 
        staleTime: 60 * 60 * 1000
    })
}

/** Get content of playlist (Tracks) */
export function usePlaylist(playlistId: string | null) {
    return useQuery({
        queryKey: ["spotify", "playlistSongs", playlistId],
        queryFn: () => getPlaylistSongs(playlistId!),
        enabled: playlistId !== null,
        staleTime: 60 * 60 * 1000
    });
}

/** Get Spotify Tracks for all songs with Metadata */
export function useLibrary() {
    return useQuery({
        queryKey: ["metadata", "songs", "library"], 
        queryFn: getLibrary, 
        staleTime: 60 * 60 * 1000
    })
}

export function useSearch(query: string | null) {
    return useQuery({
        queryKey: ["spotify", "search", query], 
        queryFn: () => getSearch(query!), 
        staleTime: 60 * 60 * 1000,
        enabled: query !== null,
    })
}

export function usePlayback(instance: "live" | "preview") {
    return useQuery({
        queryKey: ["spotify", "playback", instance], 
        queryFn: () => getPlayback(instance!), 
        staleTime: 10 * 1000,
        refetchInterval: 1000
    })
}