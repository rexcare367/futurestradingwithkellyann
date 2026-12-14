import Image from "next/image"
import Link from "next/link"
import { Backdrop } from "@/components/effects/backdrop"
import { NavAnchor } from "@/components/site/nav-anchor"
import { ShareMenu } from "@/components/site/share-menu"
import { SocialLinks } from "@/components/site/social-links"
import { ThemeSwitch } from "@/components/site/theme-switch"
import { FOOTER_GROUPS, LINKS } from "@/lib/site"

export function Footer() {
  return (
    <footer data-print="hide" className="relative isolate mt-auto text-[#cde4f0]">
      <Backdrop tone="deep" />
      <div className="shell grid gap-12 py-14 lg:grid-cols-[1.1fr_2fr] lg:gap-20 lg:py-20">
        <div>
          <Link href="/" className="inline-block">
            <Image src="/images/brand/logo-script.png" alt="Futures Trading with Kelly Ann" width={391} height={100} className="h-auto w-64" />
          </Link>
          <SocialLinks className="mt-8" itemClassName="border-white/20 text-white" />
          <div className="mt-5">
            <ShareMenu className="border-white/30 bg-white/10 bg-none text-white hover:border-[#0dcaf0] hover:bg-white/20" />
          </div>
          <a
            href={LINKS.ninjatrader}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 flex w-fit items-center gap-3 rounded-lg border border-white/15 p-2 pr-4 text-sm transition-colors hover:border-white/40 hover:bg-white/5"
          >
            <Image src="/images/platforms/ninjatrader-mark.png" alt="" width={600} height={450} className="h-10 w-auto rounded-md" />
            <span className="font-medium text-white">NinjaTrader</span>
          </a>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {FOOTER_GROUPS.map((group) => (
            <div key={group.label}>
              <h2 className="font-sans text-sm font-semibold tracking-normal text-white">{group.label}</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <NavAnchor item={item} className="transition-colors hover:text-white hover:underline hover:underline-offset-4" />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="shell py-12">
          <h2 className="text-lg font-semibold text-white">Disclaimer</h2>
          <div className="mt-5 grid gap-8 text-sm leading-relaxed text-[#a9c6d5] lg:grid-cols-3">
            <p>
              Some of the links on{" "}
              <Link href="/" className="text-white underline underline-offset-4">Futurestradingwithkellyann.com</Link>{" "}
              are affiliate links. That means if you click and make a purchase, we may earn a small commission — at no
              extra cost to you! These commissions help us keep{" "}
              <Link href="/" className="text-white underline underline-offset-4">Futurestradingwithkellyann.com</Link>{" "}
              running and allow us to bring you more free tools, tips, and resources to level up your trading game.
            </p>
            <p>
              The testimonials displayed on this website are individual experiences and opinions shared by users of our
              content and services. They are not guarantees of performance, outcomes, or results, and the experiences
              reflected may not be representative of all users. No compensation, payments, or incentives have been
              provided in exchange for testimonials unless explicitly disclosed. Testimonials are provided for
              informational and social proof purposes only. They should not be interpreted as financial advice,
              guarantees of future results, or endorsements that any particular trading strategy, product, service, or
              prop firm will result in profits or success for you. Your individual results may vary.
            </p>
            <p>
              Trade at your own risk. All content and information provided is for general information purposes only and
              should never be considered investment and or trading “advice”. You and only you are liable for any damages
              or loss you may suffer by choosing to engage in Futures and or any other financial market trading. No
              representation is being made that any futures prop funding company is “safe” and or that any or all
              companies will honor the terms offered. No representation is being made that any account will or is likely
              to achieve profits or losses similar to those discussed on this website or on any social media channel.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-5 py-7 text-sm text-[#a9c6d5] md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Image src="/images/brand/badge.png" alt="" width={200} height={199} className="size-14" />
            <p>
              Futurestradingwithkellyann.com is owned and operated by Talente Group
              <br />
              Futures Trading with Kellyann. All Content copyright © 2026
            </p>
          </div>
          <ThemeSwitch />
        </div>
      </div>
    </footer>
  )
}
