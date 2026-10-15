import type { SongMetadataRecord } from "@/models/metadata/Database";
import type { TagColor, TagData, TagIcon } from "@/models/metadata/Tag";
import type { SongHistory } from "@/models/songMetadata";

const API = "/api";

export async function getTags(): Promise<TagData[]> {
    const response = await fetch(`${API}/metadata/tags`);

    if (!response.ok)
        throw new Error("Failed to fetch tags");

    return response.json();
}

export async function createTag(request: {
    label: string;
    color?: TagColor;
    icon?: TagIcon;
}): Promise<TagData> {

    const response = await fetch(
        `${API}/metadata/tags`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(request),
        }
    );

    if (!response.ok)
        throw new Error("Failed");

    return response.json();
}

export async function updateTag({id, ...changes}: {
    id: string;
    label?: string;
    color?: TagColor;
    icon?: TagIcon;
}): Promise<TagData> {

    const response = await fetch(
        `${API}/metadata/tags/${id}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(changes),
        }
    );

    if (!response.ok)
        throw new Error("Failed");

    return response.json();
}

export async function deleteTag(id: string) {
    const response = await fetch(
        `${API}/metadata/tags/${id}`,
        { method: "DELETE" }
    );

    if (!response.ok)
        throw new Error("Failed");
}

export async function getSongs(): Promise<Record<string, SongMetadataRecord>> {
    const response = await fetch(`${API}/metadata/songs`);

    if (!response.ok)
        throw new Error("Failed to fetch songs");

    return response.json();
}

export async function setSong({uri, data}: { uri: string, data: SongMetadataRecord }): Promise<TagData> {
    const response = await fetch(
        `${API}/metadata/songs/${uri}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        }
    );

    if (!response.ok)
        throw new Error("Failed");

    return response.json();
}

export async function updateSong({uri, updates}: {uri: string, updates: Partial<SongMetadataRecord>}) {
    const response = await fetch(
        `${API}/metadata/songs/${uri}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(updates),
        }
    );

    if (!response.ok)
        throw new Error("Failed");

    return response.json();
}

export async function deleteSong({uri}: {uri: string}) {
    const response = await fetch(
        `${API}/metadata/songs/${uri}`,
        {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
        }
    );

    if (!response.ok)
        throw new Error("Failed");

    return response.json();
}

export async function getHistory(): Promise<Record<string, SongHistory>> {
    const response = await fetch(`${API}/metadata/history`);

    if (!response.ok)
        throw new Error("Failed to fetch history");

    return response.json();
}

export async function deleteHistory() {
    const response = await fetch(
        `${API}/metadata/history/`,
        {
            method: "DELETE",
        }
    );

    if (!response.ok)
        throw new Error("Failed");

    return response.json();
}