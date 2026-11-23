import { ProjectLayout, projectMetadata, Mosaic, Skills, Text, Video, VideoRow } from "@/components/project"
import { meta } from "./meta"

export const metadata = projectMetadata(meta)

export default function Page() {
  return (
    <ProjectLayout meta={meta}>
      <Video
        url="https://drive.google.com/file/d/1PQIcgixFMOFqOdTr6q3RGjUy9S06M6Vy/preview"
        title="Object Permanence"
        poster="/images/objPermanence/object-2.webp"
      />

      <Text>
        <p>Object Permanence is an interactive performance that investigates the psychological concept of object permanence through live art. The piece engages audiences in a exploration of presence and absence, using everyday objects and ritualistic actions to examine how we maintain connections to things and people even when they are not visible. The performance creates a meditative space for contemplating memory and attachment.</p>
      </Text>

      <Mosaic
        columns={3}
        images={[
          { src: "/images/objPermanence/op1.webp", alt: "Object Permanence performance still 1" },
          {
            src: "/images/objPermanence/object-1.webp",
            alt: "Object Permanence performance still 2",
          },
          {
            src: "/images/objPermanence/object-2.webp",
            alt: "Object Permanence performance still 3",
          },
        ]}
      />

      <VideoRow
        title="Object Permanence video"
        videos={[{ url: "https://drive.google.com/file/d/10nSjyT_InX8cMyjpAJ3kIGzj3SRqFha7/preview" }]}
      />

      <Skills items={meta.skills} />
    </ProjectLayout>
  )
}
