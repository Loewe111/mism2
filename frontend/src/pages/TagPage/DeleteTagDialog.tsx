import TagInline from "@/components/Tag";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogMedia, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Spinner } from "@/components/ui/spinner";
import type { TagData } from "@/models/metadata/Tag";
import { Trash } from "lucide-react";


interface DeleteTagDialogProps {
    tag: TagData | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onConfirm: () => void;
    isDeleting: boolean;
}

export function DeleteTagDialog({tag, open, onOpenChange, onConfirm, isDeleting}: DeleteTagDialogProps) {
    if (tag === null ) return
    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
                        <Trash />
                    </AlertDialogMedia>
                    <AlertDialogTitle>Tag löschen?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Der Tag <TagInline tag={tag}/> und alle Verweise werden permanent gelöscht.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter>
                    <AlertDialogCancel>Abbrechen</AlertDialogCancel>
                    <AlertDialogAction variant="destructive" disabled={isDeleting} onClick={onConfirm}>
                        {isDeleting && <Spinner data-icon="inline-start" />}
                        Löschen
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}