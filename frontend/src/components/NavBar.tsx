import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Toggle } from "@/components/ui/toggle"
import ThemeButton from "./ThemeButton"
import { Library, ListMusic, Logs, PanelRightOpen, Search, Settings, Tag } from "lucide-react"
import type { Tab } from "@/models/tab"

interface NavBarProps {
    tab: Tab,
    setTab: React.Dispatch<React.SetStateAction<Tab>>
}

export default function NavBar({tab, setTab}: NavBarProps) {
    return (
        <nav className="flex gap-2 w-full">
            <Tabs defaultValue="library" value={tab} onValueChange={setTab}>
                <TabsList>
                    <TabsTrigger value="library"><Library/>Bibliothek</TabsTrigger>
                    <TabsTrigger value="search"><Search/>Suche</TabsTrigger>
                    <TabsTrigger value="playlists"><ListMusic/>Playlists</TabsTrigger>
                    <TabsTrigger value="queue"><Logs/>Warteschlange</TabsTrigger>
                    <TabsTrigger value="tags"><Tag/>Tags</TabsTrigger>
                    <TabsTrigger value="settings"><Settings/>Einstellungen</TabsTrigger>
                </TabsList>
            </Tabs>
            <span className="flex-1"></span>
            <ThemeButton/>
            <Toggle variant="outline">
                <PanelRightOpen/>
                Sidebar
            </Toggle>
        </nav>
    )
}