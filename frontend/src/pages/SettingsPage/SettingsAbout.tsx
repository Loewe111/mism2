
import { buttonVariants } from "@/components/ui/button";
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item";
import { Separator } from "@/components/ui/separator";
import { Calendar1, GitBranch, GitCommit, GitGraph } from "lucide-react";

export default function SettingsAbout() {
    const info = __BUILD_INFO__;
    return (
        <div className="flex flex-col gap-2 flex-1">
            <Item variant="outline">
                <ItemMedia variant="image">
                    <img src="/mism2icon.svg" className="h-10 w-10"/>
                </ItemMedia>
                <ItemContent>
                    <ItemTitle>MISM 2</ItemTitle>
                    <ItemDescription>Multi Instance Song Manager 2</ItemDescription>
                    <ItemDescription>2026 &copy; Lion Melser</ItemDescription>
                    <Separator/>
                    <ItemDescription className="flex gap-1 items-center"><GitBranch size={16}/>Branch: {info.branch}</ItemDescription>
                    <ItemDescription className="flex gap-1 items-center"><GitCommit size={16}/>Commit: {info.commit} {info.dirty ? "*":""}</ItemDescription>
                    <ItemDescription className="flex gap-1 items-center"><Calendar1 size={16}/>Build Date: {new Date(info.buildDate).toLocaleString()}</ItemDescription>
                </ItemContent>
                <ItemActions>
                    <a href="https://github.com/Loewe111/mism2" target="_blank" className={buttonVariants({ variant: "default", size: "default" })}>
                        <GitGraph/>Github
                    </a>
                </ItemActions>
            </Item>
        </div>
    )
}