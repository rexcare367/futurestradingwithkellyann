import raw from "@/data/videos.json"
import type { Video } from "@/lib/youtube"

/** Newest first. "July 07, 2026" is shown as "July 7, 2026". */
export const VIDEOS: Video[] = raw.videos.map((video) => ({ ...video, date: video.date.replace(/ 0(\d),/, " $1,") }))
