"use client"

import { useState, type FormEvent } from "react"
import { openEmail } from "@/lib/email"
import { SITE } from "@/lib/site"

export function Newsletter() {
  const [drafted, setDrafted] = useState(false)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const email = String(new FormData(event.currentTarget).get("email"))
    openEmail("PropSaver newsletter signup", `Please add ${email} to the PropSaver newsletter.`)
    setDrafted(true)
  }

  return (
    <section aria-labelledby="newsletter" className="relative overflow-clip bg-[linear-gradient(115deg,#0b2f6b_0%,#1b4fae_45%,#3a24a0_100%)]">
      <div className="glow -top-24 right-10 size-[420px] bg-aqua/20" />
      <div className="wrap relative grid items-center gap-8 py-12 lg:grid-cols-[1.2fr_1fr]">
        <div className="reveal">
          <h2 id="newsletter" className="display text-[28px] leading-[1.08] font-black sm:text-[36px]">Get the PropSaver Newsletter</h2>
          <p className="mt-3 max-w-xl text-[17px] font-medium">
            The week’s best prop firm deals in one email, plus a monthly prop account giveaway for subscribers.
          </p>
        </div>
        <div>
          <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
            <input
              required
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@email.com"
              aria-label="Email address"
              className="min-h-[52px] flex-1 rounded-full border border-white/40 bg-white/15 px-5 text-[16px] placeholder:text-white/85 focus:border-aqua"
            />
            <button type="submit" className="btn btn-aqua min-h-[52px] px-7">Join Free</button>
          </form>
          <p role="status" className="mt-3 text-[15px] font-semibold text-ice empty:hidden">
            {drafted && `Almost there: press send in the email that just opened. If nothing opened, write to ${SITE.email}.`}
          </p>
        </div>
      </div>
    </section>
  )
}
