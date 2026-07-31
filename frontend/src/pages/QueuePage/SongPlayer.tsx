import { SongContextMenu } from "@/components/songContextMenu";
import TagBadge from "@/components/Tag";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { useSongDataSingle } from "@/hooks/songDataHooks";
import { useSpotifyActions } from "@/hooks/spotifyActionHooks";
import type { SpotifyPlayback } from "@/models/spotify/playback";
import { Ban, Pause, Play, Repeat, Repeat1, RepeatOff, Shuffle, SkipBack, SkipForward } from "lucide-react";
import { useEffect, useState } from "react";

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

interface SongPlayerProps {
    playback: SpotifyPlayback;
    instance: "live" | "preview";
    dataUpdatedAt: number;
}

export function SongPlayer({ playback, instance, dataUpdatedAt }: SongPlayerProps) {
    const song = useSongDataSingle(playback.item)!;
    const actions = useSpotifyActions(instance);

    const [progress, setProgress] = useState(0);

    useEffect(() => {
        function updateProgress() {
            setProgress(playback.progress_ms + (playback.is_playing ? (Date.now() - dataUpdatedAt) : 0));
        }

        updateProgress();

        if (!playback.is_playing) return;
        const interval = setInterval(updateProgress, 200);

        return () => clearInterval(interval);
    }, [playback.is_playing, playback.progress_ms, dataUpdatedAt]);

    return (
        <SongContextMenu song={song}>
            <div className="flex flex-col gap-2 rounded-lg">
                <div className="flex items-center gap-2">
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
                    <div className="flex flex-col items-end">
                        <span className="text-muted-foreground truncate text-sm">
                            {song.track.album.release_date}
                        </span>
                    </div>
            
                </div>
                <div className="flex items-center gap-2 px-1">
                    <span className="truncate font-medium font-mono">
                        {formatDuration(progress)}
                    </span>
                    <Progress value={progress / song.track.duration_ms * 100} className="flex-1"></Progress>
                    <span className="truncate font-medium font-mono">
                        {formatDuration(song.track.duration_ms)}
                    </span>
                </div>
                <div className="flex items-center gap-3 justify-center">
                    <Button size="icon-sm" variant={playback.shuffle_state ? "secondary" : "ghost"}>
                        <Shuffle/>
                    </Button>
                    <Separator orientation="vertical"/>
                    <Button size="icon" onClick={actions.previous}><SkipBack/></Button>
                    { playback.is_playing ? 
                        <Button size="icon" onClick={actions.pause}><Pause/></Button> : 
                        <Button size="icon" onClick={actions.play}><Play/></Button>
                    }
                    <Button size="icon" onClick={actions.next}><SkipForward/></Button>
                    <Separator orientation="vertical"/>
                    <Button size="icon-sm" variant={playback.repeat_state == "off" ? "ghost" : "secondary"}>
                        {playback.repeat_state == "off" && <RepeatOff/>}
                        {playback.repeat_state == "context" && <Repeat/>}
                        {playback.repeat_state == "track" && <Repeat1/>}
                    </Button>
                </div>
            </div>
        </SongContextMenu>
    );
}