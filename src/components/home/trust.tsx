import { Award, Heart, ShieldCheck, Star, ThumbsUp, Users } from "lucide-react"
import { GlassCard } from "@/components/ui/glass-card"

const REASONS = [
  { title: "Trading Since 2020", text: "Trading futures and perpetual futures live, on her own funded and personal live accounts.", color: "#6ff4ff", Icon: Award },
  { title: "Verified Payouts", text: "Real payouts from Take Profit Trader, Lucid, FundedNext and more.", color: "#3ff0a0", Icon: ShieldCheck },
  { title: "50K+ Community", text: "Combined community members across Discord, YouTube, X and TikTok, and growing.", color: "#7aa8ff", Icon: Users },
  { title: "Hundreds of Traders Helped", text: "Kelly has helped hundreds of traders resolve issues with prop firms and get payouts released that were tied up.", color: "#ffc24a", Icon: ThumbsUp },
  { title: "Gives Back Like No One Else", text: "The most generous influencer in the space, giving back tremendously to the community through giveaways, free tools and support.", color: "#b8ff3c", Icon: Heart },
  { title: "Trusted Partners", text: "Direct partnerships with prop firms she trusts, and a direct line to their teams when traders need help.", color: "#c86bff", Icon: Star },
]

export function Trust() {
  return (
    <section aria-labelledby="trust" className="relative overflow-clip bg-deep py-14 sm:py-16">
      <div className="glow -top-32 left-1/4 size-[520px] bg-[#1b5fd6]/35" />
      <div className="glow right-0 -bottom-40 size-[480px] bg-violet/25 [animation-delay:-9s]" />
      <div className="wrap relative pb-6">
        <h2 id="trust" className="display reveal text-center text-[32px] leading-[1.1] font-black sm:text-[44px]">
          Why traders <span className="grad-magic">trust Kelly</span>
        </h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map(({ title, text, color, Icon }, i) => (
            <GlassCard key={title} title={title} color={color} Icon={Icon} index={i}>{text}</GlassCard>
          ))}
        </ul>
      </div>
    </section>
  )
}
