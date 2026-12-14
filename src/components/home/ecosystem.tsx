import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { LINKS } from "@/lib/site"

/** Each logo file has its own background colour, so the plate behind it matches. */
const SITES = [
  {
    name: "PropSaver",
    href: LINKS.propsaver,
    body: "Prop firm deals and coupon codes in one place, with tools to compare firms.",
    logo: { src: "/images/partners/logo-propsaver.png", width: 264, height: 69 },
    plate: "#00021c",
  },
  {
    name: "RankProps",
    href: LINKS.rankProps,
    body: "See how traders themselves rank the prop firms.",
    logo: { src: "/images/partners/logo-rankprops.png", width: 437, height: 101 },
    plate: "#000a05",
  },
  {
    name: "Livewire Indicators",
    href: LINKS.livewire,
    body: "My custom indicator tools, the ones I trade NQ futures with.",
    logo: { src: "/images/partners/logo-livewire.png", width: 236, height: 135 },
    plate: "linear-gradient(135deg, #530d79, #411f84)",
  },
]

export function Ecosystem() {
  return (
    <section aria-labelledby="ecosystem" className="shell py-16 sm:py-24">
      <h2 id="ecosystem" className="text-3xl leading-tight font-bold sm:text-5xl">
        More tools <span className="text-magic">for traders</span>
      </h2>
      <ul className="mt-8 grid gap-5 md:grid-cols-3">
        {SITES.map((site) => (
          <li key={site.name} className="magic group relative flex flex-col overflow-hidden rounded-xl border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
            <div className="grid h-40 place-items-center sm:h-48" style={{ background: site.plate }}>
              <Image
                {...site.logo}
                alt=""
                className="h-auto max-h-28 w-auto max-w-[78%] object-contain mask-[radial-gradient(ellipse_at_center,#000_62%,transparent_100%)]"
              />
            </div>
            <div className="p-5 sm:p-6">
              <h3 className="text-xl font-bold">
                <a href={site.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 after:absolute after:inset-0 after:z-10">
                  {site.name} <ArrowUpRight className="size-4 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{site.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
