"use client"

import { useState } from "react"
import type { FormEvent } from "react"
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react"
import { profile } from "@/lib/portfolio-data"
import { action } from "./action"
import { Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"

const fieldLabel = "block font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
const fieldInput =
  "mt-2 block w-full border-0 border-b border-foreground/20 bg-transparent px-0 pb-2.5 pt-1 text-base text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-accent focus:outline-none focus:ring-0"

const contactRows = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "Phone", value: profile.phone, href: profile.phoneHref, icon: Phone },
  { label: "Location", value: profile.location, href: undefined, icon: MapPin },
]

export function Contact() {
  const [message, setMessage] = useState("")

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const form = event.currentTarget

    if (!form.reportValidity()) return

    const data = new FormData(form)
    const value = (key: string) => String(data.get(key) ?? "").trim()
    const fullName = `${value("firstName")} ${value("lastName")}`.trim()
    const subject = value("subject") || `Portfolio enquiry from ${fullName}`
    const body = `${value("message")}\n\n— ${fullName}\n${value("email")}`

    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setMessage(
      `Your email app should open with the message ready to send. If it doesn't, write to ${profile.email} directly.`,
    )
  }

  return (
    <section id="contact" className="bg-foreground py-20 text-background sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-shell px-5 sm:px-8 lg:px-10 xl:px-12">
        <SectionHeading
          invert
          index="07"
          label="Contact"
          title="Get in touch"
          description="Ready to team up? Let's connect!"
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <ul className="border-t border-background/20">
              {contactRows.map((row) => {
                const RowIcon = row.icon

                const content = (
                  <>
                    <span className="flex items-center gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-background/25 text-background transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
                        <RowIcon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-background/70">
                          {row.label}
                        </span>
                        <span className="mt-1 block text-lg font-medium tracking-[-0.01em]">{row.value}</span>
                      </span>
                    </span>

                    {row.href ? (
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-5 w-5 shrink-0 text-background/60 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      />
                    ) : null}
                  </>
                )

                return (
                  <li key={row.label} className="border-b border-background/20">
                    {row.href ? (
                      <a
                        href={row.href}
                        className="group flex items-center justify-between gap-6 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="group flex items-center justify-between gap-6 py-5">{content}</div>
                    )}
                  </li>
                )
              })}
            </ul>

            <div className="mt-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-background/70">Social links</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={action("outline-invert")}
                >
                  <Github className="h-4 w-4" aria-hidden="true" /> GitHub
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={action("outline-invert")}
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-4 text-sm text-background/75">Follow my tech adventures!</p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-md bg-background p-5 text-foreground sm:p-8">
              <div className="flex items-start justify-between gap-4 border-b border-foreground/10 pb-5">
                <div>
                  <h3 className="text-2xl font-bold tracking-[-0.02em]">Send a message</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {"I'll respond faster than a robot's reflexes!"}
                  </p>
                </div>
                <Send className="h-5 w-5 shrink-0 text-accent-strong" aria-hidden="true" />
              </div>

              <form onSubmit={handleSubmit} className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className={fieldLabel}>
                    First name
                  </label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    required
                    autoComplete="given-name"
                    placeholder="John"
                    className={fieldInput}
                  />
                </div>

                <div>
                  <label htmlFor="lastName" className={fieldLabel}>
                    Last name
                  </label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    required
                    autoComplete="family-name"
                    placeholder="Doe"
                    className={fieldInput}
                  />
                </div>

                <div>
                  <label htmlFor="email" className={fieldLabel}>
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="john@example.com"
                    className={fieldInput}
                  />
                </div>

                <div>
                  <label htmlFor="subject" className={fieldLabel}>
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="Project collaboration"
                    className={fieldInput}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="message" className={fieldLabel}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    placeholder="Tell me about your project idea…"
                    className={`${fieldInput} resize-none`}
                  />
                </div>

                <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
                  <button type="submit" className={action("accent", "h-12 shrink-0 px-6")}>
                    <Send className="h-4 w-4" aria-hidden="true" /> Send message
                  </button>
                  <p aria-live="polite" className="text-sm leading-relaxed text-muted-foreground">
                    {message}
                  </p>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
