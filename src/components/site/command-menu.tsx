"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { FileText, Play, Search } from "lucide-react"
import { TierIcon } from "@/components/props/tier"
import { Button } from "@/components/ui/button"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { ACCOUNTS } from "@/lib/props"
import { ALL_PAGES, SISTER_SITES } from "@/lib/site"
import { VIDEOS } from "@/lib/videos"
import { useFinder } from "@/store/finder"

const PAGES = [...ALL_PAGES, ...SISTER_SITES]

/** Every typed word has to appear. The default fuzzy match buries "ftmo" under video titles. */
const matchWords = (value: string, search: string) =>
  search.toLowerCase().split(/\s+/).every((word) => value.toLowerCase().includes(word)) ? 1 : 0

export function CommandMenu() {
  const [open, setOpen] = useState(false)
  const router = useRouter()
  const openAccount = useFinder((s) => s.open)

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setOpen((v) => !v)
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])

  function run(action: () => void) {
    setOpen(false)
    action()
  }

  return (
    <>
      <Button variant="ghost" size="icon" aria-label="Search the site" onClick={() => setOpen(true)} className="text-white hover:bg-white/15 hover:text-white md:hidden dark:hover:bg-white/15">
        <Search className="size-4.5" />
      </Button>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="hidden h-10 w-56 items-center gap-2 rounded-md border border-white/25 bg-white/10 px-3 text-sm text-white/85 transition-colors hover:border-white/60 hover:bg-white/15 hover:text-white md:flex"
      >
        <Search className="size-4" />
        Search accounts…
        <kbd className="ml-auto rounded border border-white/25 px-1.5 text-xs">⌘K</kbd>
      </button>
      <CommandDialog open={open} onOpenChange={setOpen} filter={matchWords} title="Search" description="Find an account, page or video">
        <CommandInput placeholder="Search accounts, pages and videos…" />
        <CommandList className="max-h-[60vh]">
          <CommandEmpty>Nothing matches. Try a firm name like “Lucid”.</CommandEmpty>
          <CommandGroup heading="Pages">
            {PAGES.map((page) => (
              <CommandItem key={page.href} value={`page ${page.label}`} onSelect={() => run(() => (page.external ? window.open(page.href, "_blank", "noopener,noreferrer") : router.push(page.href)))}>
                <FileText /> {page.label}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="Accounts">
            {ACCOUNTS.map((account) => (
              <CommandItem
                key={account.id}
                value={`${account.name} ${account.firm} ${account.id}`}
                onSelect={() => run(() => openAccount(account.id))}
              >
                <TierIcon tier={account.tier} /> {account.name}
                <span className="ml-auto font-medium tabular-nums">{account.totalCost}</span>
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="Videos">
            {VIDEOS.map((video) => (
              <CommandItem
                key={video.id}
                value={`video ${video.title} ${video.id}`}
                onSelect={() => run(() => router.push(`/videos/${video.id}`))}
              >
                <Play /> <span className="truncate">{video.title}</span>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}
