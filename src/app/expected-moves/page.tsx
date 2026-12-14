import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { PageHeader } from "@/components/site/page-header"
import { RangeChart } from "@/components/site/range-chart"
import { MOVES, formatLevel } from "@/lib/expected-moves"

export const metadata: Metadata = {
  title: "Expected Moves | Futures Expected Moves | Daily Market Levels & Trading Ranges",
  description:
    "Explore futures expected moves and potential market ranges to identify key price levels, plan your trading sessions and manage risk more effectively.",
  alternates: { canonical: "/expected-moves" },
}

export default function ExpectedMovesPage() {
  return (
    <>
      <PageHeader title="Expected Moves" lead="Daily and weekly price ranges for five futures markets, to help you plan a session and size your risk." />
      <div className="shell py-12 sm:py-16">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MOVES.map((move) => (
            <li key={move.symbol}>
              <Link href={`/expected-moves/${move.slug}`} className="magic group block h-full rounded-xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lift">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-bold">{move.symbol} Expected Move</h2>
                    <p className="mt-0.5 text-sm text-muted-foreground">{move.market}</p>
                  </div>
                  <ArrowRight className="mt-1 size-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-brand" aria-hidden />
                </div>
                <div className="my-6"><RangeChart move={move} compact /></div>
                <p className="text-sm text-muted-foreground">
                  Daily:{" "}
                  <span className="font-semibold text-foreground tabular-nums">
                    {formatLevel(move.ranges[0].low, move.decimals)} to {formatLevel(move.ranges[0].high, move.decimals)}
                  </span>
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
