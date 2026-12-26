"use client"

import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowDown, ArrowRight, Download, Github, Linkedin } from "lucide-react"
import { profile } from "@/lib/portfolio-data"
import { cn } from "@/lib/utils"
import { action } from "./action"
import { useResume } from "./resume-context"
import { EASE } from "./reveal"

const socialButton =
  "inline-flex h-11 w-11 items-center justify-center rounded-full border border-foreground/20 text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"

export function Hero() {
  const reduceMotion = useReducedMotion()
  const { download, downloading, status } = useResume()

  const rise = (delay: number) =>
    reduceMotion
      ? { initial: false as const }
      : { initial: { y: "108%" }, animate: { y: "0%" }, transition: { duration: 1.05, delay, ease: EASE } }

  const fade = (delay: number) =>
    reduceMotion
      ? { initial: false as const }
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: EASE },
        }

  return (
    <section id="top" className="relative overflow-hidden pt-24 sm:pt-28 lg:pt-32">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto w-full max-w-shell px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="flex items-center justify-between gap-4 border-b border-foreground/15 pb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          <span>Portfolio — 2026</span>
          <span className="hidden sm:inline">Robotics &amp; AI Engineering</span>
          <span>Bangalore, Karnataka</span>
        </div>

        <div className="grid items-center gap-12 pb-14 pt-10 lg:grid-cols-12 lg:gap-8 lg:pb-16 lg:pt-12">
          <div className="lg:col-span-7">
            <motion.p
              {...fade(0.05)}
              className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-accent-strong"
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              {profile.role}
            </motion.p>

            <h1
              aria-label={profile.name}
              className="mt-5 text-[clamp(4rem,9.4vw,8.5rem)] font-black uppercase leading-[0.84] tracking-[-0.045em] text-foreground"
            >
              <span aria-hidden="true" className="block overflow-hidden pb-[0.05em]">
                <motion.span className="block" {...rise(0.1)}>
                  Sujal
                </motion.span>
              </span>
              <span aria-hidden="true" className="block overflow-hidden pb-[0.05em]">
                <motion.span className="block whitespace-nowrap" {...rise(0.2)}>
                  <span className="text-outline">Gupta</span> <span className="text-accent">B.</span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              {...fade(0.45)}
              className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-foreground/80 sm:text-lg"
            >
              {profile.tagline}
            </motion.p>

            <motion.div {...fade(0.58)} className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className={action("accent")}>
                Explore projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={download}
                disabled={downloading || status === "missing"}
                className={action("outline")}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {downloading ? "Preparing…" : "Download résumé"}
              </button>
              <span aria-hidden="true" className="mx-1 hidden h-6 w-px bg-foreground/15 sm:block" />
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sujal Gupta on GitHub"
                className={socialButton}
              >
                <Github className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sujal Gupta on LinkedIn"
                className={socialButton}
              >
                <Linkedin className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 32 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: EASE }}
            className="lg:col-span-5"
          >
            <figure className="relative mx-auto w-full max-w-[430px] lg:ml-auto lg:mr-0">
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 hidden h-full w-full rounded-md border border-foreground/20 sm:block"
              />

              <div className="group relative overflow-hidden rounded-md border border-foreground/15 bg-surface-deep">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src="/images/sujal-profile.jpg"
                    alt="Sujal Gupta, Robotics and AI engineer, wearing glasses and a DevFest lanyard in Bangalore"
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 430px"
                    className="object-cover object-[50%_14%] grayscale contrast-[1.06] transition-[filter,transform] duration-700 ease-out group-hover:scale-[1.02] group-hover:grayscale-0"
                  />
                </div>

                <figcaption className="flex items-center justify-between gap-3 border-t border-foreground/15 bg-surface px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  <span>Fig. 01 — Sujal Gupta B</span>
                  <span className="text-accent-strong">B.E. Robotics &amp; AI</span>
                </figcaption>
              </div>

              <div className="absolute -left-4 bottom-14 hidden rounded-md border border-foreground/15 bg-background px-4 py-3 shadow-[0_14px_34px_rgb(var(--foreground)/0.1)] sm:block lg:-left-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-strong">Now</p>
                <p className="mt-1 text-sm font-semibold leading-tight">Student Intern — KodNest</p>
              </div>
            </figure>
          </motion.div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-foreground/15 py-5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          <a
            href="#about"
            className="inline-flex min-h-[44px] items-center gap-2 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Scroll to explore
            <ArrowDown aria-hidden="true" className="h-3.5 w-3.5 animate-bounce" />
          </a>
          <div className="hidden items-center gap-6 sm:flex">
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-foreground">
              GitHub
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-foreground">
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className={cn("normal-case tracking-[0.04em] transition-colors hover:text-foreground")}
            >
              {profile.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
