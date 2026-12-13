import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight, Scale } from "lucide-react"
import { RankingsBoard } from "@/components/props/rankings-board"
import { PageHeader } from "@/components/site/page-header"
import { Button } from "@/components/ui/button"
import { LINKS } from "@/lib/site"

export const metadata: Metadata = {
  title: "Color-Coded Props Table | Futures Prop Firm Rankings & Color-Coded Comparison",
  description:
    "Explore Kelly Ann's color-coded prop firm rankings. Compare firms by payout speed, trading restrictions, account costs and trader complaints.",
  alternates: { canonical: "/color-coded-props-table" },
}

export default function RankingsPage() {
  return (
    <>
      <PageHeader
        title="Color Coded All Props Ranking Table"
        current="Color-Coded Props Table"
        crumbs={[{ label: "Resources and Tools", href: "/resources-and-tools" }]}
        lead={
          <>
            Our view of all props in one glance. To see how traders rank these prop firms visit{" "}
            <a className="link" href={LINKS.rankProps} target="_blank" rel="noopener noreferrer">RankProps.com</a>.
          </>
        }
      >
        <Button asChild size="lg"><Link href="/compare"><Scale /> Compare Firms</Link></Button>
        <Button asChild size="lg" variant="outline">
          <a href={LINKS.rankingsDoc} target="_blank" rel="noopener noreferrer">View source document <ArrowUpRight /></a>
        </Button>
      </PageHeader>
      <div className="shell py-12 sm:py-16">
        <RankingsBoard />
        <div className="mt-10 max-w-4xl space-y-3 leading-relaxed text-muted-foreground">
          <p className="font-semibold text-foreground">Please manage your risk and exposure at all prop firms!</p>
          <p>
            Trading is a risk and you can lose some or all of your investment. There is no guarantee any prop firm will
            honor payouts or rules of accounts when purchased. Changes can happen at any time and be retroactively applied.
          </p>
          <p>
            This table contains some affiliate links. If you use the codes listed the affiliate will receive a small
            percentage of the purchase price. Thank you for your support! This list represents my personal opinion based
            on trader feedback and personal experience.
          </p>
        </div>
      </div>
    </>
  )
}
