import type { SpotifyPlayback } from "@/models/spotify/playback";
import type { SpotifyPlaylist } from "@/models/spotify/playlist";
import type { SpotifyTrack } from "@/models/spotify/track";

const API_URL = "http://localhost:8000/api";

export async function getLibraryPlaylists(): Promise<SpotifyPlaylist[]> {
    const response = await fetch(
        `${API_URL}/library_playlists`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch playlists");
    }

    return await response.json();
}

export async function getPlaylistSongs(id: string): Promise<SpotifyTrack[]> {
    const response = await fetch(
        `${API_URL}/playlist/${id}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch playlist songs");
    }
    
    return await response.json();
}

export interface uriRequest {
    uri: string;
    instance: "live"|"preview";
}

export async function queueSong(request: uriRequest): Promise<boolean> {
    try {
        const response = await fetch(
            `${API_URL}/queue/${request.instance}?uri=${request.uri}`, 
            { method: "POST" }
        );

        return response.ok;
    } catch {
        return false;
    }
}

export async function playSong(request: uriRequest): Promise<boolean> {
    try {
        const response = await fetch(
            `${API_URL}/play/${request.instance}?uri=${request.uri}`, 
            { method: "POST" }
        );

        return response.ok;
    } catch {
        return false;
    }
}

/** Get Spotify Tracks for all songs with Metadata */
export async function getLibrary(): Promise<SpotifyTrack[]> {
    const response = await fetch(
        `${API_URL}/library/`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch library");
    }

    return await response.json();
}

export async function getSearch(query: string): Promise<SpotifyTrack[]> {
    if (!query.trim()) return [];

    const response = await fetch(
        `${API_URL}/search/?query=${query}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch search");
    }
    
    return await response.json();
}

export async function getPlayback(instance: "live" | "preview"): Promise<SpotifyPlayback | null> {
    const response = await fetch(
        `${API_URL}/playback/${instance}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch playback");
    }
    
    return await response.json();
}

export type playbackActionTypes = "play" | "pause" | "next" | "previous"
export interface playbackActionRequest {
    instance: "live" | "preview";
    action: playbackActionTypes;
}

export async function playbackAction({instance, action}: playbackActionRequest) {
    const response = await fetch(
        `${API_URL}/playback/${instance}/${action}`,
        { method: "POST" }
    );

    if (!response.ok) {
        throw new Error("Failed to do action");
    }
}