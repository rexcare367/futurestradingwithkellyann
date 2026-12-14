import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { PageHeader } from "@/components/site/page-header"
import { RangeChart } from "@/components/site/range-chart"
import { MOVES, formatLevel } from "@/lib/expected-moves"
import { cn } from "@/lib/utils"

type Params = { params: Promise<{ symbol: string }> }

export const dynamicParams = false
export const generateStaticParams = () => MOVES.map(({ slug }) => ({ symbol: slug }))

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { symbol } = await params
  const move = MOVES.find((m) => m.slug === symbol)
  if (!move) return {}
  return {
    title: `${move.symbol} Expected Move | ${move.market}`,
    description: `${move.description} Use the projected range and price levels to plan your trading session and assess risk.`,
    alternates: { canonical: `/expected-moves/${symbol}` },
  }
}

export default async function ExpectedMovePage({ params }: Params) {
  const { symbol } = await params
  const move = MOVES.find((m) => m.slug === symbol)
  if (!move) notFound()

  return (
    <>
      <PageHeader title={`${move.symbol} Expected Move`} crumbs={[{ label: "Expected Moves", href: "/expected-moves" }]} lead={move.market} />
      <div className="shell py-10 sm:py-14">
        <nav aria-label="Markets" className="flex flex-wrap gap-2">
          {MOVES.map((item) => (
            <Link
              key={item.symbol}
              href={`/expected-moves/${item.slug}`}
              aria-current={item === move ? "page" : undefined}
              className={cn(
                "btn inline-flex h-10 items-center border px-5 text-sm font-semibold transition-colors",
                item === move ? "border-primary bg-linear-to-br from-(--solid-from) to-(--solid-to) text-primary-foreground" : "border-input bg-linear-to-b from-card to-muted hover:border-primary/60 hover:to-accent",
              )}
            >
              {item.symbol}
            </Link>
          ))}
        </nav>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <section aria-labelledby="ranges" className="magic rounded-xl border bg-card p-6 sm:p-8">
            <h2 id="ranges" className="mb-8 text-2xl font-bold">Price ranges</h2>
            <RangeChart move={move} />
          </section>
          <section aria-labelledby="levels" className="magic rounded-xl border bg-card p-6 sm:p-8">
            <h2 id="levels" className="text-2xl font-bold">{move.symbol} Expected Moves</h2>
            <table className="mt-5 w-full text-sm">
              <tbody className="divide-y">
                {move.ranges.flatMap((range) => [
                  [`${range.label} High`, range.high] as const,
                  [`${range.label} Low`, range.low] as const,
                ]).map(([label, value]) => (
                  <tr key={label}>
                    <th scope="row" className="py-3 text-left font-normal text-muted-foreground">{label}</th>
                    <td className="py-3 text-right text-base font-semibold tabular-nums">{formatLevel(value, move.decimals)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>
      </div>
    </>
  )
}
