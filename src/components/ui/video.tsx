"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import Image from "next/image"
import { createPortal } from "react-dom"
import { Play, X } from "lucide-react"
import { shortThumbnail, thumbnail, watchUrl, type Video } from "@/lib/youtube"

function VideoDialog({ id, title, onClose }: { id: string; title: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    ref.current?.showModal()
    document.documentElement.style.overflow = "hidden"
    return () => {
      document.documentElement.style.overflow = ""
    }
  }, [])

  return createPortal(
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      className="video-dialog m-auto w-[min(1100px,94vw)] bg-transparent p-1 text-white"
    >
      <div className="enter">
        <div className="mb-3 flex items-center justify-between gap-4">
          <p className="display line-clamp-2 text-lg font-bold">{title}</p>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-4 text-sm font-bold hover:bg-white/20"
          >
            <X className="size-4" /> Close
          </button>
        </div>
        <div className="beam aspect-video overflow-hidden rounded-2xl bg-black">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="size-full"
          />
        </div>
      </div>
    </dialog>,
    document.body,
  )
}

/** Plays a video on the page. Without JavaScript, or in a new tab, it is a plain YouTube link. */
export function VideoLink({ id, title, className, children }: { id: string; title: string; className?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <a
        href={watchUrl(id)}
        className={className}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey) return
          event.preventDefault()
          setOpen(true)
        }}
      >
        {children}
      </a>
      {open && <VideoDialog id={id} title={title} onClose={() => setOpen(false)} />}
    </>
  )
}

/**
 * A Short stands upright on a lit background. Its regular thumbnail is mostly
 * dark, because YouTube fills the sides with a dimmed copy of the video.
 */
function ShortPicture({ id, sizes }: { id: string; sizes: string }) {
  return (
    <>
      <span className="absolute inset-0 bg-[radial-gradient(circle_at_12%_15%,#2cc3e6,transparent_55%),radial-gradient(circle_at_90%_90%,#9b5cff,transparent_60%),linear-gradient(135deg,#1f56b8,#3f2aa8)]" />
      <span className="grid-bg absolute inset-0 opacity-60" />
      <span className="absolute inset-y-0 left-1/2 w-[48%] -translate-x-1/2 overflow-hidden border-x-2 border-ice/80 bg-ink shadow-[0_0_36px_2px_rgba(111,244,255,.55)]">
        <Image
          src={shortThumbnail(id)}
          alt=""
          fill
          sizes={sizes}
          className="object-cover brightness-125 transition-transform duration-500 group-hover:scale-105"
        />
      </span>
    </>
  )
}

export function VideoCard({ video, sizes }: { video: Video; sizes: string }) {
  return (
    <VideoLink id={video.id} title={video.title} className="group block">
      <span data-fx="glow" className="block aspect-video overflow-hidden rounded-lg border border-frost/40 bg-slate1 shadow-[0_0_28px_-8px_rgba(111,233,255,.45)] transition-colors group-hover:border-aqua">
        {video.short ? (
          <ShortPicture id={video.id} sizes={sizes} />
        ) : (
          <>
            <Image
              src={thumbnail(video.id)}
              alt=""
              fill
              sizes={sizes}
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-linear-to-t from-ink/50 to-transparent to-40%" />
          </>
        )}
        <span className="absolute bottom-3 left-3 grid size-9 place-items-center rounded-full bg-white/90 text-ink shadow-lg transition duration-300 group-hover:scale-115 group-hover:bg-aqua">
          <Play className="size-4 fill-current" />
        </span>
      </span>
      <span className="mt-2.5 line-clamp-3 block text-[15px] leading-snug font-semibold transition-colors group-hover:text-sky">{video.title}</span>
      <span className="mt-1 block text-[13px] text-white/90">{video.date}</span>
    </VideoLink>
  )
}
