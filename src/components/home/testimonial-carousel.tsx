"use client"

import { useState } from "react"
import Autoplay from "embla-carousel-autoplay"
import { TestimonialCard } from "@/components/home/testimonial-card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { TESTIMONIALS } from "@/lib/testimonials"

export function TestimonialCarousel({ children }: { children: React.ReactNode }) {
  const [autoplay] = useState(() =>
    Autoplay({ delay: 6000, stopOnInteraction: true, stopOnMouseEnter: true, stopOnFocusIn: true }),
  )
  return (
    <Carousel opts={{ align: "start", loop: true }} plugins={[autoplay]} aria-label="Testimonials">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
        {children}
        <div className="flex gap-2">
          <CarouselPrevious className="static size-11 translate-y-0" />
          <CarouselNext className="static size-11 translate-y-0" />
        </div>
      </div>
      <CarouselContent className="items-stretch">
        {TESTIMONIALS.map((item) => (
          <CarouselItem key={item.author} className="sm:basis-1/2 lg:basis-1/3">
            <TestimonialCard item={item} clamp className="h-full" />
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  )
}
