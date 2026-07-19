export type TagColor = "red" | "orange" | "amber" | "yellow" | "lime" | "green" | "emerald" | "teal" | "cyan" | "sky" | "blue" | "indigo" | "violet" | "purple" | "fuchsia" | "pink" | "rose";
export const tagColors: TagColor[] = ["yellow", "amber", "orange", "red", "pink", "fuchsia", "purple", "violet", "indigo", "blue", "sky", "cyan", "teal", "emerald", "green", "lime" ];

export type TagIcon = "tag" | "balloon" | "zap" | "heart" | "rabbit" | "snail" | "save" | "disc" | "thumbs-up" | "thumbs-down" | "globe" | "smile" | "frown" | "footprints" | "mic" | "gauge";
export const tagIcons: TagIcon[] = [ "tag", "thumbs-up", "thumbs-down", "smile", "frown", "heart", "balloon", "zap", "gauge", "rabbit", "snail", "save", "disc", "globe", "footprints", "mic" ]

export interface TagData {
    id: string;
    label: string;
    color: TagColor;
    icon: TagIcon;
}