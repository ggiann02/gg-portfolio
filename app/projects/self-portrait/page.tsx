import { ProjectLayout, projectMetadata, Skills, Text } from "@/components/project"
import { meta } from "./meta"

export const metadata = projectMetadata(meta)

export default function Page() {
  return (
    <ProjectLayout meta={meta}>
      <Text>
        <p>Self Portrait is an intimate sound art piece that uses the human voice as both instrument and subject. The composition layers spoken word, vocal textures, and environmental recordings to create a sonic self-examination. The work explores themes of identity, introspection, and the ways we understand ourselves through sound and silence.</p>
      </Text>

      <Skills items={meta.skills} />
    </ProjectLayout>
  )
}
