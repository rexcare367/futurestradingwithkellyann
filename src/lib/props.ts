import raw from "@/data/props.json"
import { PICKS } from "@/lib/site"

export type Tier = "gold" | "silver" | "caution" | "warning"
export const RULES = ["Microscalping", "DCA", "News", "Bots", "Copy Trading", "VPN"] as const
export type Rule = (typeof RULES)[number]

export type PropAccount = {
  id: number
  tier: Tier
  name: string
  url: string
  totalCost: string
  resetFee: string
  promoCode: string
  accountType: string
  platforms: string[]
  maxAccounts: string[]
  drawdown: string[]
  consistencyEval: string
  consistencyPA: string
  dailyLossLimit: string
  profitTarget: string
  daysToPass: string
  daysToPayout: string
  buffer: string
  maxPayout: string[]
  accountPrice: string
  setupFee: string
  profitSplit: string
  rules: Record<Rule, boolean>
  /** Derived */
  cost: number
  firm: string
  /** The account name without its firm. */
  plan: string
  drawdownType: string
}

/** First dollar/number in a string. "None" sorts before any amount. */
export function toNumber(value: string): number {
  const match = value.replace(/,/g, "").match(/\d+(\.\d+)?/)
  return match ? Number(match[0]) : 0
}

const FIRMS: [prefix: string, firm: string][] = [
  ["E8 Markets", "E8 Markets"],
  ["Vest Markets", "Vest Markets"],
  ["TradeDay", "TradeDay"],
  ["Taurus", "Taurus"],
  ["Blueberry", "Blueberry Futures"],
  ["FundedNext", "FundedNext"],
  ["Humble", "Humble Futures"],
  ["Legends", "Legends Trading"],
  ["The Trading Pit", "The Trading Pit"],
  ["Lucid", "Lucid"],
  ["Breakout", "Breakout"],
  ["Take Profit", "Take Profit Trader"],
  ["Earn2Trade", "Earn2Trade"],
  ["FTMO", "FTMO"],
  ["Futureify", "Futureify"],
  ["IQ Capital", "IQ Capital"],
]

/** "None", with or without the asterisk that points to a note. */
export const isNone = (value: string) => /^none\*?$/i.test(value)

/** "Humble Futures (Express Path - EOD)" at Humble Futures is the "Express Path - EOD" plan. */
function planName(name: string, prefix: string, firm: string) {
  const rest = name.slice(name.startsWith(firm) ? firm.length : prefix.length).replace(/^[\s–-]+/, "")
  return rest.replace(/^\(([^()]*)\)$/, "$1") || name
}

export const ACCOUNTS: PropAccount[] = (raw as Omit<PropAccount, "cost" | "firm" | "plan" | "drawdownType">[]).map(
  (account) => {
    const [prefix, firm] = FIRMS.find(([start]) => account.name.startsWith(start)) ?? ["", account.name]
    return {
      ...account,
      cost: toNumber(account.totalCost),
      firm,
      plan: planName(account.name, prefix, firm),
      drawdownType: account.drawdown[account.drawdown.length - 1],
    }
  },
)

export const ACCOUNT_BY_ID = new Map(ACCOUNTS.map((account) => [account.id, account]))
export const COSTS = ACCOUNTS.map((account) => account.cost)
export const MIN_COST = Math.min(...COSTS)
export const MAX_COST = Math.max(...COSTS)
export const FIRM_COUNT = new Set(ACCOUNTS.map((account) => account.firm)).size

export const TIERS: Record<Tier, { label: string; meaning: string }> = {
  gold: { label: "Gold", meaning: "Top Ranked" },
  silver: { label: "Silver", meaning: "Good Standing" },
  caution: { label: "Yellow", meaning: "New/Caution" },
  warning: { label: "Scam Alert", meaning: "Don't Recommend!" },
}

/** Filter options, in the order the current site lists them. */
export const ACCOUNT_TYPES = [
  { value: "Eval", label: "Eval" },
  { value: "Straight to Funded", label: "Straight to Funded" },
  { value: "Static", label: "Static" },
  { value: "Swing", label: "Swing" },
  { value: "Perpetuals", label: "Perpetual" },
]
export const DRAWDOWN_TYPES = ["EOD", "Intraday", "Static", "EOT"]
export const PLATFORMS = [
  "NinjaTrader", "Tradovate", "TradingView", "Quantower", "Sierra Chart", "Rithmic", "EdgeProX",
  "MotiveWave", "DX Feed", "ATAS", "Tickblaze", "Volumetrica", "Blackarrow", "Onyx", "DeepCharts",
  "WealthCharts", "Tradesea", "Alpha Trader", "Finamark", "DEX", "E8 Terminal", "Breakout Terminal",
]

export type Filters = {
  query: string
  tiers: Tier[]
  accountTypes: string[]
  drawdowns: string[]
  platforms: string[]
  rules: Rule[]
  noDailyLoss: boolean
  noConsistency: boolean
  maxCost: number
}

export const EMPTY_FILTERS: Filters = {
  query: "",
  tiers: [],
  accountTypes: [],
  drawdowns: [],
  platforms: [],
  rules: [],
  noDailyLoss: false,
  noConsistency: false,
  maxCost: MAX_COST,
}

/** Options within a group widen the search; rules narrow it, since a trader needs all of them. */
export function matches(account: PropAccount, f: Filters): boolean {
  if (account.cost > f.maxCost) return false
  if (f.tiers.length && !f.tiers.includes(account.tier)) return false
  if (f.accountTypes.length && !f.accountTypes.includes(account.accountType)) return false
  if (f.drawdowns.length && !f.drawdowns.includes(account.drawdownType)) return false
  if (f.platforms.length && !f.platforms.some((p) => account.platforms.includes(p))) return false
  if (f.noDailyLoss && !isNone(account.dailyLossLimit)) return false
  if (f.noConsistency && !(isNone(account.consistencyEval) && isNone(account.consistencyPA))) return false
  if (f.rules.length && !f.rules.every((rule) => account.rules[rule])) return false
  const query = f.query.trim().toLowerCase()
  if (!query) return true
  const haystack = [
    account.name, account.firm, account.promoCode, account.accountType, account.totalCost,
    account.profitSplit, ...account.platforms, ...account.drawdown,
  ].join(" ").toLowerCase()
  return query.split(/\s+/).every((word) => haystack.includes(word))
}

export function activeFilterCount(f: Filters): number {
  return (
    f.tiers.length + f.accountTypes.length + f.drawdowns.length + f.platforms.length + f.rules.length +
    Number(f.noDailyLoss) + Number(f.noConsistency) + (f.maxCost < MAX_COST ? 1 : 0) + (f.query.trim() ? 1 : 0)
  )
}

export const PICK_STATS = PICKS.map((pick, index) => {
  const accounts = ACCOUNTS.filter((account) => account.url === pick.url)
  const cheapest = accounts.reduce((low, a) => (a.cost < low.cost ? a : low), accounts[0])
  return {
    ...pick,
    rank: index + 1,
    firm: cheapest.firm,
    tier: cheapest.tier,
    code: cheapest.promoCode,
    from: cheapest.totalCost,
    count: accounts.length,
    fastestPayout: Math.min(...accounts.map((a) => toNumber(a.daysToPayout))),
  }
})
