import Link from "next/link"
import { About } from "@/components/home/about"
import { GiveawaysTeaser } from "@/components/home/giveaways-teaser"
import { Hero } from "@/components/home/hero"
import { Picks } from "@/components/home/picks"
import { TestimonialCarousel } from "@/components/home/testimonial-carousel"
import { Backdrop, Beam } from "@/components/effects/backdrop"
import { ImageCarousel, type Slide } from "@/components/media/image-carousel"
import { Explorer } from "@/components/props/explorer"
import { Deals } from "@/components/site/deals"
import { Reveal } from "@/components/site/reveal"
import { Button } from "@/components/ui/button"
import { LINKS } from "@/lib/site"

const FEATURED: Slide[] = [
  {
    src: "/images/brand/banner.jpg",
    alt: "Futures Trading with Kelly Ann",
    width: 1920,
    height: 318,
    imageClassName: "object-[53%_50%] lg:object-center",
  },
  {
    src: "/images/charts/workspace.jpg",
    alt: "A full Livewire workspace on NinjaTrader",
    caption: "Kelly Ann's Livewire workspace",
    width: 1920,
    height: 787,
  },
]

export default function HomePage() {
  return (
    <>
      <div className="shell py-5 sm:py-7">
        <div className="relative overflow-hidden rounded-2xl shadow-lift">
          <ImageCarousel
            priority
            label="Featured images"
            slides={FEATURED}
            sizes="(min-width: 1344px) 1280px, 100vw"
            frameClassName="aspect-[3/1] lg:aspect-[4/1]"
          />
          <Beam />
        </div>
      </div>
      <Hero />
      <Deals />

      <section id="prop-table" aria-labelledby="prop-table-title">
        <div className="shell py-14 sm:py-20">
          <h2 id="prop-table-title" className="max-w-3xl text-3xl leading-tight font-bold sm:text-5xl">
            Props rules and current pricing <span className="text-magic">searchable table</span>
          </h2>
          <div className="mt-6 mb-10 grid gap-x-12 gap-y-4 leading-relaxed text-pretty text-muted-foreground lg:grid-cols-2">
            <p>
              This site offers you up-to-date pricing and rules for quality Futures Props. Easily search for the best
              prop firms for your particular strategy below using the sort and search tools. If a prop is not listed,
              please check my{" "}
              <Link className="link" href="/color-coded-props-table">Color-Coded All Props Ranking Table</Link> or{" "}
              <a className="link" href={LINKS.propsaver} target="_blank" rel="noopener noreferrer">Propsaver.com</a>.
            </p>
            <p>
              This prop table is automatically sorted by lowest price all in (includes any setup fee). I currently use{" "}
              <a className="link" href={LINKS.tradesyncer} target="_blank" rel="noopener noreferrer">TradeSyncer</a> to
              copy trade all my prop accounts together and so far this is the best trade copier if you are on Tradovate,
              Rithmic and/or DX. <strong className="font-semibold text-foreground">Save 30%</strong> with my code{" "}
              <strong className="font-semibold text-foreground">ARMYNAVY</strong>.
            </p>
          </div>
          <Explorer />
          <p className="mt-8 rounded-lg border border-danger/20 bg-linear-to-r from-danger-soft to-card p-4 font-medium text-danger">
            Please manage your risk at all prop firms. No payouts are guaranteed, and you can lose some or all of your money!
          </p>
        </div>
      </section>

      <Picks />

      <section aria-labelledby="advocate" className="relative isolate">
        <Backdrop market />
        <div className="shell py-16 sm:py-24">
          <Reveal className="grid gap-8 border-b pb-14 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            <h2 id="advocate" className="text-3xl leading-[1.08] font-bold sm:text-5xl">
              I am most known because I advocate for traders when there are issues with <span className="text-magic">prop payouts.</span>
            </h2>
            <div className="space-y-4 text-lg leading-relaxed text-pretty text-muted-foreground">
              <p>
                Using my code enables me to help you with a support ticket or payout issue. I can and will appeal on your
                behalf if you have used my personal code.
              </p>
              <p>I do earn a small commission when you use my affiliate code and I thank you so much for your support!</p>
            </div>
          </Reveal>
          <div className="pt-14">
            <TestimonialCarousel>
              <div>
                <h3 className="text-2xl font-bold sm:text-3xl">What traders say</h3>
                <Button asChild variant="link" className="mt-1 h-auto p-0 text-base">
                  <Link href="/testimonials">Read every testimonial</Link>
                </Button>
              </div>
            </TestimonialCarousel>
          </div>
        </div>
      </section>

      <Reveal>
        <GiveawaysTeaser />
      </Reveal>
      <About />
    </>
  )
}
