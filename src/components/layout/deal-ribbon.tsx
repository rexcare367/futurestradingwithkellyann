"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { CopyButton } from "@/components/ui/copy-code"
import { initials } from "@/lib/initials"
import { OUT } from "@/lib/site"

export type Deal = { firm: string; logo?: string; text: string; tag?: string; code: string; url: string }

/** How long one deal takes to pass. */
const SECONDS_PER_DEAL = 6
/** How long the ribbon waits after the visitor scrolls it by hand. */
const REST_MS = 2500

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

/** The tag with its first price or percentage lit up: "Up to 10% off". */
function Tag({ text }: { text: string }) {
  const [amount] = text.match(/\$?\d+%?/) ?? [""]
  const at = text.indexOf(amount)
  return (
    <span>
      {text.slice(0, at)}
      <b className="font-bold text-aqua">{amount}</b>
      {text.slice(at + amount.length)}
    </span>
  )
}

function DealItem({ deal, copy }: { deal: Deal; copy?: boolean }) {
  const tabIndex = copy ? -1 : undefined
  return (
    <li
      aria-hidden={copy}
      className={`group flex shrink-0 items-center text-[13px] leading-5 font-medium whitespace-nowrap text-white/70 after:mx-[13px] after:size-[3px] after:rounded-full after:bg-white/25 min-[900px]:after:mx-5 ${copy ? "motion-reduce:hidden" : ""}`}
    >
      <a
        href={deal.url}
        {...OUT}
        tabIndex={tabIndex}
        className="flex h-7 items-center gap-2 rounded-md px-1 transition-colors group-hover:text-white focus-visible:text-white focus-visible:-outline-offset-2"
      >
        {deal.logo ? (
          <Image
            src={deal.logo}
            alt=""
            width={36}
            height={36}
            className="size-[18px] rounded-[4px] bg-white object-contain opacity-80 grayscale transition group-hover:opacity-100 group-hover:grayscale-0"
          />
        ) : (
          <span
            aria-hidden
            className="grid size-[18px] place-items-center rounded-[4px] bg-white/10 text-[9px] leading-none font-extrabold transition-colors group-hover:text-aqua"
          >
            {initials(deal.firm)}
          </span>
        )}
        <span>{deal.text}</span>
        {deal.tag && <Tag text={deal.tag} />}
      </a>
      <CopyButton
        code={deal.code}
        tabIndex={tabIndex}
        className="flex h-7 items-center rounded-md px-1 transition-colors hover:text-aqua focus-visible:-outline-offset-2"
      >
        <span className="rounded-[4px] border border-white/20 px-1.5 font-mono text-[12px] leading-[18px]">{deal.code}</span>
      </CopyButton>
    </li>
  )
}

/**
 * Every partner deal in one line that scrolls by itself and loops. It stops
 * under the mouse and while the keyboard is inside, and can be swiped. With
 * reduced motion it stays still and only scrolls by hand.
 */
export function DealRibbon({ deals }: { deals: Deal[] }) {
  const view = useRef<HTMLDivElement>(null)
  const hovered = useRef(false)
  const focused = useRef(false)
  const restUntil = useRef(0)

  const rest = () => {
    restUntil.current = performance.now() + REST_MS
  }

  useEffect(() => {
    const el = view.current
    const track = el?.firstElementChild
    if (!el || !track || reducedMotion()) return

    let position = el.scrollLeft
    let last = 0
    let frame = 0
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      const seconds = last ? Math.min(now - last, 100) / 1000 : 0
      last = now
      // The track holds the deals twice, so half of it is one full loop.
      const loop = track.scrollWidth / 2
      if (!loop) return
      // Someone else moved it: a swipe, the wheel, an arrow or the tab key.
      if (Math.abs(el.scrollLeft - position) > 2) {
        position = el.scrollLeft
        rest()
      }
      if (hovered.current || focused.current || now < restUntil.current) return
      position += (loop / (SECONDS_PER_DEAL * deals.length)) * seconds
      if (position >= loop) position -= loop
      el.scrollLeft = position
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [deals.length])

  const jump = (direction: 1 | -1) => {
    const el = view.current
    if (!el) return
    const still = reducedMotion()
    const by = Math.max(160, el.clientWidth * 0.6) * direction
    if (!still) {
      rest()
      // Move one loop over first when the jump would run past an end.
      const loop = el.firstElementChild!.scrollWidth / 2
      if (el.scrollLeft + by < 0) el.scrollLeft += loop
      else if (el.scrollLeft + by > el.scrollWidth - el.clientWidth) el.scrollLeft -= loop
    }
    el.scrollBy({ left: by, behavior: still ? "auto" : "smooth" })
  }

  const arrow =
    "grid h-full w-8 shrink-0 place-items-center text-white/60 transition-colors hover:text-white focus-visible:text-white focus-visible:-outline-offset-4"
  return (
    <section aria-label="Partner promo codes" className="relative flex h-9 items-center overflow-hidden border-b border-white/10 bg-black">
      <button type="button" aria-label="Previous deals" onClick={() => jump(-1)} className={arrow}>
        <ChevronLeft className="size-4" strokeWidth={1.75} />
      </button>
      <div
        ref={view}
        className="h-full min-w-0 flex-1 overflow-x-auto overflow-y-hidden overscroll-x-contain [mask-image:linear-gradient(90deg,transparent,#000_24px_calc(100%-24px),transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onPointerEnter={(event) => {
          hovered.current = event.pointerType === "mouse"
        }}
        onPointerLeave={() => {
          hovered.current = false
        }}
        onPointerDown={rest}
        onWheel={rest}
        onTouchMove={rest}
        onFocus={(event) => {
          focused.current = event.target.matches(":focus-visible")
        }}
        onBlur={() => {
          focused.current = false
        }}
      >
        <ul className="flex h-full w-max items-center motion-reduce:px-4 min-[900px]:motion-reduce:px-8">
          {deals.map((deal) => (
            <DealItem key={deal.text} deal={deal} />
          ))}
          {deals.map((deal) => (
            <DealItem key={deal.text} deal={deal} copy />
          ))}
        </ul>
      </div>
      <button type="button" aria-label="More deals" onClick={() => jump(1)} className={arrow}>
        <ChevronRight className="size-4" strokeWidth={1.75} />
      </button>
    </section>
  )
}
