"use client"

import { useRouter } from "next/navigation"
import { ArrowUpRight, Trophy } from "lucide-react"
import { FaDiscord } from "react-icons/fa6"
import { Backdrop } from "@/components/effects/backdrop"
import { TierIcon } from "@/components/props/tier"
import { CopyCode } from "@/components/site/copy-code"
import { Button } from "@/components/ui/button"
import { EMPTY_FILTERS, PICK_STATS } from "@/lib/props"
import { LINKS, RANKING_CRITERIA } from "@/lib/site"
import { useFinder } from "@/store/finder"

export function Picks() {
  const set = useFinder((s) => s.set)
  const router = useRouter()

  function showAccounts(firm: string) {
    set({ ...EMPTY_FILTERS, query: firm })
    router.push("/prop-rules")
  }

  return (
    <section aria-labelledby="picks" className="relative isolate">
      <Backdrop />
      <div className="shell grid gap-10 py-16 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="picks" className="text-3xl leading-tight font-bold sm:text-5xl">My picks for the <span className="text-magic">best prop firms</span></h2>
          <p className="mt-4 text-lg text-muted-foreground">These are the only props I currently partner with.</p>
          <h3 className="mt-8 font-sans font-semibold tracking-normal">My color-coded ranking is based on the following:</h3>
          <ul className="mt-3 space-y-2 text-muted-foreground">
            {RANKING_CRITERIA.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <span className="h-px w-4 bg-brand-strong" aria-hidden /> {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href={LINKS.discordServer} target="_blank" rel="noopener noreferrer"><FaDiscord /> Join My Discord Server</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={LINKS.winnersCircle} target="_blank" rel="noopener noreferrer"><Trophy /> Giveaway Winners List</a>
            </Button>
          </div>
        </div>

        <ol className="divide-y border-y">
          {PICK_STATS.map((pick) => (
            <li key={pick.name} className="group relative grid grid-cols-[3rem_1fr] items-center gap-x-3 gap-y-3 py-4 sm:grid-cols-[4rem_1fr_auto] sm:gap-x-5">
              <span className="pointer-events-none absolute inset-y-0 -inset-x-4 -z-0 scale-x-95 rounded-lg bg-linear-to-r from-accent via-brand-soft to-transparent opacity-0 transition-all duration-200 group-hover:scale-x-100 group-hover:opacity-100" aria-hidden />
              <span className="relative font-display text-3xl font-bold text-muted-foreground/70 tabular-nums transition-colors group-hover:text-brand">
                {pick.rank}
              </span>
              <div className="relative min-w-0">
                <a href={pick.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-display text-xl font-bold tracking-tight hover:underline hover:underline-offset-4">
                  {pick.name}
                  <TierIcon tier={pick.tier} />
                  <ArrowUpRight className="size-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                </a>
                <p className="text-sm text-muted-foreground">
                  From {pick.from}, payout from day {pick.fastestPayout}
                </p>
              </div>
              <div className="relative col-start-2 flex items-center gap-2 sm:col-start-auto sm:gap-4">
                <Button variant="outline" size="sm" onClick={() => showAccounts(pick.firm)}>
                  {pick.count} {pick.count === 1 ? "account" : "accounts"}
                </Button>
                <CopyCode code={pick.code} size="sm" className="h-8 sm:w-28" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
