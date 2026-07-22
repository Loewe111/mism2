import { createTag, deleteTag, getTags, updateTag } from "@/api/metadata";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useTags() {
    return useQuery({
        queryKey: ["metadata", "tags"],
        queryFn: getTags,
        staleTime: 1 * 60 * 1000
    });
}

export function useCreateTag() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createTag,
        onSuccess() {
            queryClient.invalidateQueries({
                queryKey: ["metadata", "tags"],
            });
        }
    });
}

export function useDeleteTag() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteTag,
        onSuccess() {
            queryClient.invalidateQueries({
                queryKey: ["metadata", "tags"],
            });
        }
    });
}

export function useUpdateTag() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateTag,
        onSuccess() {
            queryClient.invalidateQueries({
                queryKey: ["metadata", "tags"],
            });
        }
    })
}