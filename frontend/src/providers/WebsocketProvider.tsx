import type { WSPlaybackMessage } from "@/models/websocket";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";

export default function WebSocketProvider({children}: {children: React.ReactNode}) {
    const queryClient = useQueryClient();

    useEffect(() => {
        let ws: WebSocket;
        let reconnectTimer: number;

        function connect() {
            ws = new WebSocket(`ws://${window.location.host}/ws`);

            ws.onopen = () => {
                console.debug("WebSocket connected");
            };

            ws.onmessage = (event) => {
                const message = JSON.parse(event.data) as WSPlaybackMessage;

                if (message.type === "playback") {
                    queryClient.setQueryData(
                        ["spotify", "playback", message.instance],
                        message.state
                    );
                    if (message.instance == "live") {
                        queryClient.invalidateQueries({
                            queryKey: ["metadata", "history"],
                        });
                    }
                }
            };

            ws.onclose = () => {
                console.debug("WebSocket disconnected");

                reconnectTimer = window.setTimeout(
                    connect,
                    3000
                );
            };
        }

        connect();

        return () => {
            clearTimeout(reconnectTimer);
            ws?.close();
        };
    }, [queryClient]);

    return children;
}