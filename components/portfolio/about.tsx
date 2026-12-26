"use client"

import { ArrowUpRight, Download } from "lucide-react"
import { facts, profile } from "@/lib/portfolio-data"
import { action } from "./action"
import { Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"
import { useResume } from "./resume-context"

export function About() {
  const { download, downloading, status, openPreview } = useResume()
  const resumeDisabled = status === "missing"

  return (
    <section id="about" className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-shell px-5 sm:px-8 lg:px-10 xl:px-12">
        <SectionHeading index="01" label="Profile" title="About the engineer" />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <p className="max-w-2xl text-pretty text-[clamp(1.35rem,2.3vw,2rem)] font-medium leading-[1.3] tracking-[-0.02em] text-foreground">
              {profile.about[0]}
            </p>
            <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              {profile.about[1]}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={download}
                disabled={downloading || resumeDisabled}
                className={action("accent")}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {downloading ? "Preparing résumé…" : "Download résumé"}
              </button>
              <button type="button" onClick={openPreview} disabled={resumeDisabled} className={action("outline")}>
                View résumé <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              {status === "missing" ? (
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-strong">
                  Résumé file unavailable right now
                </p>
              ) : null}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <dl className="rounded-md border border-foreground/15 bg-surface p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-foreground/10 pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Profile — 01
                </span>
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              </div>

              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-12 gap-4 border-b border-foreground/10 py-4 last:border-b-0 last:pb-0"
                >
                  <dt className="col-span-5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground sm:col-span-4">
                    {fact.label}
                  </dt>
                  <dd className="col-span-7 text-[15px] font-medium leading-snug sm:col-span-8">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
