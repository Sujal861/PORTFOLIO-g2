import { cn } from "@/lib/utils"

type SectionHeadingProps = {
  index: string
  label: string
  title: string
  description?: string
  invert?: boolean
  className?: string
}

export function SectionHeading({ index, label, title, description, invert = false, className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 lg:mb-16", invert && "text-background", className)}>
      <div
        className={cn(
          "flex items-center gap-4 border-t pt-5",
          invert ? "border-background/20" : "border-foreground/15",
        )}
      >
        <span
          className={cn(
            "font-mono text-[11px] uppercase tracking-[0.2em]",
            invert ? "text-accent" : "text-accent-strong",
          )}
        >
          {index}
        </span>
        <span className={cn("h-px flex-1", invert ? "bg-background/20" : "bg-foreground/15")} />
        <span
          className={cn(
            "font-mono text-[11px] uppercase tracking-[0.2em]",
            invert ? "text-background/70" : "text-muted-foreground",
          )}
        >
          {label}
        </span>
      </div>

      <div className="mt-7 flex flex-col gap-5 lg:mt-9 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <h2 className="max-w-4xl text-balance text-[clamp(2.4rem,6vw,5rem)] font-black uppercase leading-[0.9] tracking-[-0.035em]">
          {title}
        </h2>
        {description ? (
          <p
            className={cn(
              "max-w-sm text-pretty text-base leading-relaxed",
              invert ? "text-background/75" : "text-muted-foreground",
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
    </div>
  )
}
