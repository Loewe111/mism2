import { useMemo } from "react";
import { type Song } from "@/models/song";
import type { TagData } from "@/models/metadata/Tag";

interface useFilteredSongsProps {
    query?: string;
    min_rating?: number;
    max_rating?: number;
    include_tags?: TagData[];
}

export function useFilteredSongs( items: Song[] | undefined, filters: useFilteredSongsProps ) {
    return useMemo(() => {
        if (!items) return [];
        let filtered_items: Song[] = items;

        if (filters.query) {
            const query = filters.query.toLowerCase().trim();
            if (query) {
                filtered_items = filtered_items.filter((item) =>
                    item.track.name.toLowerCase().includes(query)
                );
            }
        }

        filtered_items = filtered_items.filter((item) =>
            item.metadata.rating >= (filters.min_rating || 0) &&
            item.metadata.rating <= (filters.max_rating || 5)
        );

        const includeTags = filters.include_tags;
        if (includeTags && includeTags.length > 0) {
            filtered_items = filtered_items.filter((item) =>
                includeTags.every((tag) =>
                    item.metadata.tagIds.includes(tag.id)
                )
            );
        }

        return filtered_items
    }, [items, filters]);
}