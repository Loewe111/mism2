import type { TagColor, TagIcon } from "@/models/metadata/Tag";
import { LucideBalloon, LucideDisc3, LucideFootprints, LucideFrown, LucideGauge, LucideGlobe, LucideHeart, LucideMic, LucideRabbit, LucideSave, LucideSmile, LucideSnail, LucideTag, LucideThumbsDown, LucideThumbsUp, LucideZap, type LucideIcon } from "lucide-react";

export const tagStyles: Record<TagColor, string> = {
    "red": "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300",
    "orange": "bg-orange-50 text-orange-700 dark:bg-orange-950 dark:text-orange-300",
    "amber": "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
    "yellow": "bg-yellow-50 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300",
    "lime": "bg-lime-50 text-lime-700 dark:bg-lime-950 dark:text-lime-300",
    "green": "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300",
    "emerald": "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
    "teal": "bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300",
    "cyan": "bg-cyan-50 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300",
    "sky": "bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300",
    "blue": "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
    "indigo": "bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300",
    "violet": "bg-violet-50 text-violet-700 dark:bg-violet-950 dark:text-violet-300",
    "purple": "bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300",
    "fuchsia": "bg-fuchsia-50 text-fuchsia-700 dark:bg-fuchsia-950 dark:text-fuchsia-300",
    "pink": "bg-pink-50 text-pink-700 dark:bg-pink-950 dark:text-pink-300",
    "rose": "bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-300",
}

export const tagIcons: Record<TagIcon, LucideIcon> = {
    "tag": LucideTag,
    "balloon": LucideBalloon,
    "zap": LucideZap,
    "heart": LucideHeart,
    "rabbit": LucideRabbit,
    "snail": LucideSnail,
    "save": LucideSave,
    "thumbs-up": LucideThumbsUp,
    "thumbs-down": LucideThumbsDown,
    "disc": LucideDisc3,
    "globe": LucideGlobe,
    "smile": LucideSmile,
    "frown": LucideFrown,
    "footprints": LucideFootprints,
    "mic": LucideMic,
    "gauge": LucideGauge
}