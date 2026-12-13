"use client"

import { useState } from "react"
import Image from "next/image"
import { Play } from "lucide-react"
import { VideoDialog, type Playing } from "@/components/media/video-dialog"
import { thumbnail } from "@/lib/videos"

export function VideoGrid({ videos }: { videos: Playing[] }) {
  const [playing, setPlaying] = useState<Playing | null>(null)
  return (
    <>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video) => (
          <li key={video.id}>
            <button type="button" onClick={() => setPlaying(video)} className="group block w-full text-left">
              <span className="relative block aspect-video overflow-hidden rounded-xl bg-muted">
                <Image src={thumbnail(video.id)} alt="" fill unoptimized sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition-transform duration-500 ease-out group-hover:scale-105" />
                <span className="absolute bottom-3 left-3 grid size-11 place-items-center rounded-full bg-black/75 text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-strong">
                  <Play className="ml-0.5 size-4.5 fill-current" aria-hidden />
                </span>
              </span>
              <span className="mt-4 block leading-snug font-semibold">{video.title}</span>
            </button>
          </li>
        ))}
      </ul>
      <VideoDialog video={playing} onClose={() => setPlaying(null)} />
    </>
  )
}
