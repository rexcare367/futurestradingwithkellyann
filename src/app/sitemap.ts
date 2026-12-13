import type { MetadataRoute } from "next"
import { MOVES } from "@/lib/expected-moves"
import { ALL_PAGES, SITE } from "@/lib/site"
import { VIDEOS } from "@/lib/videos"

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ALL_PAGES.map((item) => item.href).filter((href) => !href.includes("#"))
  return [
    "",
    ...pages,
    ...MOVES.map((move) => `/expected-moves/${move.slug}`),
    ...VIDEOS.map((video) => `/videos/${video.id}`),
  ].map((path) => ({ url: SITE.url + path }))
}
