"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

export interface FlowStep {
  src: string
  alt: string
  title: string
  caption?: string
}

/**
 * Shows a sequence of screens one at a time, with numbered step tabs,
 * a caption per step, prev/next buttons, and arrow-key support.
 * All screens are stacked in the same grid cell so the frame never jumps in height.
 */
export default function FlowViewer({
  steps,
  heading,
  phone = false,
}: {
  steps: FlowStep[]
  heading?: string
  /** Phone screenshots: shown at phone size, centred on a soft panel. */
  phone?: boolean
}) {
  const [active, setActive] = useState(0)
  const tabsRef = useRef<HTMLDivElement>(null)
  const hasInteracted = useRef(false)
  const count = steps.length

  const go = (index: number) => {
    hasInteracted.current = true
    setActive((index + count) % count)
  }

  // Keep the active tab visible in the scrollable tab row (only after the user interacts,
  // so the page doesn't scroll on load).
  useEffect(() => {
    if (!hasInteracted.current) return
    const row = tabsRef.current
    const tab = row?.querySelector<HTMLElement>(`[data-step="${active}"]`)
    if (row && tab) {
      row.scrollTo({ left: tab.offsetLeft - row.clientWidth / 2 + tab.clientWidth / 2, behavior: "smooth" })
    }
  }, [active])

  const step = steps[active]

  return (
    <div
      // phone screens: heading, steps and phone form one centred block, so the heading lines up with the steps
      className={phone ? "lg:w-fit lg:mx-auto" : undefined}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(active + 1)
        if (e.key === "ArrowLeft") go(active - 1)
      }}
    >
      {heading && <h2 className="font-martian text-xl md:text-2xl font-bold text-black mb-5">{heading}</h2>}

      {/* Step tabs */}
      <div
        ref={tabsRef}
        className="lg:hidden flex gap-6 overflow-x-auto mb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Steps"
      >
        {steps.map((s, i) => (
          <button
            key={s.src}
            data-step={i}
            onClick={() => go(i)}
            aria-current={i === active ? "step" : undefined}
            className={`shrink-0 pb-3 -mb-px border-b-2 font-ibm text-sm whitespace-nowrap transition-colors ${
              i === active ? "border-black text-black" : "border-transparent text-neutral-400 hover:text-neutral-700"
            }`}
          >
            <span className="font-martian text-xs mr-2">{String(i + 1).padStart(2, "0")}</span>
            {s.title}
          </button>
        ))}
      </div>

      <div
        className={`lg:grid lg:gap-10 lg:items-start ${
          // phone screens: steps and phone sit side by side as one centred unit
          phone ? "lg:grid-cols-[18rem_auto] lg:justify-center lg:gap-14" : "lg:grid-cols-[17rem_1fr]"
        }`}
      >
        {/* Desktop: vertical step list */}
        <ol className="hidden lg:flex flex-col border-l border-neutral-200">
          {steps.map((s, i) => (
            <li key={s.src}>
              <button
                onClick={() => go(i)}
                aria-current={i === active ? "step" : undefined}
                className={`w-full text-left pl-5 pr-2 py-2.5 -ml-px border-l-2 transition-colors ${
                  i === active ? "border-black" : "border-transparent hover:border-neutral-300"
                }`}
              >
                <span
                  className={`font-ibm text-sm transition-colors ${
                    i === active ? "text-black font-medium" : "text-neutral-400 hover:text-neutral-700"
                  }`}
                >
                  <span className="font-martian text-xs mr-2">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </span>
                {i === active && s.caption && (
                  <p className="font-ibm text-sm text-neutral-600 leading-relaxed mt-1.5">{s.caption}</p>
                )}
              </button>
            </li>
          ))}
        </ol>

        <div>
        {/* Screen */}
        <div className={phone ? "bg-neutral-100 rounded-xl flex justify-center px-4 py-8 md:py-10 lg:w-[380px]" : "overflow-hidden"}>
          <div
            className={`grid cursor-pointer ${phone ? "w-full max-w-[260px] rounded-[2rem] overflow-hidden shadow-lg" : ""}`}
            onClick={() => go(active + 1)}
          >
            {steps.map((s, i) => (
              <img
                key={s.src}
                src={s.src}
                alt={s.alt}
                loading={i === 0 ? "eager" : "lazy"}
                aria-hidden={i !== active}
                className={`col-start-1 row-start-1 w-full h-auto transition-opacity duration-300 ${
                  i === active ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
        </div>

          {/* Desktop: arrows under the screen */}
          <div className="hidden lg:flex justify-end gap-2 mt-4">
            <button onClick={() => go(active - 1)} className="p-2 rounded-full border border-neutral-300 hover:border-black transition-colors" aria-label="Previous step">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={() => go(active + 1)} className="p-2 rounded-full border border-neutral-300 hover:border-black transition-colors" aria-label="Next step">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Caption + controls */}
      <div className="lg:hidden flex items-start justify-between gap-6 mt-5">
        <div className="min-h-[4.5rem]" aria-live="polite">
          <p className="font-ibm text-sm text-neutral-500 mb-1">
            Step {active + 1} of {count}
          </p>
          <p className="font-ibm font-medium text-black">{step.title}</p>
          {step.caption && <p className="font-ibm text-neutral-600 mt-1 max-w-2xl leading-relaxed">{step.caption}</p>}
        </div>
        <div className="flex gap-2 shrink-0">
          <button
            onClick={() => go(active - 1)}
            className="p-2 rounded-full border border-neutral-300 hover:border-black transition-colors"
            aria-label="Previous step"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => go(active + 1)}
            className="p-2 rounded-full border border-neutral-300 hover:border-black transition-colors"
            aria-label="Next step"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
