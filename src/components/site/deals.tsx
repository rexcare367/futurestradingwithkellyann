"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { ArrowUpRight, ChevronDown, ChevronUp, Flame, X } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { Backdrop, Beam } from "@/components/effects/backdrop"
import { CopyCode } from "@/components/site/copy-code"
import { InlineScript } from "@/components/site/inline-script"
import { Button } from "@/components/ui/button"
import { DEALS, type Deal } from "@/lib/site"
import { cn } from "@/lib/utils"

/** The charcoal, red and green of the original deal buttons, as gradients deep enough for white text. */
const TONE: Record<Deal["tone"], string> = {
  charcoal: "from-[#4d5257] via-[#33373b] to-[#15181b]",
  red: "from-[#cf2f3f] via-[#ab2231] to-[#6b0f1b]",
  green: "from-[#1b7f35] via-[#14662e] to-[#073a20]",
}

const STORAGE_KEY = "ftka-deals-closed"
/** Names the current offers, so closing them does not hide the next ones. */
const OFFERS = DEALS.map((deal) => `${deal.firm} ${deal.headline} ${deal.code}`).join("|")

/** Hides a dismissed alert before the first paint. globals.css reads `data-deals`. */
const RESTORE = `try{if(localStorage.getItem(${JSON.stringify(STORAGE_KEY)})===${JSON.stringify(OFFERS)})document.documentElement.dataset.deals="closed"}catch{}`

/** A one-line alert above the header. The deals roll through it vertically and wait while in use. */
export function DealsAlert() {
  const bar = useRef<HTMLElement>(null)
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)
  const reduced = useReducedMotion()
  const deal = DEALS[index]

  const step = (by: number) => {
    setDirection(by)
    setIndex((i) => (i + by + DEALS.length) % DEALS.length)
  }

  useEffect(() => {
    if (paused || reduced) return
    const id = setInterval(() => {
      setDirection(1)
      setIndex((i) => (i + 1) % DEALS.length)
    }, 5000)
    return () => clearInterval(id)
  }, [paused, reduced])

  async function close() {
    try {
      localStorage.setItem(STORAGE_KEY, OFFERS)
    } catch {
      // Storage is blocked: the alert still closes, for this visit only.
    }
    const el = bar.current
    if (el && !reduced) {
      await el.animate(
        [{ height: `${el.offsetHeight}px`, opacity: 1 }, { height: "0px", opacity: 0 }],
        { duration: 240, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      ).finished
    }
    document.documentElement.dataset.deals = "closed"
    // The button is gone, so hand keyboard focus to the header that follows.
    document.querySelector<HTMLElement>("header a")?.focus({ preventScroll: true })
  }

  const control = "grid h-8 w-7 place-items-center rounded-[3px] text-white/85 transition-colors hover:bg-white/20 hover:text-white"

  return (
    <>
      <InlineScript html={RESTORE} />
      <section
        ref={bar}
        aria-label="Deal alerts"
        data-print="hide"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        className="deals-alert relative isolate h-12 overflow-hidden bg-deeper text-white sm:h-11"
      >
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={deal.firm}
            custom={direction}
            variants={{
              enter: (d: number) => ({ y: `${d * 100}%` }),
              center: { y: "0%" },
              exit: (d: number) => ({ y: `${d * -100}%` }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: reduced ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={cn("absolute inset-0 bg-linear-to-r", TONE[deal.tone])}
          >
            <div className="shell flex h-full items-center gap-2.5 sm:justify-center sm:gap-3">
              <Flame className="size-4.5 shrink-0 fill-[#ffb199] text-[#ffb199] max-[359px]:hidden" aria-hidden />
              <a href={deal.url} target="_blank" rel="noopener noreferrer" className="min-w-0 text-sm leading-tight underline-offset-4 hover:underline max-sm:flex-1">
                <span className="max-sm:block max-sm:text-xs sm:font-semibold">{deal.firm}<span className="max-sm:hidden">: </span></span>
                <strong className="font-extrabold">{deal.headline}</strong>
                <span className="text-white/95 max-xl:hidden">. {deal.body}</span>
              </a>
              <CopyCode code={deal.code} size="sm" tone="onDark" className="shrink-0 max-sm:mr-8" />
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="shell pointer-events-none absolute inset-0 flex items-center justify-end">
          <div className="pointer-events-auto -mr-1.5 flex items-center">
            <button type="button" onClick={() => step(-1)} aria-label="Previous deal" className={cn(control, "max-sm:hidden")}><ChevronUp className="size-4" /></button>
            <button type="button" onClick={() => step(1)} aria-label="Next deal" className={cn(control, "max-sm:hidden")}><ChevronDown className="size-4" /></button>
            <button type="button" onClick={close} aria-label="Dismiss deal alerts" title="Dismiss" className={cn(control, "w-8 sm:ml-1")}><X className="size-4" /></button>
          </div>
        </div>
      </section>
    </>
  )
}

/** Best Prop Deals Now. On the homepage it follows the finder. */
export function Deals() {
  return (
    <section id="deals" aria-labelledby="deals-title" data-print="hide" className="relative isolate">
      <Backdrop />
      <div className="shell py-12 sm:py-16">
        <h2 id="deals-title" className="flex items-center gap-3 text-3xl leading-tight font-bold sm:text-4xl">
          <Flame className="size-8 shrink-0 fill-[#ff6331] text-[#ff6331] drop-shadow-[0_0_10px_rgb(255_99_49/0.55)] sm:size-9" aria-hidden />
          <span>Best Prop <span className="text-magic">Deals Now</span></span>
        </h2>
        <ul className="mt-7 grid gap-4 lg:grid-cols-3 lg:gap-5">
          {DEALS.map((deal) => (
            <li
              key={deal.firm}
              className={cn(
                "magic magic-dark group flex flex-col rounded-xl bg-linear-to-br p-5 text-white shadow-lift transition-transform duration-300 hover:-translate-y-1 sm:p-6",
                TONE[deal.tone],
              )}
            >
              <Beam />
              <h3 className="font-sans text-base font-semibold tracking-normal">{deal.firm}</h3>
              <p className="mt-1 font-display text-3xl leading-tight font-extrabold tracking-tight xl:text-4xl">{deal.headline}</p>
              <p className="mt-2 mb-6 text-sm leading-relaxed text-white/95">{deal.body}</p>
              <div className="relative z-10 mt-auto flex flex-wrap gap-3">
                <Button asChild variant="light" size="lg">
                  <a href={deal.url} target="_blank" rel="noopener noreferrer" aria-label={`Get the ${deal.firm} deal`}>
                    Get Deal <ArrowUpRight />
                  </a>
                </Button>
                <CopyCode code={deal.code} size="lg" tone="onDark" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Every page but the homepage closes with the deals, after its own content. */
export function ClosingDeals() {
  return usePathname() === "/" ? null : <Deals />
}
