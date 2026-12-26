"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowUpRight, Building, Calendar, ZoomIn } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { certificationCategories, certifications } from "@/lib/portfolio-data"
import type { Certification } from "@/lib/portfolio-data"
import { cn } from "@/lib/utils"
import { action } from "./action"
import { EASE, Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"

export function Certifications() {
  const [category, setCategory] = useState("All")
  const [activeCert, setActiveCert] = useState<Certification | null>(null)
  const reduceMotion = useReducedMotion()

  const filtered =
    category === "All" ? certifications : certifications.filter((cert) => cert.category === category)

  return (
    <section id="certifications" className="border-y border-foreground/10 bg-surface py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-shell px-5 sm:px-8 lg:px-10 xl:px-12">
        <SectionHeading
          index="06"
          label="Certifications"
          title="Certifications"
          description={`${certifications.length} credentials across robotics, AI, engineering, and professional development.`}
        />

        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter certifications by category"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
          >
            {certificationCategories.map((item) => {
              const active = category === item
              const count =
                item === "All"
                  ? certifications.length
                  : certifications.filter((cert) => cert.category === item).length

              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={active}
                  className={cn(
                    "inline-flex h-9 shrink-0 items-center gap-2 rounded-full border px-4 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-foreground/20 text-muted-foreground hover:border-foreground/50 hover:text-foreground",
                  )}
                >
                  {item}
                  <span className={cn("text-[10px]", active ? "text-background/70" : "text-muted-foreground/80")}>
                    {String(count).padStart(2, "0")}
                  </span>
                </button>
              )
            })}
          </div>

          <p
            aria-live="polite"
            className="shrink-0 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground"
          >
            {String(filtered.length).padStart(2, "0")} of {String(certifications.length).padStart(2, "0")} shown
          </p>
        </div>

        <Reveal>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((cert, index) => (
              <motion.article
                key={`${category}-${cert.name}`}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(index, 6) * 0.04, ease: EASE }}
                className="group flex h-full flex-col overflow-hidden rounded-md border border-foreground/15 bg-surface transition-colors hover:border-foreground/35"
              >
                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  aria-label={`View ${cert.name} certificate from ${cert.organization}`}
                  className="relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden border-b border-foreground/10 bg-surface-deep text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
                >
                  <Image
                    src={cert.image}
                    alt={`${cert.name} certificate`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-background/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-foreground backdrop-blur">
                    {cert.level}
                  </span>
                  <span className="absolute inset-0 flex items-center justify-center bg-foreground/0 transition-colors duration-300 group-hover:bg-foreground/20">
                    <span className="inline-flex items-center gap-2 rounded-full bg-background px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
                      <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" /> View certificate
                    </span>
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Building className="h-3.5 w-3.5" aria-hidden="true" />
                      {cert.organization}
                    </span>
                    <span aria-hidden="true" className="h-1 w-1 rounded-full bg-foreground/30" />
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="mt-3 text-[1.05rem] font-bold leading-snug tracking-[-0.01em]">{cert.name}</h3>
                  <p className="mb-5 mt-2.5 text-sm leading-relaxed text-muted-foreground">{cert.description}</p>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-foreground/10 pt-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-strong">
                      {cert.category}
                    </span>
                    {cert.link ? (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-foreground transition-colors hover:text-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                      >
                        Verify <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                        Certified
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </Reveal>
      </div>

      <Dialog
        open={activeCert !== null}
        onOpenChange={(open) => {
          if (!open) setActiveCert(null)
        }}
      >
        <DialogContent className="flex max-h-[92dvh] w-[94vw] max-w-4xl flex-col gap-0 overflow-y-auto border-foreground/15 bg-surface p-0 sm:rounded-md">
          {activeCert ? (
            <>
              <div className="border-b border-foreground/10 p-5 pr-12 sm:p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-strong">
                  {activeCert.category} — {activeCert.level}
                </p>
                <DialogTitle className="mt-2 text-balance text-xl font-bold leading-tight tracking-[-0.02em] sm:text-2xl">
                  {activeCert.name}
                </DialogTitle>
                <DialogDescription className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                  {activeCert.organization} · {activeCert.date}
                </DialogDescription>
              </div>

              <div className="bg-surface-deep p-4 sm:p-6">
                <div className="relative h-[42dvh] w-full sm:h-[52dvh]">
                  <Image
                    src={activeCert.image}
                    alt={`${activeCert.name} certificate`}
                    fill
                    sizes="(max-width: 1024px) 94vw, 896px"
                    className="object-contain"
                    priority
                  />
                </div>
              </div>

              <div className="flex flex-col gap-4 border-t border-foreground/10 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {activeCert.description}
                </p>
                {activeCert.link ? (
                  <a
                    href={activeCert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={action("outline", "h-10 shrink-0 px-4")}
                  >
                    Verify credential <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  )
}
