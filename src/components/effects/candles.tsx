const COUNT = 48
const STEP = 25
const WIDTH = COUNT * STEP
const HEIGHT = 300

/** A made-up but steady climb, the same on every render. */
const SERIES = (() => {
  let close = 232
  return Array.from({ length: COUNT }, (_, i) => {
    const open = close
    close = Math.round(232 - i * 3.3 + Math.sin(i * 0.55) * 26 + Math.sin(i * 1.7) * 12)
    const top = Math.min(open, close) - 8 - ((i * 7) % 11)
    const bottom = Math.max(open, close) + 8 + ((i * 5) % 13)
    return { x: i * STEP + STEP / 2, open, close, top, bottom }
  })
})()

const LINE = SERIES.map((c, i) => `${i ? "L" : "M"}${c.x} ${c.close - 34}`).join(" ")

/** Candles that stand up one by one behind the hero while a price line draws across them. */
export function Candles({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMax slice"
      className={`pointer-events-none absolute ${className}`}
    >
      <defs>
        <linearGradient id="price-line" x1="0" x2="1">
          <stop offset="0" stopColor="#2ff3ff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#2ff3ff" />
          <stop offset="1" stopColor="#a77bff" />
        </linearGradient>
      </defs>
      {SERIES.map((c, i) => {
        const up = c.close <= c.open
        return (
          <g key={c.x} className="candle" style={{ animationDelay: `${200 + i * 28}ms` }} opacity={0.3}>
            <path d={`M${c.x} ${c.top}V${c.bottom}`} stroke={up ? "#3fd0c0" : "#8b5cf6"} strokeWidth="1.5" />
            <rect
              x={c.x - 6}
              y={Math.min(c.open, c.close)}
              width="12"
              height={Math.max(Math.abs(c.open - c.close), 2)}
              rx="1.5"
              fill={up ? "#3fd0c0" : "#04112b"}
              stroke={up ? "#3fd0c0" : "#8b5cf6"}
            />
          </g>
        )
      })}
      <path
        d={LINE}
        pathLength={1}
        className="price-line"
        fill="none"
        stroke="url(#price-line)"
        strokeWidth="2"
        strokeLinejoin="round"
        opacity={0.55}
      />
    </svg>
  )
}
