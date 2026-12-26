"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import type { ReactNode } from "react"
import { Download, ExternalLink } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { resumePath } from "@/lib/portfolio-data"
import { action } from "./action"

type ResumeStatus = "checking" | "ready" | "missing"

type ResumeContextValue = {
  status: ResumeStatus
  downloading: boolean
  download: () => void
  openPreview: () => void
}

const ResumeContext = createContext<ResumeContextValue | null>(null)

export function useResume() {
  const value = useContext(ResumeContext)

  if (!value) throw new Error("useResume must be used inside <ResumeProvider>")

  return value
}

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<ResumeStatus>("checking")
  const [previewOpen, setPreviewOpen] = useState(false)
  const [downloading, setDownloading] = useState(false)

  useEffect(() => {
    let active = true

    fetch(resumePath, { method: "HEAD", cache: "no-store" })
      .then((response) => {
        if (active) setStatus(response.ok ? "ready" : "missing")
      })
      .catch(() => {
        if (active) setStatus("missing")
      })

    return () => {
      active = false
    }
  }, [])

  const download = useCallback(() => {
    if (status === "missing") return

    setDownloading(true)

    const link = document.createElement("a")
    link.href = resumePath
    link.download = "Sujal_Gupta_Resume.pdf"
    link.style.display = "none"
    document.body.appendChild(link)
    link.click()
    link.remove()

    window.setTimeout(() => setDownloading(false), 900)
  }, [status])

  const openPreview = useCallback(() => {
    if (status === "missing") return

    setPreviewOpen(true)
  }, [status])

  const value = useMemo(
    () => ({ status, downloading, download, openPreview }),
    [status, downloading, download, openPreview],
  )

  return (
    <ResumeContext.Provider value={value}>
      {children}

      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="flex max-h-[92dvh] w-[94vw] max-w-4xl flex-col gap-0 overflow-hidden border-foreground/15 bg-surface p-0 sm:rounded-md">
          <div className="border-b border-foreground/10 p-5 pr-12 sm:p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-strong">Document — PDF</p>
            <DialogTitle className="mt-1 text-xl font-bold tracking-[-0.02em] sm:text-2xl">
              Sujal Gupta — Résumé
            </DialogTitle>
            <DialogDescription className="sr-only">
              Preview of Sujal Gupta&apos;s résumé. Download the PDF or open it in a new tab for a closer look.
            </DialogDescription>
          </div>

          <div className="min-h-0 flex-1 bg-surface-deep">
            <iframe
              src={`${resumePath}#view=FitH`}
              title="Sujal Gupta — Résumé preview"
              className="h-[58dvh] w-full sm:h-[62dvh]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-foreground/10 p-4 sm:justify-end sm:p-5">
            <a
              href={resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className={action("outline", "h-10 px-4")}
            >
              Open in new tab <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={download}
              disabled={downloading}
              className={action("accent", "h-10 px-4")}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {downloading ? "Downloading…" : "Download PDF"}
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </ResumeContext.Provider>
  )
}
