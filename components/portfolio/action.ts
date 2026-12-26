import { cn } from "@/lib/utils"

export type ActionVariant = "accent" | "ink" | "outline" | "outline-invert"

const base =
  "inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 text-sm font-semibold tracking-[-0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50"

const variants: Record<ActionVariant, string> = {
  accent: "bg-accent text-accent-foreground hover:bg-accent/90",
  ink: "bg-foreground text-background hover:bg-foreground/90",
  outline:
    "border border-foreground/25 text-foreground hover:border-foreground hover:bg-foreground hover:text-background",
  "outline-invert":
    "border border-background/30 text-background hover:border-background hover:bg-background hover:text-foreground focus-visible:ring-offset-foreground",
}

export function action(variant: ActionVariant = "accent", className?: string) {
  return cn(base, variants[variant], className)
}
