"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Autoplay from "embla-carousel-autoplay"
import { Pause, Play } from "lucide-react"
import { Lightbox } from "@/components/media/lightbox"
import {
  Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi,
} from "@/components/ui/carousel"
import { cn } from "@/lib/utils"

export type Slide = { src: string; alt: string; width: number; height: number; caption?: string; imageClassName?: string }

const ROUND = "border-0 bg-black/55 bg-none text-white backdrop-blur-sm hover:bg-black/80 hover:text-white dark:bg-black/55 dark:hover:bg-black/80"

/** Auto-playing image carousel. Slides with a caption open full size when clicked. */
export function ImageCarousel({
  slides, label, frameClassName, priority = false, sizes,
}: {
  slides: Slide[]
  label: string
  /** Sets the height or aspect ratio of every slide. */
  frameClassName: string
  priority?: boolean
  sizes: string
}) {
  const [api, setApi] = useState<CarouselApi>()
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [autoplay] = useState(() =>
    Autoplay({
      delay: 5000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
      breakpoints: { "(prefers-reduced-motion: reduce)": { active: false } },
    }),
  )

  useEffect(() => {
    if (!api) return
    const onSelect = () => setIndex(api.selectedScrollSnap())
    api.on("select", onSelect)
    return () => {
      api.off("select", onSelect)
    }
  }, [api])

  return (
    <Carousel opts={{ loop: true }} plugins={[autoplay]} setApi={setApi} aria-label={label} className="group/carousel">
      <CarouselContent className="ml-0">
        {slides.map((slide, i) => (
          <CarouselItem key={slide.src} className="pl-0" aria-label={`${i + 1} of ${slides.length}`}>
            <div className={cn("relative overflow-hidden bg-black", frameClassName)}>
              {slide.caption ? (
                <Lightbox {...slide} sizes={sizes} className="h-full rounded-none border-0" />
              ) : (
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes={sizes}
                  priority={priority && i === 0}
                  className={cn("object-cover", slide.imageClassName)}
                />
              )}
              {slide.caption && (
                <p className="pointer-events-none absolute bottom-3 left-3 max-w-[60%] rounded-md bg-black/65 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm sm:bottom-4 sm:left-4">
                  {slide.caption}
                </p>
              )}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className={cn("left-5 size-11 max-sm:hidden", ROUND)} />
      <CarouselNext className={cn("right-5 size-11 max-sm:hidden", ROUND)} />
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center rounded-[3px] bg-black/55 px-1 backdrop-blur-sm max-sm:right-3 max-sm:left-auto max-sm:translate-x-0">
        <button
          type="button"
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          onClick={() => {
            if (playing) autoplay.stop()
            else autoplay.play()
            setPlaying(!playing)
          }}
          className="grid size-7 place-items-center text-white"
        >
          {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
        </button>
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Show image ${i + 1}`}
            aria-current={i === index}
            onClick={() => api?.scrollTo(i)}
            className="grid h-7 place-items-center px-1"
          >
            <span className={cn("block h-2 rounded-full transition-all duration-300", i === index ? "w-6 bg-[#0dcaf0]" : "w-2 bg-white/60 hover:bg-white")} />
          </button>
        ))}
      </div>
    </Carousel>
  )
}
