import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Field } from "@/components/ui/field"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { Spinner } from "@/components/ui/spinner"
import { useSongData } from "@/hooks/songDataHooks"
import { DatabaseX, Music, Star, XIcon } from "lucide-react"
import { useState } from "react"
import { useLibrary } from "@/hooks/spotifyHooks"
import SongList from "@/components/SongList"
import { ButtonGroup } from "@/components/ui/button-group"
import { Button } from "@/components/ui/button"
import { useFilteredSongs } from "@/hooks/useFilteredSongs"
import { useTags } from "@/hooks/tagHooks"
import { Combobox, ComboboxChip, ComboboxChips, ComboboxChipsInput, ComboboxContent, ComboboxEmpty, ComboboxItem, ComboboxList, ComboboxValue, } from "@/components/ui/combobox"
import type { TagData } from "@/models/metadata/Tag"
import { tagStyles } from "@/components/TagStyles"
import { Separator } from "@/components/ui/separator"

export default function LibraryPage() {
    const [songSearch, setSongSearch] = useState("");
    const [ratingSearch, setRatingSearch] = useState(0);
    const [tagSearch, setTagSearch] = useState<TagData[]>([])

    const { data: tracks = [], isLoading: songsLoading, error: songsLoadingError, } = useLibrary();

    const songs = useSongData(tracks);
    const {data: tags} = useTags();

    const filteredSongs = useFilteredSongs( songs, {query: songSearch, min_rating: ratingSearch, include_tags: tagSearch});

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
                    <ButtonGroup>
                        {[1, 2, 3, 4, 5].map((star) => (
                            <Button size="icon" variant="outline" onClick={()=>{setRatingSearch(star == ratingSearch ? 0 : star)}} key={star}>
                                <Star className={ratingSearch >= star ? 'fill-yellow-500 stroke-yellow-500':''}/>
                            </Button>
                        ))}
                    </ButtonGroup>
                </Field>
                <Combobox
                    items={tags}
                    multiple
                    value={tagSearch}
                    onValueChange={setTagSearch}
                    itemToStringValue={(tag: TagData) => tag.label}
                >
                    <ComboboxChips>
                        <ComboboxValue>
                            {tagSearch.map((tag: TagData) => (
                                <ComboboxChip key={tag.id} className={tagStyles[tag.color]}>{tag.label}</ComboboxChip>
                            ))}
                        </ComboboxValue>
                        <ComboboxChipsInput placeholder="Nach Tags filtern" />
                    </ComboboxChips>
                    <ComboboxContent>
                        <ComboboxEmpty>Keine Tags gefunden</ComboboxEmpty>
                        <ComboboxList>
                            {(tag: TagData) => (
                                <ComboboxItem key={tag.id} value={tag}>
                                {tag.label}
                                </ComboboxItem>
                            )}
                        </ComboboxList>
                    </ComboboxContent>
                </Combobox>
                <Separator orientation="horizontal"/>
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
                    <SongList songs={filteredSongs}/>
                }
            </div>
        </div>
    )
}