import type { Metadata } from "next"
import Link from "next/link"
import { PageHeader } from "@/components/site/page-header"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Blog | Futures Trading Blog | Kelly Ann",
  description: "Read articles from Futures Trading with Kelly Ann about futures trading, prop firms and resources for traders.",
  alternates: { canonical: "/blog" },
}

export default function BlogPage() {
  return (
    <>
      <PageHeader title="Blog" lead="Articles about futures trading, prop firms and resources for traders." />
      <div className="shell py-12 sm:py-16">
        <h2 className="text-3xl font-bold">Latest Posts</h2>
        <div className="mt-6 rounded-xl border border-dashed p-10 sm:p-14">
          <p className="text-lg font-semibold">No posts yet</p>
          <p className="mt-2 max-w-lg text-muted-foreground">In the meantime, catch up on Kelly Ann&apos;s videos.</p>
          <Button asChild className="mt-5"><Link href="/videos">Watch the latest videos</Link></Button>
        </div>
      </div>
    </>
  )
}
