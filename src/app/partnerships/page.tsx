import type { Metadata } from "next"
import { ArrowUpRight, Mail } from "lucide-react"
import { Backdrop, Beam } from "@/components/effects/backdrop"
import { PageHeader } from "@/components/site/page-header"
import { Button } from "@/components/ui/button"
import { SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: "Partnerships | Trading Partnerships",
  description:
    "Explore Kelly Ann’s futures trading partnerships and find resources, trading tools and prop firm offers featured on the site.",
  alternates: { canonical: "/partnerships" },
}

const CONTACT = `mailto:${SITE.partnerEmail}?subject=Partnership%20Information`

const STATS = [
  { value: "$19M+", label: "partner sales driven a year" },
  { value: "6,000+", label: "active Discord members" },
  { value: "1M+", label: "total YouTube views" },
]

const WHY = [
  ["High intent", "My audience watches live trading and prop firm walkthroughs, so they arrive ready to buy."],
  ["Engagement, not just views", "~14,000 referred purchases a month, ~200 comments per video and 46% average watch time."],
  ["Repeat buyers", "Referred traders come back for additional accounts, resets and upgrades."],
  ["Loyal community", "38% of my viewers are regulars, and 6,000+ traders are active in my Discord."],
]

const PLATFORMS = [
  {
    name: "FuturesTradingWithKellyAnn.com",
    url: "https://futurestradingwithkellyann.com",
    body: "Kelly Ann's main brand hub and YouTube channel home. Content includes prop firm reviews and warnings, trading strategy breakdowns, payout dispute coverage, and community-first advocacy content that drives high engagement and trust.",
  },
  {
    name: "PropSaver.com",
    url: "https://propsaver.com",
    body: "A trader-first community for discounts, research and giveaways across the prop firm industry. Features side-by-side firm comparison, exclusive coupons up to 90% off, giveaways, and a browser extension that auto-applies codes at checkout.",
  },
  {
    name: "LivewireIndicators.com",
    url: "https://livewireindicators.com",
    body: "A professional-grade NinjaTrader indicator suite offering multi-timeframe trend confirmation, VWAP & ADX filters, audible entry signals, and color-coded candles. An active subscriber base of committed traders.",
  },
]

const TRUST = [
  ["High Purchase Intent", "Viewers are actively evaluating prop firms and tools. They arrive ready to buy — not just browse."],
  ["Cross-Platform Reach", "YouTube video + PropSaver listing + Discord community posts = multiple touchpoints from a single partnership."],
  ["Advocacy Credibility", "Kelly Ann has fought for traders on payout disputes. When she recommends something, her community listens."],
  ["Coupon Code Tracking", "Every partner gets a trackable code — clear attribution and measurable ROI from day one."],
]

export default function PartnershipsPage() {
  return (
    <>
      <PageHeader
        title="Reach the Prop Trading Community"
        current="Partnerships"
        lead="Partner with the most trusted voice in futures prop trading — across three purpose-built platforms for active traders."
      >
        <Button asChild size="lg"><a href={CONTACT}><Mail /> Contact Kelly Ann</a></Button>
      </PageHeader>

      <section className="relative isolate text-white">
        <Backdrop tone="deep" market />
        <div className="shell grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_1.6fr] lg:items-end">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">Who You&apos;re Reaching</h2>
            <p className="mt-4 leading-relaxed text-[#e6f0ff]">
              Kelly Ann&apos;s audience is serious about trading. The core demographic is decision-ready traders aged
              25–54 actively evaluating prop firm challenges.
            </p>
          </div>
          <dl className="grid gap-8 sm:grid-cols-3">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-sm text-[#d6e6ff]">{stat.label}</dt>
                <dd className="font-display text-5xl font-extrabold tracking-tight xl:text-6xl"><span className="text-magic on-deep">{stat.value}</span></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="shell grid gap-8 py-14 sm:py-20 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="text-3xl font-bold sm:text-4xl">Why Partners Work With Me</h2>
        <dl className="divide-y border-y">
          {WHY.map(([title, body]) => (
            <div key={title} className="grid gap-1 py-5 sm:grid-cols-[14rem_1fr] sm:gap-6">
              <dt className="font-semibold">{title}</dt>
              <dd className="leading-relaxed text-muted-foreground">{body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="relative isolate">
        <Backdrop />
        <div className="shell py-14 sm:py-20">
          <h2 className="text-3xl font-bold sm:text-4xl">Three Platforms. One Engaged Community</h2>
          <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
            Your partnership can span the full trader journey — from discovering prop firms to building a trading strategy.
          </p>
          <div className="mt-9 grid gap-5 lg:grid-cols-3">
            {PLATFORMS.map((platform) => (
              <a key={platform.name} href={platform.url} target="_blank" rel="noopener noreferrer" className="magic group rounded-xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lift">
                <h3 className="flex items-start justify-between gap-3 text-xl font-bold break-all">
                  {platform.name}
                  <ArrowUpRight className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" aria-hidden />
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{platform.body}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-14 sm:py-20">
        <h2 className="max-w-3xl text-3xl font-bold sm:text-4xl">Built-In Reasons to Trust Our Brand</h2>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          Kelly Ann&apos;s audience follows her because she tells the truth — including when firms fall short. That
          credibility transfers directly to the partners she endorses.
        </p>
        <div className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2">
          {TRUST.map(([title, body]) => (
            <div key={title} className="border-t-2 border-brand-strong pt-4">
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell pb-16 sm:pb-24">
        <div className="relative isolate overflow-hidden rounded-2xl p-8 text-white shadow-lift sm:p-14">
          <Backdrop tone="deep" market />
          <Beam />
          <h2 className="text-3xl font-bold sm:text-5xl">Ready to Reach Serious Traders?</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">
            Get in touch to discuss custom packages, availability, and current pricing across all three platforms.
          </p>
          <Button asChild size="lg" variant="light" className="mt-7"><a href={CONTACT}><Mail /> Contact Kelly Ann</a></Button>
        </div>
      </section>
    </>
  )
}
