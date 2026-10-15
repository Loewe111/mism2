import { Ban, CheckCheck, Headphones, ListEnd, ListVideo, Star } from "lucide-react";
import type { Song } from "../models/song";
import { Button } from "./ui/button";
import { ButtonGroup } from "./ui/button-group";
import TagBadge from "./Tag";
import { useSongActions } from "@/hooks/songActionHooks";

interface SongProps {
    song: Song;
}

function formatDuration(ms: number): string {
    const totalSeconds = Math.floor(ms / 1000);

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (hours > 0) {
        return `${hours}:${minutes.toString().padStart(2, "0")}:${seconds
            .toString()
            .padStart(2, "0")}`;
    }

    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export default function SongComplex({ song }: SongProps) {
    const actions = useSongActions(song);

    return (
        <div className="flex items-center gap-2 rounded-lg border p-2 transition-colors hover:bg-card h-16">
            {song.track.album.images?.[0] && (
                <img
                    src={song.track.album.images[0].url}
                    alt={song.track.name}
                    className="h-12 w-12 rounded object-cover"
                    loading="lazy"
                />
            )}

            <div className="flex flex-col flex-1 min-w-25">
                <span className="truncate font-medium">
                    {song.track.name}
                </span>
                <div className="flex items-center gap-1">
                    {song.history.lastPlayed && <CheckCheck className="text-destructive" size={14}/>}
                    {song.track.explicit && <Ban className="text-destructive" size={14}/>}
                    <span className="text-muted-foreground truncate text-sm">
                        {song.track.artists.map(a => a.name).join(", ")}
                    </span>
                </div>
            </div>

            <div className="flex gap-1">
                {song.metadata.tags.map((tag)=>(
                    <TagBadge key={tag.id} tag={tag}/>
                ))}
            </div>

            <div className="flex flex-col min-w-25">
                <span className="truncate font-medium">
                    {formatDuration(song.track.duration_ms)}
                </span>

                <span className="text-muted-foreground truncate text-sm">
                    {song.track.album.release_date}
                </span>
            </div>

            <ButtonGroup>
                {[1, 2, 3, 4, 5].map((star) => (
                    <Button size="icon-sm" variant="outline" onClick={()=>actions.setStars(star)} key={star}>
                        <Star className={song.metadata.rating >= star ? 'fill-yellow-500 stroke-yellow-500':''}/>
                    </Button>
                ))}
            </ButtonGroup>

            <ButtonGroup>
                <Button size="icon" variant="secondary" onClick={actions.queueLive}><ListVideo/></Button>
            </ButtonGroup>
            <ButtonGroup>
                <Button size="icon" variant="secondary" onClick={actions.playPreview}><Headphones/></Button>
                <Button size="icon" variant="secondary" onClick={actions.queuePreview}><ListEnd/></Button>
            </ButtonGroup>

            {/* <Button size="icon-sm" variant="outline"><TagPlus/></Button>
            <Button size="icon-sm" variant="outline" onClick={onEditSong}><Ellipsis/></Button> */}
        </div>
    );
}