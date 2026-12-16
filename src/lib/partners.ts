import { ACCOUNTS } from "@/lib/accounts"
import { firstNumber, isNone } from "@/lib/values"
import { LINKS } from "@/lib/site"

type PartnerInfo = {
  name: string
  /** Current promotion. Without one, the card shows the firm's lowest price. */
  promo?: string
  /** YouTube id of Kelly Ann's video about the firm. */
  review?: string
  /** Logo in /public, for example "/images/partners/lucid.png". Without one, the card shows initials. */
  logo?: string
}

/** The five large cards, then the compact ones, in display order. */
const FEATURED_INFO: PartnerInfo[] = [
  { name: "Take Profit Trader", promo: "40% off", review: "Y0ntgltcUr4" },
  { name: "Lucid", review: "ocyf0xPjx2k" },
  { name: "Vest Markets", promo: "Up to 10% off" },
  { name: "TradeDay", promo: "60% off every account", review: "20cESu24D9Q" },
  { name: "FundedNext", review: "KgNvdwHT-bE" },
]
const MORE_INFO: PartnerInfo[] = [
  { name: "FTMO" },
  { name: "The Trading Pit" },
  { name: "Legends Trading" },
  { name: "Humble Futures" },
  { name: "E8 Markets", review: "sl7vry0o_i0" },
  { name: "IQ Capital" },
  { name: "Breakout" },
  { name: "Earn2Trade" },
]

export type Partner = PartnerInfo & {
  tag: string
  code: string
  url: string
  highlights: string[]
  /** Searches Kelly Ann's channel for the firm, for partners without a review. */
  videosUrl: string
}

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
    videosUrl: `${LINKS.youtube}/search?query=${encodeURIComponent(info.name)}`,
  }
}

export const FEATURED = FEATURED_INFO.map(toPartner)
export const MORE_PARTNERS = MORE_INFO.map(toPartner)
export const PARTNERS = [...FEATURED, ...MORE_PARTNERS]
