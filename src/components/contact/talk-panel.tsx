import Image from "next/image"
import { Stardust } from "@/components/effects/stardust"
import { Socials } from "@/components/ui/socials"

const BUBBLES = [
  { text: "Rule change?", look: "top-[30%] right-3 rounded-br-sm bg-aqua text-navy rotate-3" },
  { text: "Payout stuck?", look: "top-[40%] left-3 rounded-bl-sm bg-white text-navy -rotate-4 [animation-delay:-1.6s]" },
  { text: "Sponsorship?", look: "top-[60%] right-3 rounded-br-sm bg-[#ffc24a] text-[#241400] rotate-4 [animation-delay:-3.2s]" },
]

export function TalkPanel() {
  return (
    <div className="relative order-first mx-auto w-full max-w-[460px] lg:order-none">
      <div
        data-fx="tilt"
        className="enter relative aspect-[4/5] overflow-hidden rounded-[32px] border border-frost/40 bg-[radial-gradient(ellipse_at_50%_35%,#2f63b8_0%,#1b2f78_45%,#2a1680_100%)] shadow-[0_20px_60px_-20px_rgba(47,243,255,.45)]"
      >
        <div className="grid-bg absolute inset-0 opacity-60" />
        <div className="absolute top-[38%] left-1/2 aspect-square w-[80%] -translate-1/2 rounded-full bg-aqua/25 blur-3xl" />
        <div className="halo absolute top-[52%] left-1/2 aspect-square w-[84%] -translate-1/2 rounded-full opacity-70" />
        <Stardust count={26} />
        <p className="script absolute inset-x-0 top-6 -rotate-3 text-center text-[54px] drop-shadow-[0_4px_18px_rgba(47,243,255,.5)]">
          <span className="write inline-block px-2">Let’s talk</span>
        </p>
        <Image
          src="/images/brand/kelly.webp"
          alt="Illustration of Kelly Ann"
          width={500}
          height={621}
          preload
          sizes="300px"
          className="absolute bottom-0 left-1/2 w-[64%] -translate-x-1/2 mask-[linear-gradient(to_bottom,#000_85%,transparent)] object-contain"
        />
        {BUBBLES.map(({ text, look }) => (
          <p key={text} className={`bob absolute rounded-2xl px-3 py-2 text-[13px] font-bold shadow-lg ${look}`}>{text}</p>
        ))}
      </div>
      <Socials large className="mt-5 flex-wrap justify-center" />
    </div>
  )
}
