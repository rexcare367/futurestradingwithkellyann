"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { TierIcon } from "@/components/props/tier"
import { ACCOUNTS, MAX_COST, TIERS, matches, type Filters, type PropAccount, type Tier } from "@/lib/props"
import { cn } from "@/lib/utils"
import { useFinder } from "@/store/finder"

const DOMAIN: [number, number] = [28, 820]
const TICKS = [30, 50, 100, 200, 400, 800]
const DOT = 12
const GAP = 14
const LANES: Tier[] = ["gold", "silver", "caution"]
const FILL: Record<Tier, string> = {
  gold: "bg-gold-mark",
  silver: "bg-silver-mark",
  caution: "bg-caution-mark",
  warning: "bg-danger-mark",
}

const span = Math.log(DOMAIN[1] / DOMAIN[0])
/** Cost to a 0–1 position. Log scale, because prices bunch between $70 and $180. */
export const costToUnit = (cost: number) => Math.log(cost / DOMAIN[0]) / span
/** Rounded so server and browser print the same string. */
const percent = (unit: number) => `${(unit * 100).toFixed(2)}%`
export const unitToCost = (unit: number) => Math.round(DOMAIN[0] * Math.exp(unit * span))

type Dot = { account: PropAccount; x: number; y: number; order: number }

/** Pack each lane: sit on the centre line when there is room, otherwise step outwards. */
function layout(width: number) {
  let top = 0
  const dots: Dot[] = []
  const lanes = LANES.map((tier) => {
    const placed: { x: number; level: number }[] = []
    for (const account of ACCOUNTS.filter((a) => a.tier === tier)) {
      const x = Math.round(costToUnit(account.cost) * width)
      const busy = new Set(placed.filter((p) => Math.abs(p.x - x) < GAP).map((p) => p.level))
      let step = 0
      const level = () => (step % 2 ? (step + 1) / 2 : -step / 2)
      while (busy.has(level())) step++
      placed.push({ x, level: level() })
      dots.push({ account, x, y: level(), order: dots.length })
    }
    const reach = Math.max(...placed.map((p) => Math.abs(p.level)))
    const height = Math.max(34, (reach * 2 + 1) * GAP + 8)
    const lane = { tier, top, height }
    for (const dot of dots.slice(-placed.length)) dot.y = top + height / 2 + dot.y * GAP
    top += height
    return lane
  })
  return { dots, lanes, height: top }
}

export function CostMap({ filters }: { filters: Filters }) {
  const open = useFinder((s) => s.open)
  const plot = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(560)
  const [activeId, setActiveId] = useState<number | null>(null)

  useEffect(() => {
    if (!plot.current) return
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(plot.current)
    return () => observer.disconnect()
  }, [])

  const { dots, lanes, height } = useMemo(() => layout(width), [width])
  const visible = useMemo(() => dots.filter((dot) => matches(dot.account, filters)), [dots, filters])
  const visibleIds = new Set(visible.map((dot) => dot.account.id))
  const active = visible.find((dot) => dot.account.id === activeId)

  function nearest(event: React.PointerEvent | React.MouseEvent) {
    const box = plot.current!.getBoundingClientRect()
    const px = event.clientX - box.left
    const py = event.clientY - box.top
    let best: Dot | undefined
    let distance = 28
    for (const dot of visible) {
      const d = Math.hypot(dot.x - px, dot.y - py)
      if (d < distance) [best, distance] = [dot, d]
    }
    return best
  }

  function onKeyDown(event: React.KeyboardEvent) {
    const ordered = [...visible].sort((a, b) => a.account.cost - b.account.cost)
    const at = ordered.findIndex((dot) => dot.account.id === activeId)
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault()
      const next = event.key === "ArrowRight" ? Math.min(at + 1, ordered.length - 1) : Math.max(at - 1, 0)
      setActiveId(ordered[next]?.account.id ?? null)
    } else if (event.key === "Enter" && active) open(active.account.id)
  }

  return (
    <div className="relative px-2">
      <div
        ref={plot}
        tabIndex={0}
        role="group"
        aria-label={`${visible.length} matching accounts plotted by total cost. Use the arrow keys to move through them and Enter to open one. The prop table below lists the same accounts.`}
        onPointerMove={(event) => setActiveId(nearest(event)?.account.id ?? null)}
        onPointerLeave={() => setActiveId(null)}
        onBlur={() => setActiveId(null)}
        onClick={(event) => {
          const dot = nearest(event)
          if (dot) open(dot.account.id)
        }}
        onKeyDown={onKeyDown}
        style={{ height }}
        className={cn("relative rounded-md outline-offset-4", active && "cursor-pointer")}
      >
        {TICKS.map((tick) => (
          <span key={tick} style={{ left: percent(costToUnit(tick)) }} className="absolute inset-y-0 w-px bg-border" />
        ))}
        {lanes.map((lane, index) => (
          <div
            key={lane.tier}
            style={{ top: lane.top, height: lane.height }}
            className={cn("absolute -inset-x-2", index > 0 && "border-t")}
          >
            <span className="absolute top-1.5 left-0 flex items-center gap-1 rounded bg-card/90 px-1 text-xs text-muted-foreground">
              <TierIcon tier={lane.tier} className="size-3.5" />
              {TIERS[lane.tier].label}
            </span>
          </div>
        ))}
        {/* Budget line, aligned with the slider thumb underneath. */}
        {filters.maxCost < MAX_COST && (
          <span
            style={{ left: percent(costToUnit(filters.maxCost)) }}
            className="pointer-events-none absolute -inset-y-1 w-0 border-l-2 border-dashed border-danger-mark"
          />
        )}
        {dots.map((dot) => {
          const on = visibleIds.has(dot.account.id)
          const isActive = dot.account.id === active?.account.id
          return (
            <span
              key={dot.account.id}
              aria-hidden
              style={{ left: dot.x - DOT / 2, top: dot.y - DOT / 2, width: DOT, height: DOT, animationDelay: `${dot.order * 12}ms` }}
              className={cn(
                "pointer-events-none absolute animate-in rounded-full ring-2 ring-card transition-[opacity,scale] duration-300 fill-mode-backwards fade-in zoom-in-0",
                FILL[dot.account.tier],
                !on && "scale-50 opacity-20",
                isActive && "z-10 scale-150",
              )}
            />
          )
        })}
        {active && (
          <div
            style={{ left: Math.min(Math.max(active.x, 100), Math.max(width - 100, 100)), top: active.y - 14 }}
            className="pointer-events-none absolute z-20 w-52 -translate-x-1/2 -translate-y-full rounded-lg border bg-popover p-3 text-popover-foreground shadow-lift"
          >
            <p className="text-lg leading-none font-bold">{active.account.totalCost}</p>
            <p className="mt-1.5 text-sm leading-snug font-medium">{active.account.name}</p>
            <p className="mt-1 text-xs text-muted-foreground">{active.account.drawdown.join(" ")} drawdown</p>
          </div>
        )}
      </div>
      <div className="relative mt-1.5 h-5 text-xs text-muted-foreground tabular-nums" aria-hidden>
        {TICKS.map((tick) => (
          <span key={tick} style={{ left: percent(costToUnit(tick)) }} className="absolute -translate-x-1/2">
            ${tick}
          </span>
        ))}
      </div>
    </div>
  )
}
