"use client"

import { useMemo, useState, type ReactNode } from "react"
import { ArrowDown, ArrowUp, Check, Infinity as NoLimit, Minus, Star, TriangleAlert, X, type LucideIcon } from "lucide-react"
import { CodePill } from "@/components/ui/copy-code"
import { PlatformLogo } from "@/components/ui/platform-logo"
import { Tip, TooltipArea } from "@/components/ui/tooltip"
import type { Account, Tier } from "@/lib/accounts"
import { OUT } from "@/lib/site"
import { firstNumber, isNone } from "@/lib/values"

const ALL = "All"

type Column = {
  label: string
  /** What the column sorts by. Columns without it do not sort. */
  sort?: (account: Account) => string | number
  className?: string
  cell: (account: Account) => ReactNode
}

const DRAWDOWN_LOOK: Record<string, string> = {
  EOD: "bg-aqua/20 text-ice",
  Intraday: "bg-[#f5a524]/20 text-[#ffc65c]",
  Static: "bg-[#b65cf0]/25 text-[#d6a0ff]",
  EOT: "bg-[#7aa8ff]/25 text-[#b4ccff]",
}

const TIERS: Record<Tier, { label: string; color: string; Icon: LucideIcon }> = {
  gold: { label: "Gold", color: "text-[#ffc83d]", Icon: Star },
  silver: { label: "Silver", color: "text-[#d3deee]", Icon: Star },
  caution: { label: "Caution", color: "text-[#ff9aa6]", Icon: TriangleAlert },
}

function TierIcon({ tier }: { tier: Tier }) {
  const { label, color, Icon } = TIERS[tier]
  return (
    <Tip text={label} className={color}>
      <Icon className={`size-4 ${Icon === Star ? "fill-current" : ""}`} />
    </Tip>
  )
}

const usd = (value: number) => `$${value.toLocaleString("en-US")}`

/** A round icon: green when the rule helps the trader, red when it restricts them. */
function Badge({ text, good = true, Icon }: { text: string; good?: boolean; Icon: LucideIcon }) {
  return (
    <Tip text={text} className={`size-4 rounded-full ${good ? "bg-[#3ff0a0]/20 text-[#6ffbb8]" : "bg-[#ff7a8a]/20 text-[#ff9aa6]"}`}>
      <Icon className="size-[11px]" strokeWidth={3.5} />
    </Tip>
  )
}

/** The value, or an icon in place of "None". `none` is the tooltip that says what "None" means in that column. */
function orNone(value: string, none: string, { Icon = Minus, className = "" }: { Icon?: LucideIcon; className?: string } = {}) {
  if (!isNone(value)) return <span className={className}>{value}</span>
  const note = value.endsWith("*")
  return (
    <span className="inline-flex items-start gap-0.5">
      <Badge text={note ? `${none}. Extra conditions apply.` : none} Icon={Icon} />
      {note && <span aria-hidden>*</span>}
    </span>
  )
}

const RESTRICTS = "font-bold text-[#ff9aa6]"

const RULE_NAMES: Record<string, string> = { News: "News trading", Bots: "Bot trading", VPN: "VPN use", "Copy Trading": "Copy trading" }

const ruleText = (rule: string, allowed: boolean) => `${RULE_NAMES[rule] ?? rule} ${allowed ? "allowed" : "not allowed"}`

const lines = (values: string[]) => values.map((value) => <span key={value} className="block">{value}</span>)

const COLUMNS: Column[] = [
  {
    label: "Prop Name",
    sort: (a) => a.firm,
    className: "min-w-[124px] xl:max-[1439px]:min-w-[108px] text-left",
    cell: (a) => (
      <a href={a.url} {...OUT} className="flex items-start gap-1.5 hover:text-aqua">
        <TierIcon tier={a.tier} />
        <span>
          <span className="block font-bold">{a.firm}</span>
          {a.plan}
        </span>
      </a>
    ),
  },
  {
    label: "Total Cost",
    sort: (a) => a.price,
    cell: (a) => (
      <span className="inline-block rounded-full bg-[linear-gradient(90deg,#ffe066,#ffb020)] px-2.5 py-1 text-[14px] font-extrabold text-[#241400] lining-nums tabular-nums shadow-[0_0_16px_-3px_rgba(255,200,60,.75)]">
        {usd(a.price)}
      </span>
    ),
  },
  { label: "Promo Code", cell: (a) => <CodePill code={a.code} /> },
  { label: "Account Type", sort: (a) => a.accountType, cell: (a) => a.accountType },
  {
    label: "Platform",
    sort: (a) => a.platforms[0],
    cell: (a) => (
      // Exactly four logos wide: 4 × 24px and gaps, or 4 × 20px on small laptops.
      <span className="mx-auto flex w-[108px] flex-wrap items-center justify-center gap-1 xl:max-[1439px]:w-[86px] xl:max-[1439px]:gap-0.5">
        {a.platforms.map((name) => <PlatformLogo key={name} name={name} />)}
        {/* A single logo leaves room for its name. */}
        {a.platforms.length === 1 && <span aria-hidden className="w-full">{a.platforms[0]}</span>}
      </span>
    ),
  },
  { label: "Max Accounts", className: "min-w-[66px]", cell: (a) => lines(a.maxAccounts.map((value) => value.replace("Accounts", "Accts"))) },
  {
    label: "Drawdown",
    sort: (a) => firstNumber(a.drawdownAmount),
    cell: (a) => (
      <>
        <span className="block font-bold">{a.drawdownAmount}</span>
        <span className={`mt-1 inline-block rounded-full px-2 py-px font-bold ${DRAWDOWN_LOOK[a.drawdown] ?? "bg-white/15"}`}>{a.drawdown}</span>
      </>
    ),
  },
  { label: "Consistency Eval", sort: (a) => firstNumber(a.consistencyEval), cell: (a) => orNone(a.consistencyEval, "No consistency rule in the evaluation", { className: RESTRICTS }) },
  { label: "Consistency PA", sort: (a) => firstNumber(a.consistencyFunded), cell: (a) => orNone(a.consistencyFunded, "No consistency rule in the PA (funded) account", { className: RESTRICTS }) },
  { label: "Daily Loss Limit", sort: (a) => firstNumber(a.dailyLoss), cell: (a) => orNone(a.dailyLoss, "No daily loss limit", { Icon: NoLimit, className: RESTRICTS }) },
  { label: "Profit Target", sort: (a) => firstNumber(a.profitTarget), cell: (a) => orNone(a.profitTarget, "No profit target") },
  { label: "Days to Pass", sort: (a) => firstNumber(a.daysToPass), cell: (a) => orNone(a.daysToPass, "No minimum days to pass") },
  { label: "Days to Payout", sort: (a) => firstNumber(a.daysToPayout), cell: (a) => a.daysToPayout },
  { label: "Buffer", sort: (a) => firstNumber(a.buffer), cell: (a) => orNone(a.buffer, "No buffer required") },
  { label: "Max Payout", className: "min-w-[76px]", cell: (a) => (isNone(a.maxPayout[0]) ? orNone(a.maxPayout[0], "No maximum payout", { Icon: NoLimit }) : lines(a.maxPayout)) },
  { label: "Account Price", sort: (a) => firstNumber(a.accountPrice), cell: (a) => a.accountPrice },
  { label: "Setup Fee", sort: (a) => firstNumber(a.setupFee), cell: (a) => a.setupFee },
  { label: "Profit Split", sort: (a) => firstNumber(a.profitSplit), className: "min-w-[58px]", cell: (a) => a.profitSplit },
  {
    label: "Rules",
    cell: (a) => (
      <ul className="grid gap-px text-left whitespace-nowrap">
        {Object.entries(a.rules).map(([rule, allowed]) => (
          <li key={rule} className="flex items-center justify-between gap-1.5">
            <span aria-hidden>{rule}</span>
            <Badge text={ruleText(rule, allowed)} good={allowed} Icon={allowed ? Check : X} />
          </li>
        ))}
      </ul>
    ),
  },
]

/** An entry of the icon key above the table. */
const KEY = "flex items-center gap-1.5"

const PRICE = COLUMNS.findIndex((column) => column.label === "Total Cost")

function Toggle({ on, onChange, children }: { on: boolean; onChange: (on: boolean) => void; children: ReactNode }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-3 text-sm font-medium transition ${on ? "border-aqua bg-aqua/20 shadow-[0_0_16px_-4px_rgba(47,243,255,.6)]" : "border-white/20 hover:bg-white/10"}`}
    >
      <span className={`relative h-[18px] w-8 rounded-full transition-colors ${on ? "bg-aqua" : "bg-white/25"}`}>
        <span className={`absolute top-0.5 size-3.5 rounded-full transition-all ${on ? "left-4 bg-navy" : "left-0.5 bg-white"}`} />
      </span>
      {children}
    </button>
  )
}

function Select({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
  return (
    <label className="flex flex-col gap-1 text-[13px] font-semibold">
      {label}
      <select value={value} onChange={(event) => onChange(event.target.value)} className="field">
        {[ALL, ...options].map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  )
}

const EMPTY = { query: "", drawdown: ALL, platform: ALL, noDailyLoss: false, noConsistency: false, news: false }

export function PropTable({ accounts }: { accounts: Account[] }) {
  const [filters, setFilters] = useState(EMPTY)
  const [sort, setSort] = useState<{ column: number; direction: 1 | -1 }>({ column: PRICE, direction: 1 })
  const set = (change: Partial<typeof EMPTY>) => setFilters((current) => ({ ...current, ...change }))

  const drawdowns = useMemo(() => [...new Set(accounts.map((a) => a.drawdown))].sort(), [accounts])
  const platforms = useMemo(() => [...new Set(accounts.flatMap((a) => a.platforms))].sort(), [accounts])

  const rows = useMemo(() => {
    const words = filters.query.toLowerCase().split(/\s+/).filter(Boolean)
    const value = COLUMNS[sort.column].sort ?? (() => 0)
    return accounts
      .filter((a) => {
        const text = `${a.firm} ${a.plan}`.toLowerCase()
        return (
          words.every((word) => text.includes(word)) &&
          (filters.drawdown === ALL || a.drawdown === filters.drawdown) &&
          (filters.platform === ALL || a.platforms.includes(filters.platform)) &&
          (!filters.noDailyLoss || isNone(a.dailyLoss)) &&
          (!filters.noConsistency || (isNone(a.consistencyEval) && isNone(a.consistencyFunded))) &&
          (!filters.news || a.rules.News)
        )
      })
      .sort((a, b) => {
        const x = value(a)
        const y = value(b)
        return (typeof x === "string" ? x.localeCompare(String(y)) : x - Number(y)) * sort.direction
      })
  }, [accounts, filters, sort])

  return (
    <>
      <div className="wrap">
        <div className="glass-deep beam enter grid gap-4 rounded-2xl border border-frost/40 p-5 shadow-[0_0_28px_-8px_rgba(111,233,255,.35)]">
          <div className="grid gap-3 sm:grid-cols-[2fr_1fr_1fr]">
            <label className="flex flex-col gap-1 text-[13px] font-semibold">
              Search
              <input
                type="search"
                value={filters.query}
                onChange={(event) => set({ query: event.target.value })}
                placeholder="Firm or account…"
                className="field"
              />
            </label>
            <Select label="Drawdown type" value={filters.drawdown} options={drawdowns} onChange={(drawdown) => set({ drawdown })} />
            <Select label="Platform" value={filters.platform} options={platforms} onChange={(platform) => set({ platform })} />
          </div>
          <div className="flex flex-wrap gap-2">
            <Toggle on={filters.noDailyLoss} onChange={(noDailyLoss) => set({ noDailyLoss })}>No daily loss limit</Toggle>
            <Toggle on={filters.noConsistency} onChange={(noConsistency) => set({ noConsistency })}>No consistency rule</Toggle>
            <Toggle on={filters.news} onChange={(news) => set({ news })}>News trading allowed</Toggle>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm font-semibold">
          <p role="status">{rows.length} of {accounts.length} accounts</p>
          <ul aria-hidden className="flex flex-wrap gap-x-4 gap-y-2">
            {(Object.keys(TIERS) as Tier[]).map((tier) => <li key={tier} className={KEY}><TierIcon tier={tier} />{TIERS[tier].label}</li>)}
            <li className={KEY}><Badge text="Allowed" Icon={Check} />Allowed</li>
            <li className={KEY}><Badge text="Not allowed" good={false} Icon={X} />Not allowed</li>
            <li className={KEY}><Badge text="No limit" Icon={NoLimit} />No limit</li>
            <li className={KEY}><Badge text="None" Icon={Minus} />None</li>
          </ul>
        </div>
      </div>

      {/* Wider than the rest of the page, so that every column fits on a desktop screen. */}
      <div className="enter mx-auto mt-3 max-w-[1800px] px-3" style={{ "--i": 2 } as React.CSSProperties}>
        <div
          tabIndex={0}
          role="region"
          aria-label="Prop firm rules table"
          className="max-h-[80vh] overflow-auto rounded-2xl border border-frost/40 shadow-[0_0_28px_-8px_rgba(111,233,255,.3)]"
        >
          <TooltipArea>
            <table className="w-full border-separate border-spacing-0 text-center text-[12px] leading-[1.35] font-medium xl:max-[1439px]:text-[11px] min-[1600px]:text-[13px]">
              <thead>
                <tr>
                  {COLUMNS.map(({ label, sort: sortable, className = "" }, column) => {
                    const active = sort.column === column
                    const Arrow = sort.direction > 0 ? ArrowUp : ArrowDown
                    return (
                      <th
                        key={label}
                        scope="col"
                        aria-sort={active ? (sort.direction > 0 ? "ascending" : "descending") : undefined}
                        className={`sticky top-0 z-10 border-b border-frost/40 bg-[#1d3f8f] px-1 xl:max-[1439px]:px-0.5 font-bold first:pl-3 last:pr-3 sm:first:left-0 sm:first:z-20 ${className}`}
                      >
                        {sortable ? (
                          <button
                            type="button"
                            onClick={() => setSort({ column, direction: active && sort.direction > 0 ? -1 : 1 })}
                            className={`min-h-[56px] w-full text-[inherit] transition-colors hover:text-aqua ${column ? "" : "text-left"} ${active ? "text-aqua" : ""}`}
                          >
                            {/* The arrow stays on the line of the last word, to its right. */}
                            {label.slice(0, label.lastIndexOf(" ") + 1)}
                            <span className="whitespace-nowrap">
                              {label.slice(label.lastIndexOf(" ") + 1)}
                              {active && <Arrow className="ml-0.5 inline size-3 align-[-1.5px] xl:max-[1439px]:ml-0 xl:max-[1439px]:size-2.5 xl:max-[1439px]:align-[-1px]" strokeWidth={3} />}
                            </span>
                          </button>
                        ) : (
                          label
                        )}
                      </th>
                    )
                  })}
                </tr>
              </thead>
              <tbody>
                {rows.map((a) => (
                  <tr key={a.id} className="transition-colors odd:bg-[#0a1c3c] even:bg-[#0d2348] hover:bg-[#143a80]">
                    {COLUMNS.map(({ label, cell, className = "" }) => (
                      <td key={label} className={`border-b border-white/10 px-1 py-2 xl:max-[1439px]:px-0.5 first:bg-inherit first:pl-3 last:pr-3 sm:first:sticky sm:first:left-0 sm:first:z-1 ${className}`}>
                        {cell(a)}
                      </td>
                    ))}
                  </tr>
                ))}
                {!rows.length && (
                  <tr>
                    <td colSpan={COLUMNS.length} className="px-4 py-12 text-center text-[15px]">
                      No accounts match those filters.{" "}
                      <button type="button" className="font-bold text-aqua underline" onClick={() => setFilters(EMPTY)}>Reset filters</button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </TooltipArea>
        </div>
      </div>
      <div className="wrap">
        <p className="mt-3 max-w-3xl text-[13px] leading-relaxed text-white/90">
          Total cost is the account price with the promo code shown plus any setup fee. * Extra conditions apply. Firms change
          prices and rules often, so confirm them on the firm’s site before you buy.
        </p>
      </div>
    </>
  )
}
