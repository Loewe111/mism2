import { Button } from "@/components/ui/button"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "@/components/theme-provider"

export default function ThemeButton() {
    const { theme, setTheme } = useTheme()

    const toggleTheme = () => {
        if (theme === "dark") {
            setTheme("light")
        } else {
            setTheme("dark")
        }
    }
    return (
        <Button onClick={toggleTheme} size="icon" variant="outline">
            {theme === "dark" ? (<Sun/>) : (<Moon/>)}
        </Button>
    )
}