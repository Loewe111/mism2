import type { Song } from "@/models/song";
import type { ReactNode } from "react";

import { ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuGroup, ContextMenuItem, ContextMenuLabel, ContextMenuSeparator, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from "@/components/ui/context-menu";
import { useSongActions } from "@/hooks/songActionHooks";
import { useTags } from "@/hooks/tagHooks";
import { TagIcon } from "./Tag";
import { Headphones, ListEnd, Star, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface songContextMenuProps {
    children: ReactNode,
    song: Song
}

export function SongContextMenu({children, song}: songContextMenuProps) {
    const songActions = useSongActions(song);
    const {data: tags = []} = useTags();
    return (
        <ContextMenu>
            <ContextMenuTrigger>
                {children}
            </ContextMenuTrigger>
            <ContextMenuContent>
                <div className="px-3 py-2 flex flex-col flex-1 min-w-25 max-w-50">
                    <span className="truncate font-medium text-sm">
                        {song.track.name}
                    </span>
                    <div className="flex items-center gap-1">
                        <span className="text-muted-foreground truncate text-xs">
                            {song.track.artists.map(a => a.name).join(", ")}
                        </span>
                    </div>
                </div>
                <ContextMenuSeparator/>
                { song.history.lastPlayed && <>
                    <div className="px-3 py-2 flex flex-col flex-1 min-w-25 max-w-50">
                        <div className="flex items-center gap-1">
                            <span className="text-muted-foreground truncate text-xs">
                                Zuletzt gespielt:
                            </span>
                        </div>
                        <div className="flex items-center gap-1">
                            <span className="text-muted-foreground truncate text-xs">
                                {new Date(song.history.lastPlayed).toLocaleString("de-DE")}
                            </span>
                        </div>
                    </div>
                    <ContextMenuSeparator/>
                </>}
                <ContextMenuSub>
                    <ContextMenuSubTrigger>Tags <Badge className="ml-2">{song.metadata.tagIds.length}</Badge></ContextMenuSubTrigger>
                    <ContextMenuSubContent>
                        {tags.map((tag) => 
                            <ContextMenuCheckboxItem
                                key={tag.id}
                                checked={song.metadata.tagIds.includes(tag.id)} 
                                onCheckedChange={(value)=>songActions.toggleTag(tag.id, value)}
                            >
                                <TagIcon tag={tag}/>
                                {tag.label}
                            </ContextMenuCheckboxItem>
                        )}
                        {!tags.length && <ContextMenuItem disabled>Keine Tags</ContextMenuItem>}
                    </ContextMenuSubContent>
                </ContextMenuSub>
                <div className="py-1 flex items-center justify-around">
                    {/* <ButtonGroup> */}
                        {[1, 2, 3, 4, 5].map((star) => (
                            <Button size="icon-sm" variant="ghost" onClick={()=>songActions.setStars(star)}>
                                <Star className={song.metadata.rating >= star ? 'fill-yellow-500 stroke-yellow-500':''}/>
                            </Button>
                        ))}
                    {/* </ButtonGroup> */}
                </div>
                <ContextMenuSeparator/>
                <ContextMenuGroup>
                    <ContextMenuLabel>Live</ContextMenuLabel>
                    <ContextMenuItem onClick={()=>songActions.queueLive()}><ListEnd/>Warteschlange</ContextMenuItem>
                </ContextMenuGroup>
                <ContextMenuSeparator/>
                <ContextMenuGroup>
                    <ContextMenuLabel>Vorschau</ContextMenuLabel>
                    <ContextMenuItem onClick={()=>songActions.playPreview()}><Headphones/>Abspielen</ContextMenuItem>
                    <ContextMenuItem onClick={()=>songActions.queuePreview()}><ListEnd/>Warteschlange</ContextMenuItem>
                </ContextMenuGroup>
                <ContextMenuSeparator/>
                <ContextMenuItem variant="destructive" onClick={()=>songActions.deleteMetadata()}>
                    <Trash2/>Aus Bibliothek entfernen
                </ContextMenuItem>
            </ContextMenuContent>
        </ContextMenu>
    )
}