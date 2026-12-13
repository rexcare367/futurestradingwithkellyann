import type { Metadata } from "next"
import { TestimonialForm } from "@/components/site/mail-form"
import { PageHeader } from "@/components/site/page-header"

export const metadata: Metadata = {
  title: "Submit Testimonial | Submit a Trader Testimonial",
  description:
    "Share your experience with Futures Trading with Kelly Ann by submitting a testimonial about the site, its resources or the trader community.",
  alternates: { canonical: "/submit-testimonial" },
}

export default function SubmitTestimonialPage() {
  return (
    <>
      <PageHeader
        title="Tell Your Success Story!"
        current="Submit Testimonial"
        crumbs={[{ label: "Testimonials", href: "/testimonials" }]}
        lead="We always love to hear how Futures Trading with Kelly Ann has served you. Please share your testimonial with us by filling out the form below. Thank you!"
      />
      <div className="shell py-12 sm:py-16"><div className="max-w-2xl"><TestimonialForm /></div></div>
    </>
  )
}
