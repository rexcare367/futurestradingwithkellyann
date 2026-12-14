import type { Metadata } from "next"
import { ShieldAlert } from "lucide-react"
import { PageHeader } from "@/components/site/page-header"

export const metadata: Metadata = {
  title: "Disclosures | Affiliate Disclosures, Trading Risks & Transparency",
  description:
    "Learn about Futures Trading with Kelly Ann's affiliate relationships, trading risk disclosures, testimonials and financial interests.",
  alternates: { canonical: "/disclosures" },
}

const SECTIONS = [
  {
    title: "Trading risk",
    body: [
      "Trade at your own risk. All content and information provided is for general information purposes only and should never be considered investment and or trading “advice”. You and only you are liable for any damages or losses you may suffer by choosing to engage in Futures and or any other financial market trading. Trading offers large potential rewards, but also comes with large potential risk. You can lose some or all of your investment or potentially more. Given the high risk, you should never trade with money you can’t afford to lose.",
      "No representation is being made that any account will or is likely to achieve profits or losses similar to those discussed on futurestradingwithkellyann.com or livewireindicators.com or on any social media channel.",
    ],
  },
  {
    title: "Prop firms",
    body: [
      "No representation is being made that any futures prop funding company is “safe” and or that any or all companies will honor the terms offered. Please always manage your risk at any prop firm and always plan for a possible prop payout denial or prop firm closure. I strongly recommend that you work towards establishing a personal trading account for more control over your earnings.",
    ],
  },
  {
    title: "Testimonials",
    body: [
      "The testimonials displayed on this website are individual experiences and opinions shared by users of our content and services. They are not guarantees of performance, outcomes, or results, and the experiences reflected may not be representative of all users. No compensation, payments, or incentives have been provided in exchange for testimonials unless explicitly disclosed. Testimonials are provided for informational and social proof purposes only and should not be interpreted as financial advice, guarantees of future results, or endorsements that any particular trading strategy, product, service, or prop firm will result in profits or success for you. Your individual results may vary.",
    ],
  },
  {
    title: "Affiliate links",
    body: [
      "There are Affiliate links and coupon codes on my website and on my social media channels. If you use the coupon codes and links provided, FTKA receives a small commission. This revenue greatly helps us support our work with the trading community. Your support is greatly appreciated and thank you so much!",
    ],
  },
]

export default function DisclosuresPage() {
  return (
    <>
      <PageHeader title="Disclosures" lead="How this site is funded, what trading can cost you, and how to spot an impostor." />
      <div className="shell py-12 sm:py-16">
        <aside className="flex flex-col gap-5 rounded-2xl border border-danger/20 bg-linear-to-br from-danger-soft to-card p-6 sm:flex-row sm:p-8">
          <ShieldAlert className="size-9 shrink-0 text-danger" aria-hidden />
          <div>
            <h2 className="text-2xl font-bold">Beware of impostors</h2>
            <p className="mt-2 max-w-4xl leading-relaxed">
              Please be aware that there are scammers who will impersonate me or my team members. These scammers will
              email or direct message people offering services and or products like “trade for you” or signal or bot
              services. I do not trade for anyone. I will never send you a private message and ask for money. Please do
              not get scammed by impostors.
            </p>
          </div>
        </aside>
        <div className="mt-6 divide-y">
          {SECTIONS.map((section) => (
            <section key={section.title} className="grid gap-3 py-9 lg:grid-cols-[18rem_1fr] lg:gap-16">
              <h2 className="text-2xl font-bold">{section.title}</h2>
              <div className="max-w-3xl space-y-4 leading-relaxed text-pretty">
                {section.body.map((text) => <p key={text}>{text}</p>)}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
