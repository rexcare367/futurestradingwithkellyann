"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import { Backdrop } from "@/components/effects/backdrop"
import Link from "next/link"
import { ArrowDownUp, MessageCircle, Play, Search, ThumbsUp } from "lucide-react"
import { VideoDialog, type Playing } from "@/components/media/video-dialog"
import { Button } from "@/components/ui/button"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SHORTS, VIDEOS, thumbnail, type Video } from "@/lib/videos"

type SortKey = "original" | "title" | "date" | "views" | "likes" | "comments"
const SORTS: { value: SortKey; label: string }[] = [
  { value: "original", label: "Original Order" },
  { value: "title", label: "Sort by Title" },
  { value: "date", label: "Sort by Date" },
  { value: "views", label: "Views" },
  { value: "likes", label: "Likes" },
  { value: "comments", label: "Comments" },
]
const STEP = 12
const number = new Intl.NumberFormat("en-US")

function sortVideos(videos: Video[], key: SortKey, descending: boolean) {
  if (key === "original") return descending ? videos : [...videos].reverse()
  const sign = descending ? -1 : 1
  return [...videos].sort((a, b) => {
    if (key === "title") return sign * a.title.localeCompare(b.title)
    if (key === "date") return sign * (Date.parse(a.date) - Date.parse(b.date))
    return sign * (a[key] - b[key])
  })
}

export function VideoLibrary() {
  const [playing, setPlaying] = useState<Playing | null>(null)
  const [query, setQuery] = useState("")
  const [sort, setSort] = useState<SortKey>("original")
  const [descending, setDescending] = useState(true)
  const [limit, setLimit] = useState(STEP)

  const videos = useMemo(() => {
    const q = query.trim().toLowerCase()
    return sortVideos(VIDEOS.filter((video) => video.title.toLowerCase().includes(q)), sort, descending)
  }, [query, sort, descending])

  return (
    <>
      <section aria-labelledby="library" className="shell py-12 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 id="library" className="text-3xl font-bold sm:text-4xl">All videos</h2>
          <div className="flex w-full flex-wrap gap-2 md:w-auto">
            <div className="relative min-w-0 grow md:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <Input
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value)
                  setLimit(STEP)
                }}
                aria-label="Search by title"
                placeholder="Search by title"
                className="h-10 bg-card pl-9"
              />
            </div>
            <Select
              value={sort}
              onValueChange={(value) => {
                setSort(value as SortKey)
                setDescending(value !== "title")
              }}
            >
              <SelectTrigger aria-label="Sort videos" className="bg-card data-[size=default]:h-10"><SelectValue /></SelectTrigger>
              <SelectContent>{SORTS.map((s) => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}</SelectContent>
            </Select>
            <Button variant="outline" size="icon-lg" className="bg-card" aria-label="Reverse the order" title="Reverse the order" onClick={() => setDescending((v) => !v)}>
              <ArrowDownUp />
            </Button>
          </div>
        </div>

        {videos.length === 0 ? (
          <p className="mt-8 rounded-xl border border-dashed p-10 text-center text-muted-foreground">No video title matches “{query}”.</p>
        ) : (
          <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {videos.slice(0, limit).map((video) => (
              <li key={video.id} className="group">
                <button
                  type="button"
                  onClick={() => setPlaying(video)}
                  aria-label={`Play ${video.title}`}
                  className="relative block aspect-video w-full overflow-hidden rounded-xl bg-muted"
                >
                  <Image src={thumbnail(video.id)} alt="" fill unoptimized sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 ease-out group-hover:scale-105" />
                  <span className="absolute bottom-3 left-3 grid size-11 place-items-center rounded-full bg-black/75 text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-strong">
                    <Play className="ml-0.5 size-4.5 fill-current" aria-hidden />
                  </span>
                </button>
                <h3 className="mt-4 font-sans text-base leading-snug font-semibold tracking-normal">
                  <Link href={`/videos/${video.id}`} className="underline-offset-4 hover:underline">{video.title}</Link>
                </h3>
                <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  <span>{video.date}</span>
                  <span>{number.format(video.views)} views</span>
                  <span className="inline-flex items-center gap-1"><ThumbsUp className="size-3.5" aria-label="Likes" /> {number.format(video.likes)}</span>
                  <span className="inline-flex items-center gap-1"><MessageCircle className="size-3.5" aria-label="Comments" /> {number.format(video.comments)}</span>
                </p>
              </li>
            ))}
          </ul>
        )}
        {limit < videos.length && (
          <div className="mt-12 text-center">
            <Button size="lg" variant="outline" className="bg-card" onClick={() => setLimit((n) => n + STEP)}>
              Show more videos ({videos.length - limit} left)
            </Button>
          </div>
        )}
      </section>

      <section aria-labelledby="shorts" className="relative isolate">
        <Backdrop />
        <Carousel opts={{ align: "start", dragFree: true }} aria-label="Short videos" className="shell py-12 sm:py-16">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 id="shorts" className="text-3xl font-bold sm:text-4xl">Short Videos</h2>
            <div className="flex gap-2">
              <CarouselPrevious className="static size-11 translate-y-0" />
              <CarouselNext className="static size-11 translate-y-0" />
            </div>
          </div>
          <CarouselContent>
            {SHORTS.map((short) => (
              <CarouselItem key={short.id} className="basis-[46%] sm:basis-1/3 md:basis-1/4 lg:basis-1/6">
                <button type="button" onClick={() => setPlaying({ ...short, vertical: true })} className="group block w-full text-left">
                  <span className="relative block aspect-[9/16] overflow-hidden rounded-xl bg-muted">
                    <Image src={thumbnail(short.id)} alt="" fill unoptimized sizes="(min-width: 1024px) 17vw, 46vw" className="object-cover transition-transform duration-500 ease-out group-hover:scale-105" />
                    <span className="absolute bottom-3 left-3 grid size-9 place-items-center rounded-full bg-black/75 text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-strong">
                      <Play className="ml-0.5 size-4 fill-current" aria-hidden />
                    </span>
                  </span>
                  <span className="mt-3 line-clamp-3 text-sm leading-snug font-medium">{short.title}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">{short.date}</span>
                </button>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </section>
      <VideoDialog video={playing} onClose={() => setPlaying(null)} />
    </>
  )
}
