import Link from "next/link"
import { Backdrop } from "@/components/effects/backdrop"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="relative isolate">
      <Backdrop market />
      <div className="shell py-24 sm:py-36">
      <h1 className="max-w-2xl text-4xl font-bold sm:text-6xl">This page isn&apos;t here</h1>
      <p className="mt-4 max-w-xl text-lg text-muted-foreground">The link may be old, or the page may have moved.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild size="lg"><Link href="/#prop-table">Search the prop table</Link></Button>
        <Button asChild size="lg" variant="outline"><Link href="/">Go to the homepage</Link></Button>
      </div>
      </div>
    </div>
  )
}
