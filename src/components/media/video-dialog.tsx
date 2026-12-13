"use client"

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { embedUrl } from "@/lib/videos"
import { cn } from "@/lib/utils"

export type Playing = { id: string; title: string; vertical?: boolean }

export function VideoDialog({ video, onClose }: { video: Playing | null; onClose: () => void }) {
  return (
    <Dialog open={video !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className={cn(
          "gap-0 overflow-hidden border-0 bg-black p-0 text-white",
          video?.vertical ? "w-[min(92vw,calc(88dvh*9/16))] sm:max-w-none" : "w-[min(94vw,calc(86dvh*16/9))] max-w-none sm:max-w-none",
        )}
      >
        <DialogTitle className="sr-only">{video?.title}</DialogTitle>
        <DialogDescription className="sr-only">YouTube video player</DialogDescription>
        {video && (
          <iframe
            src={embedUrl(video.id)}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className={cn("w-full", video.vertical ? "aspect-[9/16]" : "aspect-video")}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}
