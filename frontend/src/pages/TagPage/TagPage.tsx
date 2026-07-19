import { TagItem } from "@/components/Tag";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { useCreateTag, useDeleteTag, useTags, useUpdateTag } from "@/hooks/tagHooks";
import { type TagData } from "@/models/metadata/Tag";
import { TagPlus, XIcon } from "lucide-react";
import { useState } from "react";
import { DeleteTagDialog } from "./DeleteTagDialog";
import { CreateTagDialog } from "./CreateTagDialog";
import { EditTagDialog } from "./EditTagDialog";

export default function TagPage() {
    const [tagToDelete, setTagToDelete] = useState<TagData | null>(null);
    const [createOpen, setCreateOpen] = useState(false);
    const [tagToEdit, setTagToEdit] = useState<TagData | null>(null);

    const {data: tags} = useTags();
    const deleteTag = useDeleteTag();
    const createTag = useCreateTag();
    const updateTag = useUpdateTag();

    return (
        <div className="flex flex-col w-full gap-3 min-h-0">
            <Field orientation="horizontal">
                <InputGroup>
                    <InputGroupInput placeholder="Tag suchen..."/>
                    <InputGroupAddon align="inline-end">
                        <InputGroupButton variant="ghost" size="icon-xs"><XIcon/></InputGroupButton>
                    </InputGroupAddon>
                </InputGroup>
                <Button size="icon" variant="default" onClick={() => setCreateOpen(true)}><TagPlus/></Button>
            </Field>
            <div className="grid gap-3 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {tags?.map((tag)=>
                    <TagItem key={tag.id} tag={tag} onDeleteTag={()=>setTagToDelete(tag)} onEditTag={()=>{setTagToEdit(tag)}}/>
                )}
            </div>
            <DeleteTagDialog
                tag={tagToDelete}
                open={tagToDelete !== null}
                isDeleting={deleteTag.isPending}
                onOpenChange={(open) => {
                    if (!open) setTagToDelete(null);
                }}
                onConfirm={() => {
                    if (!tagToDelete) return;

                    deleteTag.mutate(
                        tagToDelete.id
                    );
                    setTagToDelete(null);
                }}
            />
            <CreateTagDialog
                open={createOpen}
                onOpenChange={setCreateOpen}
                isCreating={createTag.isPending}
                onCreate={(tag) => createTag.mutate(tag)}
            />
            <EditTagDialog
                key={tagToEdit?.id}
                tag={tagToEdit}
                onOpenChange={(open) => {
                    if (!open) setTagToEdit(null);
                }}
                onEdit={(tag) => updateTag.mutate(tag)}
            />
        </div>
    )
}