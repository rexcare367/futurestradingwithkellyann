import { ArrowUpRight } from "lucide-react"

/** The arrow after a nav label that leads to another website. */
export function ExternalMark() {
  return (
    <>
      <ArrowUpRight aria-hidden className="ml-0.5 inline-block size-[1em] shrink-0 align-[-0.1em] opacity-80" />
      <span className="sr-only"> (opens another website in a new tab)</span>
    </>
  )
}
