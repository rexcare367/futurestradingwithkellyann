"use client"

import { useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion } from "motion/react"
import { X } from "lucide-react"
import { TierIcon } from "@/components/props/tier"
import { Button } from "@/components/ui/button"
import { ACCOUNT_BY_ID } from "@/lib/props"
import { MAX_COMPARE, useCompare } from "@/store/compare"

/** Floats up over the prop table once an account is picked. The picks survive a reload. */
export function CompareTray() {
  const { ids, remove, clear } = useCompare()
  const pathname = usePathname()

  useEffect(() => {
    void useCompare.persist.rehydrate()
  }, [])

  const accounts = ids.flatMap((id) => ACCOUNT_BY_ID.get(id) ?? [])
  const visible = accounts.length > 0 && pathname === "/"

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          aria-label="Accounts to compare"
          data-print="hide"
          initial={{ y: 96, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 96, opacity: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 32 }}
          className="fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-4xl items-center gap-3 rounded-xl border border-primary/40 bg-popover bg-linear-to-r from-popover to-brand-soft p-3 text-popover-foreground shadow-lift sm:bottom-5"
        >
          <ul className="no-scrollbar flex min-w-0 flex-1 gap-2 overflow-x-auto">
            {accounts.map((account) => (
              <li key={account.id} className="flex shrink-0 items-center gap-2 rounded-lg bg-muted py-1 pr-1 pl-3 text-sm">
                <TierIcon tier={account.tier} />
                <span className="max-w-36 truncate font-medium">{account.name}</span>
                <button
                  type="button"
                  onClick={() => remove(account.id)}
                  aria-label={`Remove ${account.name}`}
                  className="grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground"
                >
                  <X className="size-3.5" />
                </button>
              </li>
            ))}
          </ul>
          <Button variant="ghost" onClick={clear} className="hidden sm:inline-flex">
            Clear
          </Button>
          <Button asChild>
            <Link href="/compare">
              Compare {accounts.length}
              <span className="hidden sm:inline">of {MAX_COMPARE}</span>
            </Link>
          </Button>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
