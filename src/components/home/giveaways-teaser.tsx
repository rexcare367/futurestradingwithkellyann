import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Backdrop, Beam } from "@/components/effects/backdrop"
import { Button } from "@/components/ui/button"
import { WINNER_MONTHS } from "@/lib/winners"

export function GiveawaysTeaser() {
  const month = WINNER_MONTHS[0]
  const recent = month.rows.filter((row) => row.prize && row.platform === "Discord" && !row.winner.startsWith("Code Drop")).slice(0, 6)
  return (
    <section aria-labelledby="giveaways" className="shell py-16 sm:py-24">
      <div className="relative isolate grid gap-10 overflow-hidden rounded-2xl p-6 text-white shadow-lift sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-14">
        <Backdrop tone="deep" />
        <Beam />
        <div className="flex flex-col">
          <h2 id="giveaways" className="text-3xl leading-tight font-bold sm:text-5xl">Trader Giveaways <span className="text-magic on-deep">&amp; Winners!</span></h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed">
            Check out our latest trading giveaways, see how to participate, and view past winners.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-6">
            {[month.stats[0], month.stats[3]].map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="text-sm text-[#cde4f0]">{stat.label}, {month.label}</dt>
                <dd className="font-display text-4xl font-bold tracking-tight">{stat.value}</dd>
              </div>
            ))}
          </dl>
          <Button asChild size="lg" variant="light" className="mt-8 w-fit">
            <Link href="/giveaways">See how to enter <ArrowRight /></Link>
          </Button>
        </div>
        <div>
          <h3 className="font-sans font-semibold tracking-normal">Recent winners</h3>
          <ul className="mt-3 divide-y divide-white/15 border-y border-white/15">
            {recent.map((row) => (
              <li key={row.winner + row.prize} className="flex items-baseline justify-between gap-4 py-3">
                <span className="min-w-0 truncate font-medium">{row.winner}</span>
                <span className="shrink-0 text-right text-sm text-[#cde4f0]">{row.prop} {row.prize}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
