import { ArrowUpRight } from "lucide-react"
import { profile } from "@/lib/portfolio-data"

const linkClass =
  "transition-colors hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto w-full max-w-shell px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="flex flex-col gap-5 border-t border-background/20 py-8 font-mono text-[11px] uppercase tracking-[0.16em] text-background/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Sujal Gupta B — Robotics &amp; AI Engineer</p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
              GitHub
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`} className={linkClass}>
              Email
            </a>
            <a href="#top" className="inline-flex items-center gap-1.5 text-accent transition-colors hover:text-accent/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
              Back to top <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
