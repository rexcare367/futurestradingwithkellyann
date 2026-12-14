import type { Metadata } from "next"
import { FaDiscord, FaXTwitter, FaYoutube } from "react-icons/fa6"
import { Backdrop, Beam } from "@/components/effects/backdrop"
import { PageHeader } from "@/components/site/page-header"
import { WinnersBoard } from "@/components/site/winners-board"
import { Button } from "@/components/ui/button"
import { LINKS } from "@/lib/site"

export const metadata: Metadata = {
  title: "Giveaways | Free Prop Firm Giveaways, Trading Prizes & Winners",
  description:
    "Enter futures trading giveaways for a chance to win prop firm evaluations, trading tools and other prizes. Explore recent winners and upcoming opportunities.",
  alternates: { canonical: "/giveaways" },
}

const WAYS = [
  { Icon: FaDiscord, text: "Join our", link: "Discord Community", href: LINKS.discordCommunity },
  { Icon: FaXTwitter, text: "Follow us on", link: "Social Media", href: LINKS.x },
  { Icon: FaYoutube, text: "Subscribe to our", link: "YouTube Channel", href: LINKS.youtube },
]

export default function GiveawaysPage() {
  return (
    <>
      <PageHeader
        title="Giveaways. Community. Real Winners."
        current="Giveaways"
        lead="Being part of FTKA has its perks!"
      >
        <Button asChild size="lg"><a href={LINKS.discordCommunity} target="_blank" rel="noopener noreferrer"><FaDiscord /> Join us on Discord</a></Button>
        <Button asChild size="lg" variant="outline"><a href={LINKS.giveawayRules} target="_blank" rel="noopener noreferrer">See Rules</a></Button>
      </PageHeader>

      <section className="shell grid gap-12 py-14 sm:py-20 lg:grid-cols-2 lg:gap-20">
        <div className="space-y-4 text-lg leading-relaxed text-pretty">
          <p>
            We love our community! ❤️ Using our partner links and coupon codes helps support <strong>FREE Eval giveaways</strong>,{" "}
            <strong>cash giveaways</strong>, random community giveaways, and other fun events.
          </p>
          <p>
            Our giveaways are open to everyone, and no purchase or link usage is required.{" "}
            <a className="link" href={LINKS.giveawayRules} target="_blank" rel="noopener noreferrer">See Rules</a>
          </p>
          <p>
            Keep an eye on our social channels, enter the giveaways, and who knows — your next eval could be on us!
            Let’s save money and trade smarter together!
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">How to Catch the Next Giveaway</h2>
          <p className="mt-3 text-muted-foreground">
            Giveaways happen through our community and social channels, so the best way to stay in the loop is to:
          </p>
          <ul className="mt-5 divide-y border-y">
            {WAYS.map(({ Icon, text, link, href }) => (
              <li key={link}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 py-4 transition-[padding] duration-300 hover:pl-2">
                  <Icon className="size-5 text-brand" />
                  <span>{text} <strong className="font-semibold underline-offset-4 group-hover:underline">{link}</strong></span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-muted-foreground">No purchase required. Just stay connected and watch for the next opportunity.</p>
        </div>
      </section>

      <section aria-labelledby="winners" className="relative isolate">
        <Backdrop />
        <div className="shell py-14 sm:py-20">
          <h2 id="winners" className="text-3xl font-bold sm:text-5xl">See Who Won</h2>
          <p className="mt-3 mb-8 text-lg text-muted-foreground">
            Check out our recent winners below and see what’s been happening in our community.
          </p>
          <WinnersBoard />
          <p className="mt-10 text-center text-muted-foreground">
            Congratulations to every winner, and thank you for being part of the PropSaver community.
          </p>
        </div>
      </section>

      <section className="shell py-16 sm:py-24">
        <div className="relative isolate flex flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl p-8 text-white shadow-lift sm:p-12 lg:flex-row lg:items-center">
          <Backdrop tone="deep" market />
          <Beam />
          <div>
            <h2 className="text-2xl font-bold sm:text-4xl">Want To Be In The Loop For The Next Giveaway?</h2>
            <p className="mt-3 max-w-xl text-[#e6f0ff]">
              Join our Discord community and keep an eye on our social channels for upcoming giveaway announcements.
            </p>
          </div>
          <Button asChild size="lg" variant="light">
            <a href={LINKS.discordCommunity} target="_blank" rel="noopener noreferrer"><FaDiscord /> Join us on Discord</a>
          </Button>
        </div>
      </section>
    </>
  )
}
