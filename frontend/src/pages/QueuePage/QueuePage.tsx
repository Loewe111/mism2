import { Separator } from "@/components/ui/separator";
import { usePlayback } from "@/hooks/spotifyHooks";
import { Headphones, Speaker } from "lucide-react";
import { SongPlayer } from "./SongPlayer";

export default function QueuePage() {
    const { data: live_playback, dataUpdatedAt: live_data_update } = usePlayback("live");
    const { data: preview_playback, dataUpdatedAt: preview_data_update } = usePlayback("preview");

    return (
        <div className="flex w-full gap-3 min-h-0">
            <div className="flex flex-col gap-2 w-100 min-h-0 flex-1">
                <div className="flex gap-2 items-center mb-1">
                    <Speaker/>
                    <span className="flex-1">Live</span>
                    <span className="text-sm text-muted-foreground">{live_playback?.device.name}</span>
                </div>
                {live_playback && <SongPlayer playback={live_playback} instance="live" dataUpdatedAt={live_data_update}/>}
            </div>
            <Separator orientation="vertical"/>
            <div className="flex flex-col gap-2 w-100 min-h-0 flex-1">
                <div className="flex gap-2 items-center mb-1">
                    <Headphones/>
                    <span className="flex-1">Vorschau</span>
                    <span className="text-sm text-muted-foreground">{preview_playback?.device.name}</span>
                </div>
                {preview_playback && <SongPlayer playback={preview_playback} instance="preview" dataUpdatedAt={preview_data_update}/>}
            </div>
        </div>
    )
}