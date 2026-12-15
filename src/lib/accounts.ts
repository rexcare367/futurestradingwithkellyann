import raw from "@/data/props.json"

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

/** One row of the Prop Rules table. `null` means the account has no such rule. */
export type Account = {
  id: number
  firm: string
  plan: string
  url: string
  drawdown: string
  platforms: string[]
  dailyLoss: string | null
  consistency: string | null
  /** The source data marks these rules with an asterisk: extra conditions apply. */
  dailyLossNote: boolean
  consistencyNote: boolean
  news: boolean
  price: number
  reset: number
  code: string
  daysToPayout: number
}

const isNone = (value: string) => /^none\*?$/i.test(value)
const noStar = (value: string) => value.replace(/\*$/, "")

/** First number in a string. "None" is 0. */
function toNumber(value: string) {
  const match = value.replace(/,/g, "").match(/\d+(\.\d+)?/)
  return match ? Number(match[0]) : 0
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

function consistency(evaluation: string, funded: string) {
  const parts = [
    isNone(evaluation) ? null : `${noStar(evaluation)} eval`,
    isNone(funded) ? null : `${noStar(funded)} funded`,
  ].filter(Boolean)
  return parts.length ? parts.join(" · ") : null
}

export const ACCOUNTS: Account[] = raw.map((account) => {
  const [prefix, firm] = FIRMS.find(([start]) => account.name.startsWith(start)) ?? ["", account.name]
  return {
    id: account.id,
    firm,
    plan: planName(account.name, prefix),
    url: account.url,
    drawdown: account.drawdown[account.drawdown.length - 1],
    platforms: account.platforms,
    dailyLoss: isNone(account.dailyLossLimit) ? null : noStar(account.dailyLossLimit),
    dailyLossNote: account.dailyLossLimit.endsWith("*"),
    consistency: consistency(account.consistencyEval, account.consistencyPA),
    consistencyNote: account.consistencyEval.endsWith("*") || account.consistencyPA.endsWith("*"),
    news: account.rules.News,
    price: toNumber(account.totalCost),
    reset: toNumber(account.resetFee),
    code: account.promoCode,
    daysToPayout: toNumber(account.daysToPayout),
  }
})
