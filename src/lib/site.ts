export const SITE = {
  name: "Futures Trading with Kelly Ann",
  url: "https://futurestradingwithkellyann.com",
  description:
    "Compare futures and perpetual prop firms, account pricing, payout rules, drawdowns and promo codes. Find the right prop firm for your trading strategy.",
  email: "support@futurestradingwithkellyann.com",
  partnerEmail: "support@ftwka.com",
}

export const CODES = { primary: "ARMYNAVY", alternate: "FTKA" }

export const LINKS = {
  discord: "https://discord.com/invite/NpcZnvMb8R",
  discordServer: "https://discord.gg/qvmVEJEtkA",
  discordCommunity: "https://discord.com/invite/qvmVEJEtkA",
  x: "https://x.com/Kellyanntrades",
  youtube: "https://www.youtube.com/@FuturesTradingwithKellyAnn",
  tiktok: "https://www.tiktok.com/@futurestradingkellyann",
  instagram: "https://www.instagram.com/futurestradingwithkellyann/",
  propsaver: "https://propsaver.com",
  propsaverCompare: "https://propsaver.com/Prop-Comparison-Tool.html",
  winnersCircle: "https://propsaver.com/Winners-Circle.html",
  giveawayRules: "https://propsaver.com/Giveaway-Rules.html",
  livewire: "https://livewireindicators.com/",
  rankingsDoc:
    "https://docs.google.com/document/d/1HCrMq4nOyGV6dvjY-0NXIDKk_VvmwYiD/edit",
  rankProps: "http://rankprops.com/",
  tradesyncer: "https://bit.ly/TradesyncerKellyAnn",
  alBrooks: "https://bit.ly/KABrooksCourse",
  ninjatrader: "https://ninjatraderdomesticvendor.sjv.io/nXOeG9",
}

export type Deal = {
  firm: string
  headline: string
  body: string
  code: string
  url: string
  /** Bright edge of the deal card. */
  accent: string
}

export const DEALS: Deal[] = [
  {
    firm: "Take Profit Trader",
    headline: "40% off",
    accent: "#f5a524",
    body: "Accounts are 40% off, with no activation fees, with Day-1 & Daily Pro Payouts.",
    code: "ARMYNAVY",
    url: "https://bit.ly/TakeProfitKellyann",
  },
  {
    firm: "Vest Markets",
    headline: "Up to 10% off",
    accent: "#2ff3ff",
    body: "No Consistency. No Buffer. Static Drawdown. News & Overnight Trade Holding Allowed.",
    code: "FTKA",
    url: "https://bit.ly/VestFTKA",
  },
  {
    firm: "TradeDay",
    headline: "60% off every account",
    accent: "#c86bff",
    body: "No More Subscriptions. No Buffer and Day-one payouts on QuickPay.",
    code: "ARMYNAVY",
    url: "https://bit.ly/TradeDayKellyAnn",
  },
]

/** Kelly Ann's ranked partner list, in her order. */
export const PICKS = [
  { name: "Take Profit Trader", url: "https://bit.ly/TakeProfitKellyann" },
  { name: "FundedNext", url: "https://bit.ly/FundedNextKellyAnn" },
  { name: "Lucid", url: "https://bit.ly/LucidKellyann" },
  { name: "TradeDay", url: "https://bit.ly/TradeDayKellyAnn" },
  { name: "Vest", url: "https://bit.ly/VestFTKA" },
  { name: "FTMO", url: "https://bit.ly/FTMOSALE" },
  { name: "Trading Pit", url: "https://bit.ly/TradingPITKellyAnn" },
  { name: "Legends", url: "https://bit.ly/LegendsTradingDeal" },
  { name: "Earn2Trade", url: "https://bit.ly/E2TKellyann" },
  { name: "E8", url: "https://bit.ly/E8Futures" },
  { name: "IQ Capital", url: "https://bit.ly/IQCAPSALE" },
  { name: "Breakout", url: "https://bit.ly/breakoutprop-FTKA" },
  { name: "Humble Futures", url: "https://bit.ly/HumbleFuturesSale" },
]

export const RANKING_CRITERIA = [
  "Speed of payouts",
  "Active Trader Complaints",
  "Number of rule restrictions",
  "Cost of accounts",
  "Payout Caps/Limits",
]

export type NavItem = { label: string; href: string; description?: string; external?: boolean }
export type NavGroup = { label: string; items: NavItem[] }

const PAGES = {
  home: { label: "Home", href: "/" },
  propRules: { label: "Prop Rules", href: "/prop-rules", description: "Every account, side by side" },
  rankings: { label: "Color-Coded Props Table", href: "/color-coded-props-table", description: "Every firm, ranked by color" },
  giveaways: { label: "Giveaways", href: "/giveaways" },
  videos: { label: "Videos", href: "/videos" },
  contact: { label: "Contact Us", href: "/contact" },
  disclosures: { label: "Disclosures", href: "/disclosures" },
  resources: { label: "Resources and Tools", href: "/resources-and-tools", description: "Free indicators, templates and strategy rules" },
  compare: { label: "Compare Firms", href: "/compare", description: "Put up to four accounts side by side" },
  moves: { label: "Expected Moves", href: "/expected-moves", description: "Daily and weekly levels for NQ, ES, CL, GC, RTY" },
  propsaver: { label: "PropSaver Browser Extension", href: "/save-with-propsaver", description: "Finds and applies codes at checkout" },
  livewire: { label: "Livewire Indicator Suite", href: "/livewire-indicators", description: "What it does, with charts and videos" },
  testimonials: { label: "Testimonials", href: "/testimonials", description: "What traders say" },
  submit: { label: "Submit Testimonial", href: "/submit-testimonial", description: "Tell your success story" },
  partnerships: { label: "Partnerships", href: "/partnerships", description: "Reach the prop trading community" },
  blog: { label: "Blog", href: "/blog", description: "Latest posts" },
  terms: { label: "Terms & Conditions", href: "/terms" },
} satisfies Record<string, NavItem>

/** Kelly Ann's two other sites. These tabs leave for the site itself, as they always have. */
export const SISTER_SITES: NavItem[] = [
  { label: "Save With Propsaver", href: LINKS.propsaver, external: true },
  { label: "Learn About Livewire Indicators", href: LINKS.livewire, external: true },
]

/** Home and Prop Rules, then the tabs of the original site in its order. A tab with `items` also opens a menu. */
export const NAV: (NavItem & { items?: NavItem[] })[] = [
  PAGES.home,
  PAGES.propRules,
  PAGES.giveaways,
  ...SISTER_SITES,
  { ...PAGES.resources, items: [PAGES.rankings] },
  PAGES.disclosures,
  PAGES.contact,
  PAGES.videos,
]

/** Pages the original site has but never put in its tabs. Linked from the footer so they stay reachable. */
export const FOOTER_GROUPS: NavGroup[] = [
  { label: "Explore", items: [PAGES.home, PAGES.propRules, PAGES.rankings, PAGES.giveaways, PAGES.videos, PAGES.resources] },
  { label: "Partner sites", items: SISTER_SITES },
  { label: "About", items: [PAGES.contact, PAGES.disclosures, PAGES.testimonials, PAGES.partnerships, PAGES.moves, PAGES.terms] },
]

/** Every internal page, for site search and the sitemap. */
export const ALL_PAGES: NavItem[] = Object.values(PAGES)
