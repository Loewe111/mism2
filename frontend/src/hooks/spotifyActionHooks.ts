import { playbackAction, type playbackActionTypes } from "@/api/spotify";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function usePlaybackAction(instance: "live" | "preview") {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (action: playbackActionTypes) => playbackAction({instance: instance, action: action}),
        onSuccess() {
            queryClient.invalidateQueries({
                queryKey: ["spotify", "playback", instance],
            });
        }
    });
}

export function useSpotifyActions(instance: "live" | "preview") {
    const action = usePlaybackAction(instance);

    return {
        play() {
            action.mutate("play");
        },

        pause() {
            action.mutate("pause");
        },
        
        next() {
            action.mutate("next");
        },

        previous() {
            action.mutate("previous");
        }
    };
}