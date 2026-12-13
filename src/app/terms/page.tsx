import type { Metadata } from "next"
import { PageHeader } from "@/components/site/page-header"
import terms from "@/data/terms.json"

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Review the terms and conditions governing the use of Futures Trading with Kelly Ann, its website content, resources and third-party links.",
  alternates: { canonical: "/terms" },
}

const slug = (title: string) => "section-" + title.match(/^\d+/)?.[0]

/** Paragraphs use [label](href) for their few links. */
function Paragraph({ text }: { text: string }) {
  const parts = text.split(/\[([^\]]+)\]\(([^)]+)\)/g)
  return (
    <p>
      {parts.map((part, i) =>
        i % 3 === 0 ? part : i % 3 === 1 ? <a key={i} className="link" href={parts[i + 1]}>{part}</a> : null,
      )}
    </p>
  )
}

export default function TermsPage() {
  return (
    <>
      <PageHeader title="Terms & Conditions" lead={`Effective date: ${terms.effective}`} />
      <div className="shell grid gap-10 py-12 sm:py-16 lg:grid-cols-[18rem_1fr] lg:gap-16">
        <nav aria-label="Sections" className="hidden lg:block">
          <ol className="sticky top-24 space-y-0.5 border-l text-sm">
            {terms.sections.map((section) => (
              <li key={section.title}>
                <a href={`#${slug(section.title)}`} className="-ml-px block border-l border-transparent py-1.5 pl-4 text-muted-foreground transition-colors hover:border-primary hover:text-foreground">
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="max-w-3xl leading-relaxed text-pretty">
          {terms.intro.map((text) => <Paragraph key={text} text={text} />)}
          {terms.sections.map((section) => (
            <section key={section.title} id={slug(section.title)} className="mt-10 scroll-mt-24">
              <h2 className="text-2xl font-bold">{section.title}</h2>
              <div className="mt-3 space-y-4 text-muted-foreground">
                {section.paragraphs.map((text) => <Paragraph key={text} text={text} />)}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
