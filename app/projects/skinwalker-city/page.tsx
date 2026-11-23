import { ProjectLayout, projectMetadata, Skills, Text, Video } from "@/components/project"
import { meta } from "./meta"

export const metadata = projectMetadata(meta)

export default function Page() {
  return (
    <ProjectLayout meta={meta}>
      <Video
        url="https://drive.google.com/file/d/1VBFfGThD3EuDT_UXe6JcWTzxw0cBg5PK/preview"
        title="Skinwalker City"
        poster="/images/skinwalkercity.webp"
      />

      <Text>
        <p>Skinwalker City presents a dreamlike 3D environment where figures move through an otherworldly landscape. The project combines organic terrain modeling with dynamic character animation to create a sense of perpetual motion and transformation. The work explores themes of identity, movement, and the relationship between beings and their environment through stunning visual storytelling.</p>
        <p>Skinwalker City was my first ever interactive game and it's made in Unity. It was also my first time world building using terrain tools and various assets.</p>
      </Text>

      <Skills items={meta.skills} />
    </ProjectLayout>
  )
}
