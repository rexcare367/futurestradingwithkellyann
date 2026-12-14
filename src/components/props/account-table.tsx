"use client"

import { ArrowDown, ArrowUp, ArrowUpDown, ArrowUpRight } from "lucide-react"
import { CompareButton } from "@/components/props/compare-button"
import { RuleList } from "@/components/props/rule-list"
import { TierIcon } from "@/components/props/tier"
import { CopyCode } from "@/components/site/copy-code"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import type { Field } from "@/lib/fields"
import type { PropAccount } from "@/lib/props"
import { cn } from "@/lib/utils"
import { useFinder } from "@/store/finder"

export type SortKey = "name" | Field["key"]
export type Sort = { key: SortKey; desc: boolean }

function SortHeader({
  label, hint, column, sort, onSort, className,
}: {
  label: string
  hint: string
  column: SortKey
  sort: Sort
  onSort: (key: SortKey) => void
  className?: string
}) {
  const active = sort.key === column
  const Icon = !active ? ArrowUpDown : sort.desc ? ArrowDown : ArrowUp
  return (
    <th
      scope="col"
      aria-sort={active ? (sort.desc ? "descending" : "ascending") : "none"}
      className={cn("sticky top-0 z-20 border-b bg-muted bg-linear-to-b from-secondary to-muted p-0 text-left align-bottom", className)}
    >
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            type="button"
            onClick={() => onSort(column)}
            className="group/sort flex w-full items-end gap-1.5 px-3 py-3 text-left text-xs leading-tight font-semibold transition-colors hover:text-primary"
          >
            <span className="max-w-24">{label}</span>
            <Icon className={cn("size-3.5 shrink-0 transition-opacity", active ? "text-primary" : "opacity-35 group-hover/sort:opacity-100")} aria-hidden />
          </button>
        </TooltipTrigger>
        <TooltipContent className="max-w-56">{hint}</TooltipContent>
      </Tooltip>
    </th>
  )
}

export function AccountTable({
  accounts, fields, showRules, sort, onSort,
}: {
  accounts: PropAccount[]
  fields: Field[]
  showRules: boolean
  sort: Sort
  onSort: (key: SortKey) => void
}) {
  const open = useFinder((s) => s.open)
  const [costField, ...otherFields] = fields

  return (
    <div className="relative max-h-[80vh] overflow-auto rounded-xl border border-primary/25 bg-card shadow-lift" tabIndex={0} role="region" aria-label="Prop account table">
      <table className="w-full border-separate border-spacing-0 text-sm">
        <thead>
          <tr>
            <SortHeader label="Prop Name" hint="Opens the full rules and Kelly Ann's notes." column="name" sort={sort} onSort={onSort} className="left-0 z-30 min-w-60" />
            {costField && <SortHeader label={costField.label} hint={costField.hint} column={costField.key} sort={sort} onSort={onSort} />}
            <th scope="col" className="sticky top-0 z-20 border-b bg-muted bg-linear-to-b from-secondary to-muted px-3 py-3 text-left align-bottom text-xs font-semibold">
              Promo Code
            </th>
            {otherFields.map((field) => (
              <SortHeader key={field.key} label={field.label} hint={field.hint} column={field.key} sort={sort} onSort={onSort} />
            ))}
            {showRules && (
              <th scope="col" className="sticky top-0 z-20 min-w-72 border-b bg-muted bg-linear-to-b from-secondary to-muted px-3 py-3 text-left align-bottom text-xs font-semibold">
                Rules
              </th>
            )}
            <th scope="col" className="sticky top-0 right-0 z-30 border-b bg-muted bg-linear-to-b from-secondary to-muted px-3 py-3">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {accounts.map((account) => (
            <tr key={account.id} onClick={() => open(account.id)} className="group cursor-pointer">
              <th scope="row" className="sticky left-0 z-10 border-b bg-card px-3 py-3 text-left font-medium transition-colors group-hover:bg-accent">
                <span className="flex items-center gap-2.5">
                  <TierIcon tier={account.tier} className="size-4.5" />
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation()
                      open(account.id)
                    }}
                    className="max-w-60 text-left leading-snug underline-offset-4 group-hover:underline"
                  >
                    {account.name}
                  </button>
                </span>
              </th>
              {costField && (
                <td className="border-b px-3 py-3 font-display text-lg font-bold transition-colors group-hover:bg-accent">
                  {account.totalCost}
                </td>
              )}
              <td className="border-b px-3 py-3 transition-colors group-hover:bg-accent">
                <CopyCode code={account.promoCode} size="sm" />
              </td>
              {otherFields.map((field) => {
                const lines = field.lines(account)
                const none = lines.length === 1 && /^none$/i.test(lines[0])
                return (
                  <td
                    key={field.key}
                    className={cn(
                      "border-b px-3 py-3 leading-snug tabular-nums transition-colors group-hover:bg-accent",
                      none && "text-muted-foreground",
                      field.key === "platforms" && "min-w-56",
                      field.key === "profitSplit" && "min-w-24",
                    )}
                  >
                    {field.key === "platforms" ? lines.join(", ") : lines.map((line, i) => (
                      <span key={line} className={cn("block", field.key !== "profitSplit" && "whitespace-nowrap", i > 0 && "text-muted-foreground", field.key !== "profitSplit" && line.length > 12 && "min-w-28 whitespace-normal")}>
                        {line}
                      </span>
                    ))}
                  </td>
                )
              })}
              {showRules && (
                <td className="border-b px-3 py-3 transition-colors group-hover:bg-accent">
                  <RuleList account={account} />
                </td>
              )}
              <td className="sticky right-0 z-10 border-b bg-card px-3 py-3 transition-colors group-hover:bg-accent">
                <span className="flex items-center gap-1">
                  <CompareButton id={account.id} name={account.name} compact />
                  <a
                    href={account.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(event) => event.stopPropagation()}
                    aria-label={`Visit ${account.firm}`}
                    title={`Visit ${account.firm}`}
                    className="grid size-8 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    <ArrowUpRight className="size-4" />
                  </a>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
