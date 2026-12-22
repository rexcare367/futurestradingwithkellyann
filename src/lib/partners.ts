import { ACCOUNTS } from "@/lib/accounts"
import { firstNumber, isNone } from "@/lib/values"
import { LINKS } from "@/lib/site"

type PartnerInfo = {
  name: string
  /** Current promotion. Without one, the card shows the firm's lowest price. */
  promo?: string
  /** YouTube id of Kelly Ann's video about the firm. */
  review?: string
  /** Square logo in /public with its own background. Without one, the card shows initials. */
  logo?: string
}

/** The large cards (Tradesyncer comes after these), then the compact ones, in display order. */
const FEATURED_INFO: PartnerInfo[] = [
  { name: "Take Profit Trader", logo: "/images/partners/take-profit-trader.webp", promo: "40% off", review: "Y0ntgltcUr4" },
  { name: "Lucid", logo: "/images/partners/lucid.webp", review: "ocyf0xPjx2k" },
  { name: "Vest Markets", logo: "/images/partners/vest-markets.webp", promo: "Up to 10% off" },
  { name: "TradeDay", logo: "/images/partners/tradeday.webp", promo: "60% off every account", review: "20cESu24D9Q" },
  { name: "FundedNext", logo: "/images/partners/fundednext.webp", review: "KgNvdwHT-bE" },
]
const MORE_INFO: PartnerInfo[] = [
  { name: "FTMO", logo: "/images/partners/ftmo.webp" },
  { name: "The Trading Pit", logo: "/images/partners/the-trading-pit.webp" },
  { name: "Legends Trading", logo: "/images/partners/legends-trading.webp" },
  { name: "Humble Futures", logo: "/images/partners/humble-futures.webp" },
  { name: "E8 Markets", logo: "/images/partners/e8-markets.webp", review: "sl7vry0o_i0" },
  { name: "IQ Capital", logo: "/images/partners/iq-capital.webp" },
  { name: "Breakout", logo: "/images/partners/breakout.webp" },
  { name: "Earn2Trade", logo: "/images/partners/earn2trade.webp" },
]

export type Partner = PartnerInfo & {
  tag: string
  code: string
  url: string
  highlights: string[]
  /** Searches Kelly Ann's channel for the firm, for partners without a review. */
  videosUrl: string
}

const videosUrl = (name: string) => `${LINKS.youtube}/search?query=${encodeURIComponent(name)}`

/** Price, code, link and highlights all come from the firm's rows in the Prop Rules data. */
function toPartner(info: PartnerInfo): Partner {
  const accounts = ACCOUNTS.filter((account) => account.firm === info.name)
  if (!accounts.length) throw new Error(`No accounts in props.json for partner "${info.name}"`)

  const unlimited = accounts.filter((account) => isNone(account.dailyLoss)).length
  const drawdowns = [...new Set(accounts.map((account) => account.drawdown))]
  const lowest = Math.min(...accounts.map((account) => account.price))

  return {
    ...info,
    tag: info.promo ?? `From $${lowest} with code`,
    code: accounts[0].code,
    url: accounts[0].url,
    highlights: [
      `Payouts from day ${Math.min(...accounts.map((account) => firstNumber(account.daysToPayout)))}`,
      unlimited === accounts.length
        ? "No daily loss limit"
        : unlimited
          ? "Plans with no daily loss limit"
          : "Daily loss limit applies",
      `${drawdowns.join(" or ")} drawdown`,
    ],
    videosUrl: videosUrl(info.name),
  }
}

/**
 * A trading tool, not a prop firm, so it has no rows in props.json and its
 * details live here.
 */
const TRADESYNCER: Partner = {
  name: "Tradesyncer",
  tag: "30% off monthly or yearly",
  code: "ARMYNAVY",
  logo: "/images/partners/tradesyncer.png",
  url: LINKS.tradesyncer,
  highlights: ["7-day free trial", "From $34/month or $411/year", "Trade copier, journal and risk tools"],
  videosUrl: videosUrl("Tradesyncer"),
}

export const FEATURED = [...FEATURED_INFO.map(toPartner), TRADESYNCER]
export const MORE_PARTNERS = MORE_INFO.map(toPartner)
export const PARTNERS = [...FEATURED, ...MORE_PARTNERS]
