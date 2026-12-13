import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { NavItem } from "@/lib/site"
import { cn } from "@/lib/utils"

/** A page link, or a new-tab link with an arrow when the item leaves the site. */
export function NavAnchor({ item, className, ...props }: { item: NavItem } & Omit<React.ComponentProps<"a">, "href">) {
  if (!item.external) {
    return (
      <Link href={item.href} className={className} {...props}>
        {item.label}
      </Link>
    )
  }
  return (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className={cn("inline-flex items-center gap-1", className)} {...props}>
      {item.label}
      <ArrowUpRight className="size-3.5 text-current opacity-80" aria-hidden />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}
