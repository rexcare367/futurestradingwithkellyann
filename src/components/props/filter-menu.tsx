"use client"

import { ChevronDown } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"

export type FilterOption = { value: string; label: string; count: number; icon?: React.ReactNode }

export function FilterMenu({
  label,
  hint,
  options,
  selected,
  onToggle,
}: {
  label: string
  hint?: string
  options: FilterOption[]
  selected: string[]
  onToggle: (value: string) => void
}) {
  const chosen = options.filter((option) => selected.includes(option.value)).map((option) => option.label).join(", ")
  return (
    <Popover>
      <div className="grid min-w-0 gap-1.5 text-[13px] font-semibold">
        <span aria-hidden>{label}</span>
        <PopoverTrigger
          aria-label={`${label}: ${chosen || "All"}`}
          className={cn(
            "flex h-11 w-full min-w-0 items-center justify-between gap-2 rounded-lg border border-foreground/25 bg-popover px-3 text-sm font-medium transition-colors hover:border-brand",
            chosen && "border-brand",
          )}
        >
          <span className="truncate">{chosen || "All"}</span>
          <ChevronDown className="size-4 shrink-0 opacity-70" aria-hidden />
        </PopoverTrigger>
      </div>
      <PopoverContent align="start" className="w-64 p-1.5">
        {hint && <p className="px-2 pt-1.5 pb-2 text-xs text-muted-foreground">{hint}</p>}
        <ul className="max-h-80 overflow-y-auto">
          {options.map((option) => {
            const checked = selected.includes(option.value)
            return (
              <li key={option.value}>
                <label
                  className={cn(
                    "flex min-h-9 cursor-pointer items-center gap-2.5 rounded-md px-2 text-sm transition-colors hover:bg-accent",
                    option.count === 0 && !checked && "text-muted-foreground",
                  )}
                >
                  <Checkbox checked={checked} onCheckedChange={() => onToggle(option.value)} />
                  {option.icon}
                  <span className="flex-1">{option.label}</span>
                  <span className="text-xs text-muted-foreground tabular-nums">{option.count}</span>
                </label>
              </li>
            )
          })}
        </ul>
      </PopoverContent>
    </Popover>
  )
}
