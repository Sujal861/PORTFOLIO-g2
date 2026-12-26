import { GraduationCap } from "lucide-react"
import { education } from "@/lib/portfolio-data"
import { Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"

export function Education() {
  const [gpa, scale] = education.gpa.split("/")

  return (
    <section id="education" className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-shell px-5 sm:px-8 lg:px-10 xl:px-12">
        <SectionHeading
          index="03"
          label="Education"
          title="Education"
          description="Robotics and AI fundamentals, applied through coursework, clubs, and hackathons."
        />

        <div className="grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <article className="flex h-full flex-col rounded-md border border-foreground/15 bg-surface p-6 sm:p-10">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/15 bg-background text-foreground">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </span>
                Degree — B.E.
              </div>

              <h3 className="mt-6 text-balance text-3xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem]">
                {education.degree}
              </h3>
              <p className="mt-4 text-lg font-semibold">{education.university}</p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {education.duration}
              </p>

              <div className="mt-8 border-t border-foreground/10 pt-6">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-strong">Highlights</h4>
                <ul className="mt-4 space-y-3">
                  {education.highlights.map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-foreground/80">
                      <span aria-hidden="true" className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <aside className="flex h-full flex-col justify-between rounded-md bg-foreground p-6 text-background sm:p-10">
              <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-background/70">
                <span>Academic record</span>
                <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-accent" />
              </div>

              <div className="py-10">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-background/70">Cumulative GPA</p>
                <p className="mt-3 flex items-baseline gap-2">
                  <span className="text-[clamp(4rem,9vw,7rem)] font-black leading-none tracking-[-0.05em]">{gpa}</span>
                  <span className="text-2xl font-semibold text-background/70">/ {scale}</span>
                </p>
              </div>

              <p className="border-t border-background/20 pt-5 text-sm leading-relaxed text-background/75">
                Bachelor of Engineering in Robotics &amp; AI — Bangalore Technological Institute, {education.duration}.
              </p>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
