import type { Metadata } from "next"
import { ContactForm } from "@/components/contact/contact-form"
import { TalkPanel } from "@/components/contact/talk-panel"

export const metadata: Metadata = {
  title: "Contact Me",
  description: "Reach Kelly Ann about trader support, payout disputes, sponsorships and prop firm partnerships.",
}

export default function ContactPage() {
  return (
    <section className="relative overflow-clip py-14 sm:py-16">
      <div className="glow -top-40 -left-40 size-[560px] bg-[#1b5fd6]/40" />
      <div className="glow right-0 bottom-0 size-[520px] bg-violet/30 [animation-delay:-9s]" />
      <div className="wrap relative grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <div className="enter">
            <h1 className="display text-[36px] leading-[1.05] font-black sm:text-[48px]">Contact Me</h1>
            <p className="mt-3 max-w-xl text-[17px] font-medium text-white/90">
              Trader support, payout disputes, sponsorships and partnerships — send it my way and I’ll get back to you.
            </p>
          </div>
          <ContactForm />
        </div>
        <TalkPanel />
      </div>
    </section>
  )
}
