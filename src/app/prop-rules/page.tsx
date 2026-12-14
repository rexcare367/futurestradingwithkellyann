import type { Metadata } from "next"
import Link from "next/link"
import { Scale } from "lucide-react"
import { Explorer } from "@/components/props/explorer"
import { PageHeader } from "@/components/site/page-header"
import { Button } from "@/components/ui/button"
import { LINKS } from "@/lib/site"

export const metadata: Metadata = {
  title: "Prop Rules | Futures Prop Firm Rules, Pricing & Promo Codes Compared",
  description:
    "Search and filter futures prop firm accounts side by side: total cost, drawdown type, daily loss limit, consistency rules, news trading, reset fees and promo codes.",
  alternates: { canonical: "/prop-rules" },
}

export default function PropRulesPage() {
  return (
    <>
      <PageHeader
        title="Prop Firm Rules Comparison"
        current="Prop Rules"
        lead="Up-to-date pricing and rules for quality futures props. Search and filter every account side by side, and click a column to sort."
      >
        <Button asChild size="lg"><Link href="/compare"><Scale /> Compare Firms</Link></Button>
      </PageHeader>
      <div className="shell py-10 sm:py-12">
        <Explorer />
        <p className="mt-8 rounded-lg border border-danger/20 bg-linear-to-r from-danger-soft to-card p-4 font-medium text-danger">
          Please manage your risk at all prop firms. No payouts are guaranteed, and you can lose some or all of your money!
        </p>
        <div className="mt-10 grid gap-x-12 gap-y-4 leading-relaxed text-pretty text-muted-foreground lg:grid-cols-2">
          <p>
            If a prop is not listed, please check my{" "}
            <Link className="link" href="/color-coded-props-table">Color-Coded All Props Ranking Table</Link> or{" "}
            <a className="link" href={LINKS.propsaver} target="_blank" rel="noopener noreferrer">Propsaver.com</a>.
          </p>
          <p>
            This prop table is automatically sorted by lowest price all in (includes any setup fee). I currently use{" "}
            <a className="link" href={LINKS.tradesyncer} target="_blank" rel="noopener noreferrer">TradeSyncer</a> to
            copy trade all my prop accounts together and so far this is the best trade copier if you are on Tradovate,
            Rithmic and/or DX. <strong className="font-semibold text-foreground">Save 30%</strong> with my code{" "}
            <strong className="font-semibold text-foreground">ARMYNAVY</strong>.
          </p>
        </div>
      </div>
    </>
  )
}
