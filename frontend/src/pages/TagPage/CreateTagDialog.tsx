import TagColorPicker from "@/components/TagColorPicker";
import TagIconPicker from "@/components/TagIconPicker";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { TagColor, TagIcon } from "@/models/metadata/Tag";
import { TagPlus } from "lucide-react";
import { useState } from "react";

interface CreateTagDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onCreate: (tag: {
        label: string;
        color?: TagColor;
        icon?: TagIcon;
    }) => void;
    isCreating?: boolean;
}

export function CreateTagDialog({open, onOpenChange, onCreate, isCreating }: CreateTagDialogProps) {
    const [label, setLabel] = useState("");
    const [color, setColor] = useState<TagColor>("blue");
    const [icon, setIcon] = useState<TagIcon>("tag");

    function handleCreate() {
        if (!label.trim()) return;

        onCreate({
            label: label.trim(),
            color,
            icon,
        });

        setLabel("");
        // setColor("blue");
        // setIcon("tag");
        onOpenChange(false);
    }

    return ( 
        <Dialog open={open} onOpenChange={onOpenChange} disablePointerDismissal>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Tag erstellen</DialogTitle>
                </DialogHeader>
                <FieldGroup>
                    <Field>
                        <FieldLabel htmlFor="create-name">Name</FieldLabel>
                        <Input id="create-name" placeholder="Tag XY" required value={label} onChange={(e) => setLabel(e.target.value)}/>
                    </Field>
                    <Field>
                        <FieldLabel htmlFor="create-name">Farbe</FieldLabel>
                        <TagColorPicker value={color} onChange={setColor}/>
                    </Field>
                    <Field>
                        <FieldLabel htmlFor="create-name">Symbol</FieldLabel>
                        <TagIconPicker value={icon} onChange={setIcon}/>
                    </Field>
                </FieldGroup>
                <DialogFooter>
                    <DialogClose render={<Button variant="outline">Abbrechen</Button>} />
                    <Button onClick={handleCreate} disabled={!label.trim() || isCreating} >
                        <TagPlus />
                        Erstellen
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}