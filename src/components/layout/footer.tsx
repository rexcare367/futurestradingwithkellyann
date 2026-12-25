import Image from "next/image"
import Link from "next/link"
import { Newsletter } from "@/components/layout/newsletter"
import { ExternalMark } from "@/components/ui/external-mark"
import { Socials } from "@/components/ui/socials"
import { OUR_SITES, OUT, PAGES } from "@/lib/site"

const link = "flex min-h-[36px] w-fit items-center text-[15px] text-aqua transition hover:translate-x-1 hover:text-white"

export function Footer() {
  return (
    <>
      <Newsletter />
      <footer className="border-t bg-slate1">
        <div className="wrap grid gap-8 py-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="flex items-start gap-4">
            <Image src="/images/brand/logo.webp" alt="" width={56} height={56} className="size-14 rounded-full" />
            <div>
              <p className="display font-extrabold">
                Futures Trading with <span className="script text-[20px]">Kelly Ann</span>
              </p>
              <Socials large className="mt-4 flex-wrap" />
            </div>
          </div>
          <nav aria-labelledby="footer-explore">
            <h2 id="footer-explore" className="mb-3 text-[20px] font-bold">Explore</h2>
            {PAGES.map((item) => (
              <Link key={item.label} href={item.href} className={link}>{item.label}{item.external && <ExternalMark />}</Link>
            ))}
          </nav>
          <nav aria-labelledby="footer-sites">
            <h2 id="footer-sites" className="mb-3 text-[20px] font-bold">Our Sites</h2>
            {OUR_SITES.map((item) => (
              <a key={item.label} href={item.href} {...OUT} className={link}>{item.label}<ExternalMark /></a>
            ))}
          </nav>
        </div>
        {/* Required for compliance on every page. Do not shorten. */}
        <div id="disclaimer" className="wrap space-y-2 border-t pt-6 pb-4 text-[12px] leading-[1.6] text-white/90">
          <p className="font-bold">Disclaimer</p>
          <p>
            Some of the links on FTWKA.com are affiliate links. That means if you click and make a purchase, we may earn a
            small commission — at no extra cost to you! These commissions help us keep FTWKA.com running and allow us to
            bring you more free tools, tips, and resources to level up your trading game.
          </p>
          <p>
            The testimonials displayed on this website are individual experiences and opinions shared by users of our
            content and services. They are not guarantees of performance, outcomes, or results, and the experiences
            reflected may not be representative of all users. No compensation, payments, or incentives have been provided in
            exchange for testimonials unless explicitly disclosed. Testimonials are provided for informational and social
            proof purposes only. They should not be interpreted as financial advice, guarantees of future results, or
            endorsements that any particular trading strategy, product, service, or prop firm will result in profits or
            success for you. Your individual results may vary.
          </p>
          <p>
            Trade at your own risk. All content and information provided is for general information purposes only and should
            never be considered investment and or trading “advice”. You and only you are liable for any damages or loss you
            may suffer by choosing to engage in Futures and or any other financial market trading. No representation is being
            made that any futures prop funding company is “safe” and or that any or all companies will honor the terms
            offered. No representation is being made that any account will or is likely to achieve profits or losses similar
            to those discussed on this website or on any social media channel.
          </p>
        </div>
        <p className="wrap pb-8 text-xs text-white/90">
          Trading involves substantial risk of loss. Not financial advice. © 2026 The Talente Group.
        </p>
      </footer>
    </>
  )
}
