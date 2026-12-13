import { Check, X } from "lucide-react"
import { RULES, type PropAccount } from "@/lib/props"
import { cn } from "@/lib/utils"

export function RuleList({ account, className }: { account: PropAccount; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)}>
      {RULES.map((rule) => {
        const allowed = account.rules[rule]
        return (
          <li
            key={rule}
            className={cn(
              "inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium",
              allowed ? "bg-secondary text-secondary-foreground" : "bg-muted text-muted-foreground",
            )}
          >
            {allowed ? <Check className="size-3 text-primary" aria-hidden /> : <X className="size-3" aria-hidden />}
            {rule}
            <span className="sr-only">{allowed ? "allowed" : "not allowed"}</span>
          </li>
        )
      })}
    </ul>
  )
}
