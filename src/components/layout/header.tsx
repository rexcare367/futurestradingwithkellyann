"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion } from "motion/react"
import { ExternalMark } from "@/components/ui/external-mark"
import { Socials } from "@/components/ui/socials"
import { NAV, OUT, type NavItem } from "@/lib/site"

function NavLink({ item, active, mobile, onClick }: { item: NavItem; active: boolean; mobile?: boolean; onClick?: () => void }) {
  const look = `relative rounded-md px-2.5 py-2 font-bold whitespace-nowrap transition-colors ${mobile ? "flex min-h-[44px] items-center text-[16px]" : "text-[15px]"} ${active ? "text-aqua" : "hover:text-aqua"}`
  if (item.external) {
    return <a href={item.href} {...OUT} className={look} onClick={onClick}>{item.label}<ExternalMark /></a>
  }
  return (
    <Link href={item.href} aria-current={active ? "page" : undefined} className={look} onClick={onClick}>
      {item.label}
      {active && !mobile && (
        <motion.span
          layoutId="nav-underline"
          transition={{ type: "spring", stiffness: 420, damping: 34 }}
          className="absolute inset-x-2.5 -bottom-0.5 h-[3px] rounded-full bg-aqua shadow-[0_0_12px_#2ff3ff]"
        />
      )}
    </Link>
  )
}

export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b bg-ink/90 backdrop-blur">
      <div className="wrap flex h-[68px] items-center gap-4">
        <Link href="/" aria-label="Futures Trading with Kelly Ann, home" className="group flex shrink-0 items-center gap-2.5">
          <Image
            src="/images/brand/logo.webp"
            alt=""
            width={44}
            height={44}
            className="size-11 rounded-full transition duration-500 group-hover:rotate-[-8deg] group-hover:shadow-[0_0_22px_#2cc3e6]"
          />
          <span className="display text-[15px] leading-tight font-extrabold max-[360px]:hidden">
            FTWKA
            <span className="block font-sans text-[12px] font-medium tracking-normal">
              Futures Trading with <span className="script text-[15px]">Kelly Ann</span>
            </span>
          </span>
        </Link>
        <nav aria-label="Main" className="ml-auto hidden items-center gap-0.5 xl:flex">
          {NAV.map((item) => (
            <NavLink key={item.label} item={item} active={pathname === item.href} />
          ))}
        </nav>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
          className="ml-auto min-h-[44px] rounded-md border border-white/25 px-4 text-sm font-semibold xl:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t bg-slate1 xl:hidden"
          >
            <nav aria-label="Main" className="wrap flex flex-col gap-1 py-3">
              {NAV.map((item) => (
                <NavLink key={item.label} item={item} active={pathname === item.href} mobile onClick={() => setOpen(false)} />
              ))}
              <Socials className="mt-2 border-t pt-3" />
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
