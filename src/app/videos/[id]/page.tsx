import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowUpRight, MessageCircle, ThumbsUp } from "lucide-react"
import { PageHeader } from "@/components/site/page-header"
import { Button } from "@/components/ui/button"
import descriptions from "@/data/video-descriptions.json"
import { VIDEOS, VIDEO_BY_ID, embedUrl, thumbnail, watchUrl } from "@/lib/videos"

type Params = { params: Promise<{ id: string }> }

export const dynamicParams = false
export const generateStaticParams = () => VIDEOS.map(({ id }) => ({ id }))

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params
  const video = VIDEO_BY_ID.get(id)
  if (!video) return {}
  return {
    title: video.title,
    description: `${video.title}. Published ${video.date} by Kelly Ann.`,
    alternates: { canonical: `/videos/${id}` },
    openGraph: { type: "video.other", images: [thumbnail(id)] },
  }
}

/** YouTube descriptions are plain text, so turn bare URLs back into links. */
function Linkified({ text }: { text: string }) {
  return text.split(/(https?:\/\/[^\s]+)/g).map((part, i) =>
    i % 2 ? (
      <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="link break-all">{part}</a>
    ) : part,
  )
}

export default async function VideoPage({ params }: Params) {
  const { id } = await params
  const video = VIDEO_BY_ID.get(id)
  if (!video) notFound()
  const at = VIDEOS.indexOf(video)
  const more = [...VIDEOS.slice(at + 1), ...VIDEOS.slice(0, at)].slice(0, 5)
  const number = new Intl.NumberFormat("en-US")

  return (
    <>
      <PageHeader title={video.title} current="Watch" crumbs={[{ label: "Videos", href: "/videos" }]} />
      <div className="shell grid gap-10 py-10 sm:py-14 lg:grid-cols-[1fr_20rem] lg:gap-14">
        <div className="min-w-0">
          <iframe
            src={embedUrl(video.id, false)}
            title={video.title}
            allow="encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="aspect-video w-full rounded-xl bg-black"
          />
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-b pb-5">
            <p className="flex flex-wrap items-center gap-x-5 gap-y-1 text-muted-foreground">
              <span>{video.date}</span>
              <span>{number.format(video.views)} views</span>
              <span className="inline-flex items-center gap-1.5"><ThumbsUp className="size-4" aria-label="Likes" /> {number.format(video.likes)}</span>
              <span className="inline-flex items-center gap-1.5"><MessageCircle className="size-4" /> {number.format(video.comments)} Comments</span>
            </p>
            <Button asChild variant="outline">
              <a href={watchUrl(video.id)} target="_blank" rel="noopener noreferrer">Watch on YouTube <ArrowUpRight /></a>
            </Button>
          </div>
          <div className="mt-6 max-w-3xl leading-relaxed break-words whitespace-pre-line text-muted-foreground">
            <Linkified text={(descriptions as Record<string, string>)[video.id]} />
          </div>
        </div>
        <aside>
          <h2 className="text-xl font-bold">More videos</h2>
          <ul className="mt-5 space-y-6">
            {more.map((item) => (
              <li key={item.id}>
                <Link href={`/videos/${item.id}`} className="group block">
                  <span className="relative block aspect-video overflow-hidden rounded-lg bg-muted">
                    <Image src={thumbnail(item.id)} alt="" fill unoptimized sizes="(min-width: 1024px) 20rem, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </span>
                  <span className="mt-2.5 block text-sm leading-snug font-medium underline-offset-4 group-hover:underline">{item.title}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">{item.date}</span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  )
}
