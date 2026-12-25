import Link from "next/link"
import { LINKS, OUT } from "@/lib/site"

export default function NotFound() {
  return (
    <section className="grid-bg relative overflow-clip">
      <div className="glow top-0 left-1/3 size-[520px] bg-[#1b5fd6]/40" />
      <div className="wrap relative py-28 text-center">
        <h1 className="display text-[36px] leading-[1.1] font-black sm:text-[52px]">This page isn’t <span className="grad-magic">here anymore</span></h1>
        <p className="mx-auto mt-4 max-w-lg text-[17px] font-medium">The address may be old or mistyped. These are the two places most people are looking for.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-aqua min-h-[50px] px-6">Go to Home</Link>
          <Link href={LINKS.compareFirms} {...OUT} className="btn min-h-[50px] border border-frost/60 bg-white/5 px-6">Compare All Prop Rules</Link>
        </div>
      </div>
    </section>
  )
}
