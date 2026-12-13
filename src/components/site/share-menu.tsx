"use client"

import { usePathname } from "next/navigation"
import { Link2, Mail, Printer, Share2 } from "lucide-react"
import { FaDigg, FaFacebookF, FaLinkedinIn, FaRedditAlien, FaTumblr, FaVk, FaXTwitter } from "react-icons/fa6"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { SITE } from "@/lib/site"

const NETWORKS = [
  { label: "Facebook", Icon: FaFacebookF, href: (u: string) => `https://www.facebook.com/sharer.php?u=${u}` },
  { label: "X", Icon: FaXTwitter, href: (u: string, t: string) => `https://x.com/share?url=${u}&text=${t}&hashtags=FuturesTradingwithKellyAnn` },
  { label: "LinkedIn", Icon: FaLinkedinIn, href: (u: string) => `https://www.linkedin.com/shareArticle?mini=true&url=${u}` },
  { label: "Reddit", Icon: FaRedditAlien, href: (u: string, t: string) => `https://reddit.com/submit?url=${u}&title=${t}` },
  { label: "Tumblr", Icon: FaTumblr, href: (u: string, t: string) => `https://www.tumblr.com/share/link?url=${u}&title=${t}` },
  { label: "VK", Icon: FaVk, href: (u: string) => `https://vk.com/share.php?url=${u}` },
  { label: "Digg", Icon: FaDigg, href: (u: string) => `https://www.digg.com/submit?url=${u}` },
]

export function ShareMenu({ className }: { className?: string }) {
  const url = SITE.url + usePathname()

  function openShare(href: (u: string, t: string) => string) {
    window.open(href(encodeURIComponent(url), encodeURIComponent(document.title)), "_blank", "noopener,noreferrer")
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className={className} data-print="hide">
          <Share2 /> Share
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuItem
          onSelect={async () => {
            try {
              await navigator.clipboard.writeText(url)
              toast.success("Link copied")
            } catch {
              toast.error("Your browser blocked copying.", { description: url })
            }
          }}
        >
          <Link2 /> Copy link
        </DropdownMenuItem>
        <DropdownMenuItem
          onSelect={() => {
            const subject = encodeURIComponent(document.title)
            window.location.href = `mailto:?subject=${subject}&body=${encodeURIComponent(`I saw this and thought of you! ${url}`)}`
          }}
        >
          <Mail /> Share by email
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => setTimeout(() => window.print(), 150)}>
          <Printer /> Print
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        {NETWORKS.map(({ label, Icon, href }) => (
          <DropdownMenuItem key={label} onSelect={() => openShare(href)}>
            <Icon /> {label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
