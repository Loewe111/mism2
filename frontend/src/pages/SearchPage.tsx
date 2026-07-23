import SongList from "@/components/SongList";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";
import { useSongData } from "@/hooks/songDataHooks";
import { useSearch } from "@/hooks/spotifyHooks";
import { useDebounce } from "@/hooks/useDebounce";
import { Search, XIcon } from "lucide-react";
import { useState } from "react";


export default function SearchPage() {

    const [search, setSearch] = useState<string>("");
    
    const {
        debouncedValue: debouncedSearch,
        flush: flushDebouncedSearch,
    } = useDebounce(search, 500);

    const { data: tracks = [], isLoading: songsLoading, error: songsLoadingError, } = useSearch(debouncedSearch.trim());
    const songs = useSongData(tracks);

    const songsVisible = !songsLoading && !songsLoadingError && search == debouncedSearch && songs.length > 0;

    return (
        <div className="flex flex-col w-full gap-3 min-h-0">
            <Field orientation="horizontal">
                <InputGroup>
                    <InputGroupInput 
                        placeholder="Spotify durchsuchen..." 
                        value={search} 
                        onChange={(e) => setSearch(e.target.value)} 
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                flushDebouncedSearch();
                            }
                        }}
                    />
                    <InputGroupAddon align="inline-end">
                        <InputGroupButton variant="ghost" size="icon-xs" onClick={()=>setSearch("")}><XIcon/></InputGroupButton>
                    </InputGroupAddon>
                </InputGroup>
                <Button size="icon" variant="secondary" onClick={flushDebouncedSearch}><Search/></Button>
            </Field>

            {(songsLoading || search != debouncedSearch) && 
                <div className="flex justify-center items-center flex-1">
                    <Spinner className="size-8"/>
                </div>
            }

            {songsVisible &&
                <SongList songs={songs}/>
            }
        </div>
    )
}