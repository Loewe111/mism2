import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { Search, XIcon } from "lucide-react";


export default function SearchPage() {

    return (
        <div className="flex flex-col w-full gap-3 min-h-0">
            <Field orientation="horizontal">
                <Input placeholder="Songs suchen..."/>
                <Button size="icon"><XIcon/></Button>
                <Button size="icon" variant="secondary"><Search/></Button>
            </Field>
            <Field orientation="horizontal">
                <InputGroup>
                    <InputGroupInput placeholder="Spotify durchsuchen..."/>
                    <InputGroupAddon align="inline-end">
                        <InputGroupButton variant="ghost" size="icon-xs"><XIcon/></InputGroupButton>
                    </InputGroupAddon>
                </InputGroup>
                <Button size="icon" variant="secondary"><Search/></Button>
            </Field>
        </div>
    )
}