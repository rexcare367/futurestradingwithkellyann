"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Check, Plus, X } from "lucide-react"
import { TierBadge, TierIcon } from "@/components/props/tier"
import { CopyCode } from "@/components/site/copy-code"
import { Button } from "@/components/ui/button"
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { FIELDS } from "@/lib/fields"
import { ACCOUNTS, ACCOUNT_BY_ID, RULES } from "@/lib/props"
import { cn } from "@/lib/utils"
import { MAX_COMPARE, useCompare } from "@/store/compare"
import { useFinder } from "@/store/finder"

function AddAccount() {
  const { ids, toggle } = useCompare()
  const [open, setOpen] = useState(false)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="lg" disabled={ids.length >= MAX_COMPARE}><Plus /> Add an account</Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-80 p-0">
        <Command>
          <CommandInput placeholder="Search accounts…" />
          <CommandList>
            <CommandEmpty>No account by that name.</CommandEmpty>
            {ACCOUNTS.filter((account) => !ids.includes(account.id)).map((account) => (
              <CommandItem key={account.id} value={`${account.name} ${account.id}`} onSelect={() => { toggle(account.id); setOpen(false) }}>
                <TierIcon tier={account.tier} />
                <span className="flex-1">{account.name}</span>
                <span className="tabular-nums">{account.totalCost}</span>
              </CommandItem>
            ))}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

export function CompareView() {
  const { ids, remove, clear } = useCompare()
  const openAccount = useFinder((s) => s.open)
  const [differences, setDifferences] = useState(false)
  const accounts = ids.flatMap((id) => ACCOUNT_BY_ID.get(id) ?? [])

  if (accounts.length === 0) {
    return (
      <div className="rounded-xl border border-dashed p-10 text-center sm:p-16">
        <h2 className="text-2xl font-bold">Pick your first account</h2>
        <p className="mx-auto mt-2 max-w-md text-muted-foreground">
          Add up to {MAX_COMPARE} accounts here, or use the scale button on any row of the prop table.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <AddAccount />
          <Button asChild size="lg"><Link href="/#prop-table">Browse the prop table</Link></Button>
        </div>
      </div>
    )
  }

  const cheapest = Math.min(...accounts.map((account) => account.cost))
  const rows = [
    ...FIELDS.map((field) => ({
      label: field.label,
      values: accounts.map((account) => field.lines(account).join(field.key === "platforms" ? ", " : " ")),
      rule: false,
    })),
    ...RULES.map((rule) => ({
      label: rule,
      values: accounts.map((account) => (account.rules[rule] ? "Yes" : "No")),
      rule: true,
    })),
  ].filter((row) => !differences || new Set(row.values).size > 1)

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <AddAccount />
        <Button
          variant={differences ? "default" : "outline"}
          size="lg"
          aria-pressed={differences}
          disabled={accounts.length < 2}
          onClick={() => setDifferences((v) => !v)}
        >
          Show differences only
        </Button>
        <Button variant="ghost" size="lg" onClick={clear}>Clear all</Button>
      </div>
      <div className="max-h-[85vh] overflow-auto rounded-xl border border-primary/25 bg-card shadow-lift" tabIndex={0} role="region" aria-label="Account comparison">
        <table className="w-full border-separate border-spacing-0 text-sm">
          <thead>
            <tr>
              <td className="sticky top-0 left-0 z-30 w-40 min-w-32 border-b bg-card p-4" />
              {accounts.map((account) => (
                <th key={account.id} scope="col" className="sticky top-0 z-20 min-w-56 border-b border-l bg-card p-4 text-left align-top font-normal">
                  <div className="flex items-start justify-between gap-2">
                    <TierBadge tier={account.tier} />
                    <button type="button" onClick={() => remove(account.id)} aria-label={`Remove ${account.name}`} className="-mt-1 -mr-1 grid size-8 place-items-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground">
                      <X className="size-4" />
                    </button>
                  </div>
                  <button type="button" onClick={() => openAccount(account.id)} className="mt-3 block text-left font-display text-lg leading-tight font-bold underline-offset-4 hover:underline">
                    {account.name}
                  </button>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <CopyCode code={account.promoCode} size="sm" />
                    <a href={account.url} target="_blank" rel="noopener noreferrer" className="inline-flex h-7 items-center gap-1 rounded-md bg-primary px-2.5 text-xs font-medium text-primary-foreground hover:bg-primary/90">
                      Visit <ArrowUpRight className="size-3.5" />
                    </a>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="group">
                <th scope="row" className="sticky left-0 z-10 border-b bg-card p-4 text-left align-top font-medium text-muted-foreground transition-colors group-hover:bg-accent">{row.label}</th>
                {row.values.map((value, i) => (
                  <td key={accounts[i].id} className={cn("border-b border-l p-4 align-top leading-relaxed tabular-nums transition-colors group-hover:bg-accent", /^none$/i.test(value) && "text-muted-foreground")}>
                    {row.rule ? (
                      <span className={cn("inline-flex items-center gap-1.5", value === "No" && "text-muted-foreground")}>
                        {value === "Yes" ? <Check className="size-4 text-primary" aria-hidden /> : <X className="size-4" aria-hidden />} {value}
                      </span>
                    ) : row.label === "$50K Total Cost" ? (
                      <span className="flex items-baseline gap-2">
                        <span className="font-display text-xl font-bold">{value}</span>
                        {accounts.length > 1 && accounts[i].cost === cheapest && <span className="text-xs font-medium text-primary">Lowest cost</span>}
                      </span>
                    ) : value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
