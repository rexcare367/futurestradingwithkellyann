import type { Metadata } from "next"
import { PropTable } from "@/components/props/prop-table"
import { SectionTitle } from "@/components/ui/section-title"
import { ACCOUNTS } from "@/lib/accounts"

export const metadata: Metadata = {
  title: "Prop Firm Rules Comparison",
  description:
    "Search and filter futures prop firm accounts side by side: drawdown type, platforms, daily loss limits, consistency rules, news trading, prices and promo codes.",
}

export default function PropRulesPage() {
  return (
    <section className="py-12">
      <div className="wrap">
        <SectionTitle as="h1" sub="Search and filter every partner account side by side. Click a column to sort.">
          Prop Firm Rules Comparison
        </SectionTitle>
      </div>
      <PropTable accounts={ACCOUNTS} />
    </section>
  )
}
