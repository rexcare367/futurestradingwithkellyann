import { Backdrop, Beam } from "@/components/effects/backdrop"
import { ImageCarousel, type Slide } from "@/components/media/image-carousel"
import { LINKS } from "@/lib/site"

const CHARTS: Slide[] = [
  { src: "/images/charts/long-swing-entry.jpg", alt: "NQ chart with a Livewire long swing entry", caption: "Long swing entry", width: 2400, height: 1085 },
  { src: "/images/charts/swing-entry.jpg", alt: "NQ chart with a Livewire swing entry", caption: "Swing entry", width: 2400, height: 1091 },
  { src: "/images/charts/volume-profile-vwap.png", alt: "Livewire volume profile and VWAP", caption: "Volume profile and VWAP", width: 640, height: 323 },
  { src: "/images/charts/waddah.png", alt: "Livewire Waddah indicator", caption: "Waddah", width: 640, height: 337 },
]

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
        <div className="relative min-w-0 overflow-hidden rounded-xl shadow-lift">
          <ImageCarousel slides={CHARTS} label="Kelly Ann's charts" sizes="(min-width: 1024px) 50vw, 100vw" frameClassName="aspect-[16/10]" />
          <Beam />
        </div>
      </div>
    </section>
  )
}
