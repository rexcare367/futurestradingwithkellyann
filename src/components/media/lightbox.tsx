import Image from "next/image"
import { Expand } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

type Props = {
  src: string
  alt: string
  width: number
  height: number
  /** Larger image for the dialog, when one exists. */
  full?: { src: string; width: number; height: number }
  className?: string
  sizes?: string
}

export function Lightbox({ src, alt, width, height, full, className, sizes = "(min-width: 1024px) 50vw, 100vw" }: Props) {
  const large = full ?? { src, width, height }
  return (
    <Dialog>
      <DialogTrigger
        aria-label={`Enlarge: ${alt}`}
        className={cn("group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border bg-black", className)}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-black/70 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
          <Expand className="size-4" aria-hidden />
        </span>
      </DialogTrigger>
      <DialogContent className="max-h-[92dvh] w-auto max-w-[calc(100vw-1.5rem)] overflow-auto border-0 bg-black p-2 text-white sm:max-w-[min(92vw,90rem)]">
        <DialogTitle className="sr-only">{alt}</DialogTitle>
        <DialogDescription className="sr-only">Enlarged image</DialogDescription>
        <Image src={large.src} alt={alt} width={large.width} height={large.height} sizes="92vw" className="h-auto max-h-[86dvh] w-auto max-w-full rounded-md object-contain" />
      </DialogContent>
    </Dialog>
  )
}
