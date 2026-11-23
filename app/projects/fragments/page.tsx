import { ProjectLayout, projectMetadata, Skills, Text, Video } from "@/components/project"
import { meta } from "./meta"

export const metadata = projectMetadata(meta)

export default function Page() {
  return (
    <ProjectLayout meta={meta}>
      <Video
        url="https://drive.google.com/file/d/1MmtyWhF6PC9pj5XVN5HKDjPAHyu6fGLA/preview"
        title="Listen with headphones if you can."
        poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400'%3E%3Crect width='600' height='400' fill='%23000000'/%3E%3C/svg%3E"
        caption="Listen with headphones if you can."
      />

      <Text>
        <p>Fragments is an immersive sound art piece that explores the nature of memory through audio manipulation and spatial composition. The work combines field recordings, synthesized sounds, and processed vocals to create a sonic landscape that mirrors the fragmented nature of human recollection. Listeners experience shifting temporal perspectives as sounds emerge, transform, and dissolve.</p>
      </Text>

      <Skills items={meta.skills} />
    </ProjectLayout>
  )
}
