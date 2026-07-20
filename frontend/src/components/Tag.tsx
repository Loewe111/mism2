import type { TagData } from "@/models/metadata/Tag";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { tagIcons, tagStyles } from "./TagStyles";
import { Pencil, Trash } from "lucide-react";
import { useSongs } from "@/hooks/songHooks";

interface TagBadgeProps {
    tag: TagData
}

export default function TagBadge({tag}: TagBadgeProps) {
    const color = tagStyles[tag.color];
    const Icon = tagIcons[tag.icon];

    return (
        <Badge className={color}><Icon data-icon="inline-start" />{tag.label}</Badge>
    )
}

interface TagItemProps {
    tag: TagData,
    onDeleteTag: () => void,
    onEditTag: () => void
}

export function TagItem({tag, onDeleteTag, onEditTag}: TagItemProps) {
    const color = tagStyles[tag.color];
    const Icon = tagIcons[tag.icon];

    const {data: songs = {}} = useSongs()
    const count = Object.values(songs).filter((song)=>song.tagIds.includes(tag.id)).length

    return (
        <div className="flex items-center gap-2 rounded-lg border p-2 transition-colors hover:bg-card">
            <div className={`${color} p-2 rounded`}>
                <Icon size={32}/>
            </div>
            <div className="flex flex-col min-w-0 flex-1">
                <span className="truncate font-medium">
                    {tag.label}
                </span>
                <span className="text-muted-foreground truncate text-sm">
                    {count} {count == 1 ? "Lied" : "Lieder"}
                </span>
            </div>
                <Button size="icon" variant="destructive" onClick={onDeleteTag}><Trash/></Button>
                <Button size="icon" variant="secondary" onClick={onEditTag}><Pencil/></Button>
        </div>
    )
}

export function TagIcon({tag}: TagBadgeProps) {
    const color = tagStyles[tag.color];
    const Icon = tagIcons[tag.icon];

    return (
        <div className={`p-1 rounded-md ${color}`}><Icon/></div>
    )
}