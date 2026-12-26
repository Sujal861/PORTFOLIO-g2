"use client"

import { motion, useReducedMotion } from "framer-motion"
import { bonusSkills, skills } from "@/lib/portfolio-data"
import { Icon } from "./icon"
import { EASE, Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"

function skillLevel(level: number) {
  if (level >= 90) return "Master"
  if (level >= 80) return "Expert"
  if (level >= 70) return "Skilled"

  return "Learning"
}

export function Skills() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="skills" className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-shell px-5 sm:px-8 lg:px-10 xl:px-12">
        <SectionHeading
          index="05"
          label="Capabilities"
          title="Skills"
          description="A working toolkit across software, hardware, and mechanical design — with self-assessed proficiency."
        />

        <Reveal>
          <ul className="grid border-b border-foreground/15 sm:grid-cols-2 sm:gap-x-12 lg:gap-x-20">
            {skills.map((skill) => (
              <li key={skill.name} className="border-t border-foreground/15 py-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-foreground/15 bg-surface text-foreground">
                      <Icon name={skill.icon} className="h-4 w-4" />
                    </span>
                    <h3 className="text-lg font-semibold tracking-[-0.01em] sm:text-xl">{skill.name}</h3>
                  </div>

                  <div className="flex shrink-0 items-baseline gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      {skillLevel(skill.level)}
                    </span>
                    <span className="font-mono text-sm font-medium tabular-nums sm:text-base">{skill.level}%</span>
                  </div>
                </div>

                <div
                  role="progressbar"
                  aria-label={`${skill.name} proficiency`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={skill.level}
                  className="mt-4 h-[3px] w-full overflow-hidden rounded-full bg-foreground/10"
                >
                  <motion.div
                    className="h-full rounded-full bg-accent"
                    initial={reduceMotion ? false : { width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true, margin: "0px 0px -60px 0px" }}
                    transition={{ duration: 1.1, delay: 0.1, ease: EASE }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-16 sm:mt-20">
          <div className="flex flex-col gap-3 border-t border-foreground/15 pt-8 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-strong">Bonus skills</p>
              <h3 className="mt-2 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">Also in the toolkit</h3>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Beyond the core stack: tools and disciplines used across projects and coursework.
            </p>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2.5">
            {bonusSkills.map((skill) => (
              <li
                key={skill.name}
                className="inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-surface px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-foreground/40"
              >
                <Icon name={skill.icon} className="h-4 w-4 text-accent-strong" />
                {skill.name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
