"use client"

import { useState } from "react"
import Image from "next/image"
import { CircleCheck } from "lucide-react"
import { FaTrophy } from "react-icons/fa6"
import { TESTIMONIALS } from "@/lib/testimonials"

/** The quotes are repeated so the row fills wide screens. Only the first set is read aloud. */
const COPIES = 4

export function Community() {
  const [open, setOpen] = useState<string | null>(null)

  return (
    <section
      id="community"
      aria-labelledby="community-title"
      className="relative border-b bg-[linear-gradient(180deg,#041a3a,#06285a_60%,#041a3a)]"
    >
      <div className="relative h-px bg-white/15">
        <Image
          src="/images/brand/logo.webp"
          alt=""
          width={64}
          height={64}
          className="absolute top-1/2 left-1/2 size-16 -translate-1/2 rounded-full shadow-[0_0_34px_rgba(47,243,255,.5)] ring-4 ring-[#041a3a]"
        />
      </div>
      <div className="wrap pt-14 text-center">
        <p className="reveal text-[14px] font-bold tracking-[0.22em] uppercase sm:text-[15px]">From the community</p>
        <h2 id="community-title" className="display reveal mt-3 text-[30px] leading-[1.08] font-black sm:text-[40px]">
          Real traders. Real outcomes.
        </h2>
      </div>
      <div className="marquee-wrap pt-8 pb-12">
        <div className="marquee items-stretch" data-paused={open !== null}>
          {Array.from({ length: COPIES }, (_, copy) =>
            TESTIMONIALS.map((item) => {
              const expanded = open === item.handle
              return (
                <figure
                  key={`${copy}-${item.handle}`}
                  aria-hidden={copy > 0 || undefined}
                  data-fx="glow"
                  className="mx-3 flex w-[310px] shrink-0 flex-col rounded-3xl border border-frost/45 bg-[linear-gradient(140deg,#2f63b8_0%,#2a4590_45%,#4a24b0_100%)] p-5 shadow-[0_0_28px_-4px_rgba(111,233,255,.35)] sm:w-[360px]"
                >
                  <figcaption className="flex items-center gap-3">
                    <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#6fb6ff] to-[#3b7bf0] text-sm font-extrabold text-navy">
                      {item.name?.[0] ?? "@"}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[15px] font-bold">
                      {item.name && <span className="mr-1.5">{item.name}</span>}
                      {item.handle}
                    </span>
                    <span role="img" aria-label="5 trophies" className="flex shrink-0 gap-1 text-[15px] text-amber-400">
                      {Array.from({ length: 5 }, (_, i) => <FaTrophy key={i} />)}
                    </span>
                  </figcaption>
                  <blockquote className="mt-4 flex-1 space-y-3 px-2 text-[17px] leading-[1.5]">
                    {(expanded && item.full ? item.full : item.quote).map((line) => <p key={line}>{line}</p>)}
                  </blockquote>
                  <div className="mt-4 flex min-h-[32px] items-center justify-between text-[13px] font-bold text-ice">
                    {item.full ? (
                      <button
                        type="button"
                        tabIndex={copy > 0 ? -1 : undefined}
                        aria-expanded={expanded}
                        onClick={() => setOpen(expanded ? null : item.handle)}
                        className="relative z-10 min-h-[32px] px-2 hover:underline"
                      >
                        {expanded ? "Less" : "More…"}
                      </button>
                    ) : <span />}
                    <span className="inline-flex items-center gap-1"><CircleCheck className="size-4" /> Verified Client</span>
                  </div>
                </figure>
              )
            }),
          )}
        </div>
      </div>
    </section>
  )
}
