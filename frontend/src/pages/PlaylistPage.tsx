import { getLibraryPlaylists, getPlaylistSongs } from "@/api/spotify"
import Playlist from "@/components/Playlist"
import SongComplex from "@/components/Song"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Field } from "@/components/ui/field"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Spinner } from "@/components/ui/spinner"
import { useSongData } from "@/hooks/songDataHooks"
import { useQuery } from "@tanstack/react-query"
// import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow, } from "@/components/ui/table"
import { DatabaseX, Headphones, ListEnd, ListMusic, ListVideo, Play, RefreshCcw, XIcon } from "lucide-react"
import { useMemo, useState } from "react"

export default function PlaylistPage() {
    const [playlistSearch, setPlaylistSearch] = useState("");
    const [songSearch, setSongSearch] = useState("");
    const [selectedPlaylistId, setSelectedPlaylistId] = useState<string | null>(null);
    const {
        data: playlists, 
        isLoading: playlistsLoading, 
        error: playlistsLoadingError, 
        refetch: refetchPlaylist
    } = useQuery({queryKey: ["playlists"], queryFn: getLibraryPlaylists, staleTime: 60 * 60 * 1000})

    const filteredPlaylists = useMemo(() => {
        if (!playlists) return [];

        return playlists.filter((playlist) =>
            playlist.name
                .toLowerCase()
                .includes(playlistSearch.toLowerCase())
        );
    }, [playlists, playlistSearch]);

    const {
        data: songs = [],
        isLoading: songsLoading,
        error: songsLoadingError,
    } = useQuery({
        queryKey: ["playlistSongs", selectedPlaylistId],
        queryFn: () => getPlaylistSongs(selectedPlaylistId!),
        enabled: selectedPlaylistId !== null,
    });

    const filteredSongs = useMemo(() => {
        if (!songs) return [];

        return songs.filter((song) =>
            song.name
                .toLowerCase()
                .includes(songSearch.toLowerCase())
        );
    }, [songs, songSearch]);

    const completeSongs = useSongData(filteredSongs);

    const songsVisible = selectedPlaylistId !== null && !songsLoading && !songsLoadingError && songs.length > 0;

    return (
        <div className="flex w-full gap-3 min-h-0">
            <div className="flex flex-col gap-2 w-100 min-h-0">
                <Field orientation="horizontal">
                    {/* <Input placeholder="Playlist suchen..." value={playlistSearch} onChange={(e) => setPlaylistSearch(e.target.value)}/> */}
                    <InputGroup>
                        <InputGroupInput placeholder="Playlist suchen..."  value={playlistSearch} onChange={(e) => setPlaylistSearch(e.target.value)}/>
                        <InputGroupAddon align="inline-end">
                            <InputGroupButton variant="ghost" size="icon-xs" onClick={()=>setPlaylistSearch("")}><XIcon/></InputGroupButton>
                        </InputGroupAddon>
                    </InputGroup>
                    {/* <Button size="icon" onClick={()=>setPlaylistSearch("")}><XIcon/></Button> */}
                    <Button size="icon" variant="secondary" onClick={()=>refetchPlaylist()}><RefreshCcw/></Button>
                </Field>
                {playlistsLoading && <div className="flex justify-center items-center flex-1"><Spinner className="size-8"/></div>}
                {playlistsLoadingError && 
                    <Empty>
                        <EmptyHeader>
                            <EmptyMedia variant="icon">
                                <DatabaseX/>
                            </EmptyMedia>
                            <EmptyTitle>Playlists konnten nich geladen werden</EmptyTitle>
                            <EmptyDescription>Versuche es später noch einmal</EmptyDescription>
                            <EmptyDescription>Fehler: {playlistsLoadingError.message}</EmptyDescription>
                        </EmptyHeader>
                    </Empty>
                }
                {!playlistsLoading && !playlistsLoadingError && 
                    <ScrollArea className="flex-1 min-h-0 rounded">
                        <div className="flex flex-col gap-2">
                            {filteredPlaylists && filteredPlaylists.map((playlist) => (
                                <Playlist
                                    key={playlist.id}
                                    playlist={playlist}
                                    selected={playlist.id === selectedPlaylistId}
                                    onClick={() => setSelectedPlaylistId(playlist.id)}
                                />
                            ))}
                        </div>
                    </ScrollArea>
                }
            </div>
            <Separator orientation="vertical"/>
            <div className="flex flex-col gap-2 w-100 min-h-0 flex-1">
                <Field orientation="horizontal">
                    <InputGroup>
                        <InputGroupInput placeholder="Lied suchen..."  value={songSearch} onChange={(e) => setSongSearch(e.target.value)}/>
                        <InputGroupAddon align="inline-end">
                            <InputGroupButton variant="ghost" size="icon-xs" onClick={()=>setSongSearch("")}><XIcon/></InputGroupButton>
                        </InputGroupAddon>
                    </InputGroup>
                    {/* <Input placeholder="Lied suchen..." value={songSearch} onChange={(e) => setSongSearch(e.target.value)} disabled={!songsVisible}/>
                    <Button size="icon" onClick={()=>setSongSearch("")} disabled={!songsVisible}><XIcon/></Button> */}
                    <ButtonGroup>
                        <Button size="icon" variant="destructive" disabled={!songsVisible}><Play/></Button>
                        <Button size="icon" variant="secondary" disabled={!songsVisible}><ListVideo/></Button>
                    </ButtonGroup>
                    <ButtonGroup>
                        <Button size="icon" variant="secondary" disabled={!songsVisible}><Headphones/></Button>
                        <Button size="icon" variant="secondary" disabled={!songsVisible}><ListEnd/></Button>
                    </ButtonGroup>
                </Field>
                { selectedPlaylistId == null ?
                    <Empty>
                    <EmptyHeader>
                        <EmptyMedia variant="icon">
                            <ListMusic/>
                        </EmptyMedia>
                        <EmptyTitle>Keine Playlist gewählt</EmptyTitle>
                        <EmptyDescription>Wähle eine Playlist zum anzeigen aus</EmptyDescription>
                    </EmptyHeader>
                </Empty> : null}
                {songsLoading && <div className="flex justify-center items-center flex-1"><Spinner className="size-8"/></div>}
                {songsLoadingError && 
                    <Empty>
                        <EmptyHeader>
                            <EmptyMedia variant="icon">
                                <DatabaseX/>
                            </EmptyMedia>
                            <EmptyTitle>Playlist konnte nich geladen werden</EmptyTitle>
                            <EmptyDescription>Versuche es später noch einmal</EmptyDescription>
                            <EmptyDescription>Fehler: {songsLoadingError.message}</EmptyDescription>
                        </EmptyHeader>
                    </Empty>
                }
                {!playlistsLoading && !playlistsLoadingError && songs.length > 0 &&
                    <>
                        <ScrollArea className="flex-1 min-h-0 rounded">
                            <div className="flex flex-col gap-2">
                                {completeSongs && completeSongs.map((song) => {
                                    return <SongComplex song={song}/>
                                })}
                            </div>
                        </ScrollArea>
                    </>
                }
                {/* <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead className="w-[100px]">Invoice</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Method</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <TableRow>
                        <TableCell className="font-medium">INV001</TableCell>
                        <TableCell>Paid</TableCell>
                        <TableCell>Credit Card</TableCell>
                        <TableCell className="text-right">$250.00</TableCell>
                        </TableRow>
                    </TableBody>
                </Table> */}
            </div>
        </div>
    )
}