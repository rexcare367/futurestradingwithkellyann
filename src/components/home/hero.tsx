"use client"

import { useMemo } from "react"
import Image from "next/image"
import { ArrowDown } from "lucide-react"
import { motion } from "motion/react"
import { Backdrop, Beam } from "@/components/effects/backdrop"
import { CostMap, costToUnit, unitToCost } from "@/components/home/cost-map"
import { CopyCode } from "@/components/site/copy-code"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { ACCOUNTS, DRAWDOWN_TYPES, FIRM_COUNT, MAX_COST, RULES, activeFilterCount, matches } from "@/lib/props"
import { CODES } from "@/lib/site"
import { cn } from "@/lib/utils"
import { useFinder } from "@/store/finder"

const ease = [0.22, 1, 0.36, 1] as const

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

export function Hero() {
  const { filters, set, toggle, reset } = useFinder()
  const found = useMemo(() => ACCOUNTS.filter((account) => matches(account, filters)), [filters])
  const unit = filters.maxCost >= MAX_COST ? 1 : costToUnit(filters.maxCost)

  return (
    <section className="relative isolate overflow-hidden text-white">
      <Backdrop tone="deep" market />
      <div className="shell grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_1.15fr] lg:gap-14 lg:py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
          <div className="flex items-center gap-4">
            <span className="relative shrink-0 rounded-full p-1 shadow-[0_0_28px_rgb(13_202_240/0.45)]">
              <Image
                src="/images/brand/kelly-ann.png"
                alt="Illustration of Kelly Ann"
                width={288}
                height={288}
                priority
                className="size-20 rounded-full border-2 border-[#0dcaf0] object-cover sm:size-24"
              />
              <Beam />
            </span>
            <p className="max-w-64 text-sm leading-relaxed text-[#cde4f0]">
              <strong className="block text-base font-semibold text-white">Hi, I&apos;m Kelly Ann.</strong>
              Grandma, mom of an ARMY and a NAVY vet, and a full-time NQ futures trader.
            </p>
          </div>
          <h1 className="mt-7 text-5xl leading-[0.98] font-extrabold sm:text-6xl xl:text-7xl">
            Find the prop firm that <span className="text-magic on-deep">fits your strategy</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#dcedf6]">
            Up-to-date pricing and rules for quality futures props: {ACCOUNTS.length} accounts from {FIRM_COUNT} firms.
            Use either code at my partner firms for the best current discounts.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <CopyCode code={CODES.primary} size="lg" tone="onDark" />
            <span className="text-sm text-[#cde4f0]">or</span>
            <CopyCode code={CODES.alternate} size="lg" tone="onDark" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease }}
          className="relative min-w-0 rounded-2xl bg-card bg-linear-to-br from-card via-card to-brand-soft p-4 text-card-foreground shadow-[0_24px_70px_-16px_rgb(13_202_240/0.4)] sm:p-6"
        >
          <Beam />
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-xl font-bold">Every account by total cost</h2>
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
              <a href="#prop-table">
                See the rules <ArrowDown />
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
