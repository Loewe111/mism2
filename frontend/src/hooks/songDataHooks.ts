import type { SpotifyTrack } from "@/models/spotify/track";
import { useTags } from "./tagHooks";
import { useSongs } from "./songHooks";
import type { Song } from "@/models/song";
import { useMemo } from "react";
import type { TagData } from "@/models/metadata/Tag";
import type { SongMetadata } from "@/models/songMetadata";
import { useHistory } from "./historyHooks";

export function useSongDataSingle(track?: SpotifyTrack): Song | undefined {
    const { data: metadataSongs = {} } = useSongs();
    const { data: metadataTags = [] } = useTags();
    const { data: metadataHistory = {}} = useHistory();

    return useMemo(() => {
        if (!track) return;

        const tagMap = new Map(
            metadataTags.map(tag => [tag.id, tag])
        );

        const record = metadataSongs[track.uri];
        let metadata: SongMetadata = {
            rating: 0,
            notes: "",
            tags: [],
            tagIds: []
        };

        if (record) {
            metadata = {
                rating: record.rating,
                notes: record.notes,
                tags: record.tagIds.map(id => tagMap.get(id)).filter(Boolean) as TagData[],
                tagIds: record.tagIds
            }
        }

        const history = metadataHistory[track.uri] || {};
        
        return {
            track,
            metadata: metadata,
            history: history
        };

    }, [track, metadataSongs, metadataTags, metadataHistory]);
}

export function useSongData(tracks: SpotifyTrack[]) {
    const { data: metadataSongs = {} } = useSongs();
    const { data: metadataTags = [] } = useTags();
    const { data: metadataHistory = {}} = useHistory();

    const songs: Song[] = useMemo(() => {
        const tagMap = new Map(
            metadataTags.map(tag => [tag.id, tag])
        );

        return tracks.map(track => {

            const record = metadataSongs[track.uri];
            let metadata: SongMetadata = {
                rating: 0,
                notes: "",
                tags: [],
                tagIds: []
            };

            if (record) {
                metadata = {
                    rating: record.rating,
                    notes: record.notes,
                    tags: record.tagIds.map(id => tagMap.get(id)).filter(Boolean) as TagData[],
                    tagIds: record.tagIds
                }
            }

            const history = metadataHistory[track.uri] || {};

            return {
                track,
                metadata: metadata,
                history
            };
        });

    }, [tracks, metadataSongs, metadataTags, metadataHistory]);

    return songs
}