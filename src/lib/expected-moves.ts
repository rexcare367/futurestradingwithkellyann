import raw from "@/data/expected-moves.json"

export type Move = { symbol: string; levels: Record<string, number> }

const ABOUT: Record<string, { market: string; description: string; decimals: number }> = {
  NQ: { market: "Nasdaq-100 futures", description: "View the expected move for Nasdaq-100 futures (NQ).", decimals: 0 },
  ES: { market: "S&P 500 futures", description: "View the expected move for S&P 500 futures (ES).", decimals: 0 },
  CL: { market: "WTI crude oil futures", description: "View the expected move for WTI crude oil futures (CL).", decimals: 2 },
  GC: { market: "Gold futures", description: "View the expected move for gold futures (GC).", decimals: 0 },
  RTY: { market: "Russell 2000 futures", description: "View the expected move for Russell 2000 futures (RTY).", decimals: 0 },
}

export const MOVES = (raw as Move[]).map(({ symbol, levels }) => ({
  symbol,
  slug: symbol.toLowerCase(),
  ...ABOUT[symbol],
  ranges: ["Daily Exp.", "Daily Sigma", "Weekly Exp.", "Weekly Sigma"].map((label) => ({
    label,
    low: levels[`${label} Low`],
    high: levels[`${label} High`],
  })),
}))
export type ExpectedMove = (typeof MOVES)[number]

export const formatLevel = (value: number, decimals: number) =>
  value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
