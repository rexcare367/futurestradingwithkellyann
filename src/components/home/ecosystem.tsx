import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { SectionTitle } from "@/components/ui/section-title"
import { LINKS, OUT } from "@/lib/site"

const SITES = [
  {
    name: "PropSaver.com",
    text: "Every live prop firm deal and coupon in one place — compare firms, find codes and stay on top of rule changes.",
    href: LINKS.propsaver,
    background: "#00021c",
    logo: { src: "/images/partners/logo-propsaver.png", width: 264, height: 69 },
  },
  {
    name: "RankProps",
    text: "Free, non-affiliate prop firm reviews from verified traders, so you can see how firms really treat people.",
    href: LINKS.rankprops,
    background: "#000a05",
    logo: { src: "/images/partners/logo-rankprops.png", width: 437, height: 101 },
  },
  {
    name: "LiveWire Indicators",
    text: "The tools I use on stream for NinjaTrader and TradingView, built for real trading.",
    href: LINKS.livewire,
    background: "linear-gradient(135deg,#530d79,#411f84)",
    logo: { src: "/images/partners/logo-livewire.png", width: 236, height: 135 },
  },
]

export function Ecosystem() {
  return (
    <section className="py-16">
      <div className="wrap">
        <SectionTitle sub="One trusted ecosystem built around traders.">The FTWKA Ecosystem</SectionTitle>
        <ul className="grid gap-5 md:grid-cols-3">
          {SITES.map((site, i) => (
            <li key={site.name} className="reveal" style={{ "--i": i } as React.CSSProperties}>
              <a
                href={site.href}
                {...OUT}
                data-fx="tilt"
                className="beam beam-hover group block h-full overflow-hidden rounded-2xl border border-frost/40 bg-linear-to-b from-[#123a78] to-[#0b2350] shadow-lg shadow-black/30"
              >
                <div className="relative grid h-44 place-items-center sm:h-52" style={{ background: site.background }}>
                  <ArrowUpRight className="absolute top-4 right-4 size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  <Image
                    {...site.logo}
                    alt=""
                    className="h-auto max-h-[62%] w-auto max-w-[82%] mask-[radial-gradient(ellipse_at_center,#000_62%,transparent)] object-contain transition-transform duration-500 group-hover:scale-108"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className="display text-[24px] font-bold">{site.name}</h3>
                  <p className="mt-2 text-[16px] font-medium text-white/95">{site.text}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-ice">
                    Visit site <ArrowUpRight className="size-3.5" />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
