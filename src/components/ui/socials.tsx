import { FaDiscord, FaInstagram, FaTiktok, FaXTwitter, FaYoutube } from "react-icons/fa6"
import { LINKS, OUT } from "@/lib/site"

const SOCIALS = [
  { label: "YouTube", href: LINKS.youtube, Icon: FaYoutube, look: "bg-[#ff0000]" },
  { label: "X", href: LINKS.x, Icon: FaXTwitter, look: "bg-black ring-1 ring-white/25" },
  { label: "Discord", href: LINKS.discord, Icon: FaDiscord, look: "bg-[#5865f2]" },
  { label: "Instagram", href: LINKS.instagram, Icon: FaInstagram, look: "bg-[linear-gradient(45deg,#f9a825,#e1306c_45%,#833ab4)]" },
  { label: "TikTok", href: LINKS.tiktok, Icon: FaTiktok, look: "bg-black ring-1 ring-[#25f4ee]/70" },
]

export function Socials({ large, className = "" }: { large?: boolean; className?: string }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {SOCIALS.map(({ label, href, Icon, look }) => (
        <li key={label}>
          <a
            href={href}
            {...OUT}
            aria-label={label}
            className={`grid place-items-center rounded-full text-white shadow-md transition duration-200 hover:-translate-y-0.5 hover:scale-110 hover:brightness-110 ${look} ${large ? "size-12 text-xl" : "size-9 text-base"}`}
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  )
}
