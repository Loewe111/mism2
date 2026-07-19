import type { TagData } from "./Tag";

export interface MetadataDatabase {
    tags: Record<string, TagData>;
    songs: Record<string, SongMetadataRecord>
}

export interface SongMetadataRecord {
    rating: number;
    tagIds: string[];
    notes: string;
}