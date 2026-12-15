import type { MetadataRoute } from "next"
import { NAV, SITE } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return NAV.filter((item) => !item.external).map((item) => ({ url: new URL(item.href, SITE.url).href }))
}
