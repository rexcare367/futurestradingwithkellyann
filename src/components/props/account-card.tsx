"use client"

import { ArrowUpRight } from "lucide-react"
import { CompareButton } from "@/components/props/compare-button"
import { RuleList } from "@/components/props/rule-list"
import { TierIcon } from "@/components/props/tier"
import { CopyCode } from "@/components/site/copy-code"
import { Button } from "@/components/ui/button"
import type { PropAccount } from "@/lib/props"
import { useFinder } from "@/store/finder"

export function AccountCard({ account }: { account: PropAccount }) {
  const open = useFinder((s) => s.open)
  const facts: [string, string][] = [
    ["Drawdown", account.drawdown.join(" ")],
    ["Daily loss limit", account.dailyLossLimit],
    ["Consistency eval", account.consistencyEval],
    ["Days to payout", account.daysToPayout],
  ]
  return (
    <article className="group relative flex flex-col rounded-xl border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <TierIcon tier={account.tier} /> {account.accountType}
          </p>
          <h3 className="mt-1 text-lg leading-tight font-bold">
            <button type="button" onClick={() => open(account.id)} className="text-left after:absolute after:inset-0 after:rounded-xl">
              {account.name}
            </button>
          </h3>
        </div>
        <p className="font-display text-2xl leading-none font-bold">{account.totalCost}</p>
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="font-medium">{value}</dd>
          </div>
        ))}
      </dl>
      <RuleList account={account} className="mt-4 mb-5" />
      <div className="relative z-10 mt-auto flex flex-wrap items-center gap-2">
        <CopyCode code={account.promoCode} />
        <Button asChild>
          <a href={account.url} target="_blank" rel="noopener noreferrer">
            Visit <ArrowUpRight />
          </a>
        </Button>
        <span className="ml-auto">
          <CompareButton id={account.id} name={account.name} compact />
        </span>
      </div>
    </article>
  )
}
