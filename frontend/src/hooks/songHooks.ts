import { deleteSong, getSongs, updateSong } from "@/api/metadata";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useSongs() {
    return useQuery({
        queryKey: ["songs"],
        queryFn: getSongs,
    });
}

export function useUpdateSong() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateSong,
        onSuccess() {
            queryClient.invalidateQueries({
                queryKey: ["songs"],
            });
        }
    });
}

export function useDeleteSong() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteSong,
        onSuccess() {
            queryClient.invalidateQueries({
                queryKey: ["songs"],
            });
        }
    });
}