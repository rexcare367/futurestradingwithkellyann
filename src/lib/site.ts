export const SITE = {
  name: "Futures Trading with Kelly Ann",
  url: "https://futurestradingwithkellyann.com",
  description:
    "Kelly Ann helps futures traders save and succeed: compare prop firm rules and prices, copy her promo codes, watch live trading and get help with payout disputes.",
  email: "support@futurestradingwithkellyann.com",
}

/** Every outside link on the site. Partner links are in `partners.ts`. */
export const LINKS = {
  giveaways: "https://propsaver.com/Winners-Circle.html",
  livewire: "https://livewireindicators.com/",
  propsaver: "https://propsaver.com",
  compareFirms: "https://propsaver.com/Compare-Firms.html",
  rankprops: "http://rankprops.com/",
  tradesyncer: "https://bit.ly/TradesyncerKellyAnn",
  youtube: "https://www.youtube.com/@FuturesTradingwithKellyAnn",
  x: "https://x.com/Kellyanntrades",
  discord: "https://discord.com/invite/qvmVEJEtkA",
  instagram: "https://www.instagram.com/futurestradingwithkellyann/",
  tiktok: "https://www.tiktok.com/@futurestradingkellyann",
}

export type NavItem = { label: string; href: string; external?: boolean }

/** The top nav. Prop Rules goes to PropSaver here; the on-site page is still in `PAGES`. */
export const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Live Streamers", href: "/live-streamers" },
  { label: "Prop Rules", href: LINKS.compareFirms, external: true },
  { label: "Giveaway Winners", href: LINKS.giveaways, external: true },
  { label: "LiveWire Indicators", href: LINKS.livewire, external: true },
  { label: "Contact Me", href: "/contact" },
]

/** The pages on this site, for the footer and the sitemap. */
export const PAGES: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Live Streamers", href: "/live-streamers" },
  { label: "Prop Rules", href: LINKS.compareFirms, external: true },
  { label: "Contact Me", href: "/contact" },
]

export const OUR_SITES: NavItem[] = [
  { label: "PropSaver", href: LINKS.propsaver, external: true },
  { label: "RankProps", href: LINKS.rankprops, external: true },
  { label: "LiveWire Indicators", href: LINKS.livewire, external: true },
  { label: "Giveaway Winners", href: LINKS.giveaways, external: true },
]

/** Props for a link that leaves the site. */
export const OUT = { target: "_blank", rel: "noopener noreferrer" } as const
