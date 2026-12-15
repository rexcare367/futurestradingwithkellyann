import Image from "next/image"
import { SESSION_PILL } from "@/components/live/schedule"
import { HOSTS } from "@/lib/hosts"
import { initials } from "@/lib/initials"

export function HostBios() {
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {HOSTS.map((host, i) => (
        <li key={host.name} className="reveal" style={{ "--i": i } as React.CSSProperties}>
          <article data-fx="glow" className="h-full rounded-xl border bg-panel p-5 transition-colors hover:border-sky/50">
            <div className="flex items-center gap-4">
              {host.avatar ? (
                <Image
                  src={host.avatar}
                  alt={host.name}
                  width={160}
                  height={160}
                  className="size-20 shrink-0 rounded-full bg-linear-to-br from-royal to-emerald object-cover object-top shadow-[0_0_18px_-4px_rgba(111,233,255,.6)] ring-2 ring-frost/70"
                />
              ) : (
                <span aria-hidden className="display grid size-20 shrink-0 place-items-center rounded-full border border-line bg-slate1 text-xl font-extrabold text-sky ring-2 ring-frost/30">
                  {initials(host.name)}
                </span>
              )}
              <div>
                <h2 className={host.short === "Kelly Ann" ? "script text-[28px] leading-tight" : "display text-lg leading-tight font-bold"}>{host.short}</h2>
                <p className="text-sm text-white/95">{host.role}</p>
              </div>
            </div>
            <p className={`mt-4 inline-block rounded-full border px-3 py-1 text-[13px] font-extrabold ${SESSION_PILL[host.session]}`}>
              {host.session} · {host.time}
            </p>
            <p className="mt-3 text-[15px] leading-relaxed">{host.bio}</p>
          </article>
        </li>
      ))}
    </ul>
  )
}
