import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { History, MonitorSmartphone } from "lucide-react";
import SettingsDatabase from "./SettingsDatabase";
import { useState } from "react";

type Tab =
    | "devices"
    | "database";

export default function SettingsPage() {
    const [tab, setTab] = useState<Tab>("database");

    function getMainContent() {
        if (tab === "database") {
            return <SettingsDatabase/>
        }
        return (<span>tab</span>)
    }

    return (
        <div className="flex w-full gap-3 min-h-0">
            <Tabs defaultValue="account" orientation="vertical" value={tab} onValueChange={setTab}>
                <TabsList>
                    <TabsTrigger value="devices"><MonitorSmartphone/>Geräte</TabsTrigger>
                    <TabsTrigger value="database"><History/>Datenbank</TabsTrigger>
                </TabsList>
            </Tabs>
            <Separator orientation="vertical"/>
            {getMainContent()}
        </div>
    )
}