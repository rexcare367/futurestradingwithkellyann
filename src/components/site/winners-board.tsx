"use client"

import { useMemo, useState } from "react"
import { ExternalLink, Search } from "lucide-react"
import { Pager } from "@/components/site/pager"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { WINNER_MONTHS } from "@/lib/winners"

const ALL = "all"

export function WinnersBoard() {
  const [monthId, setMonthId] = useState(WINNER_MONTHS[0].id)
  const [query, setQuery] = useState("")
  const [prop, setProp] = useState(ALL)
  const [page, setPage] = useState(0)
  const [pageSize, setPageSize] = useState(25)
  const month = WINNER_MONTHS.find((m) => m.id === monthId) ?? WINNER_MONTHS[0]

  const props = useMemo(
    () => [...new Set(month.rows.map((row) => row.prop))].filter(Boolean).sort((a, b) => a.localeCompare(b)),
    [month],
  )
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return month.rows.filter(
      (row) => (prop === ALL || row.prop === prop) && (!q || Object.values(row).join(" ").toLowerCase().includes(q)),
    )
  }, [month, query, prop])
  const shown = rows.slice(page * pageSize, (page + 1) * pageSize)

  return (
    <div>
      <Tabs
        value={monthId}
        onValueChange={(id) => {
          setMonthId(id)
          setProp(ALL)
          setPage(0)
        }}
      >
        <div className="no-scrollbar -mx-4 overflow-x-auto px-4">
          <TabsList aria-label="Winners by the month" className="h-11">
            {WINNER_MONTHS.map((m) => (
              <TabsTrigger key={m.id} value={m.id} className="px-4">{m.label}</TabsTrigger>
            ))}
          </TabsList>
        </div>
      </Tabs>

      <h3 className="mt-8 text-2xl font-bold sm:text-3xl">{month.title}</h3>
      <p className="mt-2 max-w-2xl text-muted-foreground">{month.lead}</p>
      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 border-y py-6 lg:grid-cols-4">
        {month.stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse">
            <dt className="text-sm text-muted-foreground">{stat.label}</dt>
            <dd className="font-display text-3xl font-bold tracking-tight">{stat.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 flex flex-wrap gap-2">
        <div className="relative min-w-0 grow basis-64">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setPage(0)
            }}
            aria-label="Search winners"
            placeholder="Search date, winner, prop, prize or platform…"
            className="h-10 bg-card pl-9"
          />
        </div>
        <Select
          value={prop}
          onValueChange={(value) => {
            setProp(value)
            setPage(0)
          }}
        >
          <SelectTrigger aria-label="Filter by prop" className="bg-card data-[size=default]:h-10"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>All props / prizes</SelectItem>
            {props.map((name) => <SelectItem key={name} value={name}>{name}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {shown.length === 0 ? (
        <p className="mt-4 rounded-xl border border-dashed p-10 text-center text-muted-foreground">No winners match your search.</p>
      ) : (
        <div className="mt-4 overflow-hidden rounded-xl border bg-card shadow-lift">
          <table className="w-full text-sm">
            <thead className="bg-linear-to-b from-secondary to-muted text-left text-xs max-md:sr-only">
              <tr>{["Date", "Winner", "Prop", "Prize", "Platform"].map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y">
              {shown.map((row, i) => (
                <tr key={`${page}-${i}`} className="transition-colors hover:bg-accent max-md:grid max-md:grid-cols-[1fr_auto] max-md:gap-x-4 max-md:px-4 max-md:py-3">
                  <td className="text-muted-foreground tabular-nums max-md:order-2 max-md:text-right md:px-4 md:py-3">{row.date}</td>
                  <td className="font-medium break-all max-md:order-1 md:px-4 md:py-3">{row.winner}</td>
                  <td className="max-md:order-3 max-md:text-muted-foreground md:px-4 md:py-3">{row.prop}</td>
                  <td className="max-md:order-4 max-md:text-right md:px-4 md:py-3">{row.prize}</td>
                  <td className="text-muted-foreground max-md:order-5 max-md:col-span-2 max-md:text-xs md:px-4 md:py-3">
                    {row.platform.startsWith("http") ? (
                      <a href={row.platform} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
                        Watch on YouTube <ExternalLink className="size-3.5" />
                      </a>
                    ) : row.platform}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pager className="mt-5" total={rows.length} page={page} pageSize={pageSize} pageSizes={[25, 50, 100]} onPage={setPage} onPageSize={(size) => { setPageSize(size); setPage(0) }} />
    </div>
  )
}
