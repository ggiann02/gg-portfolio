import { ProjectLayout, projectMetadata, Mosaic, Quote, Text, Video, VideoRow } from "@/components/project"
import { meta } from "./meta"

export const metadata = projectMetadata(meta)

export default function Page() {
  return (
    <ProjectLayout meta={meta}>
      <Video
        url="https://drive.google.com/file/d/1FqaldIa_0_gwxotmLV2opwPQE_xI-v4l/preview"
        title="Metamorphosis"
        poster="/images/metamorphosis/metamorphosis-img1.webp"
        width="wide"
      />

      <Quote>
        A series of transformations, each revealing a different aspect of the human experience.
      </Quote>

      <Text>
        <p>Metamorphosis is a live performance piece about the fluid nature of identity, told through movement, costume, and interaction with the space around it. It challenges fixed notions of self and celebrates the continuous process of becoming.</p>
      </Text>

      <Mosaic
        images={[
          {
            src: "/images/metamorphosis/metamorphosis-img2.webp",
            alt: "Metamorphosis performance still",
          },
          {
            src: "/images/metamorphosis/metamorphosis-img1.webp",
            alt: "Metamorphosis performance still",
          },
        ]}
      />

      <VideoRow
        title="Metamorphosis video"
        videos={[
          { url: "https://drive.google.com/file/d/1VBpOL73zUMNiBdY5J12R2B4Op0442hm9/preview" },
          { url: "https://drive.google.com/file/d/16iRhoegg7gbZmu8TC5jGLSahd4H_IaAK/preview" },
        ]}
      />
    </ProjectLayout>
  )
}
