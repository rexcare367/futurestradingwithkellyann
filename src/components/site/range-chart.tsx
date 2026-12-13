import { formatLevel, type ExpectedMove } from "@/lib/expected-moves"
import { cn } from "@/lib/utils"

/** Low-to-high bars on one shared price axis, so the bands can be read against each other. */
export function RangeChart({ move, compact = false }: { move: ExpectedMove; compact?: boolean }) {
  const min = Math.min(...move.ranges.map((r) => r.low))
  const max = Math.max(...move.ranges.map((r) => r.high))
  const at = (value: number) => ((value - min) / (max - min)) * 100
  const label = (value: number) => formatLevel(value, move.decimals)

  if (compact) {
    return (
      <div className="space-y-1.5" aria-hidden>
        {move.ranges.map((range) => (
          <div key={range.label} className="h-2">
            <div
              className="h-full rounded-full bg-primary/75 transition-colors duration-300 group-hover:bg-brand-strong"
              style={{ marginLeft: `${at(range.low).toFixed(2)}%`, width: `${(at(range.high) - at(range.low)).toFixed(2)}%` }}
            />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-7">
      {move.ranges.map((range) => {
        const left = at(range.low)
        const width = at(range.high) - left
        return (
          <div key={range.label} className="group grid gap-2 sm:grid-cols-[8rem_1fr] sm:items-center">
            <h3 className="font-sans text-sm font-medium tracking-normal text-muted-foreground transition-colors group-hover:text-foreground">
              {range.label} range
            </h3>
            <div className="px-0 sm:px-2">
              <div className="relative h-5 rounded bg-muted">
                <div
                  className={cn("absolute inset-y-0 rounded bg-primary transition-colors duration-200 group-hover:bg-brand-strong")}
                  style={{ left: `${left.toFixed(2)}%`, width: `${width.toFixed(2)}%` }}
                />
              </div>
              <div className="relative mt-1.5 flex justify-between text-sm font-semibold tabular-nums" style={{ marginLeft: `${left.toFixed(2)}%`, width: `${width.toFixed(2)}%` }}>
                <span>{label(range.low)}</span>
                <span>{label(range.high)}</span>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
