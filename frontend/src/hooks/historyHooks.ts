import { deleteHistory, getHistory } from "@/api/metadata";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useHistory() {
    return useQuery({
        queryKey: ["metadata", "history"],
        queryFn: getHistory,
        staleTime: 1 * 60 * 1000
    });
}

export function useDeleteHistory() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteHistory,
        onSuccess() {
            queryClient.invalidateQueries({
                queryKey: ["metadata", "history"],
            });
        }
    });
}