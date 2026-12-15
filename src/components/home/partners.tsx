import { ArrowRight, Play, Search } from "lucide-react"
import { BigCode } from "@/components/ui/copy-code"
import { FirmLogo } from "@/components/ui/firm-logo"
import { SectionTitle } from "@/components/ui/section-title"
import { VideoLink } from "@/components/ui/video"
import { FEATURED, MORE_PARTNERS, type Partner } from "@/lib/partners"
import { OUT } from "@/lib/site"

const ACCENTS = ["#f5a524", "#2fbf9b", "#3b82f6", "#b65cf0", "#2cc3e6"]
const edge = (i: number) => ({ borderTop: `3px solid ${ACCENTS[i % ACCENTS.length]}` })
const order = (i: number) => ({ "--i": i }) as React.CSSProperties

/** Her video about the firm, or her channel searched for the firm when there is none. */
function Review({ partner, className }: { partner: Partner; className: string }) {
  const look = `relative z-10 inline-flex items-center gap-1.5 font-semibold text-ice hover:underline ${className}`
  if (partner.review) {
    return (
      <VideoLink id={partner.review} title={`Kelly Ann on ${partner.name}`} className={look}>
        <Play className="size-3 fill-current" /> Watch My Review
      </VideoLink>
    )
  }
  return (
    <a href={partner.videosUrl} {...OUT} className={look}>
      <Search className="size-3.5" /> Find My Videos
    </a>
  )
}

function ClaimDeal({ partner, className }: { partner: Partner; className: string }) {
  return (
    <a
      href={partner.url}
      {...OUT}
      aria-label={`Claim the ${partner.name} deal`}
      className={`group/claim relative z-10 inline-flex items-center justify-center gap-1.5 rounded-full border border-frost/60 font-semibold transition-colors hover:border-aqua hover:bg-aqua hover:text-navy ${className}`}
    >
      Claim Deal <ArrowRight className="size-3.5 transition-transform group-hover/claim:translate-x-1" />
    </a>
  )
}

export function Partners() {
  return (
    <section id="deals" className="overflow-x-clip py-16">
      <div className="wrap">
        <SectionTitle sub="Every firm here is one I partner with and keep an eye on. No rankings — pick the rules that fit how you trade.">
          Official Partners &amp; Deals
        </SectionTitle>
        <ul className="snapx -mx-4 flex gap-4 scroll-px-4 px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3 xl:grid-cols-5">
          {FEATURED.map((partner, i) => (
            <li key={partner.name} className="reveal shrink-0 basis-[85%] sm:basis-auto" style={order(i)}>
              <article
                data-fx="tilt"
                className="beam beam-hover flex h-full flex-col rounded-2xl border border-emerald/50 bg-[linear-gradient(180deg,#062231,#04161f)] p-5 shadow-lg shadow-emerald/10"
                style={edge(i)}
              >
                <div className="flex items-center gap-3">
                  <FirmLogo name={partner.name} logo={partner.logo} />
                  <div className="min-w-0">
                    <h3 className="leading-tight font-semibold">{partner.name}</h3>
                    <p className="mt-0.5 text-[13px] leading-tight font-semibold text-mint">{partner.tag}</p>
                  </div>
                </div>
                <ul className="mt-4 flex-1 space-y-1.5 text-[14px] font-medium">
                  {partner.highlights.map((line) => (
                    <li key={line} className="flex gap-2">
                      <ArrowRight className="mt-[3px] size-3.5 shrink-0 text-aqua" /> {line}
                    </li>
                  ))}
                </ul>
                <div className="relative z-10 mt-4"><BigCode code={partner.code} /></div>
                <ClaimDeal partner={partner} className="mt-3 min-h-[42px] text-sm" />
                <Review partner={partner} className="mt-2 min-h-[36px] justify-center text-sm" />
              </article>
            </li>
          ))}
        </ul>
        <ul className="mt-4 grid gap-3 min-[520px]:grid-cols-2 lg:grid-cols-4">
          {MORE_PARTNERS.map((partner, i) => (
            <li key={partner.name} className="reveal" style={order(i % 4)}>
              <article
                data-fx="glow"
                className="flex h-full flex-col gap-3 rounded-2xl border bg-panel p-4 transition-colors hover:border-sky/50"
                style={edge(i)}
              >
                <div className="flex items-center gap-3">
                  <FirmLogo name={partner.name} logo={partner.logo} className="size-10" />
                  <div className="min-w-0">
                    <h3 className="truncate leading-tight font-bold">{partner.name}</h3>
                    <p className="mt-0.5 text-[13px] font-semibold text-mint">{partner.tag}</p>
                  </div>
                </div>
                <div className="relative z-10"><BigCode code={partner.code} compact /></div>
                <div className="flex items-center justify-between gap-2">
                  <Review partner={partner} className="min-h-[36px] text-[13px]" />
                  <ClaimDeal partner={partner} className="min-h-[36px] px-3.5 text-[13px]" />
                </div>
              </article>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-[15px] font-medium">I earn a small fee when you use my codes. Thank you for your support!</p>
      </div>
    </section>
  )
}
