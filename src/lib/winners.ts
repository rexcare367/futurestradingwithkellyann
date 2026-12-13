import raw from "@/data/winners.json"

export type Winner = { date: string; winner: string; prop: string; prize: string; platform: string }
export type WinnerMonth = {
  id: string
  label: string
  title: string
  lead: string
  stats: { value: string; label: string }[]
  rows: Winner[]
}
/** Newest month first. */
export const WINNER_MONTHS = raw as WinnerMonth[]
