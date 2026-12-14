"use client"

import { useMemo } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Beam } from "@/components/effects/backdrop"
import { CostMap, costToUnit, unitToCost } from "@/components/home/cost-map"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { ACCOUNTS, DRAWDOWN_TYPES, MAX_COST, RULES, activeFilterCount, matches } from "@/lib/props"
import { cn } from "@/lib/utils"
import { useFinder } from "@/store/finder"

function Choice({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "btn h-9 border px-3.5 text-sm font-medium transition-all duration-200 active:translate-y-px",
        active
          ? "border-primary bg-primary bg-linear-to-br from-(--solid-from) to-(--solid-to) text-primary-foreground"
          : "border-input bg-linear-to-b from-card to-muted hover:border-primary/60 hover:to-accent",
      )}
    >
      {label}
    </button>
  )
}

/** Narrows the accounts down by budget and rules. The choices carry over to the Prop Rules page. */
export function Finder() {
  const { filters, set, toggle, reset } = useFinder()
  const found = useMemo(() => ACCOUNTS.filter((account) => matches(account, filters)), [filters])
  const unit = filters.maxCost >= MAX_COST ? 1 : costToUnit(filters.maxCost)

  return (
    <section aria-labelledby="finder" className="shell grid gap-10 py-14 sm:py-20 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:gap-14">
      <div>
        <h2 id="finder" className="text-3xl leading-tight font-bold sm:text-5xl">
          Every account by <span className="text-magic">total cost</span>
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-pretty text-muted-foreground">
          Each dot is one account. Set your budget and the rules you need, then see every match side by side on the Prop
          Rules page.
        </p>
      </div>

      <div className="relative min-w-0 rounded-2xl bg-card bg-linear-to-br from-card via-card to-brand-soft p-4 text-card-foreground shadow-[0_24px_70px_-24px_rgb(47_243_255/0.35)] sm:p-6">
        <Beam />
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-xl font-bold">Your budget and rules</h3>
          <button
            type="button"
            onClick={reset}
            className={cn("text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline", !activeFilterCount(filters) && "invisible")}
          >
            Reset
          </button>
        </div>
        <div className="mt-4">
          <CostMap filters={filters} />
          <Slider
            aria-label="Maximum total cost"
            className="mt-2"
            min={0}
            max={1000}
            value={[Math.round(unit * 1000)]}
            onValueChange={([value]) => set({ maxCost: value >= 990 ? MAX_COST : unitToCost(value / 1000) })}
          />
          <p className="mt-3 text-sm text-muted-foreground">
            {filters.maxCost >= MAX_COST ? "Drag to set your budget" : <>Up to <strong className="font-semibold text-foreground">${filters.maxCost}</strong> all in</>}
          </p>
        </div>

        <fieldset className="mt-5">
          <legend className="text-sm font-medium">Drawdown type</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {DRAWDOWN_TYPES.map((type) => (
              <Choice key={type} label={type} active={filters.drawdowns.includes(type)} onClick={() => toggle("drawdowns", type)} />
            ))}
          </div>
        </fieldset>
        <fieldset className="mt-4">
          <legend className="text-sm font-medium">Must allow</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {RULES.map((rule) => (
              <Choice key={rule} label={rule} active={filters.rules.includes(rule)} onClick={() => toggle("rules", rule)} />
            ))}
          </div>
        </fieldset>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-5">
          <p aria-live="polite" className="text-sm text-muted-foreground">
            <strong className="font-display text-2xl font-bold text-foreground">{found.length}</strong>{" "}
            {found.length === 1 ? "account matches" : "accounts match"}
            {found.length > 0 && <>, from <strong className="font-semibold text-foreground">{found[0].totalCost}</strong></>}
          </p>
          <Button asChild size="lg">
            <Link href="/prop-rules">See the rules <ArrowRight /></Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
