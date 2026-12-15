"use client"

import { useMemo, useState, type ReactNode } from "react"
import { ArrowDown, ArrowUp } from "lucide-react"
import { CodePill } from "@/components/ui/copy-code"
import { FirmLogo } from "@/components/ui/firm-logo"
import type { Account } from "@/lib/accounts"
import { OUT } from "@/lib/site"

const ALL = "All"

type SortKey = "firm" | "plan" | "drawdown" | "platforms" | "dailyLoss" | "consistency" | "news" | "price" | "reset"

const COLUMNS: { key: SortKey; label: string; right?: boolean }[] = [
  { key: "firm", label: "Firm" },
  { key: "plan", label: "Account Type" },
  { key: "drawdown", label: "Drawdown" },
  { key: "platforms", label: "Platform" },
  { key: "dailyLoss", label: "Daily Loss Limit" },
  { key: "consistency", label: "Consistency" },
  { key: "news", label: "News Trading" },
  { key: "price", label: "Price", right: true },
  { key: "reset", label: "Reset Fee", right: true },
]

const amount = (value: string | null) => Number(value?.replace(/,/g, "").match(/\d+(\.\d+)?/)?.[0] ?? 0)

const SORT: Record<SortKey, (account: Account) => string | number> = {
  firm: (a) => a.firm,
  plan: (a) => a.plan,
  drawdown: (a) => a.drawdown,
  platforms: (a) => a.platforms[0],
  dailyLoss: (a) => amount(a.dailyLoss),
  consistency: (a) => amount(a.consistency),
  news: (a) => Number(!a.news),
  price: (a) => a.price,
  reset: (a) => a.reset,
}

const DRAWDOWN_LOOK: Record<string, string> = {
  EOD: "bg-aqua/20 text-ice",
  Intraday: "bg-[#f5a524]/20 text-[#ffc65c]",
  Static: "bg-[#b65cf0]/25 text-[#d6a0ff]",
  EOT: "bg-[#7aa8ff]/25 text-[#b4ccff]",
}

const usd = (value: number) => `$${value.toLocaleString("en-US")}`

/** Green when the rule helps the trader, red when it restricts them. */
function Verdict({ good, children }: { good: boolean; children: ReactNode }) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-[13px] font-bold whitespace-nowrap ring-1 ${good ? "bg-[#3ff0a0]/20 text-[#6ffbb8] ring-[#3ff0a0]/50" : "bg-[#ff7a8a]/15 text-[#ff9aa6] ring-[#ff7a8a]/40"}`}
    >
      {children}
    </span>
  )
}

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
  const [sort, setSort] = useState<{ key: SortKey; direction: 1 | -1 }>({ key: "price", direction: 1 })
  const set = (change: Partial<typeof EMPTY>) => setFilters((current) => ({ ...current, ...change }))

  const drawdowns = useMemo(() => [...new Set(accounts.map((a) => a.drawdown))].sort(), [accounts])
  const platforms = useMemo(() => [...new Set(accounts.flatMap((a) => a.platforms))].sort(), [accounts])

  const rows = useMemo(() => {
    const words = filters.query.toLowerCase().split(/\s+/).filter(Boolean)
    const value = SORT[sort.key]
    return accounts
      .filter((a) => {
        const text = `${a.firm} ${a.plan}`.toLowerCase()
        return (
          words.every((word) => text.includes(word)) &&
          (filters.drawdown === ALL || a.drawdown === filters.drawdown) &&
          (filters.platform === ALL || a.platforms.includes(filters.platform)) &&
          (!filters.noDailyLoss || !a.dailyLoss) &&
          (!filters.noConsistency || !a.consistency) &&
          (!filters.news || a.news)
        )
      })
      .sort((a, b) => {
        const x = value(a)
        const y = value(b)
        return (typeof x === "string" ? x.localeCompare(String(y)) : x - Number(y)) * sort.direction
      })
  }, [accounts, filters, sort])

  const head = "sticky top-0 z-10 border-b border-frost/40 bg-[#1d3f8f] px-2 text-[13px] first:pl-4 font-bold whitespace-nowrap"

  return (
    <>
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

      <p role="status" className="mt-4 text-sm font-semibold">{rows.length} of {accounts.length} accounts</p>

      <div
        tabIndex={0}
        role="region"
        aria-label="Prop firm rules table"
        className="enter mt-2 max-h-[70vh] overflow-auto rounded-2xl border border-frost/40 shadow-[0_0_28px_-8px_rgba(111,233,255,.3)]"
        style={{ "--i": 2 } as React.CSSProperties}
      >
        <table className="w-full min-w-[980px] border-separate border-spacing-0 text-sm">
          <thead>
            <tr>
              {COLUMNS.map(({ key, label, right }) => {
                const active = sort.key === key
                const Arrow = sort.direction > 0 ? ArrowUp : ArrowDown
                return (
                  <th
                    key={key}
                    scope="col"
                    aria-sort={active ? (sort.direction > 0 ? "ascending" : "descending") : undefined}
                    className={`${head} ${right ? "text-right" : "text-left"} ${key === "firm" ? "sm:left-0 sm:z-20" : ""}`}
                  >
                    <button
                      type="button"
                      onClick={() => setSort({ key, direction: active && sort.direction > 0 ? -1 : 1 })}
                      className={`inline-flex min-h-[46px] items-center gap-1 transition-colors hover:text-aqua ${active ? "text-aqua" : ""}`}
                    >
                      {label}
                      {active && <Arrow className="size-3.5" />}
                    </button>
                  </th>
                )
              })}
              <th scope="col" className={`${head} text-left`}>Promo Code</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((a) => (
              <tr key={a.id} className="transition-colors odd:bg-[#0a1c3c] even:bg-[#0d2348] hover:bg-[#143a80] [&>td]:border-b [&>td]:border-white/10 [&>td]:px-2 [&>td]:py-3 [&>td:first-child]:pl-4">
                <td className="z-1 bg-inherit sm:sticky sm:left-0">
                  <a href={a.url} {...OUT} className="flex items-center gap-2.5 font-semibold whitespace-nowrap hover:text-aqua">
                    <FirmLogo name={a.firm} className="size-8" />
                    {a.firm}
                  </a>
                </td>
                <td className="min-w-[132px] font-medium">{a.plan}</td>
                <td>
                  <span className={`rounded-full px-2.5 py-0.5 text-[13px] font-bold ${DRAWDOWN_LOOK[a.drawdown] ?? "bg-white/15"}`}>{a.drawdown}</span>
                </td>
                <td className="min-w-[112px] font-medium">
                  {a.platforms[0]}
                  {a.platforms.length > 1 && (
                    <details className="text-[13px] text-white/85">
                      <summary className="w-fit cursor-pointer hover:text-aqua">+{a.platforms.length - 1} more</summary>
                      {a.platforms.slice(1).join(", ")}
                    </details>
                  )}
                </td>
                <td><Verdict good={!a.dailyLoss}>{a.dailyLoss ?? "No"}{a.dailyLossNote && "*"}</Verdict></td>
                <td>
                  <span className="flex flex-col items-start gap-1">
                    {(a.consistency?.split(" · ") ?? ["No"]).map((rule) => (
                      <Verdict key={rule} good={!a.consistency}>{rule}{a.consistencyNote && "*"}</Verdict>
                    ))}
                  </span>
                </td>
                <td><Verdict good={a.news}>{a.news ? "Yes" : "No"}</Verdict></td>
                <td className="text-right">
                  <span className="inline-block rounded-full bg-[linear-gradient(90deg,#ffe066,#ffb020)] px-3 py-1 text-[15px] font-extrabold text-[#241400] lining-nums tabular-nums shadow-[0_0_16px_-3px_rgba(255,200,60,.75)]">
                    {usd(a.price)}
                  </span>
                </td>
                <td className="text-right font-medium lining-nums tabular-nums">{a.reset ? usd(a.reset) : "None"}</td>
                <td className="pr-5!"><CodePill code={a.code} /></td>
              </tr>
            ))}
            {!rows.length && (
              <tr>
                <td colSpan={COLUMNS.length + 1} className="px-4 py-12 text-center text-[15px]">
                  No accounts match those filters.{" "}
                  <button type="button" className="font-bold text-aqua underline" onClick={() => setFilters(EMPTY)}>Reset filters</button>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="mt-3 max-w-3xl text-[13px] leading-relaxed text-white/90">
        Price is the total cost with the promo code shown, including any setup fee. * Extra conditions apply. Firms change prices
        and rules often, so confirm them on the firm’s site before you buy.
      </p>
    </>
  )
}
