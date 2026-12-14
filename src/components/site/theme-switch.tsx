"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"

/**
 * Light/dark switch, made for the blue header and footer. The state is drawn
 * with `dark:` classes, so it is right on first paint.
 */
export function ThemeSwitch({ compact = false, className }: { /** Drops the word on phones. */ compact?: boolean; className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()
  return (
    <button
      type="button"
      aria-label="Switch between light and dark mode"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className={cn(
        "group inline-flex h-10 w-fit shrink-0 items-center gap-2.5 rounded-[3px] border border-white/25 bg-white/10 pr-3.5 pl-1 text-sm font-medium text-white transition-colors hover:border-white/60 hover:bg-white/15",
        compact && "max-sm:pr-1",
        className,
      )}
    >
      <span className="relative flex h-8 w-15 items-center justify-between rounded-[2px] bg-black/25 px-2">
        <span className="absolute top-1 left-1 size-6 rounded-[2px] bg-white shadow-sm transition-transform duration-300 ease-out dark:translate-x-7" />
        <Sun className="relative size-4 text-[#0b2f6b] transition-colors dark:text-white/70" aria-hidden />
        <Moon className="relative size-4 text-white/70 transition-colors dark:text-[#0b2f6b]" aria-hidden />
      </span>
      <span className={cn(compact && "max-sm:hidden")}>
        <span className="dark:hidden">Light</span>
        <span className="hidden dark:inline">Dark</span>
      </span>
    </button>
  )
}
