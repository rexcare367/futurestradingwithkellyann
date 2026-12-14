import Image from "next/image"
import { Backdrop, Beam } from "@/components/effects/backdrop"
import { LINKS } from "@/lib/site"

export function About() {
  return (
    <section aria-labelledby="about" className="relative isolate">
      <Backdrop />
      <div className="shell grid gap-10 py-16 sm:py-24 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16">
        <div>
          <h2 id="about" className="text-3xl font-bold sm:text-5xl">About Me</h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-pretty">
            <p>
              Hello and thanks for visiting! My name is Kelly Ann. I am a Grandma, and mom of both an ARMY and NAVY vet
              who started trading futures in 2020. I am an{" "}
              <a className="link" href={LINKS.alBrooks} target="_blank" rel="noopener noreferrer">Al Brooks</a>{" "}
              student who trades NQ Futures full-time using my custom{" "}
              <a className="link" href={LINKS.livewire} target="_blank" rel="noopener noreferrer">LiveWire Indicator</a> Tools.
            </p>
            <p>
              This website provides a searchable table of rules for my partner props meant to be a tool to help you
              easily search for and find the best props for your particular strategy.
            </p>
          </div>
          <p className="mt-6 rounded-lg border border-danger/20 bg-linear-to-r from-danger-soft to-card p-4 leading-relaxed text-danger">
            <strong className="font-semibold">Please beware of frauds, impersonators and scammers!</strong> I will never
            send you any kind of message asking for your personal information or asking you to purchase or subscribe to
            any types of signal or other service.
          </p>
        </div>
        <div className="relative mx-auto w-full max-w-sm overflow-hidden rounded-xl bg-[radial-gradient(ellipse_at_50%_35%,#2f63b8,#1b2f78_45%,#2a1680)] px-8 pt-8 shadow-lift">
          <Image
            src="/images/brand/kelly.webp"
            alt="Illustration of Kelly Ann"
            width={500}
            height={621}
            sizes="320px"
            className="h-auto w-full"
          />
          <Beam />
        </div>
      </div>
    </section>
  )
}
