// import { Button } from "@/components/ui/button"
import { useState } from "react";
import NavBar from "./components/NavBar";
import type { Tab } from "./models/tab";
import PlaylistPage from "./pages/PlaylistPage";
import SearchPage from "./pages/SearchPage";
import TagPage from "./pages/TagPage/TagPage";
import LibraryPage from "./pages/LibraryPage/LibraryPage";
import QueuePage from "./pages/QueuePage/QueuePage";
import SettingsPage from "./pages/SettingsPage/SettingsPage";

export function App() {
    const [tab, setTab] = useState<Tab>("library");

    function getMainContent(selectedTab: Tab) {
        if (tab === "library") {
            return <LibraryPage/>
        }
        if (tab === "playlists") {
            return <PlaylistPage/>
        }
        if (tab === "search") {
            return <SearchPage/>
        }
        if (tab === "queue") {
            return <QueuePage/>
        }
        if (tab === "tags") {
            return <TagPage/>
        }
        if (tab === "settings") {
            return <SettingsPage/>
        }
        return (<span>{selectedTab}</span>)
    }

    return (
        <div className="flex flex-col gap-2 min-h-svh p-5 h-screen">
            <div className="flex w-full min-h-0 flex-1 rounded-lg border p-3">
                {getMainContent(tab)}
            </div>
            <NavBar tab={tab} setTab={setTab}/>
        </div>
    )
}

export default App
