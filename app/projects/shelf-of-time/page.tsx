import { ProjectLayout, projectMetadata, Embed, Links, Skills } from "@/components/project"
import { meta } from "./meta"

export const metadata = projectMetadata(meta)

export default function Page() {
  return (
    <ProjectLayout meta={meta}>
      <Embed
        url="https://ggiann02.github.io/aShelfOfTime/"
        aspect="aspect-video xl:aspect-[16/10]"
        title="A Shelf of Time live"
      />

      <Links
        links={[{ label: "Open in a new tab", href: "https://ggiann02.github.io/aShelfOfTime/" }]}
      />

      <Skills items={meta.skills} />
    </ProjectLayout>
  )
}
