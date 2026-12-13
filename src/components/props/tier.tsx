import { BadgeCheck, CircleAlert, ShieldCheck, TriangleAlert } from "lucide-react"
import { TIERS, type Tier } from "@/lib/props"
import { cn } from "@/lib/utils"

const STYLE = {
  gold: { Icon: BadgeCheck, text: "text-gold", soft: "bg-gold-soft text-gold" },
  silver: { Icon: ShieldCheck, text: "text-silver", soft: "bg-silver-soft text-silver" },
  caution: { Icon: CircleAlert, text: "text-caution", soft: "bg-caution-soft text-caution" },
  warning: { Icon: TriangleAlert, text: "text-danger", soft: "bg-danger-soft text-danger" },
} satisfies Record<Tier, object>

/** Each rating has its own shape as well as colour, so it never depends on colour alone. */
export function TierIcon({ tier, className }: { tier: Tier; className?: string }) {
  const { Icon, text } = STYLE[tier]
  return <Icon className={cn("size-4 shrink-0", text, className)} aria-label={`${TIERS[tier].label}: ${TIERS[tier].meaning}`} />
}

export function TierBadge({ tier, className }: { tier: Tier; className?: string }) {
  const { Icon, soft } = STYLE[tier]
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold", soft, className)}>
      <Icon className="size-3.5" aria-hidden />
      {TIERS[tier].label}: {TIERS[tier].meaning}
    </span>
  )
}
