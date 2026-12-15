"use client"

import { useEffect, useRef } from "react"

const COLORS = ["#6ff4ff", "#ffffff", "#a77bff", "#ffd77a"]

type Mote = { x: number; y: number; size: number; speed: number; sway: number; phase: number; color: string }

/** Four-pointed sparks that drift up and twinkle. Stops while off screen. */
export function Stardust({ count = 42, className = "" }: { count?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const context = canvas?.getContext("2d")
    if (!canvas || !context) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let width = 0
    let height = 0
    let frame = 0
    const motes: Mote[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      size: 1.5 + Math.random() * 4.5,
      speed: 0.00003 + Math.random() * 0.00006,
      sway: 6 + Math.random() * 16,
      phase: Math.random() * Math.PI * 2,
      color: COLORS[i % COLORS.length],
    }))

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    let last = performance.now()
    const draw = (now: number) => {
      const elapsed = Math.min(now - last, 50)
      last = now
      context.clearRect(0, 0, width, height)
      for (const mote of motes) {
        mote.y -= mote.speed * elapsed
        if (mote.y < -0.05) {
          mote.y = 1.05
          mote.x = Math.random()
        }
        const twinkle = 0.5 + 0.5 * Math.sin(now / 600 + mote.phase)
        const x = mote.x * width + Math.sin(now / 2200 + mote.phase) * mote.sway
        const y = mote.y * height
        const r = mote.size * (0.6 + twinkle * 0.6)
        context.globalAlpha = twinkle * 0.85 * Math.min(1, (1 - mote.y) * 5, mote.y * 5 + 0.2)
        context.fillStyle = mote.color
        context.beginPath()
        context.moveTo(x, y - r)
        context.quadraticCurveTo(x, y, x + r, y)
        context.quadraticCurveTo(x, y, x, y + r)
        context.quadraticCurveTo(x, y, x - r, y)
        context.quadraticCurveTo(x, y, x, y - r)
        context.fill()
      }
      frame = requestAnimationFrame(draw)
    }

    const sizes = new ResizeObserver(resize)
    sizes.observe(canvas)
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (!entry.isIntersecting) return
      last = performance.now()
      frame = requestAnimationFrame(draw)
    })
    visible.observe(canvas)

    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      visible.disconnect()
    }
  }, [count])

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 size-full ${className}`} />
}
