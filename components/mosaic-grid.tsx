"use client"

import { useCallback, useEffect, useState } from "react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

export interface MosaicImage {
  src: string
  alt: string
  caption?: string
}

/**
 * Loose image grid. Clicking an image opens it full-screen (Esc to close, ← → to move).
 *
 * order="columns" (default) – masonry: natural proportions, fills each column top to bottom.
 *                             Best for mixed shapes where reading order doesn't matter.
 * order="rows"              – regular grid that reads left to right, row by row.
 *                             Best for sequences (book pages, screens).
 * aspect                    – optional fixed cell shape, e.g. "2/1"; images are fitted inside it.
 */
export default function MosaicGrid({
  images,
  columns = 2,
  heading,
  order = "columns",
  aspect,
}: {
  images: MosaicImage[]
  columns?: 1 | 2 | 3
  heading?: string
  order?: "columns" | "rows"
  aspect?: string
}) {
  const [open, setOpen] = useState<number | null>(null)
  const count = images.length

  const close = useCallback(() => setOpen(null), [])
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + count) % count)), [count])

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close()
      if (e.key === "ArrowRight") step(1)
      if (e.key === "ArrowLeft") step(-1)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKey)
    }
  }, [open, close, step])

  const colClass =
    order === "rows"
      ? { 1: "grid grid-cols-1", 2: "grid grid-cols-1 sm:grid-cols-2", 3: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" }[columns] +
        " items-start"
      : { 1: "columns-1", 2: "columns-1 sm:columns-2", 3: "columns-1 sm:columns-2 lg:columns-3" }[columns]

  return (
    <>
      {heading && <h2 className="font-martian text-xl md:text-2xl font-bold text-black mb-5">{heading}</h2>}

      <div className={`${colClass} gap-6 md:gap-8`}>
        {images.map((img, i) => (
          <figure key={img.src} className={order === "rows" ? "" : "break-inside-avoid mb-6 md:mb-8"}>
            <button
              onClick={() => setOpen(i)}
              className={`block w-full overflow-hidden cursor-zoom-in group ${aspect ? "" : "bg-neutral-100"}`}
              style={aspect ? { aspectRatio: aspect } : undefined}
              aria-label={`Open ${img.alt} full screen`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className={`w-full transition-transform duration-500 group-hover:scale-[1.02] ${
                  aspect ? "h-full object-contain" : "h-auto"
                }`}
              />
            </button>
            {img.caption && <figcaption className="font-ibm text-sm text-neutral-500 mt-3">{img.caption}</figcaption>}
          </figure>
        ))}
      </div>

      {open !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 md:p-10"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={images[open].alt}
        >
          <img
            src={images[open].src}
            alt={images[open].alt}
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            onClick={close}
            className="absolute top-4 right-4 text-white/80 hover:text-white p-2"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>

          {count > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  step(-1)
                }}
                className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-7 h-7" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  step(1)
                }}
                className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3"
                aria-label="Next image"
              >
                <ChevronRight className="w-7 h-7" />
              </button>
              <p className="absolute bottom-4 left-1/2 -translate-x-1/2 font-ibm text-sm text-white/70">
                {open + 1} / {count}
                {images[open].caption ? ` — ${images[open].caption}` : ""}
              </p>
            </>
          )}
        </div>
      )}
    </>
  )
}
