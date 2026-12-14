import type { Metadata } from "next"
import { ArrowUpRight, BookOpen, Download, MonitorPlay } from "lucide-react"
import { FaDiscord } from "react-icons/fa6"
import { Lightbox } from "@/components/media/lightbox"
import { VideoGrid } from "@/components/media/video-grid"
import { Backdrop } from "@/components/effects/backdrop"
import { PageHeader } from "@/components/site/page-header"
import { Button } from "@/components/ui/button"
import { LINKS } from "@/lib/site"

export const metadata: Metadata = {
  title: "LiveWire Indicators | NinjaTrader Futures Trading Tools",
  description:
    "Discover LiveWire Indicators for NinjaTrader 8. Explore trend tracking, market analysis, trading alerts and tools designed for active futures traders.",
  alternates: { canonical: "/livewire-indicators" },
}

const TRIAL = "https://dcm.secureteam.net/checkout/show/263/360?showCoupon=true&afid=31"

const START = [
  { Icon: Download, before: "Download both ", link: "Free and Premium Indicators", after: "", href: "https://livewireindicators.com/NinjaScript-Downloads.html" },
  { Icon: BookOpen, before: "Access the ", link: "Quick Start Guide", after: " to hit the ground running", href: "https://livewireindicators.com/HowToInstall.html" },
  { Icon: MonitorPlay, before: "", link: "See Livewire in Action", after: " with trader reviews and success stories", href: "https://livewireindicators.com/SeeLiveWireInAction.html" },
  { Icon: FaDiscord, before: "Join our exclusive ", link: "Discord Community", after: " for live discussions, strategy sharing and success stories", href: "https://discord.gg/jyd8rCqPSz" },
]

const SHOTS = [
  { n: 1, alt: "Livewire tracking an NQ uptrend" },
  { n: 2, alt: "Swing micros for daily base hits with proper risk" },
  { n: 3, alt: "Use the Livewire to trail your stop and lock in profits" },
  { n: 5, alt: "Livewire's built-in chop filter in a ranging market" },
]

const VIDEOS = [
  { id: "5xTPzNxT9-c", title: "How To Follow the Trend For Consistent Profits with The Livewire Tools" },
  { id: "AWNxsAUbigo", title: "Livewire Indicators: Stop Blowing Up Prop Accounts!" },
  { id: "jrwmtKkoTLA", title: "Livewire Reversals: How to catch tops and bottoms" },
]

export default function LivewirePage() {
  return (
    <>
      <PageHeader
        title="Trade Smarter With Livewire"
        current="Learn About Livewire Indicators"
        lead="All your go-to-indicators in one powerful suite!"
      >
        <Button asChild size="lg"><a href={TRIAL} target="_blank" rel="noopener noreferrer">Start the 7-Day Risk-Free Trial <ArrowUpRight /></a></Button>
        <Button asChild size="lg" variant="outline"><a href={LINKS.livewire} target="_blank" rel="noopener noreferrer">Livewireindicators.com <ArrowUpRight /></a></Button>
      </PageHeader>

      <section className="shell grid gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-5 text-lg leading-relaxed text-pretty">
          <p>
            With years of experience navigating futures markets, Kelly Ann and her development team built the Livewire
            Trading Suite to solve a problem she faced herself—information overload. Too many charts, too much noise, not
            enough clarity. Livewire Indicators cut through that noise, helping traders stay focused on clean,
            high-probability setups without second-guessing.
          </p>
          <p className="font-semibold">
            Kelly Ann&apos;s mission is simple: help traders trade smarter, with confidence and consistency.
          </p>
          <p>
            Working alongside her development team at Livewire, the mission was always simple and clear: to provide
            traders with powerful, easy-to-use tools that deliver real value—at a price that stays affordable.
          </p>
        </div>
        <Lightbox src="/images/charts/workspace.jpg" alt="A full Livewire workspace on NinjaTrader" width={1920} height={787} className="self-center" />
      </section>

      <section aria-label="Livewire on live charts" className="relative isolate">
        <Backdrop tone="deep" market />
        <ul className="shell grid gap-4 py-10 sm:grid-cols-2 sm:py-14">
          {SHOTS.map((shot) => (
            <li key={shot.n}><Lightbox src={`/images/livewire/screenshot-${shot.n}.png`} alt={shot.alt} width={600} height={337} className="border-white/15" /></li>
          ))}
        </ul>
      </section>

      <section className="shell grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold sm:text-4xl">Try It Risk-Free</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            You&apos;ll have full access with a{" "}
            <a className="link" href={TRIAL} target="_blank" rel="noopener noreferrer">7-Day Risk-Free Trial</a> to
            experience Livewire Indicators.
          </p>
        </div>
        <ul className="divide-y border-y">
          {START.map(({ Icon, before, link, after, href }) => (
            <li key={link}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 py-5 transition-[padding] duration-300 hover:pl-2">
                <Icon className="size-5 shrink-0 text-brand" aria-hidden />
                <span className="flex-1 leading-relaxed">{before}<strong className="font-semibold underline-offset-4 group-hover:underline">{link}</strong>{after}</span>
                <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="action" className="relative isolate">
        <Backdrop />
        <div className="shell py-14 sm:py-20">
          <h2 id="action" className="text-3xl font-bold sm:text-4xl">See Livewire In Action</h2>
          <p className="mt-3 text-lg font-semibold">Real Traders. Real Results. Real Livewire.</p>
          <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
            Watch how top traders use Livewire to identify smart money moves, catch trend reversals early, and lock in
            profits. These short clips showcase Livewire in live trading environments — no simulations, no fluff.
          </p>
          <VideoGrid videos={VIDEOS} />
          <p className="mt-10 leading-relaxed">
            <strong className="font-semibold">Watch. Learn. Replicate:</strong> See what’s possible with Clarity.
            Confidence. Consistency - Trade Smarter! Learn more at{" "}
            <a className="link" href={LINKS.livewire} target="_blank" rel="noopener noreferrer">Livewireindicators.com</a>
          </p>
        </div>
      </section>
    </>
  )
}
