"use client"

import { useEffect, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { CompareButton } from "@/components/props/compare-button"
import { RuleList } from "@/components/props/rule-list"
import { TierBadge } from "@/components/props/tier"
import { CopyCode } from "@/components/site/copy-code"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { FIELDS } from "@/lib/fields"
import { ACCOUNT_BY_ID } from "@/lib/props"
import { useFinder } from "@/store/finder"

type Notes = Record<string, string[]>

/** "Fees: One-time fee" becomes a labelled row; plain sentences stay sentences. */
function splitNote(note: string): [label: string | null, body: string] {
  const match = note.match(/^([^:.]{2,40}):\s*(.*)$/)
  return match ? [match[1], match[2]] : [null, note]
}

export function AccountSheet() {
  const { openId, open } = useFinder()
  const [notes, setNotes] = useState<Notes | null>(null)
  // Keep the last account rendered so the sheet does not empty while it slides away.
  const [shownId, setShownId] = useState<number | null>(null)
  if (openId !== null && openId !== shownId) setShownId(openId)
  const account = shownId === null ? undefined : ACCOUNT_BY_ID.get(shownId)

  useEffect(() => {
    if (openId === null || notes) return
    let live = true
    void import("@/data/notes.json").then((mod) => live && setNotes(mod.default as Notes))
    return () => {
      live = false
    }
  }, [openId, notes])

  return (
    <Sheet open={openId !== null} onOpenChange={(next) => !next && open(null)}>
      <SheetContent className="w-full gap-0 overflow-y-auto sm:max-w-xl">
        {account && (
          <>
            <SheetHeader className="gap-3 border-b p-6 pr-14">
              <TierBadge tier={account.tier} className="w-fit" />
              <SheetTitle className="font-display text-2xl leading-tight font-bold">{account.name}</SheetTitle>
              <SheetDescription className="sr-only">Pricing, rules and notes for {account.name}</SheetDescription>
              <p className="flex items-baseline gap-2">
                <span className="font-display text-4xl font-bold tracking-tight">{account.totalCost}</span>
                <span className="text-sm text-muted-foreground">
                  all in ({account.accountPrice} account + {account.setupFee} set up)
                </span>
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <CopyCode code={account.promoCode} />
                <Button asChild>
                  <a href={account.url} target="_blank" rel="noopener noreferrer">
                    Go to {account.firm} <ArrowUpRight />
                  </a>
                </Button>
                <CompareButton id={account.id} name={account.name} />
              </div>
            </SheetHeader>

            <div className="space-y-8 p-6">
              <section>
                <h3 className="font-semibold">Allowed strategies</h3>
                <RuleList account={account} className="mt-3" />
              </section>
              <section>
                <h3 className="font-semibold">Account rules</h3>
                <dl className="mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-lg border bg-border text-sm sm:grid-cols-3">
                  {FIELDS.filter((field) => field.key !== "platforms").map((field) => (
                    <div key={field.key} className="bg-card p-3">
                      <dt className="text-xs text-muted-foreground">{field.label}</dt>
                      <dd className="mt-1 font-medium tabular-nums">
                        {field.lines(account).map((line) => (
                          <span key={line} className="block">{line}</span>
                        ))}
                      </dd>
                    </div>
                  ))}
                  {/* 16 fields: fill the gap the last row leaves in each column count. */}
                  <div className="hidden bg-card sm:col-span-2 sm:block" aria-hidden />
                </dl>
              </section>
              <section>
                <h3 className="font-semibold">Platforms</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{account.platforms.join(", ")}</p>
              </section>
              <section>
                <h3 className="font-semibold">Kelly Ann&apos;s notes</h3>
                {notes ? (
                  <ul className="mt-3 space-y-3 text-sm leading-relaxed">
                    {(notes[account.id] ?? []).map((note, index) => {
                      const [label, body] = splitNote(note)
                      return (
                        <li key={index} className="text-pretty">
                          {label && <strong className="font-semibold">{label}{body ? ": " : ""}</strong>}
                          <span className="text-muted-foreground">{body}</span>
                        </li>
                      )
                    })}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm text-muted-foreground">Loading notes…</p>
                )}
              </section>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
