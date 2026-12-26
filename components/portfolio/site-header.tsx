"use client"

import { useEffect, useState } from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { motion, useScroll, useSpring } from "framer-motion"
import { useTheme } from "next-themes"
import { ArrowUpRight, Download, Github, Linkedin, Menu, Moon, Sun, X } from "lucide-react"
import { profile, sections } from "@/lib/portfolio-data"
import { cn } from "@/lib/utils"
import { action } from "./action"
import { useResume } from "./resume-context"

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState("")
  const [menuOpen, setMenuOpen] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()
  const { download, downloading, status } = useResume()

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      if (window.scrollY < 160) setActiveId("")
    }

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })

    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (current) setActiveId(current.target.id)
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.1, 0.25, 0.5, 1] },
    )

    sections.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  const resumeDisabled = downloading || status === "missing"

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div
        className={cn(
          "border-b transition-[background-color,border-color,backdrop-filter] duration-300",
          scrolled
            ? "border-foreground/10 bg-background/95 backdrop-blur-md"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 w-full max-w-shell items-center justify-between gap-4 px-5 sm:px-8 lg:h-[72px] lg:px-10 xl:px-12">
          <a
            href="#top"
            aria-label="Sujal Gupta B — back to top"
            className={cn("group inline-flex items-center gap-2.5 rounded-full", focusRing)}
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-accent transition-transform duration-300 group-hover:scale-125"
            />
            <span className="text-[15px] font-black uppercase leading-none tracking-[-0.02em] sm:text-base">
              Sujal Gupta <span className="text-accent-strong">B.</span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-x-4 lg:flex xl:gap-x-6">
            {sections.map(({ id, label }) => {
              const active = activeId === id
              const isContact = id === "contact"

              return (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-current={active ? "location" : undefined}
                  className={cn(
                    "relative py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors",
                    focusRing,
                    isContact
                      ? cn(
                          "rounded-full border px-3.5 py-1.5",
                          active
                            ? "border-foreground bg-foreground text-background"
                            : "border-foreground/25 text-foreground hover:bg-foreground hover:text-background",
                        )
                      : cn(
                          active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                          "after:absolute after:inset-x-0 after:-bottom-0.5 after:mx-auto after:h-[2px] after:origin-center after:bg-accent after:transition-transform after:duration-300",
                          active ? "after:scale-x-100" : "after:scale-x-0",
                        ),
                  )}
                >
                  {label}
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={download}
              disabled={resumeDisabled}
              aria-label="Download résumé"
              title="Download résumé"
              className={action("outline", "hidden h-9 w-9 px-0 lg:inline-flex xl:hidden")}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={download}
              disabled={resumeDisabled}
              className={action("outline", "hidden h-9 px-4 xl:inline-flex")}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {downloading ? "Preparing…" : "Résumé"}
            </button>

            <button
              type="button"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              aria-label="Toggle colour theme"
              title="Toggle colour theme"
              className={cn(
                "relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-foreground/20 text-foreground transition-colors hover:border-foreground/50",
                focusRing,
              )}
            >
              <Sun
                aria-hidden="true"
                className="h-4 w-4 rotate-0 scale-100 transition-transform duration-300 dark:-rotate-90 dark:scale-0"
              />
              <Moon
                aria-hidden="true"
                className="absolute h-4 w-4 rotate-90 scale-0 transition-transform duration-300 dark:rotate-0 dark:scale-100"
              />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className={cn(
                "inline-flex h-9 w-9 items-center justify-center rounded-full border border-foreground/20 text-foreground transition-colors hover:border-foreground/50 lg:hidden",
                focusRing,
              )}
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <motion.span
          aria-hidden="true"
          style={{ scaleX: progress }}
          className="block h-[2px] origin-left bg-accent"
        />
      </div>

      <DialogPrimitive.Root open={menuOpen} onOpenChange={setMenuOpen}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 lg:hidden" />
          <DialogPrimitive.Content
            id="mobile-menu"
            className="fixed inset-0 z-50 flex h-[100dvh] w-screen flex-col overflow-y-auto bg-background data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:slide-out-to-top-4 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-top-4 lg:hidden"
          >
            <DialogPrimitive.Title className="sr-only">Site navigation</DialogPrimitive.Title>
            <DialogPrimitive.Description className="sr-only">
              Jump to a section of Sujal Gupta&apos;s portfolio.
            </DialogPrimitive.Description>

            <div className="flex h-16 shrink-0 items-center justify-between border-b border-foreground/10 px-5">
              <span className="text-[15px] font-black uppercase tracking-[-0.02em]">
                Sujal Gupta <span className="text-accent-strong">B.</span>
              </span>
              <DialogPrimitive.Close asChild>
                <button
                  type="button"
                  aria-label="Close menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-foreground/20 text-foreground transition-colors hover:border-foreground/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </DialogPrimitive.Close>
            </div>

            <nav aria-label="Mobile" className="flex flex-1 flex-col px-5 pb-8 pt-4">
              <ol>
                {sections.map(({ id, label }, index) => (
                  <li key={id} className="border-b border-foreground/10">
                    <DialogPrimitive.Close asChild>
                      <a
                        href={`#${id}`}
                        className="group flex items-center justify-between gap-4 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <span className="flex items-baseline gap-3">
                          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-strong">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="text-2xl font-bold tracking-[-0.02em]">{label}</span>
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </a>
                    </DialogPrimitive.Close>
                  </li>
                ))}
              </ol>

              <div className="mt-auto flex flex-col gap-3 pt-8">
                <button
                  type="button"
                  onClick={download}
                  disabled={resumeDisabled}
                  className={action("accent", "w-full")}
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {downloading ? "Preparing…" : "Download résumé"}
                </button>
                <div className="flex gap-3">
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={action("outline", "flex-1")}
                  >
                    <Github className="h-4 w-4" aria-hidden="true" /> GitHub
                  </a>
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={action("outline", "flex-1")}
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
                  </a>
                </div>
              </div>
            </nav>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </header>
  )
}
