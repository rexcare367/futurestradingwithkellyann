import type { Metadata } from "next"
import Link from "next/link"
import { PenLine } from "lucide-react"
import { TestimonialCard } from "@/components/home/testimonial-card"
import { PageHeader } from "@/components/site/page-header"
import { Button } from "@/components/ui/button"
import { TESTIMONIALS } from "@/lib/testimonials"

export const metadata: Metadata = {
  title: "Testimonials | Trader Testimonials, Community Feedback & Advocacy",
  description:
    "Discover what traders say about Kelly Ann's futures trading resources, prop firm research, community support and trader advocacy.",
  alternates: { canonical: "/testimonials" },
}

export default function TestimonialsPage() {
  const submit = (
    <Button asChild size="lg"><Link href="/submit-testimonial"><PenLine /> Submit Testimonial</Link></Button>
  )
  return (
    <>
      <PageHeader title="Testimonials" lead="What traders say about Kelly Ann, in their own words.">{submit}</PageHeader>
      <div className="shell py-12 sm:py-16">
        <div className="gap-5 sm:columns-2 lg:columns-3">
          {TESTIMONIALS.map((item) => <TestimonialCard key={item.author} item={item} className="mb-5 break-inside-avoid" />)}
        </div>
        <div className="mt-10 text-center">{submit}</div>
      </div>
    </>
  )
}
