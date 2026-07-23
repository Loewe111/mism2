import SongComplex from "@/components/Song"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Field } from "@/components/ui/field"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Spinner } from "@/components/ui/spinner"
import { useSongData } from "@/hooks/songDataHooks"
import { DatabaseX, Music, XIcon } from "lucide-react"
import { useState } from "react"
import { useLibrary } from "@/hooks/spotifyHooks"
import { useFilteredItems } from "@/hooks/useFilteredItems"
import { SongContextMenu } from "@/components/songContextMenu"

export default function LibraryPage() {
    const [songSearch, setSongSearch] = useState("");

    const { data: tracks = [], isLoading: songsLoading, error: songsLoadingError, } = useLibrary();

    const songs = useSongData(tracks);

    const filteredSongs = useFilteredItems( songs, songSearch, (song) => song.track.name );

    const songsVisible = !songsLoading && !songsLoadingError;

    return (
        <div className="flex w-full gap-3 min-h-0">
            <div className="flex flex-col gap-2 w-100 min-h-0 flex-1">
                <Field orientation="horizontal">
                    <InputGroup>
                        <InputGroupInput placeholder="Bibliothek durchsuchen..."  value={songSearch} onChange={(e) => setSongSearch(e.target.value)}/>
                        <InputGroupAddon align="inline-end">
                            <InputGroupButton variant="ghost" size="icon-xs" onClick={()=>setSongSearch("")}><XIcon/></InputGroupButton>
                        </InputGroupAddon>
                    </InputGroup>
                </Field>
                {songsLoading && <div className="flex justify-center items-center flex-1"><Spinner className="size-8"/></div>}
                {songsLoadingError && 
                    <Empty>
                        <EmptyHeader>
                            <EmptyMedia variant="icon">
                                <DatabaseX/>
                            </EmptyMedia>
                            <EmptyTitle>Bibliothek konnte nich geladen werden</EmptyTitle>
                            <EmptyDescription>Versuche es später noch einmal</EmptyDescription>
                            <EmptyDescription>Fehler: {songsLoadingError.message}</EmptyDescription>
                        </EmptyHeader>
                    </Empty>
                }
                {songsVisible && songs.length == 0 && 
                    <Empty>
                        <EmptyHeader>
                            <EmptyMedia variant="icon">
                                <Music/>
                            </EmptyMedia>
                            <EmptyTitle>Keine Lieder in der Bibliothek</EmptyTitle>
                            <EmptyDescription>Füge Lieder zur Bibliothek hinzu indem du sie Bewertest oder einen Tag zuweist</EmptyDescription>
                        </EmptyHeader>
                    </Empty>
                }
                {songsVisible && songs.length > 0 &&
                    <>
                        <ScrollArea className="flex-1 min-h-0 rounded">
                            <div className="flex flex-col gap-2">
                                {filteredSongs && filteredSongs.map((song) => 
                                    <SongContextMenu song={song} key={song.track.uri}>
                                        <SongComplex song={song}/>
                                    </SongContextMenu>
                                )}
                            </div>
                        </ScrollArea>
                    </>
                }
            </div>
        </div>
    )
}