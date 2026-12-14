"use client"

import { useState } from "react"
import { ArrowUpRight, Search } from "lucide-react"
import { TierIcon } from "@/components/props/tier"
import { CopyCode } from "@/components/site/copy-code"
import { Input } from "@/components/ui/input"
import type { Tier } from "@/lib/props"
import { RANKINGS, RISE_ALTERNATIVES, type RankedFirm } from "@/lib/rankings"
import { LINKS } from "@/lib/site"
import { cn } from "@/lib/utils"

const HEAD: Record<Tier, string> = {
  gold: "border-t-gold-mark from-gold-soft",
  silver: "border-t-silver-mark from-silver-soft",
  caution: "border-t-caution-mark from-caution-soft",
  warning: "border-t-danger-mark from-danger-soft",
}

function Firm({ firm }: { firm: RankedFirm }) {
  return (
    <li className="flex min-h-12 items-center justify-between gap-3 py-1.5">
      {firm.url ? (
        <a href={firm.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 font-medium underline-offset-4 hover:underline">
          {firm.name}
          <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </a>
      ) : <span className="font-medium">{firm.name}</span>}
      {firm.code && <CopyCode code={firm.code} size="sm" />}
    </li>
  )
}

export function RankingsBoard() {
  const [query, setQuery] = useState("")
  const q = query.trim().toLowerCase()
  const pick = (firms: RankedFirm[]) => firms.filter((firm) => firm.name.toLowerCase().includes(q))
  const warning = RANKINGS.find((group) => group.tier === "warning")!
  const recommended = RANKINGS.filter((group) => group.tier !== "warning")
  const total = [...RANKINGS.map((group) => group.firms), RISE_ALTERNATIVES].reduce((sum, firms) => sum + pick(firms).length, 0)

  return (
    <div>
      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <Input type="search" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Look up a firm" placeholder="Look up a firm before you buy" className="h-12 bg-card pl-11 text-base" />
      </div>
      {q && total === 0 && (
        <p className="mt-6 rounded-xl border border-dashed p-8 text-muted-foreground">
          “{query.trim()}” is not in the ranking. That is not a recommendation either way. Ask in{" "}
          <a className="link" href={LINKS.discordServer} target="_blank" rel="noopener noreferrer">Discord</a> before you buy.
        </p>
      )}

      <div className="mt-8 grid items-start gap-5 lg:grid-cols-3">
        {recommended.map((group) => {
          const firms = pick(group.firms)
          if (q && firms.length === 0) return null
          return (
            <section key={group.tier} aria-labelledby={`tier-${group.tier}`} className="magic overflow-hidden rounded-xl border bg-card transition-shadow duration-300 hover:shadow-lift">
              <header className={cn("border-t-4 bg-linear-to-br to-card p-5 lg:min-h-52", HEAD[group.tier])}>
                <h2 id={`tier-${group.tier}`} className="flex items-center gap-2 text-2xl font-bold">
                  <TierIcon tier={group.tier} className="size-6" /> {group.title}
                </h2>
                {group.tier === "gold" && <p className="mt-2 font-semibold">{group.summary}</p>}
                <p className="mt-2 text-sm leading-relaxed">{group.detail}</p>
              </header>
              <div className="flex flex-wrap items-center gap-2 border-b px-5 py-3 text-sm text-muted-foreground">
                {group.tier === "gold" ? (
                  <>Code <CopyCode code="ARMYNAVY" size="sm" /> for best current promo</>
                ) : (
                  <span>Check <a className="link" href={LINKS.propsaverCompare} target="_blank" rel="noopener noreferrer">PROPSAVER.com</a> for best current promo</span>
                )}
              </div>
              <ul className="divide-y px-5 py-1">{firms.map((firm) => <Firm key={firm.name} firm={firm} />)}</ul>
            </section>
          )
        })}
      </div>

      {(!q || pick(warning.firms).length > 0) && (
        <section aria-labelledby="tier-warning" className="magic mt-5 overflow-hidden rounded-xl border bg-card">
          <header className={cn("border-t-4 bg-linear-to-br to-card p-5 sm:p-6", HEAD.warning)}>
            <h2 id="tier-warning" className="flex items-center gap-2 text-2xl font-bold">
              <TierIcon tier="warning" className="size-6" /> {warning.title}
            </h2>
            <p className="mt-2 font-semibold text-danger">{warning.summary}</p>
            <p className="mt-1 max-w-3xl text-sm leading-relaxed">{warning.detail}</p>
          </header>
          <ul className="gap-x-8 p-5 sm:columns-2 sm:p-6 lg:columns-3 xl:columns-4">
            {pick(warning.firms).map((firm) => (
              <li key={firm.name} className="break-inside-avoid border-b py-2.5 text-sm font-medium">{firm.name}</li>
            ))}
          </ul>
        </section>
      )}

      {(!q || pick(RISE_ALTERNATIVES).length > 0) && (
        <section aria-labelledby="rise" className="magic mt-5 rounded-xl border bg-card p-5 sm:p-6">
          <h2 id="rise" className="text-2xl font-bold">Props with Rise Alternatives</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {pick(RISE_ALTERNATIVES).map((firm) => (
              <li key={firm.name}>
                <a href={firm.url ?? undefined} target="_blank" rel="noopener noreferrer" className="btn inline-flex h-10 items-center gap-1.5 border border-input bg-linear-to-b from-card to-muted px-4 text-sm font-medium transition-colors hover:border-primary hover:from-(--solid-from) hover:to-(--solid-to) hover:text-primary-foreground">
                  {firm.name} <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
