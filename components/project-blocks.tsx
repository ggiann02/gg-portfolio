import type { Block, Project } from "@/lib/projects-data"
import ImageCarousel from "@/components/image-carousel"
import FlowViewer from "@/components/flow-viewer"
import MosaicGrid from "@/components/mosaic-grid"
import LoopVideo from "@/components/loop-video"
import { ClientOnly } from "@/components/client-only"
import { Tag, ArrowUpRight } from "lucide-react"

/*
 * Renders a project's `blocks` array, top to bottom.
 * Each block picks its own width:
 *   "text"  – narrow reading column (default for words)
 *   "wide"  – wider column (default for media)
 *   "full"  – edge to edge
 */

type Width = "text" | "wide" | "full"

const widthClass: Record<Width, string> = {
  text: "max-w-3xl mx-auto px-4 sm:px-6",
  wide: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8",
  full: "w-full",
}

/** Tallest an image block may be, as a share of the screen height. */
const imageMaxHeight = { small: "45vh", medium: "65vh", large: "80vh" } as const

function Section({ width, children }: { width: Width; children: React.ReactNode }) {
  return <section className={`${widthClass[width]} mb-16 md:mb-20`}>{children}</section>
}

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="font-martian text-xl md:text-2xl font-bold text-black mb-5">{children}</h2>
}

function Caption({ children }: { children?: React.ReactNode }) {
  if (!children) return null
  return <figcaption className="font-ibm text-sm text-neutral-500 mt-3">{children}</figcaption>
}

function Paragraphs({ body }: { body: string }) {
  return (
    <div className="font-ibm text-neutral-700 text-base md:text-lg leading-relaxed space-y-4">
      {body
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p, i) => (
          <p key={i}>{p}</p>
        ))}
    </div>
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

function renderBlock(block: Block, project: Project, index: number) {
  const key = `${block.type}-${index}`

  switch (block.type) {
    case "overview":
      return (
        <Section key={key} width="wide">
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-6 border-y border-neutral-200 py-8">
            {block.items.map((item) => (
              <div key={item.label}>
                <dt className="font-ibm text-xs uppercase tracking-wider text-neutral-500 mb-1">{item.label}</dt>
                <dd className="font-ibm text-neutral-900">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )

    case "text":
      return (
        <Section key={key} width={block.width ?? "text"}>
          {block.heading && <Heading>{block.heading}</Heading>}
          <Paragraphs body={block.body} />
        </Section>
      )

    case "image":
      return (
        <Section key={key} width={block.width ?? "wide"}>
          {block.width === "full" && !block.size ? (
            <figure>
              <img src={block.src} alt={block.alt} loading="lazy" className="w-full h-auto bg-neutral-100" />
              <div className={widthClass.wide}>
                <Caption>{block.caption}</Caption>
              </div>
            </figure>
          ) : (
            // Never taller than part of the screen, so portrait photos don't overflow.
            <figure className="w-fit max-w-full mx-auto">
              <img
                src={block.src}
                alt={block.alt}
                loading="lazy"
                className="block w-auto max-w-full h-auto bg-neutral-100"
                style={{
                  maxHeight: imageMaxHeight[block.size ?? "large"],
                  ...(block.displayWidth ? { width: block.displayWidth } : {}),
                }}
              />
              <Caption>{block.caption}</Caption>
            </figure>
          )}
        </Section>
      )

    case "imageRow":
      return (
        <Section key={key} width={block.width ?? "wide"}>
          <figure>
            <div className={`grid grid-cols-1 gap-4 ${block.images.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
              {block.images.map((img) => (
                <figure key={img.src}>
                  <img src={img.src} alt={img.alt} loading="lazy" className="w-full h-auto bg-neutral-100" />
                  <Caption>{img.caption}</Caption>
                </figure>
              ))}
            </div>
            <Caption>{block.caption}</Caption>
          </figure>
        </Section>
      )

    case "gallery":
      return (
        <Section key={key} width={block.width ?? "wide"}>
          <ClientOnly fallback={<div className="aspect-[16/9] w-full bg-neutral-100" />}>
            <ImageCarousel images={block.images} projectTitle={project.title} heading={block.heading ?? null} />
          </ClientOnly>
        </Section>
      )

    case "mosaic":
      return (
        <Section key={key} width={block.width ?? "wide"}>
          <MosaicGrid images={block.images} columns={block.columns} heading={block.heading} order={block.order} aspect={block.aspect} />
        </Section>
      )

    case "flow":
      return (
        <Section key={key} width={block.width ?? "wide"}>
          <FlowViewer steps={block.steps} heading={block.heading} phone={block.phone} />
        </Section>
      )

    case "loopVideo":
      return (
        <Section key={key} width={block.width ?? "wide"}>
          {block.heading && <Heading>{block.heading}</Heading>}
          <figure>
            <LoopVideo src={block.src} label={block.alt} phone={block.phone} />
            <Caption>{block.caption}</Caption>
          </figure>
        </Section>
      )

    case "video":
      return (
        <Section key={key} width={block.width ?? "wide"}>
          {block.heading && <Heading>{block.heading}</Heading>}
          <figure>
            <VideoFrame url={block.url} title={block.caption ?? project.title} poster={project.image} />
            <Caption>{block.caption}</Caption>
          </figure>
        </Section>
      )

    case "videoRow":
      return (
        <Section key={key} width={block.width ?? "wide"}>
          {block.heading && <Heading>{block.heading}</Heading>}
          <div className={`grid grid-cols-1 gap-6 ${block.videos.length >= 2 ? "md:grid-cols-2" : ""}`}>
            {block.videos.map((v, i) => (
              <figure key={v.url}>
                <VideoFrame url={v.url} title={v.caption ?? `${project.title} video ${i + 1}`} />
                <Caption>{v.caption}</Caption>
              </figure>
            ))}
          </div>
        </Section>
      )

    case "embed":
      return (
        <Section key={key} width={block.width ?? "wide"}>
          {block.heading && <Heading>{block.heading}</Heading>}
          <figure>
            {block.html ? (
              <div className="flex justify-center [&_iframe]:max-w-full" dangerouslySetInnerHTML={{ __html: block.html }} />
            ) : block.url ? (
              <div className={`relative w-full overflow-hidden bg-neutral-100 ${block.aspect ?? "aspect-video"}`}>
                <iframe src={block.url} className="absolute inset-0 w-full h-full border-0 bg-white" loading="lazy" allowFullScreen title={`${project.title} live`} />
              </div>
            ) : null}
            <Caption>{block.caption}</Caption>
          </figure>
        </Section>
      )

    case "stats":
      return (
        <Section key={key} width="wide">
          <div className={`grid grid-cols-1 gap-8 ${block.items.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
            {block.items.map((s) => (
              <div key={s.label}>
                <p className="font-martian text-4xl md:text-5xl font-bold text-black mb-2">{s.value}</p>
                <p className="font-ibm text-neutral-600">{s.label}</p>
              </div>
            ))}
          </div>
        </Section>
      )

    case "quote":
      return (
        <Section key={key} width="text">
          <blockquote className="border-l-2 border-black pl-6 md:pl-8">
            <p className="font-ibm text-xl md:text-2xl leading-snug text-black">{block.text}</p>
            {block.attribution && (
              <footer className="font-ibm text-sm text-neutral-500 mt-4">— {block.attribution}</footer>
            )}
          </blockquote>
        </Section>
      )

    case "skills": {
      const items = block.items ?? project.skills
      return (
        <Section key={key} width="text">
          <Heading>{block.heading ?? "Skills & Tools"}</Heading>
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

    case "links":
      return (
        <Section key={key} width="text">
          <div className="flex flex-wrap gap-3">
            {block.links.map((l) => (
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
}

export function ProjectBlocks({ project }: { project: Project }) {
  if (!project.blocks) return null
  return <>{project.blocks.map((b, i) => renderBlock(b, project, i))}</>
}
