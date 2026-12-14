"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronDown, Menu } from "lucide-react"
import { NavigationMenu as NavigationMenuPrimitive } from "radix-ui"
import { FaDiscord } from "react-icons/fa6"
import { CommandMenu } from "@/components/site/command-menu"
import { NavAnchor } from "@/components/site/nav-anchor"
import { SocialLinks } from "@/components/site/social-links"
import { ThemeSwitch } from "@/components/site/theme-switch"
import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { LINKS, NAV } from "@/lib/site"
import { cn } from "@/lib/utils"

const tab = (active: boolean) =>
  cn(
    "relative inline-flex h-12 items-center rounded-none! bg-transparent px-2 text-[13px] font-medium whitespace-nowrap text-white/90 transition-colors xl:px-3.5 xl:text-sm",
    "hover:bg-white/12 hover:text-white focus:bg-white/12 focus:text-white data-[state=open]:bg-white/12 data-[state=open]:text-white data-[state=open]:hover:bg-white/12 data-[state=open]:focus:bg-white/12",
    "after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:origin-left after:scale-x-0 after:bg-linear-to-r after:from-[#0dcaf0] after:to-white after:transition-transform after:duration-300 hover:after:scale-x-100",
    active && "bg-white/12 text-white after:scale-x-100",
  )

export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const isActive = (href: string) => (href === "/#prop-table" ? pathname === "/" : pathname.startsWith(href))

  return (
    <header data-print="hide" className="sticky top-0 z-40 bg-linear-to-r from-header via-[#1670a4] to-deep text-white dark:via-[#0d3e57] shadow-md shadow-black/10">
      <div className="shell flex h-16 items-center gap-4 sm:h-18">
        <Link href="/" className="shrink-0 transition-opacity hover:opacity-90">
          <Image
            src="/images/brand/logo-script.png"
            alt="Futures Trading with Kelly Ann"
            width={391}
            height={100}
            priority
            className="h-10 w-auto min-[360px]:h-12 sm:h-15"
          />
        </Link>
        <div className="ml-auto flex items-center gap-1.5 sm:gap-3">
          <SocialLinks className="hidden gap-1 xl:flex" itemClassName="size-9 border-transparent text-white/85" />
          <CommandMenu />
          <ThemeSwitch compact className="max-[359px]:hidden" />
          <Button asChild variant="light" className="hidden h-10 lg:inline-flex">
            <a href={LINKS.discordServer} target="_blank" rel="noopener noreferrer">
              <FaDiscord /> Join My Discord
            </a>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon-lg" aria-label="Open menu" className="text-white hover:bg-white/15 hover:text-white lg:hidden dark:hover:bg-white/15">
                <Menu className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full gap-0 overflow-y-auto border-0 bg-deep bg-linear-to-br from-header to-deeper text-white sm:max-w-sm">
              <SheetHeader className="border-b border-white/15">
                <SheetTitle className="font-display text-xl text-white">Menu</SheetTitle>
                <SheetDescription className="sr-only">Site navigation</SheetDescription>
              </SheetHeader>
              <nav className="space-y-6 p-5">
                <ul>
                  {NAV.map((item) => (
                    <li key={item.label} className="border-b border-white/15">
                      <SheetClose asChild>
                        <NavAnchor item={item} className="flex min-h-13 items-center font-display text-lg font-bold" />
                      </SheetClose>
                      {item.items?.map((child) => (
                        <SheetClose key={child.href} asChild>
                          <NavAnchor item={child} className="mb-2 ml-4 flex min-h-11 items-center border-l border-white/25 pl-4 font-medium" />
                        </SheetClose>
                      ))}
                    </li>
                  ))}
                </ul>
                <Button asChild size="lg" variant="light" className="w-full">
                  <a href={LINKS.discordServer} target="_blank" rel="noopener noreferrer">
                    <FaDiscord /> Join My Discord
                  </a>
                </Button>
                <SocialLinks itemClassName="border-white/25" />
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <div className="relative hidden bg-linear-to-r from-deep to-deeper before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-linear-to-r before:from-transparent before:via-[#0dcaf0]/70 before:to-transparent lg:block">
        <NavigationMenu viewport={false} className="shell block max-w-[84rem]">
          <NavigationMenuList className="-ml-2 justify-start gap-0 xl:-ml-3.5">
            {NAV.map((item) => (
              <NavigationMenuItem key={item.label}>
                {item.items ? (
                  <>
                    {/* Hover opens the menu; a click still goes to the page, as on the original site. */}
                    <NavigationMenuPrimitive.Trigger asChild>
                      <Link
                        href={item.href}
                        className={cn("group", tab([item, ...item.items].some((page) => isActive(page.href))))}
                      >
                        {item.label}
                        <ChevronDown className="ml-1 size-3.5 transition-transform duration-300 group-data-[state=open]:rotate-180" aria-hidden />
                      </Link>
                    </NavigationMenuPrimitive.Trigger>
                    <NavigationMenuContent className="z-50">
                      <ul className="w-72 p-1">
                        {item.items.map((child) => (
                          <li key={child.href}>
                            <NavigationMenuLink asChild>
                              <Link href={child.href} className="block rounded-md px-3 py-2.5 transition-colors hover:bg-accent">
                                <span className="block text-sm font-medium">{child.label}</span>
                                <span className="mt-0.5 block text-sm text-muted-foreground">{child.description}</span>
                              </Link>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </>
                ) : (
                  <NavigationMenuLink asChild>
                    <NavAnchor item={item} className={cn(tab(isActive(item.href)), "flex-row gap-1")} />
                  </NavigationMenuLink>
                )}
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </header>
  )
}
