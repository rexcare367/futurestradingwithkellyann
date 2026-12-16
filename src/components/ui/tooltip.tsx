"use client"

import { useEffect, useState, type ReactNode } from "react"
import { createPortal } from "react-dom"

/** An icon or logo with a text equivalent. Inside a TooltipArea, the text also shows as a tooltip. */
export function Tip({ text, className = "", children }: { text: string; className?: string; children: ReactNode }) {
  return (
    <span role="img" aria-label={text} data-tip={text} className={`inline-grid shrink-0 cursor-help place-items-center ${className}`}>
      {children}
    </span>
  )
}

const GAP = 8
/** Height of the sticky page header, which a tooltip must not cover. */
const HEADER = 72

/** Centers the bubble above its target, or below when there is no room, and keeps it on the screen. */
function place(bubble: HTMLElement | null, target: Element) {
  if (!bubble) return
  const box = target.getBoundingClientRect()
  const left = box.left + box.width / 2 - bubble.offsetWidth / 2
  const above = box.top - bubble.offsetHeight - GAP
  bubble.style.left = `${Math.max(GAP, Math.min(left, document.documentElement.clientWidth - bubble.offsetWidth - GAP))}px`
  bubble.style.top = `${above < HEADER ? box.bottom + GAP : above}px`
}

/**
 * One tooltip for every Tip inside it: on hover with a mouse, on tap with a finger.
 * It renders in the body, so scrolling containers do not cut it off.
 */
export function TooltipArea({ children }: { children: ReactNode }) {
  const [target, setTarget] = useState<HTMLElement | null>(null)

  useEffect(() => {
    if (!target) return
    const hide = () => setTarget(null)
    // The deal ribbon scrolls all the time, so only scrolling that moves the target counts.
    const onScroll = (event: Event) => (event.target as Node).contains(target) && hide()
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && hide()
    const onTap = (event: PointerEvent) => !target.contains(event.target as Node) && hide()
    window.addEventListener("scroll", onScroll, { capture: true, passive: true })
    window.addEventListener("resize", hide)
    window.addEventListener("keydown", onKey)
    window.addEventListener("pointerdown", onTap)
    return () => {
      window.removeEventListener("scroll", onScroll, { capture: true })
      window.removeEventListener("resize", hide)
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("pointerdown", onTap)
    }
  }, [target])

  const find = (event: { target: EventTarget }) => (event.target as Element).closest<HTMLElement>("[data-tip]")

  return (
    <div
      className="contents"
      onPointerOver={(event) => event.pointerType === "mouse" && setTarget(find(event))}
      onPointerLeave={(event) => event.pointerType === "mouse" && setTarget(null)}
      onClick={(event) => setTarget(find(event))}
    >
      {children}
      {target &&
        createPortal(
          <div
            ref={(bubble) => place(bubble, target)}
            aria-hidden
            className="pointer-events-none fixed z-50 w-max max-w-[240px] rounded-lg border border-frost/50 bg-[#061233] px-2.5 py-1.5 text-center text-[13px] leading-snug font-semibold text-white shadow-[0_8px_24px_-6px_rgba(0,0,0,.8)]"
          >
            {target.dataset.tip}
          </div>,
          document.body,
        )}
    </div>
  )
}
