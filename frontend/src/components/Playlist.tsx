import { cn } from "@/lib/utils";
import type { SpotifyPlaylist } from "@/models/spotify/playlist";


interface PlaylistProps {
    playlist: SpotifyPlaylist
    selected?: boolean;
    onClick?: () => void;
}

export default function Playlist({playlist, selected, onClick}: PlaylistProps) {
    return (
        <div className={cn("flex items-center gap-4 rounded-lg border p-2 transition-colors hover:bg-card", selected ? "bg-card border-secondary" : "hover:bg-card")} onClick={onClick}>
            {playlist.images?.[0] && (
                <img
                    src={playlist.images[0].url}
                    alt={playlist.name}
                    className="h-14 w-14 rounded object-cover"
                />
            )}

            <div className="min-w-0 flex-1">
                <p className="truncate font-medium">
                    {playlist.name}
                </p>

                <p className="text-muted-foreground truncate text-sm">
                    {playlist.owner.display_name}
                </p>
            </div>

            <div className="text-muted-foreground text-sm whitespace-nowrap">
                {playlist.items.total} Lieder
            </div>
        </div>
    )
}