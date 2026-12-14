"use client"

import { ArrowDown, ArrowUp, ArrowUpRight } from "lucide-react"
import { CompareButton } from "@/components/props/compare-button"
import { RuleList } from "@/components/props/rule-list"
import { TierIcon } from "@/components/props/tier"
import { CopyCode } from "@/components/site/copy-code"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { TABLE_LEAD, TABLE_PRICE, type Field, type FieldKey } from "@/lib/fields"
import { isNone, type PropAccount } from "@/lib/props"
import { cn } from "@/lib/utils"
import { useFinder } from "@/store/finder"

export type SortKey = "name" | "news" | FieldKey
export type Sort = { key: SortKey; desc: boolean }

const HEAD = "sticky top-0 z-20 border-b border-[#6fe9ff]/40 bg-table-head text-left text-[13px] leading-tight font-bold text-white"
const CELL = "border-b border-foreground/10 px-2.5 py-3"

const PILL = "inline-block rounded-full px-2.5 py-0.5 text-xs font-bold whitespace-nowrap"
const GOOD = "bg-positive-soft text-positive ring-1 ring-positive/40"
const STRICT = "bg-danger-soft text-danger ring-1 ring-danger/40"
const DRAWDOWN: Record<string, string> = {
  EOD: "bg-brand/15 text-brand",
  Intraday: "bg-gold-soft text-gold",
  Static: "bg-violet-soft text-violet",
}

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
  const Icon = sort.desc ? ArrowDown : ArrowUp
  return (
    <th scope="col" aria-sort={active ? (sort.desc ? "descending" : "ascending") : "none"} className={cn(HEAD, "p-0", className)}>
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            type="button"
            onClick={() => onSort(column)}
            className="flex w-full items-center gap-1.5 px-2.5 py-3.5 text-left transition-colors hover:text-[#2ff3ff]"
          >
            <span className="max-w-24">{label}</span>
            {active && <Icon className="size-3.5 shrink-0 text-[#2ff3ff]" aria-hidden />}
          </button>
        </TooltipTrigger>
        <TooltipContent className="max-w-56">{hint}</TooltipContent>
      </Tooltip>
    </th>
  )
}

/** Stands in for the firm's logo until Kelly Ann supplies the files. */
function FirmMark({ firm }: { firm: string }) {
  const initials = firm.split(" ").map((word) => word[0]).join("").slice(0, 2).toUpperCase()
  return (
    <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-lg border border-[#6fe9ff]/25 bg-[#03111d] font-display text-xs font-extrabold text-[#2cc3e6]">
      {initials}
    </span>
  )
}

function FieldCell({ field, account }: { field: Field; account: PropAccount }) {
  switch (field.key) {
    case "accountType":
      return (
        <td className={cn(CELL, "min-w-36 leading-snug font-medium")}>
          {account.plan}
          <span className="block text-xs font-normal text-muted-foreground">{account.accountType}</span>
        </td>
      )
    case "drawdown":
      return (
        <td className={cn(CELL, "whitespace-nowrap tabular-nums")}>
          <span className={cn(PILL, DRAWDOWN[account.drawdownType] ?? "bg-silver-soft text-silver")}>{account.drawdownType}</span>
          <span className="mt-1 block pl-1 text-xs text-muted-foreground">{account.drawdown[0]}</span>
        </td>
      )
    case "platforms": {
      const [first, ...others] = account.platforms
      return (
        <td className={cn(CELL, "font-medium")} title={account.platforms.join(", ")}>
          {first}
          {others.length > 0 && (
            <span className="block text-xs font-normal whitespace-nowrap text-muted-foreground">
              <span aria-hidden>+{others.length} more</span>
              <span className="sr-only">, {others.join(", ")}</span>
            </span>
          )}
        </td>
      )
    }
    case "dailyLossLimit":
    case "consistencyEval":
    case "consistencyPA": {
      const value = account[field.key]
      return <td className={CELL}><span className={cn(PILL, isNone(value) ? GOOD : STRICT)}>{value}</span></td>
    }
    case "totalCost":
      return (
        <td className={CELL}>
          <span className="inline-block rounded-full bg-linear-to-r from-[#ffe066] to-[#ffb020] px-3 py-1 text-[15px] font-extrabold whitespace-nowrap text-[#241400] tabular-nums shadow-[0_0_16px_-3px_rgb(255_200_60/0.75)]">
            {account.totalCost}
          </span>
        </td>
      )
    case "resetFee":
      return <td className={cn(CELL, "font-medium whitespace-nowrap tabular-nums")}>{account.resetFee}</td>
    default: {
      const split = field.key === "profitSplit"
      return (
        <td className={cn(CELL, "leading-snug tabular-nums", split && "min-w-24")}>
          {field.lines(account).map((line, i) => (
            <span key={line} className={cn("block", i > 0 && "text-muted-foreground", !split && (line.length > 12 ? "min-w-28" : "whitespace-nowrap"))}>
              {line}
            </span>
          ))}
        </td>
      )
    }
  }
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
  const pick = (keys: FieldKey[]) => keys.flatMap((key) => fields.find((field) => field.key === key) ?? [])
  const lead = pick(TABLE_LEAD)
  const price = pick(TABLE_PRICE)
  const extra = fields.filter((field) => !lead.includes(field) && !price.includes(field))
  const header = (field: Field) => (
    <SortHeader key={field.key} label={field.label} hint={field.hint} column={field.key} sort={sort} onSort={onSort} />
  )

  return (
    <div className="relative max-h-[80vh] overflow-auto rounded-2xl border border-(--glass-edge) shadow-[0_0_28px_-8px_rgb(111_233_255/0.3)]" tabIndex={0} role="region" aria-label="Prop account table">
      <table className="w-full border-separate border-spacing-0 text-sm">
        <thead>
          <tr>
            <SortHeader label="Firm" hint="Select a row for the full rules and Kelly Ann's notes." column="name" sort={sort} onSort={onSort} className="left-0 z-30" />
            {lead.map(header)}
            <SortHeader label="News Trading" hint="Whether you can trade through news events." column="news" sort={sort} onSort={onSort} />
            {price.map(header)}
            <th scope="col" className={cn(HEAD, "px-2.5 py-3.5")}>Promo Code</th>
            {extra.map(header)}
            {showRules && <th scope="col" className={cn(HEAD, "min-w-72 px-2.5 py-3.5")}>Rules</th>}
            <th scope="col" className={cn(HEAD, "px-2.5 py-3.5")}><span className="sr-only">Actions</span></th>
          </tr>
        </thead>
        <tbody>
          {accounts.map((account) => (
            <tr
              key={account.id}
              onClick={() => open(account.id)}
              className="group cursor-pointer bg-(--row-a) transition-colors even:bg-(--row-b) hover:bg-(--row-hover)"
            >
              <th scope="row" className={cn(CELL, "sticky left-0 z-10 bg-inherit text-left font-semibold")}>
                <span className="flex items-center gap-2.5">
                  <FirmMark firm={account.firm} />
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation()
                      open(account.id)
                    }}
                    aria-label={`${account.name}: full rules`}
                    className="min-w-24 text-left leading-snug underline-offset-4 group-hover:underline"
                  >
                    {account.firm}
                  </button>
                  <TierIcon tier={account.tier} className="ml-auto" />
                </span>
              </th>
              {lead.map((field) => <FieldCell key={field.key} field={field} account={account} />)}
              <td className={CELL}><span className={cn(PILL, account.rules.News ? GOOD : STRICT)}>{account.rules.News ? "Yes" : "No"}</span></td>
              {price.map((field) => <FieldCell key={field.key} field={field} account={account} />)}
              <td className={CELL}><CopyCode code={account.promoCode} size="sm" tone="mint" className="h-8 rounded-full px-3" /></td>
              {extra.map((field) => <FieldCell key={field.key} field={field} account={account} />)}
              {showRules && <td className={CELL}><RuleList account={account} /></td>}
              <td className={CELL}>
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
