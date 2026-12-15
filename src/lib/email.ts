import { SITE } from "@/lib/site"

/**
 * There is no backend yet, so the forms open the visitor's email app with the
 * message filled in. To connect an email service, replace this with a request.
 */
export function openEmail(subject: string, body: string) {
  window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
