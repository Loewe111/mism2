import { playSong, queueSong } from "@/api/spotify";
import type { Song } from "@/models/song";
import { useMutation } from "@tanstack/react-query";
import { useDeleteSong, useUpdateSong } from "./songHooks";

export function useQueue() {
    return useMutation({
        mutationFn: queueSong,
    });
}

export function usePlay() {
    return useMutation({
        mutationFn: playSong,
    });
}

export function useSongActions(song: Song) {
    const queue = useQueue();
    const play = usePlay();
    const updateSong = useUpdateSong();
    const deleteSong = useDeleteSong();

    return {

        queueLive() {
            queue.mutate({uri: song.track.uri, instance:"live"});
        },

        playLive() {
            play.mutate({uri: song.track.uri, instance:"live"});
        },

        queuePreview() {
            queue.mutate({uri: song.track.uri, instance:"preview"});
        },

        playPreview() {
            play.mutate({uri: song.track.uri, instance:"preview"});
        },

        setStars(stars: number) {
            updateSong.mutate({uri: song.track.uri, updates: {rating: stars}})
        },

        addTag(tagId: string) {
            if (song.metadata.tagIds.includes(tagId)) {
                return
            }
            
            const tags = [
                ...song.metadata.tagIds,
                tagId
            ]
            updateSong.mutate({uri: song.track.uri, updates: {tagIds: tags}})
        },

        removeTag(tagId: string) {
            const tags = song.metadata.tagIds.filter(v => v !== tagId)
            updateSong.mutate({uri: song.track.uri, updates: {tagIds: tags}})
        },

        toggleTag(tagId: string, value: boolean) {
            if (value) {
                this.addTag(tagId);
            } else {
                this.removeTag(tagId);
            }
        },

        deleteMetadata() {
            deleteSong.mutate({uri: song.track.uri})

        }
    };
}