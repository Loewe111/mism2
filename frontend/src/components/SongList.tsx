import { useRef } from "react";
import SongComplex from "@/components/Song";
import { SongContextMenu } from "@/components/songContextMenu";
import type { Song } from "@/models/song";
import { useVirtualizer } from "@tanstack/react-virtual";

interface SongListProps {
    songs: Song[];
}

export default function SongList({ songs }: SongListProps) {
    const parentRef = useRef<HTMLDivElement>(null);

    const rowVirtualizer = useVirtualizer({
        count: songs.length,
        getScrollElement: () => parentRef.current,
        estimateSize: () => 64 + 8,
        overscan: 10,
    });

    return (
        <div
            ref={parentRef}
            className="flex-1 min-h-0 overflow-auto rounded scrollbar-thumb-border scrollbar-track-transparent"
        >
            <div
                style={{
                    height: rowVirtualizer.getTotalSize(),
                    position: "relative",
                    willChange: "transform"
                }}
            >
                {rowVirtualizer.getVirtualItems().map((virtualRow) => {
                    const song = songs[virtualRow.index];

                    return (
                        <div
                            key={virtualRow.key}
                            style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                width: "100%",
                                transform: `translateY(${virtualRow.start}px)`,
                                willChange: "transform"
                            }}
                        >
                            <SongContextMenu song={song}>
                                <SongComplex song={song} />
                            </SongContextMenu>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}