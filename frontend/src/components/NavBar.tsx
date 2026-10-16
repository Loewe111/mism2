import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import ThemeButton from "./ThemeButton"
import { AudioLines, Library, ListMusic, Search, Settings, Tag } from "lucide-react"
import type { Tab } from "@/models/tab"

interface NavBarProps {
    tab: Tab,
    setTab: React.Dispatch<React.SetStateAction<Tab>>
}

export default function NavBar({tab, setTab}: NavBarProps) {
    return (
        <nav className="flex gap-2 w-full items-center">
            <img src="/mism2icon.svg" className="h-8 w-8 hover:animate-[spin_0.3s_linear_infinite]"/>
            <Tabs defaultValue="library" value={tab} onValueChange={setTab}>
                <TabsList>
                    <TabsTrigger value="library"><Library/>Bibliothek</TabsTrigger>
                    <TabsTrigger value="search"><Search/>Suche</TabsTrigger>
                    <TabsTrigger value="playlists"><ListMusic/>Playlists</TabsTrigger>
                    <TabsTrigger value="queue"><AudioLines/>Wiedergabe</TabsTrigger>
                    <TabsTrigger value="tags"><Tag/>Tags</TabsTrigger>
                    <TabsTrigger value="settings"><Settings/>Einstellungen</TabsTrigger>
                </TabsList>
            </Tabs>
            <span className="flex-1"></span>
            <ThemeButton/>
            {/* <Toggle variant="outline">
                <PanelRightOpen/>
                Sidebar
            </Toggle> */}
        </nav>
    )
}