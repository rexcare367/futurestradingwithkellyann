"use client"

import { Check, Scale } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { MAX_COMPARE, useCompare } from "@/store/compare"

export function CompareButton({ id, name, compact = false }: { id: number; name: string; compact?: boolean }) {
  const { ids, toggle } = useCompare()
  const active = ids.includes(id)

  function onClick(event: React.MouseEvent) {
    event.stopPropagation()
    if (!active && ids.length >= MAX_COMPARE) {
      toast.info(`You can compare ${MAX_COMPARE} accounts at a time.`, { description: "Remove one to add another." })
      return
    }
    toggle(id)
  }

  return (
    <Button
      type="button"
      size={compact ? "icon-sm" : "default"}
      variant={active ? "default" : "outline"}
      aria-pressed={active}
      aria-label={active ? `Remove ${name} from comparison` : `Add ${name} to comparison`}
      title={active ? "Remove from comparison" : "Add to comparison"}
      onClick={onClick}
    >
      {active ? <Check /> : <Scale />}
      {!compact && (active ? "Added to compare" : "Compare")}
    </Button>
  )
}
