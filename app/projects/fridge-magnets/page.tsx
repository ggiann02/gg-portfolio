import { ProjectLayout, projectMetadata, Embed, Links, Skills } from "@/components/project"
import { meta } from "./meta"

export const metadata = projectMetadata(meta)

export default function Page() {
  return (
    <ProjectLayout meta={meta}>
      <Embed
        url="https://ggiann02.github.io/ImSorryForTheFridgeMagnets/"
        aspect="aspect-video xl:aspect-[16/10]"
        title="I'm Sorry for the Fridge Magnets live"
      />

      <Links
        links={[
          {
            label: "Open in a new tab",
            href: "https://ggiann02.github.io/ImSorryForTheFridgeMagnets/",
          },
        ]}
      />

      <Skills items={meta.skills} />
    </ProjectLayout>
  )
}
