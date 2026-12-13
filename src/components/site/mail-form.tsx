"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Mail } from "lucide-react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { SITE } from "@/lib/site"

/**
 * There is no backend yet, so both forms open the visitor's email app with the
 * message filled in. To wire an API, replace `openDraft` with a request.
 */
function openDraft(subject: string, body: string) {
  window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

function Drafted() {
  return (
    <p role="status" className="rounded-lg bg-secondary p-4 text-sm leading-relaxed text-secondary-foreground">
      Your email app should now be open with the message filled in. Press send there to finish. If nothing opened, write to{" "}
      <a className="link" href={`mailto:${SITE.email}`}>{SITE.email}</a>.
    </p>
  )
}

const contactSchema = z.object({
  firstName: z.string().trim().min(1, "Enter your first name."),
  lastName: z.string().trim().min(1, "Enter your last name."),
  email: z.email("Enter an email address like name@example.com."),
  phone: z.string().trim().min(7, "Enter a phone number with at least 7 digits."),
  updates: z.boolean(),
  message: z.string().trim().min(1, "Write a message."),
})

export function ContactForm() {
  const [drafted, setDrafted] = useState(false)
  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: { firstName: "", lastName: "", email: "", phone: "", updates: false, message: "" },
  })

  const fields = [
    { name: "firstName", label: "First Name", type: "text", autoComplete: "given-name" },
    { name: "lastName", label: "Last Name", type: "text", autoComplete: "family-name" },
    { name: "email", label: "Email", type: "email", autoComplete: "email" },
    { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  ] as const

  return (
    <Form {...form}>
      <form
        noValidate
        className="space-y-6"
        onSubmit={form.handleSubmit((v) => {
          openDraft(
            `Website inquiry from ${v.firstName} ${v.lastName}`,
            `${v.message}\n\nName: ${v.firstName} ${v.lastName}\nEmail: ${v.email}\nPhone: ${v.phone}\nSend me updates: ${v.updates ? "Yes" : "No"}`,
          )
          setDrafted(true)
        })}
      >
        <div className="grid gap-6 sm:grid-cols-2">
          {fields.map(({ name, label, ...input }) => (
            <FormField
              key={name}
              control={form.control}
              name={name}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{label}</FormLabel>
                  <FormControl><Input {...input} {...field} className="h-11 bg-card" /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          ))}
        </div>
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Message</FormLabel>
              <FormControl><Textarea rows={7} {...field} className="bg-card" /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="updates"
          render={({ field }) => (
            <FormItem className="flex items-center gap-2.5">
              <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
              <FormLabel className="font-normal">Send Me Updates</FormLabel>
            </FormItem>
          )}
        />
        <Button type="submit" size="lg"><Mail /> Send Inquiry</Button>
        {drafted && <Drafted />}
      </form>
    </Form>
  )
}

const testimonialSchema = z.object({
  testimonial: z.string().trim().min(10, "Write at least a sentence."),
  name: z.string().trim().min(1, "Enter the name to publish."),
})

export function TestimonialForm() {
  const [drafted, setDrafted] = useState(false)
  const form = useForm<z.infer<typeof testimonialSchema>>({
    resolver: zodResolver(testimonialSchema),
    defaultValues: { testimonial: "", name: "" },
  })
  return (
    <Form {...form}>
      <form
        noValidate
        className="space-y-6"
        onSubmit={form.handleSubmit((v) => {
          openDraft(`Testimonial from ${v.name}`, `${v.testimonial}\n\n${v.name}`)
          setDrafted(true)
        })}
      >
        <FormField
          control={form.control}
          name="testimonial"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Testimonial</FormLabel>
              <FormControl><Textarea rows={8} {...field} className="bg-card" /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl><Input autoComplete="name" {...field} className="h-11 bg-card" /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" size="lg"><Mail /> Submit A Testimonial</Button>
        {drafted && <Drafted />}
      </form>
    </Form>
  )
}
