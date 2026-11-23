import { ProjectLayout, projectMetadata, Skills, Text, Video } from "@/components/project"
import { meta } from "./meta"

export const metadata = projectMetadata(meta)

export default function Page() {
  return (
    <ProjectLayout meta={meta}>
      <Video
        url="https://drive.google.com/file/d/1Xv7A9EO5HW21-fFPFfS9EdztjCIIn2O8/preview"
        title="The End of the World"
        poster="/images/endofworld.webp"
      />

      <Text>
        <p>The End of the World is a powerful 3D artwork that explores themes of transformation, transcendence, and renewal. The piece features a luminous human figure set against an urban backdrop, creating a striking contrast between the ethereal and the mundane. Through careful lighting design and atmospheric effects, the work invites contemplation on cycles of ending and beginning.</p>
      </Text>

      <Skills items={meta.skills} />
    </ProjectLayout>
  )
}
