"use client"

import { useEffect } from "react"
import Image from "next/image"
import { motion, useMotionValue, useSpring, useTransform } from "motion/react"
import { Stardust } from "@/components/effects/stardust"

/** Kelly Ann, a turning halo and drifting sparks, each moving with the pointer at its own depth. */
export function HeroPortrait() {
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const x = useSpring(px, { stiffness: 60, damping: 18 })
  const y = useSpring(py, { stiffness: 60, damping: 18 })
  const nearX = useTransform(x, (v) => v * 16)
  const nearY = useTransform(y, (v) => v * 8)
  const farX = useTransform(x, (v) => v * -22)
  const farY = useTransform(y, (v) => v * -14)

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return
    const onMove = (event: PointerEvent) => {
      px.set((event.clientX / window.innerWidth) * 2 - 1)
      py.set((event.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => window.removeEventListener("pointermove", onMove)
  }, [px, py])

  return (
    <div className="relative order-1 mx-auto w-full max-w-[320px] sm:max-w-[520px] lg:order-2">
      <div className="relative z-10 mb-2 text-center">
        <p className="enter text-[13px] font-bold tracking-[0.22em] text-white/90 uppercase">Meet</p>
        <p className="script -rotate-2 pb-3 text-[56px] leading-[1.2] drop-shadow-[0_4px_18px_rgba(44,195,230,.45)] sm:text-[68px]">
          <span className="write inline-block px-2">Kelly Ann</span>
        </p>
      </div>
      <div className="relative mx-auto w-[82%]">
        <motion.div style={{ x: farX, y: farY }} className="absolute inset-0">
          <div className="absolute top-[45%] left-1/2 h-[85%] w-[95%] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(47,243,255,.38),rgba(124,58,237,.28)_55%,transparent)] blur-2xl" />
          <div className="absolute top-[30%] left-[58%] size-[55%] rounded-full bg-violet/30 blur-3xl" />
          <div className="halo absolute top-[42%] left-1/2 aspect-square w-[104%] -translate-1/2 rounded-full" />
          <div className="halo absolute top-[42%] left-1/2 aspect-square w-[122%] -translate-1/2 rounded-full opacity-40 [animation-direction:reverse] [animation-duration:16s]" />
        </motion.div>
        <motion.div style={{ x: nearX, y: nearY }} className="relative">
          <Image
            src="/images/brand/kelly-hero.webp"
            alt="Illustration of Kelly Ann"
            width={620}
            height={770}
            preload
            fetchPriority="high"
            sizes="(min-width: 640px) 427px, 262px"
            className="enter block h-auto w-full mask-[linear-gradient(to_bottom,#000_72%,transparent)]"
          />
        </motion.div>
        <Stardust className="-inset-x-[20%]! w-[140%]!" />
      </div>
    </div>
  )
}
