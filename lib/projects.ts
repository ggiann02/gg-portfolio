/*
 * THE PROJECT LIST
 * Each project lives in its own folder: app/projects/<id>/
 *   meta.ts  – title, category, description, cover image, year, skills
 *   page.tsx – the page itself, built from components in components/project
 *
 * To add a project: copy an existing folder, rename it, edit meta.ts and page.tsx,
 * then add it to `projects` below (and to `productProjectIds` if it's product work).
 */
import { meta as orchestrator } from "@/app/projects/orchestrator/meta"
import { meta as portfolioWebsite } from "@/app/projects/portfolio-website/meta"
import { meta as goodpathRefresh } from "@/app/projects/goodpath-refresh/meta"
import { meta as fridgeMagnets } from "@/app/projects/fridge-magnets/meta"
import { meta as shelfOfTime } from "@/app/projects/shelf-of-time/meta"
import { meta as eatTheMetaballs } from "@/app/projects/eat-the-metaballs/meta"
import { meta as uiUxCaseStudy } from "@/app/projects/ui-ux-case-study/meta"
import { meta as bfriend } from "@/app/projects/bfriend/meta"
import { meta as lapse } from "@/app/projects/lapse/meta"
import { meta as birbaAndTheFly } from "@/app/projects/birba-and-the-fly/meta"
import { meta as ulam00 } from "@/app/projects/ulam00/meta"
import { meta as radioTowers } from "@/app/projects/radio-towers/meta"
import { meta as followTheLight } from "@/app/projects/follow-the-light/meta"
import { meta as montessoriTrolleyProblem } from "@/app/projects/montessori-trolley-problem/meta"
import { meta as diabolumInTabula } from "@/app/projects/diabolum-in-tabula/meta"
import { meta as recursiveRaytracing } from "@/app/projects/recursive-raytracing/meta"
import { meta as mapleworldMaze } from "@/app/projects/mapleworld-maze/meta"
import { meta as theEndOfTheWorld } from "@/app/projects/the-end-of-the-world/meta"
import { meta as skinwalkerCity } from "@/app/projects/skinwalker-city/meta"
import { meta as luna } from "@/app/projects/luna/meta"
import { meta as rainRain } from "@/app/projects/rain-rain/meta"
import { meta as fragments } from "@/app/projects/fragments/meta"
import { meta as selfPortrait } from "@/app/projects/self-portrait/meta"
import { meta as portraitOfMyHouse } from "@/app/projects/portrait-of-my-house/meta"
import { meta as metamorphosis } from "@/app/projects/metamorphosis/meta"
import { meta as objectPermanence } from "@/app/projects/object-permanence/meta"

export interface ProjectMeta {
  /** Must match the folder name: app/projects/<id> */
  id: string
  title: string
  category: string
  /** One line, shown on cards and under the page title */
  description: string
  /** Cover image for cards and link previews */
  image: string
  year: string
  skills: string[]
  liveUrl?: string
}

/** Every project. Art & Experiments appear in this order. */
export const projects: ProjectMeta[] = [
  orchestrator,
  lapse,
  portfolioWebsite,
  goodpathRefresh,
  fridgeMagnets,
  shelfOfTime,
  eatTheMetaballs,
  uiUxCaseStudy,
  bfriend,
  birbaAndTheFly,
  ulam00,
  radioTowers,
  followTheLight,
  montessoriTrolleyProblem,
  diabolumInTabula,
  recursiveRaytracing,
  mapleworldMaze,
  theEndOfTheWorld,
  skinwalkerCity,
  luna,
  rainRain,
  fragments,
  selfPortrait,
  portraitOfMyHouse,
  metamorphosis,
  objectPermanence,
]

/**
 * "Product & Engineering" on the Projects page, in this order.
 * Everything else appears under "Art & Experiments".
 * Previous/Next links on project pages follow the same order.
 */
export const productProjectIds = [
  "orchestrator",
  "lapse",
  "bfriend",
  "goodpath-refresh",
  "ui-ux-case-study",
  "radio-towers",
  "eat-the-metaballs",
  "recursive-raytracing",
  "portfolio-website",
]

export function getProject(id: string): ProjectMeta | undefined {
  return projects.find((p) => p.id === id)
}

export function getProductProjects(): ProjectMeta[] {
  return productProjectIds.map((id) => getProject(id)).filter((p): p is ProjectMeta => Boolean(p))
}

export function getArtProjects(): ProjectMeta[] {
  return projects.filter((p) => !productProjectIds.includes(p.id))
}

/** All projects in display order: product work first, then art. */
export function getOrderedProjects(): ProjectMeta[] {
  return [...getProductProjects(), ...getArtProjects()]
}

export function getNextProject(id: string): ProjectMeta | null {
  const ordered = getOrderedProjects()
  const i = ordered.findIndex((p) => p.id === id)
  return i === -1 || i === ordered.length - 1 ? null : ordered[i + 1]
}

export function getPreviousProject(id: string): ProjectMeta | null {
  const ordered = getOrderedProjects()
  const i = ordered.findIndex((p) => p.id === id)
  return i <= 0 ? null : ordered[i - 1]
}
