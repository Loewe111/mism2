import { tagColors, type TagColor } from "@/models/metadata/Tag";
import { Paintbrush } from "lucide-react";
import { tagStyles } from "./TagStyles";

interface TagColorPickerProps {
    value: TagColor;
    onChange: (color: TagColor) => void;
}

export default function TagColorPicker({ value, onChange }: TagColorPickerProps) {
    return (
        <div className="grid grid-cols-8 gap-2 justify-items-center">
            {tagColors.map((color) => (
                <button
                    key={color}
                    type="button"
                    onClick={() => onChange(color)}
                    className={`
                        h-10
                        w-10
                        rounded-full
                        ${tagStyles[color]}
                        flex
                        items-center
                        justify-center
                        transition
                        hover:scale-110
                        ${value === color && "outline-2 outline-primary outline-offset-1"}
                    `}
                >
                    <Paintbrush/>
                </button>
            ))}
        </div>
    );
}