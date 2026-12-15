import type { Metadata } from "next"
import { HostBios } from "@/components/live/host-bios"
import { Schedule } from "@/components/live/schedule"
import { VideoCard } from "@/components/ui/video"
import { VIDEOS } from "@/lib/videos"

export const metadata: Metadata = {
  title: "Live Streamers & Schedule",
  description: "Live futures trading every weekday with Kelly Ann, Sonny and Canty: the NY Open, Power Hour and the Asia session, plus the latest videos and replays.",
}

export default function LiveStreamersPage() {
  return (
    <>
      <Schedule />
      <section className="wrap py-12">
        <HostBios />
        <h2 id="videos" className="display reveal mt-14 mb-6 text-[26px] font-extrabold">Latest Videos &amp; Replays</h2>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 lg:grid-cols-4">
          {VIDEOS.slice(0, 8).map((video, i) => (
            <li key={video.id} className="reveal" style={{ "--i": i % 4 } as React.CSSProperties}>
              <VideoCard video={video} sizes="(min-width: 1024px) 290px, 50vw" />
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
