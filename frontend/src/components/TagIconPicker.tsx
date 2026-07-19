import { tagIcons, type TagIcon } from "@/models/metadata/Tag";
import { Paintbrush } from "lucide-react";
import { tagStyles } from "./TagStyles";
import { tagIcons as tagIcons_ } from "./TagStyles";

interface TagIconPickerProps {
    value: TagIcon;
    onChange: (color: TagIcon) => void;
}

export default function TagIconPicker({ value, onChange }: TagIconPickerProps) {
    return (
        <div className="grid grid-cols-8 gap-2 justify-items-center">
            {tagIcons.map((icon) => {
                const Icon = tagIcons_[icon];
                return <button
                    key={icon}
                    type="button"
                    onClick={() => onChange(icon)}
                    className={`
                        h-10
                        w-10
                        rounded-full
                        flex
                        items-center
                        justify-center
                        transition
                        hover:scale-110
                        ${value === icon && "outline-2 outline-primary outline-offset-1"}
                    `}
                >
                    <Icon/>
                </button>
            })}
        </div>
    );
}