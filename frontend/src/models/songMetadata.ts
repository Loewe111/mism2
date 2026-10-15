import type { TagData } from "./metadata/Tag";

export interface SongMetadata {
    rating: number;
    tags: TagData[];
    tagIds: string[];
    notes: string;
}

export interface SongHistory {
    lastPlayed?: string;
}