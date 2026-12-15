import Image from "next/image"
import { FaYoutube } from "react-icons/fa6"
import { initials } from "@/lib/initials"
import { HOSTS, type Host, type Session } from "@/lib/hosts"
import { LINKS, OUT } from "@/lib/site"

export const SESSION_PILL: Record<Session, string> = {
  "NY Open": "bg-[#ffc24a] border-[#ffd77a] text-[#241400] shadow-[0_0_16px_-2px_rgba(255,194,74,.7)]",
  "Power Hour": "bg-[#3ff0dc] border-[#8ff7ea] text-[#022a26] shadow-[0_0_16px_-2px_rgba(63,240,220,.7)]",
  Asia: "bg-[#d91628] border-[#ff8a94] text-white shadow-[0_0_16px_-2px_rgba(255,42,58,.75)]",
}

const SLOT: Record<Session, { ring: string; name: string; glow: string }> = {
  "NY Open": { ring: "#fcd34d, #f97316, #fcd34d", name: "from-amber-50 to-amber-300", glow: "rgb(251 146 60 / .45)" },
  "Power Hour": { ring: "#3fd0c0, #2cc3e6, #8ff7ea", name: "from-white to-mint", glow: "rgb(56 211 159 / .45)" },
  Asia: { ring: "#ff4d5a, #c8102e, #ff8a94", name: "from-white to-[#ff9aa2]", glow: "rgb(255 42 58 / .6)" },
}

function Slot({ host, index }: { host: Host; index: number }) {
  const look = SLOT[host.session]
  const kelly = host.short === "Kelly Ann"
  return (
    <li className="reveal" style={{ "--i": index } as React.CSSProperties}>
      <div
        data-fx="tilt"
        className="group rounded-xl p-[2px]"
        style={{ background: `linear-gradient(90deg, ${look.ring})`, boxShadow: `0 8px 28px -10px ${look.glow}` }}
      >
        <div className="relative h-[136px] overflow-hidden rounded-[10px] bg-[linear-gradient(120deg,#0b1a52,#130d45)]">
          <div
            className="absolute -right-6 -bottom-16 size-52 rounded-full opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
            style={{ background: look.glow }}
          />
          {host.cutout ? (
            <Image
              {...host.cutout}
              alt={host.name}
              sizes="220px"
              className={`absolute right-0 bottom-0 h-full object-contain object-bottom transition-transform duration-500 group-hover:scale-106 ${kelly ? "w-[46%] pt-2" : "w-[50%]"}`}
              style={{ transformOrigin: "50% 100%", filter: `drop-shadow(0 0 14px ${look.glow})` }}
            />
          ) : (
            <span
              aria-hidden
              className="display absolute right-5 bottom-0 grid h-[108px] w-[98px] place-items-center rounded-t-[49px] border-2 border-b-0 border-amber-300/50 bg-linear-to-b from-amber-300/25 to-transparent text-[34px] font-black text-amber-200"
            >
              {initials(host.name)}
            </span>
          )}
          <div className="relative z-10 p-4 pr-[42%]">
            <p className={`inline-block rounded-full border px-2.5 py-0.5 text-[12px] font-extrabold whitespace-nowrap ${SESSION_PILL[host.session]}`}>
              {host.time}
            </p>
            <h3
              className={
                kelly
                  ? "script mt-1 pb-1 text-[34px] leading-[1.1] whitespace-nowrap"
                  : `display mt-2 bg-linear-to-b bg-clip-text text-[36px] leading-none font-black text-transparent uppercase ${look.name}`
              }
            >
              {host.short}
            </h3>
            <p className="mt-1.5 text-[13px] font-bold text-white/90">{host.session}</p>
          </div>
        </div>
      </div>
    </li>
  )
}

export function Schedule() {
  return (
    <section className="relative overflow-clip bg-[linear-gradient(135deg,#04163a_0%,#0b2f6b_45%,#1a1450_80%,#020814_100%)] py-12 sm:py-16">
      <div className="glow -top-40 -left-40 size-[520px] bg-sky/20" />
      <div className="glow right-0 -bottom-40 size-[520px] bg-violet-600/25 [animation-delay:-9s]" />
      <div className="wrap relative">
        <div className="enter flex flex-wrap items-end justify-between gap-4 border-b-2 border-white/90 pb-4">
          <h1 className="display text-[36px] leading-none font-black sm:text-[48px]">Live Schedule</h1>
          <a href={LINKS.youtube} {...OUT} className="btn btn-teal min-h-[44px] px-4 text-sm">
            <FaYoutube className="size-5 text-red-600" /> @FuturesTradingWithKellyAnn
          </a>
        </div>
        <div
          className="beam enter mt-8 rounded-2xl border border-frost/40 bg-[linear-gradient(120deg,#1b4fae,#2a4590_55%,#3a24a0)] px-6 py-5 text-center shadow-[0_0_28px_-8px_rgba(111,233,255,.4)]"
          style={{ "--i": 1 } as React.CSSProperties}
        >
          <h2 className="display text-[26px] leading-none font-black uppercase sm:text-[32px]">Monday – Friday</h2>
          <p className="mt-2 text-sm font-semibold text-white/95">Three live sessions every weekday · All times EST</p>
        </div>
        <ul className="mt-6 grid gap-5 lg:grid-cols-3">
          {HOSTS.map((host, i) => <Slot key={host.name} host={host} index={i} />)}
        </ul>
        <p className="mt-6 text-sm text-white/90">* Sonny and Canty go live January 2027. The Asia session time is still to be confirmed.</p>
      </div>
    </section>
  )
}
