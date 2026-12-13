import raw from "@/data/rankings.json"
import type { Tier } from "@/lib/props"

export type RankedFirm = { name: string; url: string | null; code: string | null }

export const RANKINGS: { tier: Tier; title: string; summary: string; detail: string; firms: RankedFirm[] }[] = [
  {
    tier: "gold",
    title: "Gold Standard",
    summary: "Top Ranked and Most Popular Props.",
    detail: "Generally deemed “safe”. No recent known complaints in the community.",
    firms: raw.gold,
  },
  {
    tier: "silver",
    title: "Silver",
    summary: "Established, but not gold standard.",
    detail:
      "Established but do not meet gold standard for a particular reason, for example very small prop or recent rule changes or history of payout issues in past but not current.",
    firms: raw.silver,
  },
  {
    tier: "caution",
    title: "Yellow/Caution",
    summary: "New, untested or recently complained about.",
    detail: "New and untested firms or established firms with some recent known complaints.",
    firms: raw.caution,
  },
  {
    tier: "warning",
    title: "Red/Warning",
    summary: "DO NOT RECOMMEND. I would not trade here!!",
    detail:
      "Here for one or more reasons such as: predatory rules, trader complaints or other types of unethical shenanigans.",
    firms: raw.warning,
  },
]
export const RISE_ALTERNATIVES: RankedFirm[] = raw.rise
