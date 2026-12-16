"use client"

import { useEffect, useState, type ReactNode } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Check, Copy } from "lucide-react"
import { sparkBurst } from "@/components/effects/spark-burst"

const COPIED = "ftwka:copied"

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

/** A button that copies a promo code, with sparks and a toast. */
export function CopyButton({
  code,
  className,
  tabIndex,
  children,
}: {
  code: string
  className: string
  tabIndex?: number
  children: ReactNode
}) {
  return (
    <button
      type="button"
      title="Click to copy"
      aria-label={`Copy code ${code}`}
      tabIndex={tabIndex}
      className={className}
      onClick={async (event) => {
        const button = event.currentTarget
        const copied = await copyText(code)
        if (copied) sparkBurst(button)
        window.dispatchEvent(new CustomEvent(COPIED, { detail: { code, copied } }))
      }}
    >
      {children}
    </button>
  )
}

/** The wide code button of the partner cards. */
export function BigCode({ code, compact }: { code: string; compact?: boolean }) {
  return (
    <CopyButton
      code={code}
      className={`btn btn-teal w-full justify-between! rounded-xl! ${compact ? "min-h-[46px] px-3" : "min-h-[58px] px-4"}`}
    >
      <span className="text-left leading-none">
        <span className="block text-[11px] font-extrabold tracking-wide uppercase opacity-75">Use code</span>
        <span className={`mt-1 block font-mono font-black tracking-wide ${compact ? "text-[16px]" : "text-[17px]"}`}>{code}</span>
      </span>
      <span className="inline-flex items-center gap-1 rounded-full bg-[#021a26]/15 px-2.5 py-1 text-[12px] font-extrabold">
        <Copy className="size-3.5" />
        {compact && "Copy"}
      </span>
    </CopyButton>
  )
}

/** The small code pill of the Prop Rules table. */
export function CodePill({ code }: { code: string }) {
  return (
    <CopyButton code={code} className="btn btn-teal min-h-[36px] px-3.5 font-mono text-[13px] tracking-wide">
      {code}
      <Copy className="size-3.5 opacity-70" />
    </CopyButton>
  )
}

export function CopyToast() {
  const [toast, setToast] = useState<{ code: string; copied: boolean } | null>(null)

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const show = (event: Event) => {
      setToast((event as CustomEvent<{ code: string; copied: boolean }>).detail)
      clearTimeout(timer)
      timer = setTimeout(() => setToast(null), 2200)
    }
    window.addEventListener(COPIED, show)
    return () => {
      clearTimeout(timer)
      window.removeEventListener(COPIED, show)
    }
  }, [])

  return (
    <div role="status" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
      <AnimatePresence>
        {toast && (
          <motion.p
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10 }}
            className="flex items-center gap-2 rounded-lg bg-[#12675f] px-4 py-3 font-semibold text-white shadow-2xl ring-1 ring-mint/60"
          >
            {toast.copied ? (
              <>
                <Check className="size-4" /> Copied! <span className="font-mono">{toast.code}</span>
              </>
            ) : (
              <>
                Your browser blocked copying. The code is <span className="font-mono">{toast.code}</span>
              </>
            )}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
