"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ChevronLeft, ChevronRight, Flame } from "lucide-react"
import { CopyCode } from "@/components/site/copy-code"
import { DEALS, type Deal } from "@/lib/site"
import { cn } from "@/lib/utils"

/** The charcoal, red and green of the original deal buttons, deepened so white text stays readable. */
const TONE: Record<Deal["tone"], string> = {
  charcoal: "bg-[#3a3a3a]",
  red: "bg-[#c92a3a]",
  green: "bg-[#1b7f35]",
}

function DealCard({ deal }: { deal: Deal }) {
  return (
    <li
      className={cn(
        "relative flex items-center gap-3 rounded-lg px-4 py-2.5 shadow-md shadow-black/25 ring-1 ring-white/15 transition-all duration-200 hover:-translate-y-0.5 hover:ring-2 hover:ring-white",
        TONE[deal.tone],
      )}
    >
      <div className="min-w-0 flex-1">
        <a href={deal.url} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 after:rounded-lg">
          <span className="block text-sm font-semibold">{deal.firm}</span>
          <span className="block font-display text-lg leading-tight font-extrabold whitespace-nowrap">{deal.headline}</span>
        </a>
        <p className="mt-0.5 text-xs leading-snug text-white/95">{deal.body}</p>
      </div>
      <CopyCode code={deal.code} size="sm" tone="solid" className="relative z-10 h-9 shrink-0" />
    </li>
  )
}

/**
 * Best Prop Deals Now, at the top of every page. Wide screens show all three
 * at once; smaller ones rotate through them and pause while in use.
 */
export function DealBar() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduced = useReducedMotion()
  const deal = DEALS[index]
  const step = (by: number) => setIndex((i) => (i + by + DEALS.length) % DEALS.length)

  useEffect(() => {
    if (paused || reduced) return
    const id = setInterval(() => setIndex((i) => (i + 1) % DEALS.length), 6000)
    return () => clearInterval(id)
  }, [paused, reduced])

  return (
    <section aria-label="Best Prop Deals Now" data-print="hide" className="bg-deeper text-white">
      <div className="shell hidden items-stretch gap-4 py-3 xl:flex">
        <p className="flex w-32 shrink-0 flex-col justify-center gap-1 font-display text-xl leading-tight font-extrabold">
          <Flame className="size-6 fill-[#ff6331] text-[#ff6331]" aria-hidden />
          Best Prop Deals Now
        </p>
        <ul className="grid flex-1 grid-cols-3 gap-3">
          {DEALS.map((item) => <DealCard key={item.firm} deal={item} />)}
        </ul>
      </div>

      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        className={cn("transition-colors duration-500 xl:hidden", TONE[deal.tone])}
      >
        <div className="shell flex h-16 items-center gap-2 sm:gap-3">
          <Flame className="size-5 shrink-0 fill-current max-[359px]:hidden" aria-hidden />
          <div className="relative h-full min-w-0 flex-1 overflow-hidden">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.a
                key={deal.firm}
                href={deal.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -24, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-16 flex-col justify-center"
              >
                <span className="truncate text-xs text-white/95 sm:text-sm">
                  {deal.firm}<span className="hidden md:inline">: {deal.body}</span>
                </span>
                <span className="truncate font-display text-lg leading-tight font-extrabold">{deal.headline}</span>
              </motion.a>
            </AnimatePresence>
          </div>
          <CopyCode code={deal.code} size="sm" tone="solid" className="h-9 shrink-0" />
          <div className="flex shrink-0 items-center max-[359px]:hidden">
            <button type="button" onClick={() => step(-1)} aria-label="Previous deal" className="grid h-9 w-7 place-items-center rounded-md hover:bg-white/15">
              <ChevronLeft className="size-4" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next deal" className="grid h-9 w-7 place-items-center rounded-md hover:bg-white/15">
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
