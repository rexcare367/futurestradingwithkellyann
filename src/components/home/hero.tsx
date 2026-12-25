import Link from "next/link"
import { Candles } from "@/components/effects/candles"
import { HeroPortrait } from "@/components/home/hero-portrait"
import { LINKS, OUT } from "@/lib/site"

const inline = "font-bold text-aqua hover:underline"
const order = (i: number) => ({ "--i": i }) as React.CSSProperties

export function Hero() {
  return (
    <section className="grid-bg relative overflow-clip">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_35%,#1b5fd666,transparent_60%)]" />
      <Candles className="inset-x-0 bottom-0 h-[14%] w-full lg:h-[32%] mask-[linear-gradient(transparent,#000_40%,#000_75%,transparent)] opacity-50" />
      <div className="wrap relative grid items-center gap-10 pt-12 pb-12 sm:pt-16 sm:pb-14 lg:grid-cols-[1.15fr_1fr]">
        <div className="order-2 lg:order-1">
          <div className="enter flex flex-wrap items-center gap-3" style={order(0)}>
            <span className="inline-flex items-center gap-2 rounded-full bg-red-600 px-3.5 py-1.5 text-[14px] font-bold">
              <span className="relative size-2.5 rounded-full bg-white">
                <span className="pulse-ring absolute inset-0 rounded-full bg-white" />
              </span>
              Live Trading
            </span>
            <span className="text-[15px] font-semibold">Power Hour daily 3 PM EST</span>
          </div>
          <h1 className="display enter mt-6 text-[36px] leading-[1.08] font-black sm:text-[52px]" style={order(1)}>
            Helping Traders <span className="grad-text">Save &amp; Succeed</span>
          </h1>
          <div className="mt-5 max-w-xl space-y-3 text-[17px] leading-[1.65] font-medium">
            <p className="enter" style={order(2)}>
              Kelly Ann is a trader and advocate who’s all about empowering and lifting the trading community. Through her
              websites, <a href={LINKS.propsaver} {...OUT} className={inline}>PropSaver.com</a> and{" "}
              <a href={LINKS.livewire} {...OUT} className={inline}>LivewireIndicators.com</a>, as well as her YouTube
              channel, she shares up-to-date prop firm warnings and information, professional-level trading tools, insights,
              and strategies that traders can actually use.
            </p>
            <p className="enter" style={order(3)}>
              After years as a futures trader, Kelly Ann and her development team set out to fix a problem she faced herself
              — prop trading had become too expensive and complicated, and traders had no power when faced with payout
              denials. Kelly uses her voice and platform to fight for fairness for the trading community. She has helped many
              traders get payouts approved and advocated directly with prop firms for rule changes and better pricing.
            </p>
          </div>
          <div className="enter mt-8 flex flex-wrap gap-3" style={order(4)}>
            <Link href={LINKS.compareFirms} {...OUT} className="btn btn-aqua min-h-[50px] px-6">Compare All Prop Rules</Link>
            <Link href="/live-streamers" className="btn min-h-[50px] border border-emerald bg-emerald/15 px-6 hover:bg-emerald/25">
              <span className="relative size-2.5 rounded-full bg-red-500">
                <span className="pulse-ring absolute inset-0 rounded-full bg-red-500" />
              </span>
              Watch Live Streams
            </Link>
          </div>
        </div>
        <HeroPortrait />
      </div>
    </section>
  )
}
