import { Advocacy } from "@/components/home/advocacy"
import { Community } from "@/components/home/community"
import { Ecosystem } from "@/components/home/ecosystem"
import { Hero } from "@/components/home/hero"
import { LatestVideos } from "@/components/home/latest-videos"
import { Partners } from "@/components/home/partners"
import { Trust } from "@/components/home/trust"

export default function HomePage() {
  return (
    <>
      <Hero />
      <Trust />
      <Community />
      <Partners />
      {/* One background for these three sections, so no edge shows between them. It fades in at the top. */}
      <div className="relative isolate">
        <div className="absolute inset-0 -z-10 overflow-hidden bg-deep mask-[linear-gradient(transparent,#000_280px)]">
          <div className="glow top-[2%] -left-40 size-[600px] bg-[#1b5fd6]/55" />
          <div className="glow top-[6%] -right-40 size-[560px] bg-aqua/25 [animation-delay:-12s]" />
          <div className="glow top-[24%] left-1/3 size-[600px] bg-violet/35 [animation-delay:-6s]" />
          <div className="glow top-[44%] -right-40 size-[600px] bg-violet/45 [animation-delay:-15s]" />
          <div className="glow top-[52%] -left-40 size-[600px] bg-[#1b5fd6]/50 [animation-delay:-9s]" />
          <div className="glow top-[74%] left-1/3 size-[560px] bg-sky/25 [animation-delay:-3s]" />
        </div>
          <hr className="h-0.5 border-0 bg-linear-to-r from-transparent via-frost to-transparent shadow-[0_0_18px_rgba(111,233,255,.35)]" />
        <Advocacy />
        <LatestVideos />
        <Ecosystem />
      </div>
    </>
  )
}
