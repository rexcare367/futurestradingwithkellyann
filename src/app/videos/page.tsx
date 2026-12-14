import type { Metadata } from "next"
import Image from "next/image"
import { FaYoutube } from "react-icons/fa6"
import { VideoLibrary } from "@/components/media/video-library"
import { PageHeader } from "@/components/site/page-header"
import { Button } from "@/components/ui/button"
import { LINKS } from "@/lib/site"

export const metadata: Metadata = {
  title: "Videos | Futures Trading Videos, Prop Firm Reviews & Updates",
  description:
    "Watch Kelly Ann's futures trading videos, prop firm reviews, trading tutorials, industry updates and educational content for futures traders.",
  alternates: { canonical: "/videos" },
}

export default function VideosPage() {
  return (
    <>
      <PageHeader title="Videos" lead="Prop firm reviews, trading tutorials and industry updates from Kelly Ann's YouTube channel.">
        <Button asChild size="lg">
          <a href={LINKS.youtube} target="_blank" rel="noopener noreferrer"><FaYoutube /> Subscribe on YouTube</a>
        </Button>
      </PageHeader>
      <div className="shell pt-8">
        <a href={LINKS.youtube} target="_blank" rel="noopener noreferrer" aria-label="Visit the YouTube channel" className="group block overflow-hidden rounded-xl">
          <Image src="/images/brand/banner-2027.jpg" alt="Futures Trading with Kelly Ann" width={1920} height={480} sizes="(min-width: 1344px) 1280px, 100vw" priority className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]" />
        </a>
      </div>
      <VideoLibrary />
    </>
  )
}
