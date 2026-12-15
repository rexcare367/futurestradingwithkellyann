"use client"

import { useEffect } from "react"

const MAX_TILT = 7

/** One listener for every `data-fx` card: tells the card where the pointer is, and CSS does the rest. */
export function PointerFx() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return

    const onMove = (event: PointerEvent) => {
      const card = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-fx]") : null
      if (!card) return
      const box = card.getBoundingClientRect()
      const x = event.clientX - box.left
      const y = event.clientY - box.top
      card.style.setProperty("--mx", `${x}px`)
      card.style.setProperty("--my", `${y}px`)
      card.style.setProperty("--ry", `${(x / box.width - 0.5) * MAX_TILT}deg`)
      card.style.setProperty("--rx", `${(0.5 - y / box.height) * MAX_TILT}deg`)
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => window.removeEventListener("pointermove", onMove)
  }, [])

  return null
}
