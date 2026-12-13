import type { Metadata } from "next"
import { CompareView } from "@/components/props/compare-view"
import { PageHeader } from "@/components/site/page-header"

export const metadata: Metadata = {
  title: "Compare Firms",
  description: "Put up to four prop firm accounts side by side: total cost, drawdown, consistency, payouts and allowed strategies.",
  alternates: { canonical: "/compare" },
}

export default function ComparePage() {
  return (
    <>
      <PageHeader title="Compare Firms" lead="Put up to four accounts side by side and see exactly where the rules differ." />
      <div className="shell py-12 sm:py-16"><CompareView /></div>
    </>
  )
}
