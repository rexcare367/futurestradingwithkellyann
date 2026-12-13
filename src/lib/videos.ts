import raw from "@/data/videos.json"

export type Short = { id: string; date: string; title: string }
export type Video = Short & { views: number; likes: number; comments: number }

export const SHORTS: Short[] = raw.shorts
export const VIDEOS: Video[] = raw.videos
export const VIDEO_BY_ID = new Map(VIDEOS.map((video) => [video.id, video]))

export const thumbnail = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
export const watchUrl = (id: string) => `https://youtu.be/${id}`
export const embedUrl = (id: string, autoplay = true) =>
  `https://www.youtube-nocookie.com/embed/${id}?rel=0${autoplay ? "&autoplay=1" : ""}`
