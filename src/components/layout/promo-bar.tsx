"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { CopyButton } from "@/components/ui/copy-code"
import { Socials } from "@/components/ui/socials"
import { OUT } from "@/lib/site"

export type Promo = { name: string; tag?: string; code: string; url: string }

const SECONDS = 5

/** One promo at a time. Waits while the pointer or keyboard focus is inside. */
export function PromoBar({ promos }: { promos: Promo[] }) {
  const [index, setIndex] = useState(0)
  const [held, setHeld] = useState(false)
  const promo = promos[index]
  const step = (by: number) => setIndex((i) => (i + by + promos.length) % promos.length)

  useEffect(() => {
    if (held) return
    const timer = setTimeout(() => setIndex((i) => (i + 1) % promos.length), SECONDS * 1000)
    return () => clearTimeout(timer)
  }, [held, index, promos.length])

  const arrow = "grid size-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-black/10"
  return (
    <section
      aria-label="Partner promo codes"
      className="relative overflow-clip bg-aqua text-ink"
      onPointerEnter={(event) => event.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={(event) => event.target.matches(":focus-visible") && setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="wrap flex min-h-[112px] items-center gap-1 sm:min-h-[56px] sm:gap-3">
        <button type="button" aria-label="Previous promo" onClick={() => step(-1)} className={arrow}>
          <ArrowLeft className="size-5" />
        </button>
        <div className="flex-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.22 }}
              className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2 text-center"
            >
              <a href={promo.url} {...OUT} className="text-[14px] leading-tight font-extrabold hover:underline sm:text-[17px]">
                {promo.name}
              </a>
              {promo.tag && <span className="text-[14px] font-semibold sm:text-[15px]">{promo.tag}</span>}
              <CopyButton
                code={promo.code}
                className="min-h-[34px] rounded-full bg-ink px-3.5 text-[13px] font-bold whitespace-nowrap text-aqua transition-colors hover:bg-[#0b2f6b]"
              >
                Use Code {promo.code}
              </CopyButton>
            </motion.div>
          </AnimatePresence>
        </div>
        <button type="button" aria-label="Next promo" onClick={() => step(1)} className={arrow}>
          <ArrowRight className="size-5" />
        </button>
        <Socials className="hidden border-l border-black/20 pl-3 lg:flex" />
      </div>
      {!held && (
        <span
          key={index}
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-[#0b2f6b]/60"
          style={{ animation: `promo-progress ${SECONDS}s linear both` }}
        />
      )}
    </section>
  )
}
