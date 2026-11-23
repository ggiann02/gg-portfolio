/*
 * BUILDING BLOCKS FOR PROJECT PAGES
 *
 * Use these inside <ProjectLayout> in app/projects/<project>/page.tsx, in any order.
 * Most take an optional `width`:
 *   "text" – narrow reading column (default for words)
 *   "wide" – wider column (default for media)
 *   "full" – edge to edge
 * Need something these don't cover? Write any JSX you like inside <Section>.
 */
import ImageCarousel from "@/components/image-carousel"
import FlowViewer, { type FlowStep } from "@/components/flow-viewer"
import MosaicGrid, { type MosaicImage } from "@/components/mosaic-grid"
import LoopVideo from "@/components/loop-video"
import { ClientOnly } from "@/components/client-only"
import { Tag, ArrowUpRight } from "lucide-react"

export type Width = "text" | "wide" | "full"

const widthClass: Record<Width, string> = {
  text: "max-w-3xl mx-auto px-4 sm:px-6",
  wide: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8",
  full: "w-full",
}

/** Tallest an image may be, as a share of the screen height. */
const imageMaxHeight = { small: "45vh", medium: "65vh", large: "80vh" } as const

/** A page section with consistent width and spacing. Put anything inside. */
export function Section({ width = "wide", children }: { width?: Width; children: React.ReactNode }) {
  return <section className={`${widthClass[width]} mb-16 md:mb-20`}>{children}</section>
}

export function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="font-martian text-xl md:text-2xl font-bold text-black mb-5">{children}</h2>
}

function Caption({ children }: { children?: React.ReactNode }) {
  if (!children) return null
  return <figcaption className="font-ibm text-sm text-neutral-500 mt-3">{children}</figcaption>
}

/** Role · Company · Timeline… strip. */
export function Overview({ items }: { items: { label: string; value: React.ReactNode }[] }) {
  return (
    <Section width="wide">
      <dl className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-6 border-y border-neutral-200 py-8">
        {items.map((item) => (
          <div key={item.label}>
            <dt className="font-ibm text-xs uppercase tracking-wider text-neutral-500 mb-1">{item.label}</dt>
            <dd className="font-ibm text-neutral-900">{item.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

/** Heading (optional) + paragraphs. Write <p>…</p> children; links and <strong> work too. */
export function Text({ heading, width = "text", children }: { heading?: string; width?: Width; children: React.ReactNode }) {
  return (
    <Section width={width}>
      {heading && <Heading>{heading}</Heading>}
      <div className="font-ibm text-neutral-700 text-base md:text-lg leading-relaxed space-y-4 [&_a]:underline [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2">
        {children}
      </div>
    </Section>
  )
}

/** One image. Never taller than `size` of the screen (default "large" = 80%). */
export function Figure({
  src,
  alt,
  caption,
  width = "wide",
  size,
  displayWidth,
}: {
  src: string
  alt: string
  caption?: React.ReactNode
  width?: Width
  size?: keyof typeof imageMaxHeight
  /** exact display width in px, e.g. 260 for a phone-sized image */
  displayWidth?: number
}) {
  return (
    <Section width={width}>
      {width === "full" && !size ? (
        <figure>
          <img src={src} alt={alt} loading="lazy" className="w-full h-auto bg-neutral-100" />
          <div className={widthClass.wide}>
            <Caption>{caption}</Caption>
          </div>
        </figure>
      ) : (
        <figure className="w-fit max-w-full mx-auto">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="block w-auto max-w-full h-auto bg-neutral-100"
            style={{ maxHeight: imageMaxHeight[size ?? "large"], ...(displayWidth ? { width: displayWidth } : {}) }}
          />
          <Caption>{caption}</Caption>
        </figure>
      )}
    </Section>
  )
}

/** 2–3 images side by side. */
export function ImageRow({
  images,
  caption,
  width = "wide",
}: {
  images: { src: string; alt: string; caption?: string }[]
  caption?: React.ReactNode
  width?: Width
}) {
  return (
    <Section width={width}>
      <figure>
        <div className={`grid grid-cols-1 gap-4 ${images.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
          {images.map((img) => (
            <figure key={img.src}>
              <img src={img.src} alt={img.alt} loading="lazy" className="w-full h-auto bg-neutral-100" />
              <Caption>{img.caption}</Caption>
            </figure>
          ))}
        </div>
        <Caption>{caption}</Caption>
      </figure>
    </Section>
  )
}

/** Classic one-at-a-time image carousel with thumbnails. */
export function Gallery({ images, title, heading, width = "wide" }: { images: string[]; title: string; heading?: string; width?: Width }) {
  return (
    <Section width={width}>
      <ClientOnly fallback={<div className="aspect-[16/9] w-full bg-neutral-100" />}>
        <ImageCarousel images={images} projectTitle={title} heading={heading ?? null} />
      </ClientOnly>
    </Section>
  )
}

/**
 * Loose image grid, click to enlarge.
 * order="columns" (default): masonry. order="rows": keeps left-to-right sequence.
 * aspect: optional fixed cell shape, e.g. "2/1".
 */
export function Mosaic({
  images,
  columns,
  order,
  aspect,
  heading,
  width = "wide",
}: {
  images: MosaicImage[]
  columns?: 1 | 2 | 3
  order?: "columns" | "rows"
  aspect?: string
  heading?: string
  width?: Width
}) {
  return (
    <Section width={width}>
      <MosaicGrid images={images} columns={columns} heading={heading} order={order} aspect={aspect} />
    </Section>
  )
}

/** Step-through walkthrough with numbered steps and captions. `phone` for phone screenshots. */
export function Flow({ steps, heading, phone, width = "wide" }: { steps: FlowStep[]; heading?: string; phone?: boolean; width?: Width }) {
  return (
    <Section width={width}>
      <FlowViewer steps={steps} heading={heading} phone={phone} />
    </Section>
  )
}

/** Short screen recording (.mp4 in /public/videos) that plays silently on a loop, like a GIF. */
export function LoopingVideo({
  src,
  alt,
  caption,
  heading,
  phone,
  width = "wide",
}: {
  src: string
  alt: string
  caption?: React.ReactNode
  heading?: string
  phone?: boolean
  width?: Width
}) {
  return (
    <Section width={width}>
      {heading && <Heading>{heading}</Heading>}
      <figure>
        <LoopVideo src={src} label={alt} phone={phone} />
        <Caption>{caption}</Caption>
      </figure>
    </Section>
  )
}

function VideoFrame({ url, title, poster }: { url: string; title: string; poster?: string }) {
  const isIframe = /drive\.google\.com|youtube\.com|youtu\.be|vimeo\.com/.test(url)
  return (
    <div className="relative aspect-video w-full overflow-hidden bg-neutral-100">
      {isIframe ? (
        <iframe
          src={url}
          className="absolute inset-0 w-full h-full border-0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          loading="lazy"
          title={title}
        />
      ) : (
        <video src={url} controls poster={poster} className="absolute inset-0 w-full h-full object-cover" />
      )}
    </div>
  )
}

/** A video with controls: Google Drive / YouTube / Vimeo link, or a file in /public/videos. */
export function Video({
  url,
  title = "Video",
  heading,
  caption,
  poster,
  width = "wide",
}: {
  url: string
  title?: string
  heading?: string
  caption?: React.ReactNode
  poster?: string
  width?: Width
}) {
  return (
    <Section width={width}>
      {heading && <Heading>{heading}</Heading>}
      <figure>
        <VideoFrame url={url} title={title} poster={poster} />
        <Caption>{caption}</Caption>
      </figure>
    </Section>
  )
}

/** Two or more videos side by side. */
export function VideoRow({
  videos,
  title = "Video",
  heading,
  width = "wide",
}: {
  videos: { url: string; caption?: string }[]
  title?: string
  heading?: string
  width?: Width
}) {
  return (
    <Section width={width}>
      {heading && <Heading>{heading}</Heading>}
      <div className={`grid grid-cols-1 gap-6 ${videos.length >= 2 ? "md:grid-cols-2" : ""}`}>
        {videos.map((v, i) => (
          <figure key={v.url}>
            <VideoFrame url={v.url} title={v.caption ?? `${title} ${i + 1}`} />
            <Caption>{v.caption}</Caption>
          </figure>
        ))}
      </div>
    </Section>
  )
}

/** Live site, Figma or game: pass a `url` (shown responsively) or paste embed `html`. */
export function Embed({
  url,
  html,
  aspect = "aspect-video",
  title = "Embedded content",
  heading,
  caption,
  width = "wide",
}: {
  url?: string
  html?: string
  aspect?: string
  title?: string
  heading?: string
  caption?: React.ReactNode
  width?: Width
}) {
  return (
    <Section width={width}>
      {heading && <Heading>{heading}</Heading>}
      <figure>
        {html ? (
          <div className="flex justify-center [&_iframe]:max-w-full" dangerouslySetInnerHTML={{ __html: html }} />
        ) : url ? (
          <div className={`relative w-full overflow-hidden bg-neutral-100 ${aspect}`}>
            <iframe src={url} className="absolute inset-0 w-full h-full border-0 bg-white" loading="lazy" allowFullScreen title={title} />
          </div>
        ) : null}
        <Caption>{caption}</Caption>
      </figure>
    </Section>
  )
}

/** A few big numbers, e.g. outcomes. */
export function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <Section width="wide">
      <div className={`grid grid-cols-1 gap-8 ${items.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {items.map((s) => (
          <div key={s.label}>
            <p className="font-martian text-4xl md:text-5xl font-bold text-black mb-2">{s.value}</p>
            <p className="font-ibm text-neutral-600">{s.label}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

/** Pull quote. */
export function Quote({ children, attribution }: { children: React.ReactNode; attribution?: string }) {
  return (
    <Section width="text">
      <blockquote className="border-l-2 border-black pl-6 md:pl-8">
        <p className="font-ibm text-xl md:text-2xl leading-snug text-black">{children}</p>
        {attribution && <footer className="font-ibm text-sm text-neutral-500 mt-4">— {attribution}</footer>}
      </blockquote>
    </Section>
  )
}

/** Skill tags. */
export function Skills({ items, heading = "Skills & Tools" }: { items: string[]; heading?: string }) {
  return (
    <Section width="text">
      <Heading>{heading}</Heading>
      <div className="flex flex-wrap gap-2">
        {items.map((skill) => (
          <span
            key={skill}
            className="inline-flex items-center gap-1 font-ibm text-sm bg-white border border-neutral-200 text-neutral-700 px-3 py-1.5 rounded-full"
          >
            <Tag className="w-3 h-3" />
            {skill}
          </span>
        ))}
      </div>
    </Section>
  )
}

/** Buttons linking out (live site, itch.io, PDF…). */
export function Links({ links }: { links: { label: string; href: string }[] }) {
  return (
    <Section width="text">
      <div className="flex flex-wrap gap-3">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-black text-white rounded-lg hover:bg-neutral-800 transition-colors font-ibm text-sm"
          >
            {l.label}
            <ArrowUpRight className="w-4 h-4" />
          </a>
        ))}
      </div>
    </Section>
  )
}
