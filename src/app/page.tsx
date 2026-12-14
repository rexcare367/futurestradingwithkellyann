import Link from "next/link"
import { About } from "@/components/home/about"
import { Ecosystem } from "@/components/home/ecosystem"
import { Finder } from "@/components/home/finder"
import { GiveawaysTeaser } from "@/components/home/giveaways-teaser"
import { Hero } from "@/components/home/hero"
import { Picks } from "@/components/home/picks"
import { TestimonialCarousel } from "@/components/home/testimonial-carousel"
import { Backdrop, Beam } from "@/components/effects/backdrop"
import { ImageCarousel, type Slide } from "@/components/media/image-carousel"
import { Deals } from "@/components/site/deals"
import { Reveal } from "@/components/site/reveal"
import { Button } from "@/components/ui/button"

const FEATURED: Slide[] = [
  {
    src: "/images/brand/banner-2027.jpg",
    alt: "Futures Trading with Kelly Ann",
    width: 1920,
    height: 480,
    imageClassName: "object-[58%_50%] lg:object-center",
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
      <Hero />
      <Deals />

      <Finder />
      <div className="shell pb-14 sm:pb-20">
        <div className="relative overflow-hidden rounded-2xl shadow-lift">
          <ImageCarousel
            label="Featured images"
            slides={FEATURED}
            sizes="(min-width: 1344px) 1280px, 100vw"
            frameClassName="aspect-[3/1] lg:aspect-[4/1]"
          />
          <Beam />
        </div>
      </div>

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
      <Ecosystem />
    </>
  )
}
