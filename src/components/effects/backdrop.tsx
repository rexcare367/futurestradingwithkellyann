import { cn } from "@/lib/utils"

type Candle = { x: number; top: number; height: number; high: number; low: number; up: boolean }

const VIEW = { width: 1440, height: 420, step: 24 }

/** A made-up price walk. Integer maths only, so server and browser draw the same one. */
const CANDLES: Candle[] = (() => {
  let seed = 4127
  const next = (span: number) => {
    seed = (seed * 1103 + 12345) % 65536
    return seed % span
  }
  let price = 330
  return Array.from({ length: VIEW.width / VIEW.step }, (_, i) => {
    const open = price
    const close = Math.min(375, Math.max(50, open - (next(75) - 33)))
    price = close
    const top = Math.min(open, close)
    const height = Math.max(4, Math.abs(open - close))
    return { x: i * VIEW.step + 12, top, height, high: top - 6 - next(22), low: top + height + 6 + next(22), up: close <= open }
  })
})()

const LINE = CANDLES.map((c, i) => `${i ? "L" : "M"}${c.x} ${c.up ? c.top : c.top + c.height}`).join("")

/** Left offset, size, duration and delay of each rising spark. */
const SPARKS = [
  [6, 3, 13, 0], [14, 2, 17, -6], [23, 4, 15, -11], [34, 2, 12, -3], [43, 3, 18, -14],
  [52, 2, 14, -8], [61, 3, 16, -2], [70, 2, 13, -10], [79, 4, 19, -5], [88, 2, 15, -13], [95, 3, 14, -7],
]

/**
 * Background effects for a section: drifting light, a fading grid and, where asked
 * for, a candlestick chart with a pulse running along the price. The parent
 * needs `relative isolate`. Purely decorative, so hidden from assistive tech.
 */
export function Backdrop({
  tone = "light", market = false, className,
}: {
  tone?: "light" | "deep"
  market?: boolean
  className?: string
}) {
  return (
    <div aria-hidden data-tone={tone} data-print="hide" className={cn("fx-backdrop", className)}>
      <div className="fx-aurora" />
      <div className="fx-grid" />
      {market && (
        <svg className="fx-market" viewBox={`0 0 ${VIEW.width} ${VIEW.height}`} preserveAspectRatio="xMidYMax slice">
          {CANDLES.map((c) => (
            <g key={c.x} className={c.up ? "fx-up" : "fx-down"}>
              <path d={`M${c.x} ${c.high}V${c.low}`} strokeWidth={1.5} />
              <rect x={c.x - 6} y={c.top} width={12} height={c.height} rx={1} />
            </g>
          ))}
          <path d={LINE} pathLength={100} className="fx-pulse" />
        </svg>
      )}
      {tone === "deep" && SPARKS.map(([left, size, duration, delay]) => (
        <span
          key={left}
          className="fx-spark"
          style={{ left: `${left}%`, width: size, height: size, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
        />
      ))}
    </div>
  )
}

/** A light that travels around the parent's border. The parent needs `relative`. */
export function Beam({ className }: { className?: string }) {
  return <span aria-hidden className={cn("fx-beam", className)} />
}
