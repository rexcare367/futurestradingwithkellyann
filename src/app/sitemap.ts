import type { MetadataRoute } from "next"
import { PAGES, SITE } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((item) => ({ url: new URL(item.href, SITE.url).href }))
}
