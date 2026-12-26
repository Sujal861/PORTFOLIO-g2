import { tickerItems } from "@/lib/portfolio-data"

export function Ticker() {
  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-foreground/10 bg-foreground py-3.5 text-background">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className="flex items-center gap-8 pr-8 font-mono text-[11px] uppercase tracking-[0.2em]"
          >
            {tickerItems.map((item) => (
              <li key={item} className="flex items-center gap-8 whitespace-nowrap">
                <span>{item}</span>
                <span className="h-1.5 w-1.5 rotate-45 bg-accent" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
