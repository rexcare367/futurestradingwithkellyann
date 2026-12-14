import type { Metadata } from "next"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { Lightbox } from "@/components/media/lightbox"
import { Backdrop } from "@/components/effects/backdrop"
import { PageHeader } from "@/components/site/page-header"
import { embedUrl } from "@/lib/videos"

export const metadata: Metadata = {
  title: "Resources and Tools | Free Futures Trading Resources, Indicators & Tools",
  description:
    "Access free futures trading resources, NinjaTrader indicators, TradingView chart templates, installation tutorials and Kelly Ann's trading strategy rules.",
  alternates: { canonical: "/resources-and-tools" },
}

const DOWNLOADS = [
  { title: "Free Indicators Library", image: "/images/resources/free-resources-1.jpg", href: "https://drive.google.com/drive/folders/1j9XPt5VNjzL6stV5cyTgCsMvfbVGYR7I?usp=sharing" },
  { title: "Free Chart Templates", image: "/images/resources/free-resources-2.jpg", href: "https://drive.google.com/drive/folders/1R6-jS4dp30JoXy0mlui2UvG4zBfaj9Dm?usp=sharing" },
  { title: "My Strategy Rules", image: "/images/resources/free-resources-3.jpg", href: "https://docs.google.com/document/d/1daVOAr0qgen3YX0hkUX5VTMqDq5wwzx2/edit?usp=sharing&ouid=113394650965657899539&rtpof=true&sd=true" },
]

const PLATFORMS = [
  { name: "ATAS", image: "/images/platforms/atas.png" },
  { name: "Quantower", image: "/images/platforms/quantower.png" },
  { name: "NinjaTrader", image: "/images/platforms/ninjatrader.png" },
  { name: "Sierra Chart", image: "/images/platforms/sierra-chart.png" },
  { name: "TradingView", image: "/images/platforms/tradingview.png" },
]

const TEMPLATES = [
  { title: "Free Volume Profile Chart Template", href: "https://www.tradingview.com/chart/M2IxEr4q/", src: "/images/resources/volume-profile-template.png", width: 1293, height: 581 },
  { title: "Free TO Nebula Chart Template", href: "https://www.tradingview.com/chart/k0toLNbd/", src: "/images/resources/to-nebula-template.jpg", width: 1327, height: 1039 },
]

export default function ResourcesPage() {
  return (
    <>
      <PageHeader title="Resources and Tools" lead="Free indicators, chart templates and the strategy rules I trade by." />

      <section aria-label="Downloads" className="shell grid gap-5 py-12 sm:grid-cols-3 sm:py-16">
        {DOWNLOADS.map((item) => (
          <a key={item.title} href={item.href} target="_blank" rel="noopener noreferrer" className="magic group overflow-hidden rounded-xl border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lift">
            <div className="aspect-square overflow-hidden bg-[#fcf7f0]">
              <Image src={item.image} alt="" width={1024} height={1024} sizes="(min-width: 640px) 33vw, 100vw" className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105" />
            </div>
            <div className="flex items-center justify-between gap-3 p-5">
              <h2 className="text-lg font-bold">{item.title}</h2>
              <span className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary">
                Get Access <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </a>
        ))}
      </section>

      <section aria-labelledby="install" className="relative isolate overflow-hidden text-white">
        <Backdrop tone="deep" />
        <Image src="/images/charts/trader-desk.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-20" />
        <div className="shell grid gap-8 py-14 sm:py-20 lg:grid-cols-[1fr_1.5fr] lg:items-center lg:gap-16">
          <h2 id="install" className="text-3xl leading-tight font-bold sm:text-5xl">How to Install NinjaTrader Indicators and Templates</h2>
          <iframe
            src={embedUrl("2eHWkvzTmCU", false)}
            title="How to Install NinjaTrader Indicators and Templates"
            loading="lazy"
            allow="encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="aspect-video w-full rounded-xl bg-black shadow-2xl"
          />
        </div>
      </section>

      <section aria-label="Charting platforms" className="relative isolate">
        <Backdrop />
        <ul className="shell grid grid-cols-2 gap-4 py-10 sm:grid-cols-3 lg:grid-cols-5">
          {PLATFORMS.map((platform) => (
            <li key={platform.name} className="overflow-hidden rounded-xl border bg-white transition-transform duration-300 hover:-translate-y-1">
              <Image src={platform.image} alt={platform.name} width={315} height={151} className="h-auto w-full" />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="templates" className="shell py-14 sm:py-20">
        <h2 id="templates" className="text-3xl font-bold sm:text-4xl">TradingView templates</h2>
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
          {TEMPLATES.map((item) => (
            <article key={item.title}>
              <Lightbox src={item.src} alt={item.title} width={item.width} height={item.height} className="aspect-[16/10]" />
              <h3 className="mt-4 text-xl font-bold">
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline">
                  {item.title} <ArrowUpRight className="size-5 text-brand" aria-hidden />
                </a>
              </h3>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
