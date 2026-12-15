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
      <Advocacy />
      <LatestVideos />
      <Ecosystem />
    </>
  )
}
