"use client"

import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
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
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" className={cn("h-10 bg-card", selected.length > 0 && "border-primary")}>
          {label}
          {selected.length > 0 && (
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-xs text-primary-foreground">
              {selected.length}
            </span>
          )}
          <ChevronDown className="opacity-60" />
        </Button>
      </PopoverTrigger>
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
