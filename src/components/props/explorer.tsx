"use client"

import { useMemo, useState, useSyncExternalStore } from "react"
import { Columns3, LayoutGrid, Rows3, Search, X } from "lucide-react"
import { AccountCard } from "@/components/props/account-card"
import { AccountTable, type Sort, type SortKey } from "@/components/props/account-table"
import { FilterMenu } from "@/components/props/filter-menu"
import { TierIcon } from "@/components/props/tier"
import { Pager } from "@/components/site/pager"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { ESSENTIAL, FIELDS, type FieldKey } from "@/lib/fields"
import {
  ACCOUNTS, ACCOUNT_TYPES, DRAWDOWN_TYPES, MAX_COST, PLATFORMS, RULES, TIERS,
  activeFilterCount, matches, type Filters, type PropAccount, type Tier,
} from "@/lib/props"
import { cn } from "@/lib/utils"
import { useFinder } from "@/store/finder"

type ListKey = "tiers" | "accountTypes" | "drawdowns" | "platforms" | "rules"
const ALL = FIELDS.map((field) => field.key)
const PAGE_SIZES = [10, 20, 50, 100]

const PHONE = "(max-width: 767px)"
function Toggle({ label, on, onToggle }: { label: string; on: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={onToggle}
      className={cn(
        "inline-flex h-11 items-center gap-2.5 rounded-lg border px-3 text-sm font-medium transition-colors",
        on ? "border-brand bg-brand/20" : "border-foreground/20 hover:bg-foreground/10",
      )}
    >
      <span aria-hidden className={cn("relative h-4.5 w-8 rounded-full transition-colors", on ? "bg-brand" : "bg-foreground/25")}>
        <span className={cn("absolute top-0.5 left-0.5 size-3.5 rounded-full bg-white shadow-sm transition-transform", on && "translate-x-3.5")} />
      </span>
      {label}
    </button>
  )
}

function useIsPhone() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(PHONE)
      query.addEventListener("change", onChange)
      return () => query.removeEventListener("change", onChange)
    },
    () => window.matchMedia(PHONE).matches,
    () => false,
  )
}

function compare(a: PropAccount, b: PropAccount, { key, desc }: Sort) {
  const sort = key === "name" ? (x: PropAccount) => x.name : key === "news" ? (x: PropAccount) => Number(x.rules.News) : FIELDS.find((f) => f.key === key)!.sort
  const [x, y] = [sort(a), sort(b)]
  const order = typeof x === "string" ? x.localeCompare(String(y)) : x === y ? 0 : x < (y as number) ? -1 : 1
  return (desc ? -order : order) || a.cost - b.cost
}

export function Explorer() {
  const { filters, set, toggle, reset } = useFinder()
  const [sort, setSort] = useState<Sort>({ key: "totalCost", desc: false })
  const [columns, setColumns] = useState<FieldKey[]>(ESSENTIAL)
  const [showRules, setShowRules] = useState(false)
  const [view, setView] = useState<"table" | "cards">("table")
  const isPhone = useIsPhone()
  const [chosenSize, setChosenSize] = useState<number | null>(null)
  // Cards are tall, so phones start with a shorter page.
  const pageSize = chosenSize ?? (isPhone ? 10 : 20)
  const [page, setPage] = useState(0)

  // A new filter or sort starts again from the first page.
  const [seen, setSeen] = useState({ filters, sort })
  if (seen.filters !== filters || seen.sort !== sort) {
    setSeen({ filters, sort })
    setPage(0)
  }

  const results = useMemo(
    () => ACCOUNTS.filter((account) => matches(account, filters)).sort((a, b) => compare(a, b, sort)),
    [filters, sort],
  )
  const rows = results.slice(page * pageSize, (page + 1) * pageSize)

  /** How many accounts each option would leave, given every other filter. */
  function options(key: ListKey, values: { value: string; label: string; icon?: React.ReactNode }[]) {
    const others: Filters = { ...filters, [key]: [] }
    const pool = ACCOUNTS.filter((account) => matches(account, key === "rules" ? filters : others))
    return values.map((option) => ({
      ...option,
      count: pool.filter((account) => matches(account, { ...others, [key]: [option.value] })).length,
    }))
  }

  const plain = (values: readonly string[]) => values.map((value) => ({ value, label: value }))
  const menus: { key: ListKey; label: string; hint?: string; values: { value: string; label: string; icon?: React.ReactNode }[] }[] = [
    { key: "drawdowns", label: "Drawdown type", values: plain(DRAWDOWN_TYPES) },
    { key: "platforms", label: "Platform", hint: "Shows accounts that support any platform you pick.", values: plain(PLATFORMS) },
    { key: "accountTypes", label: "Account type", values: ACCOUNT_TYPES },
    { key: "rules", label: "Rules", hint: "Shows accounts that allow everything you pick.", values: plain(RULES) },
    {
      key: "tiers",
      label: "Rating",
      values: (Object.keys(TIERS) as Tier[]).map((tier) => ({
        value: tier,
        label: `${TIERS[tier].label}: ${TIERS[tier].meaning}`,
        icon: <TierIcon tier={tier} />,
      })),
    },
  ]
  const chips = menus.flatMap((menu) =>
    (filters[menu.key] as string[]).map((value) => ({
      id: `${menu.key}-${value}`,
      label: menu.values.find((option) => option.value === value)?.label ?? value,
      remove: () => toggle(menu.key, value),
    })),
  )
  if (filters.noDailyLoss) chips.push({ id: "dll", label: "No daily loss limit", remove: () => set({ noDailyLoss: false }) })
  if (filters.noConsistency) chips.push({ id: "consistency", label: "No consistency rule", remove: () => set({ noConsistency: false }) })
  if (filters.maxCost < MAX_COST) {
    chips.push({ id: "cost", label: `Up to $${filters.maxCost}`, remove: () => set({ maxCost: MAX_COST }) })
  }

  function onSort(key: SortKey) {
    setSort((current) => ({ key, desc: current.key === key ? !current.desc : false }))
  }

  const visibleFields = FIELDS.filter((field) => field.key === "totalCost" || columns.includes(field.key))
  const filterMenu = (menu: (typeof menus)[number]) => (
    <FilterMenu
      key={menu.key}
      label={menu.label}
      hint={menu.hint}
      options={options(menu.key, menu.values)}
      selected={filters[menu.key] as string[]}
      onToggle={(value) => toggle(menu.key, value)}
    />
  )

  return (
    <div>
      <div className="flex flex-col gap-3">
        <div className="glass grid gap-4 rounded-2xl p-4 sm:p-5">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-[2fr_1fr_1fr]">
            <label className="grid gap-1.5 text-[13px] font-semibold max-lg:col-span-2">
              Search
              <span className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
                <Input
                  type="search"
                  value={filters.query}
                  onChange={(event) => set({ query: event.target.value })}
                  placeholder="Firm, platform, code or price"
                  className="h-11 rounded-lg border-foreground/25 bg-popover pl-9 font-normal dark:bg-popover"
                />
              </span>
            </label>
            {menus.slice(0, 2).map(filterMenu)}
          </div>
          <div className="grid grid-cols-3 gap-3">{menus.slice(2).map(filterMenu)}</div>
          <div className="flex flex-wrap gap-2">
            <Toggle label="No daily loss limit" on={filters.noDailyLoss} onToggle={() => set({ noDailyLoss: !filters.noDailyLoss })} />
            <Toggle label="No consistency rule" on={filters.noConsistency} onToggle={() => set({ noConsistency: !filters.noConsistency })} />
            <Toggle label="News trading allowed" on={filters.rules.includes("News")} onToggle={() => toggle("rules", "News")} />
          </div>
        </div>

        <div className="flex min-h-9 flex-wrap items-center gap-2">
          <p aria-live="polite" className="mr-2 text-sm text-muted-foreground">
            <strong className="font-semibold text-foreground">{results.length}</strong> of {ACCOUNTS.length} accounts
          </p>
          {chips.map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={chip.remove}
              aria-label={`Remove filter ${chip.label}`}
              className="inline-flex h-8 animate-in items-center gap-1.5 rounded-full bg-secondary pr-2 pl-3 text-sm font-medium text-secondary-foreground transition-colors fade-in zoom-in-95 hover:bg-primary hover:text-primary-foreground"
            >
              {chip.label} <X className="size-3.5" />
            </button>
          ))}
          {activeFilterCount(filters) > 0 && (
            <Button variant="ghost" size="sm" onClick={reset}>
              Clear all
            </Button>
          )}
          <div className="ml-auto flex items-center gap-2">
            <Select value={sort.key + (sort.desc ? ":desc" : "")} onValueChange={(value) => {
              const [key, desc] = value.split(":")
              setSort({ key: key as SortKey, desc: Boolean(desc) })
            }}>
              <SelectTrigger aria-label="Sort accounts" className={view === "table" ? "bg-card md:hidden" : "bg-card"}>
                <SelectValue placeholder="Sort" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Name</SelectItem>
                <SelectItem value="name:desc">Name, Z to A</SelectItem>
                {FIELDS.flatMap((field) => [
                  <SelectItem key={field.key} value={field.key}>{field.label}, low to high</SelectItem>,
                  <SelectItem key={`${field.key}:desc`} value={`${field.key}:desc`}>{field.label}, high to low</SelectItem>,
                ])}
                <SelectItem value="news:desc">News trading allowed first</SelectItem>
                <SelectItem value="news">News trading not allowed first</SelectItem>
              </SelectContent>
            </Select>
            {view === "table" && (
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="hidden bg-card md:inline-flex">
                    <Columns3 /> Columns
                  </Button>
                </PopoverTrigger>
                <PopoverContent align="end" className="w-64 p-1.5">
                  <div className="flex gap-1 border-b p-1 pb-2">
                    <Button size="sm" variant="secondary" className="flex-1" onClick={() => { setColumns(ESSENTIAL); setShowRules(false) }}>
                      Essentials
                    </Button>
                    <Button size="sm" variant="secondary" className="flex-1" onClick={() => { setColumns(ALL); setShowRules(true) }}>
                      All columns
                    </Button>
                  </div>
                  <ul className="mt-1 max-h-80 overflow-y-auto">
                    {FIELDS.filter((field) => field.key !== "totalCost").map((field) => (
                      <li key={field.key}>
                        <label className="flex min-h-9 cursor-pointer items-center gap-2.5 rounded-md px-2 text-sm hover:bg-accent">
                          <Checkbox
                            checked={columns.includes(field.key)}
                            onCheckedChange={(checked) =>
                              setColumns((current) => (checked ? [...current, field.key] : current.filter((key) => key !== field.key)))
                            }
                          />
                          {field.label}
                        </label>
                      </li>
                    ))}
                    <li>
                      <label className="flex min-h-9 cursor-pointer items-center gap-2.5 rounded-md px-2 text-sm hover:bg-accent">
                        <Checkbox checked={showRules} onCheckedChange={(checked) => setShowRules(checked === true)} />
                        Rules
                      </label>
                    </li>
                  </ul>
                </PopoverContent>
              </Popover>
            )}
            <ToggleGroup type="single" variant="outline" value={view} onValueChange={(value) => value && setView(value as typeof view)} className="hidden bg-card md:flex">
              <ToggleGroupItem value="table" aria-label="Table view"><Rows3 /></ToggleGroupItem>
              <ToggleGroupItem value="cards" aria-label="Card view"><LayoutGrid /></ToggleGroupItem>
            </ToggleGroup>
          </div>
        </div>
      </div>

      <div className="mt-3">
        {results.length === 0 ? (
          <div className="rounded-xl border border-dashed p-12 text-center">
            <p className="text-lg font-semibold">No account matches all of that</p>
            <p className="mx-auto mt-2 max-w-md text-muted-foreground">
              Remove a filter above, or raise your budget. The closest accounts usually differ by one rule.
            </p>
            <Button className="mt-5" onClick={reset}>Clear all filters</Button>
          </div>
        ) : (
          <>
            {view === "table" && (
              <div className="hidden md:block">
                <AccountTable accounts={rows} fields={visibleFields} showRules={showRules} sort={sort} onSort={onSort} />
              </div>
            )}
            <div className={view === "table" ? "grid gap-4 md:hidden" : "grid gap-4 md:grid-cols-2 xl:grid-cols-3"}>
              {rows.map((account) => <AccountCard key={account.id} account={account} />)}
            </div>
          </>
        )}
      </div>

      <Pager
        className="mt-5"
        total={results.length}
        page={page}
        pageSize={pageSize}
        pageSizes={PAGE_SIZES}
        onPage={setPage}
        onPageSize={(size) => { setChosenSize(size); setPage(0) }}
      />
    </div>
  )
}
