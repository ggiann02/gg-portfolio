"use client"

import { useEffect, useRef } from "react"

/**
 * A soft wash of colour: a few heavily blurred, faded blobs that slowly drift and
 * change shape. On desktop they lean gently toward the cursor. Pure CSS animation
 * (styles at the bottom of this file); still for visitors who prefer reduced motion.
 *
 * To tweak: colours, sizes and positions in `shapes`; blur and fade in `styles`.
 */
const PINK = "#DAB9B9" // accent pink
const LILAC = "#C7B3D6"
const BLUSH = "#EBC2BC"

const shapes = [
  // colour, size (% of box width), position (top / left %), drift animation, how much it follows the cursor
  { color: PINK, size: 70, top: 0, left: 8, anim: "fuzzy-a 26s", depth: 16 },
  { color: LILAC, size: 62, top: 38, left: 36, anim: "fuzzy-b 32s", depth: -22 },
  { color: BLUSH, size: 52, top: 46, left: -4, anim: "fuzzy-c 30s", depth: 26 },
  { color: LILAC, size: 44, top: -6, left: 52, anim: "fuzzy-b 28s reverse", depth: -12 },
]

export default function FuzzyShapes() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const finePointer = window.matchMedia("(pointer: fine)").matches
    if (reduce || !finePointer) return

    let frame = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--px", (e.clientX / window.innerWidth - 0.5).toFixed(3))
        el.style.setProperty("--py", (e.clientY / window.innerHeight - 0.5).toFixed(3))
      })
    }
    window.addEventListener("pointermove", onMove)
    return () => {
      window.removeEventListener("pointermove", onMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div ref={ref} className="fuzzy-shapes relative w-full h-full" aria-hidden="true">
      {shapes.map((s, i) => (
        <div
          key={i}
          className="fuzzy-parallax absolute"
          style={
            { width: `${s.size}%`, aspectRatio: "1", top: `${s.top}%`, left: `${s.left}%`, "--depth": s.depth } as React.CSSProperties
          }
        >
          <div
            className="fuzzy-shape w-full h-full"
            style={{ background: s.color, animation: `${s.anim} ease-in-out infinite` }}
          />
        </div>
      ))}
      <style dangerouslySetInnerHTML={{ __html: styles }} />
    </div>
  )
}

const styles = `
.fuzzy-parallax {
  transform: translate(calc(var(--px, 0) * var(--depth) * 2px), calc(var(--py, 0) * var(--depth) * 2px));
  transition: transform 0.6s ease-out;
}
.fuzzy-shape {
  filter: blur(70px);   /* how soft the edges are */
  opacity: 0.55;        /* how faded they are */
  border-radius: 42% 58% 63% 37% / 41% 44% 56% 59%;
  will-change: transform, border-radius;
}
@keyframes fuzzy-a {
  0%, 100% { border-radius: 42% 58% 63% 37% / 41% 44% 56% 59%; transform: translate(0, 0) rotate(0deg) scale(1); }
  33%      { border-radius: 63% 37% 41% 59% / 56% 62% 38% 44%; transform: translate(8%, -6%) rotate(40deg) scale(1.06); }
  66%      { border-radius: 38% 62% 55% 45% / 62% 38% 62% 38%; transform: translate(-6%, 8%) rotate(-30deg) scale(0.95); }
}
@keyframes fuzzy-b {
  0%, 100% { border-radius: 55% 45% 38% 62% / 48% 60% 40% 52%; transform: translate(0, 0) rotate(0deg) scale(1); }
  50%      { border-radius: 40% 60% 62% 38% / 60% 42% 58% 40%; transform: translate(-10%, -8%) rotate(60deg) scale(1.1); }
}
@keyframes fuzzy-c {
  0%, 100% { border-radius: 60% 40% 45% 55% / 45% 55% 45% 55%; transform: translate(0, 0) rotate(0deg) scale(1); }
  25%      { border-radius: 45% 55% 60% 40% / 58% 42% 58% 42%; transform: translate(10%, 4%) rotate(-25deg) scale(1.05); }
  75%      { border-radius: 52% 48% 40% 60% / 40% 60% 46% 54%; transform: translate(-4%, -10%) rotate(35deg) scale(0.96); }
}
@media (prefers-reduced-motion: reduce) {
  .fuzzy-shape { animation: none !important; }
  .fuzzy-parallax { transition: none; }
}
`
