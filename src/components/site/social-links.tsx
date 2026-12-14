import { FaDiscord, FaInstagram, FaTiktok, FaXTwitter, FaYoutube } from "react-icons/fa6"
import { LINKS } from "@/lib/site"
import { cn } from "@/lib/utils"

const SOCIALS = [
  { label: "X", href: LINKS.x, Icon: FaXTwitter },
  { label: "YouTube", href: LINKS.youtube, Icon: FaYoutube },
  { label: "TikTok", href: LINKS.tiktok, Icon: FaTiktok },
  { label: "Instagram", href: LINKS.instagram, Icon: FaInstagram },
  { label: "Discord", href: LINKS.discord, Icon: FaDiscord },
]

export function SocialLinks({ className, itemClassName }: { className?: string; itemClassName?: string }) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)}>
      {SOCIALS.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className={cn(
              "grid size-10 place-items-center rounded-[3px] border transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-strong hover:bg-brand-strong hover:text-white",
              itemClassName,
            )}
          >
            <Icon className="size-4" />
          </a>
        </li>
      ))}
    </ul>
  )
}
