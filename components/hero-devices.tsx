"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import FuzzyShapes from "./fuzzy-shapes"

/*
 * Home page hero: a laptop and a phone showing real screens from your projects.
 * Each device cycles through its screens and links to its project page.
 * To change what's shown, edit `laptop` and `phone` below.
 */
const laptop = {
  href: "/projects/orchestrator",
  label: "Orchestrator · Boosha AI",
  screens: [
    { src: "/images/Orchestrator/Dashboard.webp", alt: "Orchestrator dashboard" },
    { src: "/images/Orchestrator/Orchestrations.png", alt: "Orchestrator list of orchestrations" },
    { src: "/images/Orchestrator/Importo.png", alt: "Orchestrator onboarding: investment amount" },
    { src: "/images/Orchestrator/Pipeline.png", alt: "Orchestrator analysis pipeline" },
  ],
}

const phone = {
  href: "/projects/lapse",
  label: "Lapse · Checkout.com",
  screens: [
    { src: "/images/Lapse/01-notification.webp", alt: "Lapse notification: Still want Netflix?" },
    { src: "/images/Lapse/03-usage.webp", alt: "Lapse showing Netflix usage history" },
    { src: "/images/Lapse/05-savings.webp", alt: "Lapse explaining how much cancelling would save" },
    { src: "/images/Lapse/08-confirm-cancel.webp", alt: "Lapse asking the user to confirm cancellation" },
    { src: "/images/Lapse/10-cancelled.webp", alt: "Lapse confirming the cancellation" },
  ],
}

const INTERVAL = 3500

function useCycle(length: number, offset = 0) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let timer: ReturnType<typeof setInterval>
    const start = setTimeout(() => {
      timer = setInterval(() => setI((n) => (n + 1) % length), INTERVAL)
    }, offset)
    return () => {
      clearTimeout(start)
      clearInterval(timer)
    }
  }, [length, offset])
  return i
}

function Screens({ screens, active, fit }: { screens: { src: string; alt: string }[]; active: number; fit: string }) {
  return (
    <>
      {screens.map((s, i) => (
        <img
          key={s.src}
          src={s.src}
          alt={i === active ? s.alt : ""}
          aria-hidden={i !== active}
          loading={i === 0 ? "eager" : "lazy"}
          className={`absolute inset-0 w-full h-full ${fit} transition-opacity duration-700 ${
            i === active ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </>
  )
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-block mt-3 text-xs font-medium tracking-wide text-neutral-600 group-hover:text-black transition-colors"
      style={{ fontFamily: "var(--font-ibm-plex-sans)" }}
    >
      {children} →
    </span>
  )
}

export default function HeroDevices() {
  const laptopIndex = useCycle(laptop.screens.length)
  const phoneIndex = useCycle(phone.screens.length, INTERVAL / 2) // phone changes in between the laptop

  return (
    <div className="relative w-full h-full flex items-center">
      {/* soft colour behind the devices */}
      <div className="absolute -inset-x-[12%] -inset-y-[10%] sm:-inset-[22%] pointer-events-none">
        <FuzzyShapes />
      </div>

      <div className="relative w-full">
        {/* Laptop */}
        <Link href={laptop.href} className="group block w-[86%]" aria-label={`Open ${laptop.label}`}>
          <div className="rounded-t-xl bg-neutral-900 p-[1.6%] pb-[2.2%] shadow-2xl transition-transform duration-300 group-hover:-translate-y-1">
            <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-white">
              <Screens screens={laptop.screens} active={laptopIndex} fit="object-cover object-left-top" />
            </div>
          </div>
          <div className="relative h-3 md:h-4 -mx-[6%] rounded-b-2xl bg-gradient-to-b from-neutral-300 to-neutral-400 shadow-lg">
            <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[16%] h-1.5 rounded-b-lg bg-neutral-400" />
          </div>
          <div className="pl-[2%]">
            <Label>{laptop.label}</Label>
          </div>
        </Link>

        {/* Phone */}
        <Link
          href={phone.href}
          className="group absolute right-0 bottom-0 w-[27%] text-center"
          aria-label={`Open ${phone.label}`}
        >
          <div className="rounded-[18%/8.5%] bg-neutral-900 p-[4%] shadow-2xl transition-transform duration-300 group-hover:-translate-y-1">
            <div className="relative aspect-[393/852] overflow-hidden rounded-[14%/6.5%] bg-white">
              <Screens screens={phone.screens} active={phoneIndex} fit="object-cover object-top" />
            </div>
          </div>
          {/* one line, anchored to the phone's right edge */}
          <div className="flex justify-end whitespace-nowrap">
            <Label>{phone.label}</Label>
          </div>
        </Link>
      </div>
    </div>
  )
}
