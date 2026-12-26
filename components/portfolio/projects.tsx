"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowUpRight, ChevronLeft, ChevronRight, Film, Github, ZoomIn } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { profile, projects } from "@/lib/portfolio-data"
import type { Project } from "@/lib/portfolio-data"
import { cn } from "@/lib/utils"
import { Icon } from "./icon"
import { Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"

const numberedProjects = projects.map((project, index) => ({ project, number: index + 1 }))

const categories = ["All", ...Array.from(new Set(projects.map((project) => project.category)))]

const mediaButton =
  "inline-flex h-9 w-9 items-center justify-center rounded-full border border-foreground/15 bg-background/90 text-foreground backdrop-blur transition hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"

function ProjectImageGallery({ project }: { project: Project }) {
  const images = project.images ?? []
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const current = images[index]

  const go = (step: number) => setIndex((value) => (value + step + images.length) % images.length)

  return (
    <>
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-foreground/10 bg-surface-deep">
        <Image
          src={current.src}
          alt={current.alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        />

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Open ${project.title} image ${index + 1} of ${images.length}`}
          className="absolute inset-0 z-10 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
        >
          <span className="absolute left-1/2 top-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full bg-background/90 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
            <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" /> View image
          </span>
        </button>

        <span className="absolute right-3 top-3 z-20 rounded-full bg-background/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-foreground backdrop-blur">
          {index + 1} / {images.length}
        </span>

        {images.length > 1 ? (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className={cn(mediaButton, "absolute left-3 top-1/2 z-20 -translate-y-1/2 opacity-0 group-hover:opacity-100 focus-visible:opacity-100")}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className={cn(mediaButton, "absolute right-3 top-1/2 z-20 -translate-y-1/2 opacity-0 group-hover:opacity-100 focus-visible:opacity-100")}
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </>
        ) : null}
      </div>

      <div className="flex items-center justify-between gap-4 border-b border-foreground/10 bg-surface px-4 py-2.5">
        <p className="line-clamp-1 text-[13px] text-muted-foreground">{current.caption}</p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-accent-strong transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          Expand
        </button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="flex w-[94vw] max-w-4xl flex-col gap-0 overflow-hidden border-foreground/15 bg-surface p-0 sm:rounded-md">
          <div className="border-b border-foreground/10 p-5 pr-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-strong">
              Project — {project.category}
            </p>
            <DialogTitle className="mt-1 text-xl font-bold tracking-[-0.02em] sm:text-2xl">{project.title}</DialogTitle>
            <DialogDescription className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {current.caption}
            </DialogDescription>
          </div>

          <div className="relative bg-surface-deep">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="(max-width: 1024px) 94vw, 896px"
                className="object-contain"
              />
            </div>

            {images.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous image"
                  className={cn(mediaButton, "absolute left-3 top-1/2 -translate-y-1/2")}
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next image"
                  className={cn(mediaButton, "absolute right-3 top-1/2 -translate-y-1/2")}
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </>
            ) : null}
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-foreground/10 p-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </p>
            <div className="flex items-center gap-1.5">
              {images.map((image, imageIndex) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => setIndex(imageIndex)}
                  aria-label={`Show image ${imageIndex + 1}: ${image.caption}`}
                  aria-current={imageIndex === index ? "true" : undefined}
                  className={cn(
                    "h-1.5 w-7 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    imageIndex === index ? "bg-accent" : "bg-foreground/20 hover:bg-foreground/40",
                  )}
                />
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

function ProjectVideo({ project }: { project: Project }) {
  const video = project.videos?.[0]
  const [state, setState] = useState<"loading" | "ready" | "error">("loading")

  if (!video) return null

  const href = project.link ?? profile.links.projectsFallback

  return (
    <>
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-foreground/10 bg-foreground">
        <video
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-300",
            state === "ready" ? "opacity-100" : "opacity-0",
          )}
          src={video.src}
          aria-label={video.caption}
          muted
          loop
          playsInline
          autoPlay
          controls
          preload="metadata"
          onCanPlay={() => setState("ready")}
          onError={() => setState("error")}
        />

        {state !== "ready" ? (
          <div className="absolute inset-0 flex flex-col justify-between p-5 text-background">
            <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-background/70">
              <span className="inline-flex items-center gap-2">
                <Film className="h-3.5 w-3.5 text-accent" aria-hidden="true" /> Demo clip
              </span>
              <span>MP4</span>
            </div>

            <div>
              <p className="max-w-[28ch] text-balance text-lg font-semibold leading-snug sm:text-xl">
                {video.caption}
              </p>
              {state === "error" ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent transition-colors hover:text-accent/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Watch on LinkedIn <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-background/70">
                  Loading clip…
                </p>
              )}
            </div>
          </div>
        ) : null}
      </div>

      <div className="flex items-center justify-between gap-4 border-b border-foreground/10 bg-surface px-4 py-2.5">
        <p className="line-clamp-1 text-[13px] text-muted-foreground">{video.caption}</p>
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-accent-strong">Video</span>
      </div>
    </>
  )
}

function ProjectCard({ project, number }: { project: Project; number: number }) {
  const href = project.link ?? profile.links.projectsFallback

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-md border border-foreground/15 bg-surface transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-foreground/35">
      {project.videos?.length ? (
        <ProjectVideo project={project} />
      ) : project.images?.length ? (
        <ProjectImageGallery project={project} />
      ) : (
        <div className="flex items-center justify-between border-b border-foreground/10 bg-surface-deep px-5 py-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-foreground/15 bg-background text-foreground">
            <Icon name={project.icon} className="h-5 w-5" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Build — {String(number).padStart(2, "0")}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-strong">
            {project.category}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            P.{String(number).padStart(2, "0")}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-bold leading-tight tracking-[-0.02em] sm:text-[1.375rem]">
          {project.title}
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{project.description}</p>

        <ul aria-label="Tech stack" className="mb-6 mt-5 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-foreground/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-foreground/80"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-4 border-t border-foreground/10 pt-5">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            View project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Sujal Gupta on GitHub — ${project.title}`}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <Github className="h-4 w-4" aria-hidden="true" /> GitHub
          </a>
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  const [category, setCategory] = useState("All")
  const filtered = category === "All" ? projects : projects.filter((project) => project.category === category)

  return (
    <section id="projects" className="border-y border-foreground/10 bg-surface py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-shell px-5 sm:px-8 lg:px-10 xl:px-12">
        <SectionHeading
          index="04"
          label="Projects"
          title="Selected projects"
          description="Robotics, AI, IoT and web builds — from autonomous navigation stacks to e-commerce."
        />

        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
          >
            {categories.map((item) => {
              const active = category === item
              const count =
                item === "All" ? projects.length : projects.filter((project) => project.category === item).length

              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={active}
                  className={cn(
                    "inline-flex h-9 shrink-0 items-center gap-2 rounded-full border px-4 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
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
            {String(filtered.length).padStart(2, "0")} of {String(projects.length).padStart(2, "0")} projects
          </p>
        </div>

        <Reveal>
          <div className="columns-1 gap-5 md:columns-2">
            {numberedProjects
              .filter(({ project }) => category === "All" || project.category === category)
              .map(({ project, number }) => (
                <div key={project.title} className="mb-5 break-inside-avoid">
                  <ProjectCard project={project} number={number} />
                </div>
              ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
