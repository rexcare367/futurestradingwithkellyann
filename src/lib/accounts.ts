import raw from "@/data/props.json"
import { firstNumber, isNone } from "@/lib/values"

/** [start of the account name, firm] */
const FIRMS: [prefix: string, firm: string][] = [
  ["E8 Markets", "E8 Markets"],
  ["Vest Markets", "Vest Markets"],
  ["TradeDay", "TradeDay"],
  ["Taurus", "Taurus"],
  ["Blueberry Futures", "Blueberry Futures"],
  ["FundedNext", "FundedNext"],
  ["Humble Futures", "Humble Futures"],
  ["Legends Trading", "Legends Trading"],
  ["The Trading Pit", "The Trading Pit"],
  ["Lucid", "Lucid"],
  ["Breakout", "Breakout"],
  ["Take Profit Trader", "Take Profit Trader"],
  ["Earn2Trade", "Earn2Trade"],
  ["FTMO", "FTMO"],
  ["Futureify (FXIFY)", "Futureify"],
  ["IQ Capital", "IQ Capital"],
]

export type Tier = "gold" | "silver" | "caution"

/** One row of the Prop Rules table. A trailing asterisk on a rule means extra conditions apply. */
export type Account = {
  id: number
  tier: Tier
  firm: string
  plan: string
  url: string
  /** Account price plus setup fee, in dollars. */
  price: number
  code: string
  accountType: string
  platforms: string[]
  maxAccounts: string[]
  drawdownAmount: string
  drawdown: string
  consistencyEval: string
  consistencyFunded: string
  dailyLoss: string
  profitTarget: string
  daysToPass: string
  daysToPayout: string
  buffer: string
  maxPayout: string[]
  accountPrice: string
  setupFee: string
  profitSplit: string
  rules: Record<string, boolean>
}

/** The source mixes "$3000", "$3,000" and "2000". All of them become "$3,000" style. */
function money(value: string) {
  if (isNone(value)) return value.replace(/^n/, "N")
  return value.replace(/\$?(\d{4,})/g, (_, digits) => `$${Number(digits).toLocaleString("en-US")}`)
}

/** "Humble Futures (Express Path - EOD)" at Humble Futures is "Express Path - EOD". */
function planName(name: string, prefix: string) {
  const plan = name
    .slice(prefix.length)
    .replace(/^[\s–-]+/, "")
    .replace(/^\(([^()]*)\)$/, "$1")
    .replace(/(\S)\(/g, "$1 (")
    .replace(/\+(\d)/g, "+ $1")
  return plan.charAt(0).toUpperCase() + plan.slice(1)
}

export const ACCOUNTS: Account[] = raw.map((account) => {
  const [prefix, firm] = FIRMS.find(([start]) => account.name.startsWith(start)) ?? ["", account.name]
  return {
    id: account.id,
    tier: account.tier as Tier,
    firm,
    plan: planName(account.name, prefix),
    url: account.url,
    price: firstNumber(account.totalCost),
    code: account.promoCode,
    accountType: account.accountType,
    platforms: account.platforms,
    maxAccounts: account.maxAccounts,
    drawdownAmount: account.drawdown[0],
    drawdown: account.drawdown[account.drawdown.length - 1],
    consistencyEval: account.consistencyEval,
    consistencyFunded: account.consistencyPA,
    dailyLoss: account.dailyLossLimit,
    profitTarget: money(account.profitTarget),
    daysToPass: account.daysToPass,
    daysToPayout: account.daysToPayout,
    buffer: money(account.buffer),
    maxPayout: account.maxPayout.map(money),
    accountPrice: account.accountPrice,
    setupFee: account.setupFee,
    profitSplit: account.profitSplit,
    rules: account.rules,
  }
})
