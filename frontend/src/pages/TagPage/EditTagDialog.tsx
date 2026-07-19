import TagColorPicker from "@/components/TagColorPicker";
import TagIconPicker from "@/components/TagIconPicker";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { TagColor, TagData, TagIcon } from "@/models/metadata/Tag";
import { Save } from "lucide-react";
import { useState } from "react";

interface EditTagDialogProps {
    tag: TagData | null
    onOpenChange: (open: boolean) => void;
    onEdit: (tag: {
        id: string;
        label: string;
        color?: TagColor;
        icon?: TagIcon;
    }) => void;
    isEditing?: boolean;
}

export function EditTagDialog({tag, onOpenChange, onEdit, isEditing }: EditTagDialogProps) {
    const [label, setLabel] = useState(tag?.label ?? "");
    const [color, setColor] = useState<TagColor>(tag?.color ?? "blue");
    const [icon, setIcon] = useState<TagIcon>(tag?.icon ?? "tag");

    function handleCreate() {
        if (!label.trim() || !tag) return;

        onEdit({
            id: tag.id,
            label: label.trim(),
            color,
            icon,
        });
        onOpenChange(false);
    }

    return ( 
        <Dialog open={tag !== null} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Tag bearbeiten</DialogTitle>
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
                    <Button onClick={handleCreate} disabled={!label.trim() || isEditing} >
                        <Save />
                        Speichern
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}