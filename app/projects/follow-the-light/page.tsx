import { ProjectLayout, projectMetadata, Figure, Links, Skills } from "@/components/project"
import { meta } from "./meta"

export const metadata = projectMetadata(meta)

export default function Page() {
  return (
    <ProjectLayout meta={meta}>
      <Figure src="/images/FollowTheLight.webp" alt="Follow The Light" />

      <Links
        links={[{ label: "Play on itch.io", href: "https://followthelightcs23.itch.io/follow-the-light" }]}
      />

      <Skills items={meta.skills} />
    </ProjectLayout>
  )
}
