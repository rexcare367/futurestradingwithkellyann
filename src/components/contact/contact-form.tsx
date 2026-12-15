"use client"

import { useState, type FormEvent } from "react"
import { MailCheck } from "lucide-react"
import { openEmail } from "@/lib/email"
import { SITE } from "@/lib/site"

const TOPICS = ["Trader support / payout dispute", "Sponsorship inquiry", "Prop firm partnership", "Other"]
const label = "grid gap-1.5 text-[15px] font-bold"

export function ContactForm() {
  const [drafted, setDrafted] = useState(false)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    openEmail(`${data.get("topic")} from ${data.get("name")}`, `${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`)
    setDrafted(true)
  }

  return (
    <div className="glass-deep beam enter mt-8 rounded-3xl border border-frost/45 p-6 shadow-[0_0_36px_-8px_rgba(111,233,255,.4)] sm:p-8" style={{ "--i": 1 } as React.CSSProperties}>
      <form onSubmit={submit} hidden={drafted} className="grid gap-5 [&[hidden]]:hidden">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className={label}>Name<input required name="name" autoComplete="name" className="field" placeholder="Your name" /></label>
          <label className={label}>Email<input required type="email" name="email" autoComplete="email" className="field" placeholder="you@email.com" /></label>
        </div>
        <label className={label}>
          Topic
          <select name="topic" className="field">{TOPICS.map((topic) => <option key={topic}>{topic}</option>)}</select>
        </label>
        <label className={label}>
          Message
          <textarea required name="message" rows={5} className="field py-3" placeholder="Tell me what’s going on…" />
        </label>
        <button type="submit" className="btn btn-red min-h-[52px] text-[16px]">Send Message</button>
      </form>
      <div role="status">
        {drafted && (
          <div className="enter py-12 text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-ice text-navy"><MailCheck className="size-7" /></span>
            <h2 className="display mt-4 text-2xl font-bold">One step left</h2>
            <p className="mx-auto mt-2 max-w-md">
              Your email app should be open with the message filled in. Press send there to finish. If nothing opened, write to{" "}
              <a href={`mailto:${SITE.email}`} className="font-bold break-words text-ice underline">{SITE.email}</a>.
            </p>
            <button type="button" onClick={() => setDrafted(false)} className="mt-6 min-h-[44px] font-bold text-ice underline">Back to the form</button>
          </div>
        )}
      </div>
    </div>
  )
}
