import type { Metadata } from "next"
import Image from "next/image"
import { Mail } from "lucide-react"
import { FaDiscord } from "react-icons/fa6"
import { ContactForm } from "@/components/site/mail-form"
import { PageHeader } from "@/components/site/page-header"
import { SocialLinks } from "@/components/site/social-links"
import { Button } from "@/components/ui/button"
import { LINKS, SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contact Us | Contact Kelly Ann | Trading Community & Partnerships",
  description:
    "Get in touch with Futures Trading with Kelly Ann for website inquiries, trading resources, community questions and partnership opportunities.",
  alternates: { canonical: "/contact" },
}

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact Us" lead="Questions about the site, a payout issue, or working together? Send a message." />
      <div className="shell grid gap-14 py-12 sm:py-16 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <ContactForm />
        <aside className="space-y-7 lg:border-l lg:pl-14">
          <Image src="/images/brand/badge.png" alt="Futures Trading with Kelly Ann" width={200} height={199} className="size-28" />
          <div>
            <h2 className="text-xl font-bold">Futures Trading with Kelly Ann</h2>
            <a href={`mailto:${SITE.email}`} className="link mt-3 inline-flex items-center gap-2 break-all">
              <Mail className="size-4 shrink-0" /> {SITE.email}
            </a>
          </div>
          <div>
            <p className="text-muted-foreground">Want to ask the community?</p>
            <Button asChild variant="outline" className="mt-3">
              <a href={LINKS.discord} target="_blank" rel="noopener noreferrer"><FaDiscord /> Ask on Discord</a>
            </Button>
          </div>
          <SocialLinks />
        </aside>
      </div>
    </>
  )
}
