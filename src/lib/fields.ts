import { toNumber, type PropAccount } from "@/lib/props"

export type FieldKey =
  | "totalCost" | "resetFee" | "accountType" | "platforms" | "maxAccounts" | "drawdown"
  | "consistencyEval" | "consistencyPA" | "dailyLossLimit" | "profitTarget" | "daysToPass"
  | "daysToPayout" | "buffer" | "maxPayout" | "accountPrice" | "setupFee" | "profitSplit"

export type Field = {
  key: FieldKey
  label: string
  hint: string
  lines: (account: PropAccount) => string[]
  sort: (account: PropAccount) => number | string
}

const money = (key: "totalCost" | "resetFee" | "dailyLossLimit" | "profitTarget" | "buffer" | "accountPrice" | "setupFee" | "daysToPass" | "daysToPayout" | "consistencyEval" | "consistencyPA") => ({
  lines: (a: PropAccount) => [a[key]],
  sort: (a: PropAccount) => toNumber(a[key]),
})

/** Every column of the prop table, in its original order. */
export const FIELDS: Field[] = [
  { key: "totalCost", label: "$50K Total Cost", hint: "Total all in. Cost with the current promo, including any setup fee.", ...money("totalCost") },
  { key: "resetFee", label: "Reset Fee", hint: "Price to reset a failed evaluation.", ...money("resetFee") },
  { key: "accountType", label: "Account Type", hint: "Evaluation, straight to funded, static or perpetuals.", lines: (a) => [a.accountType], sort: (a) => a.accountType },
  { key: "platforms", label: "Platform", hint: "Trading platforms the firm supports.", lines: (a) => a.platforms, sort: (a) => a.platforms.length },
  { key: "maxAccounts", label: "Max Accounts", hint: "Accounts you can hold, with contract limits.", lines: (a) => a.maxAccounts, sort: (a) => toNumber(a.maxAccounts[0]) },
  { key: "drawdown", label: "Drawdown Type/Amount", hint: "How much you can lose, and how the limit trails.", lines: (a) => a.drawdown, sort: (a) => toNumber(a.drawdown[0]) },
  { key: "consistencyEval", label: "Consistency Eval", hint: "Consistency rule during the evaluation.", ...money("consistencyEval") },
  { key: "consistencyPA", label: "Consistency PA", hint: "Consistency rule in the funded account.", ...money("consistencyPA") },
  { key: "dailyLossLimit", label: "Daily Loss Limit", hint: "Most you can lose in one day.", ...money("dailyLossLimit") },
  { key: "profitTarget", label: "Profit Target", hint: "Profit needed to pass.", ...money("profitTarget") },
  { key: "daysToPass", label: "Days to Pass", hint: "Minimum trading days to pass.", ...money("daysToPass") },
  { key: "daysToPayout", label: "Days to Payout", hint: "Days before you can request a payout.", ...money("daysToPayout") },
  { key: "buffer", label: "Buffer", hint: "Profit that has to stay in the account.", ...money("buffer") },
  { key: "maxPayout", label: "Max Payout", hint: "Payout cap per withdrawal.", lines: (a) => a.maxPayout, sort: (a) => (a.maxPayout[0] === "None" ? Infinity : toNumber(a.maxPayout[0].replace(/^.*?:/, ""))) },
  { key: "accountPrice", label: "Account Price", hint: "Price of the account on its own.", ...money("accountPrice") },
  { key: "setupFee", label: "Set up Fee", hint: "One-time activation or setup fee.", ...money("setupFee") },
  { key: "profitSplit", label: "Profit Split", hint: "Your share of profits, then the firm's.", lines: (a) => [a.profitSplit], sort: (a) => toNumber(a.profitSplit) },
]

/** The table's own columns, in the order of the reference design. The rest are added from the Columns menu. */
export const TABLE_LEAD: FieldKey[] = ["accountType", "drawdown", "platforms", "dailyLossLimit", "consistencyEval", "consistencyPA"]
export const TABLE_PRICE: FieldKey[] = ["totalCost", "resetFee"]
export const ESSENTIAL: FieldKey[] = [...TABLE_LEAD, ...TABLE_PRICE]
