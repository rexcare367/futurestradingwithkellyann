import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { Backdrop } from "@/components/effects/backdrop"
import { ShareMenu } from "@/components/site/share-menu"

type Crumb = { label: string; href: string }

export function PageHeader({
  title,
  lead,
  crumbs = [],
  current,
  children,
}: {
  title: string
  lead?: React.ReactNode
  crumbs?: Crumb[]
  /** Breadcrumb label when it differs from the title. */
  current?: string
  children?: React.ReactNode
}) {
  return (
    <header className="relative isolate">
      <Backdrop market />
      <div className="shell py-10 sm:py-14">
        <div className="flex items-start justify-between gap-4">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
              {[{ label: "Home", href: "/" }, ...crumbs].map((crumb) => (
                <li key={crumb.href} className="flex items-center gap-1.5">
                  <Link href={crumb.href} className="transition-colors hover:text-foreground">
                    {crumb.label}
                  </Link>
                  <ChevronRight className="size-3.5" aria-hidden />
                </li>
              ))}
              <li aria-current="page" className="text-foreground">
                {current ?? title}
              </li>
            </ol>
          </nav>
          <ShareMenu />
        </div>
        <h1 className="mt-5 max-w-4xl text-4xl leading-[1.05] font-bold sm:text-5xl lg:text-6xl"><span className="text-magic">{title}</span></h1>
        {lead && <div className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">{lead}</div>}
        {children && <div className="mt-7 flex flex-wrap items-center gap-3">{children}</div>}
      </div>
    </header>
  )
}
