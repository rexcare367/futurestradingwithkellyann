"use client"

import { usePathname } from "next/navigation"
import { ArrowUpRight, Flame } from "lucide-react"
import { Backdrop, Beam } from "@/components/effects/backdrop"
import { CopyCode } from "@/components/site/copy-code"
import { Button } from "@/components/ui/button"
import { DEALS, type Deal } from "@/lib/site"
import { cn } from "@/lib/utils"

/** The charcoal, red and green of the original deal buttons, as gradients deep enough for white text. */
const TONE: Record<Deal["tone"], string> = {
  charcoal: "from-[#4d5257] via-[#33373b] to-[#15181b]",
  red: "from-[#cf2f3f] via-[#ab2231] to-[#6b0f1b]",
  green: "from-[#1b7f35] via-[#14662e] to-[#073a20]",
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
