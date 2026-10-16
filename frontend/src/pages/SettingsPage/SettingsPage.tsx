import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { History, Info, MonitorSmartphone } from "lucide-react";
import SettingsDatabase from "./SettingsDatabase";
import { useState } from "react";
import SettingsAbout from "./SettingsAbout";

type Tab =
    | "devices"
    | "database"
    | "about";

export default function SettingsPage() {
    const [tab, setTab] = useState<Tab>("about");

    function getMainContent() {
        if (tab === "database") {
            return <SettingsDatabase/>
        }
        if (tab === "about") {
            return <SettingsAbout/>
        }
        return (<></>)
    }

    return (
        <div className="flex w-full gap-3 min-h-0">
            <div className="flex flex-col gap-3 min-h-0 items-center">
                <Tabs defaultValue="account" orientation="vertical" value={tab} onValueChange={setTab}>
                    <TabsList>
                        <TabsTrigger value="about"><Info/>Über</TabsTrigger>
                        <TabsTrigger value="devices"><MonitorSmartphone/>Geräte</TabsTrigger>
                        <TabsTrigger value="database"><History/>Datenbank</TabsTrigger>
                    </TabsList>
                </Tabs>
            </div>
            <Separator orientation="vertical"/>
            {getMainContent()}
        </div>
    )
}