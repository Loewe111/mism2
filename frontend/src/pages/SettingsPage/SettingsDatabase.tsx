
import { Button } from "@/components/ui/button";
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item";
import { useDeleteHistory, useHistory } from "@/hooks/historyHooks";
import { useSongs } from "@/hooks/songHooks";
import { useTags } from "@/hooks/tagHooks";
import { Database, Download, History, Trash } from "lucide-react";

export default function SettingsDatabase() {
    const { data: metadataSongs = {} } = useSongs();
    const { data: metadataTags = [] } = useTags();
    const { data: metadataHistory = {}} = useHistory();

    const deleteHistory = useDeleteHistory()

    return (
        <div className="flex flex-col gap-2 flex-1">
            <Item variant="outline">
                <ItemMedia variant="icon">
                    <Database />
                </ItemMedia>
                <ItemContent>
                    <ItemTitle>Datenbank</ItemTitle>
                    <ItemDescription>{metadataTags.length} Tags, {Object.keys(metadataSongs).length} Einträge</ItemDescription>
                </ItemContent>
                <ItemActions>
                    <Button><Download/>Herunterladen</Button>
                    <Button variant="destructive" onClick={() => deleteHistory.mutate()}><Trash/>Löschen</Button>
                </ItemActions>
            </Item>
            <Item variant="outline">
                <ItemMedia variant="icon">
                    <History />
                </ItemMedia>
                <ItemContent>
                    <ItemTitle>Wiedergabeverlauf</ItemTitle>
                    <ItemDescription>{Object.keys(metadataHistory).length} Lieder</ItemDescription>
                </ItemContent>
                <ItemActions>
                    <Button variant="destructive" onClick={() => deleteHistory.mutate()}><Trash/>Löschen</Button>
                </ItemActions>
            </Item>
        </div>
    )
}