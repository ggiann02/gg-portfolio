"use client"

import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"

/**
 * A short screen recording that plays like a GIF: silent, looping, no controls.
 * Click/tap toggles pause. Visitors who prefer reduced motion get it paused.
 * With `phone`, it's shown at phone size with rounded corners on a soft panel.
 */
export default function LoopVideo({ src, label, phone = false }: { src: string; label: string; phone?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ref.current?.pause()
      setPaused(true)
    }
  }, [])

  const toggle = () => {
    const v = ref.current
    if (!v) return
    if (v.paused) {
      v.play()
      setPaused(false)
    } else {
      v.pause()
      setPaused(true)
    }
  }

  return (
    <div className={phone ? "bg-neutral-100 rounded-xl flex justify-center px-4 py-8 md:py-10" : ""}>
      <button
        onClick={toggle}
        aria-label={`${paused ? "Play" : "Pause"} ${label}`}
        className={`relative block group ${phone ? "w-full max-w-[260px] rounded-[2rem] overflow-hidden shadow-lg" : "w-full"}`}
      >
        <video
          ref={ref}
          src={src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={label}
          className="block w-full h-auto"
        />
        <span
          className={`absolute bottom-3 right-3 rounded-full bg-black/60 text-white p-2 transition-opacity ${
            paused ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
          }`}
        >
          {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
        </span>
      </button>
    </div>
  )
}
