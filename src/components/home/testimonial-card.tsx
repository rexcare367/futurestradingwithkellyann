import { Star } from "lucide-react"
import type { Testimonial } from "@/lib/testimonials"
import { cn } from "@/lib/utils"

export function TestimonialCard({ item, clamp = false, className }: { item: Testimonial; clamp?: boolean; className?: string }) {
  return (
    <figure className={cn("magic flex flex-col rounded-xl border bg-card p-6 transition-all duration-300 hover:border-brand/40 hover:shadow-lift", className)}>
      <div className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }, (_, i) => <Star key={i} className="size-4 fill-gold-mark text-gold-mark" aria-hidden />)}
      </div>
      <blockquote className={cn("mt-4 space-y-3 leading-relaxed text-pretty", clamp && "line-clamp-6")}>
        {item.quote.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
      </blockquote>
      <figcaption className="mt-auto pt-5 text-sm">
        <span className="font-semibold">{item.author}</span>
        {item.source && <span className="block text-muted-foreground">Published on {item.source}</span>}
      </figcaption>
    </figure>
  )
}
