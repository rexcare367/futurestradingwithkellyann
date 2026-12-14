"use client"

import { useEffect } from "react"

/**
 * Feeds the pointer position to whichever `.magic` surface is under it, as
 * --mx and --my. One listener serves every card on the page.
 */
export function PointerGlow() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return
    let frame = 0
    function onMove(event: PointerEvent) {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const surface = event.target instanceof Element ? event.target.closest<HTMLElement>(".magic") : null
        if (!surface) return
        const box = surface.getBoundingClientRect()
        surface.style.setProperty("--mx", `${event.clientX - box.left}px`)
        surface.style.setProperty("--my", `${event.clientY - box.top}px`)
      })
    }
    document.addEventListener("pointermove", onMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener("pointermove", onMove)
    }
  }, [])
  return null
}
