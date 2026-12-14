"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { motion } from "motion/react"
import { FaDiscord } from "react-icons/fa6"
import { Backdrop } from "@/components/effects/backdrop"
import { CopyCode } from "@/components/site/copy-code"
import { Button } from "@/components/ui/button"
import { ACCOUNTS, FIRM_COUNT } from "@/lib/props"
import { CODES, LINKS } from "@/lib/site"

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden text-white">
      <Backdrop tone="deep" market />
      <div className="shell grid items-center gap-x-14 gap-y-8 pt-10 sm:pt-14 lg:grid-cols-[1.15fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="lg:pb-16"
        >
          <p className="max-w-md text-base leading-relaxed text-[#d6e6ff]">
            <strong className="block text-lg font-semibold text-white">Hi, I&apos;m Kelly Ann.</strong>
            Grandma, mom of an ARMY and a NAVY vet, and a full-time NQ futures trader.
          </p>
          <h1 className="mt-6 text-5xl leading-[0.98] font-extrabold sm:text-6xl xl:text-7xl">
            Find the prop firm that <span className="text-magic on-deep">fits your strategy</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#e6f0ff]">
            Up-to-date pricing and rules for quality futures props: {ACCOUNTS.length} accounts from {FIRM_COUNT} firms.
            Use either code at my partner firms for the best current discounts.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <CopyCode code={CODES.primary} size="lg" tone="mint" />
            <span className="text-sm text-[#d6e6ff]">or</span>
            <CopyCode code={CODES.alternate} size="lg" tone="mint" />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="light">
              <Link href="/prop-rules">Compare all prop rules <ArrowRight /></Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="border border-white/35 text-white hover:border-white/70 hover:bg-white/10 hover:text-white dark:hover:bg-white/10">
              <a href={LINKS.discordServer} target="_blank" rel="noopener noreferrer"><FaDiscord /> Join My Discord</a>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease }}
          className="relative mx-auto w-full max-w-72 self-end sm:max-w-sm lg:max-w-md"
        >
          <div aria-hidden className="absolute inset-x-[-12%] top-[4%] bottom-0 rounded-full bg-[radial-gradient(closest-side,rgb(47_243_255/0.4),rgb(124_58_237/0.32)_55%,transparent)] blur-2xl" />
          <Image
            src="/images/brand/kelly-hero.webp"
            alt="Illustration of Kelly Ann"
            width={620}
            height={770}
            priority
            sizes="(min-width: 1024px) 448px, (min-width: 640px) 384px, 288px"
            className="relative block h-auto w-full"
          />
        </motion.div>
      </div>
    </section>
  )
}
