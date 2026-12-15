import { DollarSign, MessageCircle, Scale, ShieldCheck } from "lucide-react"
import { GlassCard } from "@/components/ui/glass-card"

const HELP = [
  { title: "Payout disputes", text: "Stuck or denied payout? Open a ticket in Discord and I’ll take it to the firm directly.", color: "#f5a524", Icon: DollarSign },
  { title: "Support tickets", text: "Slow replies or unclear answers — I escalate through my partner channels.", color: "#6fe9ff", Icon: MessageCircle },
  { title: "Rule changes", text: "I push firms to treat traders fairly and flag changes the moment they land.", color: "#ff8a1f", Icon: Scale },
]

export function Advocacy() {
  return (
    <section aria-labelledby="advocacy" className="relative overflow-clip bg-deep">
      <div className="glow -top-40 -left-32 size-[520px] bg-[#1b5fd6]/50" />
      <div className="glow -bottom-48 left-1/3 size-[560px] bg-violet/35 [animation-delay:-6s]" />
      <div className="glow -top-24 -right-24 size-[460px] bg-aqua/25 [animation-delay:-12s]" />
      <div className="wrap relative grid items-center gap-8 py-16 sm:py-20 lg:grid-cols-[1fr_2fr] lg:gap-12">
        <div className="reveal">
          <span className="relative grid size-12 place-items-center rounded-full bg-linear-to-br from-ice to-[#7aa8ff] text-navy shadow-[0_0_24px_rgba(111,233,255,.6)]">
            <span className="pulse-ring absolute inset-0 rounded-full border-2 border-ice" />
            <span className="pulse-ring absolute inset-0 rounded-full border-2 border-ice [animation-delay:1.3s]" />
            <ShieldCheck className="size-6" />
          </span>
          <h2 id="advocacy" className="display mt-4 text-[30px] leading-[1.1] font-black sm:text-[40px]">
            Trader Advocacy: <span className="grad-magic">I’ve Got Your Back</span>
          </h2>
          <p className="mt-3 text-[17px] font-medium text-white/90">
            When a prop firm stalls a payout, ignores a ticket or changes the rules, I step in and push for traders to be treated fairly.
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-3">
          {HELP.map(({ title, text, color, Icon }, i) => (
            <GlassCard key={title} title={title} color={color} Icon={Icon} index={i} compact>{text}</GlassCard>
          ))}
        </ul>
      </div>
    </section>
  )
}
