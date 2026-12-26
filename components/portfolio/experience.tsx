import { experiences } from "@/lib/portfolio-data"
import { Icon } from "./icon"
import { Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"

export function Experience() {
  return (
    <section id="experience" className="border-y border-foreground/10 bg-surface py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-shell px-5 sm:px-8 lg:px-10 xl:px-12">
        <SectionHeading
          index="02"
          label="Experience"
          title="Experience"
          description="Internships and leadership roles across robotics, AI, full-stack development, and student communities."
        />

        <ol className="border-t border-foreground/15">
          {experiences.map((experience, index) => (
            <Reveal as="li" key={`${experience.title}-${experience.company}`} delay={index * 0.05}>
              <article className="group grid gap-5 border-b border-foreground/15 py-8 lg:grid-cols-12 lg:gap-8 lg:py-10">
                <div className="flex items-start justify-between gap-4 lg:col-span-3 lg:flex-col lg:justify-start lg:gap-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/15 bg-background text-foreground transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
                      <Icon name={experience.icon} className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-strong">
                      E{String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="text-right lg:text-left">
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-foreground">
                      {experience.duration}
                    </p>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                      {experience.location}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-9 lg:grid lg:grid-cols-12 lg:gap-8">
                  <div className="lg:col-span-5">
                    <h3 className="text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl">
                      {experience.title}
                    </h3>
                    <p className="mt-2 text-base font-semibold text-accent-strong">{experience.company}</p>
                  </div>

                  <ul className="mt-5 space-y-3 lg:col-span-7 lg:mt-0">
                    {experience.description.map((item) => (
                      <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-foreground/80">
                        <span aria-hidden="true" className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 bg-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
