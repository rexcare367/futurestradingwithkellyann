import raw from "@/data/testimonials.json"

export type Testimonial = { author: string; source: string | null; quote: string[] }
export const TESTIMONIALS = raw as Testimonial[]
