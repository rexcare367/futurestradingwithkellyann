import type { Metadata } from "next"
import { ArrowUpRight } from "lucide-react"
import { FaChrome, FaFirefoxBrowser, FaSafari } from "react-icons/fa6"
import { PageHeader } from "@/components/site/page-header"
import { Button } from "@/components/ui/button"
import { LINKS } from "@/lib/site"

export const metadata: Metadata = {
  title: "Save With PropSaver | Prop Firm Discounts & Promo Codes",
  description:
    "Save money and time with PropSaver. Compare prop firms, find available promo codes, track rule changes and discover the free browser extension.",
  alternates: { canonical: "/save-with-propsaver" },
}

const EXTENSIONS = [
  { name: "Chrome Extension", body: "Trading made easier. PropSaver on Chrome.", Icon: FaChrome, href: "https://chromewebstore.google.com/detail/propsaver-2/aciaacdnoncpcidpdoodoikcbanmfmcl" },
  { name: "Firefox Extension", body: "PropSaver + Firefox = Faster, smarter trading.", Icon: FaFirefoxBrowser, href: "https://addons.mozilla.org/en-US/firefox/addon/propsaver-2/" },
  { name: "Safari Extension", body: "Keep it smooth. Keep it smart. PropSaver for Safari.", Icon: FaSafari, href: null },
]

export default function PropsaverPage() {
  return (
    <>
      <PageHeader
        title="The Best Firms. Exclusive Discounts. Loyalty Benefits."
        current="Save With Propsaver"
        lead="Your prop firm purchases just got a whole lot more rewarding. Save on the trading tools you love and earn loyalty benefits as you go. Ready to save while you trade?"
      >
        <Button asChild size="lg"><a href={LINKS.propsaver} target="_blank" rel="noopener noreferrer">Visit Propsaver.com <ArrowUpRight /></a></Button>
      </PageHeader>
      <section aria-labelledby="extension" className="shell py-14 sm:py-20">
        <div className="max-w-3xl">
          <h2 id="extension" className="text-3xl font-bold sm:text-4xl">The PropSaver Extension</h2>
          <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">
            The PropSaver Extension makes saving and tracking the best prop firm deals effortless—all while you trade.
            Install with just one click, completely free, and start saving instantly. Plus, our extension can
            automatically insert your codes for you—no more searching or typing them manually!
          </p>
        </div>
        <ul className="mt-10 grid gap-5 lg:grid-cols-3">
          {EXTENSIONS.map(({ name, body, Icon, href }) => (
            <li key={name} className="magic group flex flex-col rounded-xl border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lift">
              <Icon className="size-11 text-primary transition-all duration-500 group-hover:rotate-12 group-hover:text-brand-strong" aria-hidden />
              <h3 className="mt-6 text-2xl font-bold">{name}</h3>
              <p className="mt-2 mb-7 leading-relaxed text-muted-foreground">{body}</p>
              {href ? (
                <Button asChild className="mt-auto w-fit"><a href={href} target="_blank" rel="noopener noreferrer">Install Extension <ArrowUpRight /></a></Button>
              ) : (
                <p className="mt-auto flex h-9 items-center font-medium text-muted-foreground">Coming Soon</p>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-10 text-lg">
          Learn more at <a className="link" href={LINKS.propsaver} target="_blank" rel="noopener noreferrer">propsaver.com</a>
        </p>
      </section>
    </>
  )
}
