"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Copy } from "lucide-react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

type Props = { code: string; size?: "sm" | "md" | "lg"; tone?: "soft" | "onDark" | "solid" | "mint" | "navy"; className?: string }

/** Promo code that copies itself. The dashed edge reads as a tear-off coupon. */
export function CopyCode({ code, size = "md", tone = "soft", className }: Props) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy(event: React.MouseEvent) {
    event.stopPropagation()
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      toast.success("Copied to clipboard!", { description: `Use code ${code} at checkout.` })
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 1800)
    } catch {
      toast.error("Your browser blocked copying.", { description: `The code is ${code}.` })
    }
  }

  const Icon = copied ? Check : Copy
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy promo code ${code}`}
      className={cn(
        "group/code inline-flex items-center justify-center gap-1.5 rounded-[3px] border border-dashed font-semibold tracking-wide transition-all duration-200 active:scale-[0.97]",
        size === "sm" && "h-7 px-2 text-xs",
        size === "md" && "h-9 px-3 text-sm",
        size === "lg" && "h-11 px-4 text-base",
        tone === "soft" &&
          "border-promo/45 bg-promo-soft bg-linear-to-br from-card to-promo-soft text-promo hover:border-solid hover:border-promo-strong hover:from-promo-strong hover:to-promo-strong hover:text-background",
        tone === "onDark" &&
          "border-white/40 bg-white/10 text-white hover:border-solid hover:border-white hover:bg-white hover:text-[#0b2f6b]",
        tone === "mint" &&
          "border-solid border-transparent bg-linear-to-r from-[#7dfbe9] to-[#6fe9ff] font-bold text-[#021a26] shadow-[0_8px_22px_-8px_rgb(111_233_255/0.7)] hover:brightness-110",
        tone === "navy" && "border-solid border-[#020814] bg-[#020814] text-[#2ff3ff] hover:bg-[#0b2f6b]",
        tone === "solid" && "border-2 border-white bg-white text-[#03173a] hover:border-[#2ff3ff] hover:bg-[#2ff3ff]",
        className,
      )}
    >
      {code}
      <Icon className="size-3.5 opacity-70 transition-opacity group-hover/code:opacity-100" aria-hidden />
    </button>
  )
}
