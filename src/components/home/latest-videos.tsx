import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { VideoCard } from "@/components/ui/video"
import { VIDEOS } from "@/lib/videos"

export function LatestVideos() {
  return (
    <section aria-labelledby="latest-videos" className="wrap pt-16">
      <div className="reveal mb-6 flex items-end justify-between gap-4">
        <h2 id="latest-videos" className="display text-[28px] leading-[1.1] font-extrabold sm:text-[36px]">My Latest Videos</h2>
        <Link
          href="/live-streamers#videos"
          className="group inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-sm font-bold text-ice hover:underline"
        >
          All videos <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {VIDEOS.slice(0, 3).map((video, i) => (
          <li key={video.id} className="reveal sm:max-lg:last:hidden" style={{ "--i": i } as React.CSSProperties}>
            <VideoCard video={video} sizes="(min-width: 1024px) 390px, (min-width: 640px) 50vw, 100vw" />
          </li>
        ))}
      </ul>
    </section>
  )
}
