import { ProjectLayout, projectMetadata, Mosaic, Skills, Text } from "@/components/project"
import { meta } from "./meta"

export const metadata = projectMetadata(meta)

export default function Page() {
  return (
    <ProjectLayout meta={meta}>
      <Text>
        <p>Diabolum in Tabula is an original board game that merges strategic gameplay with striking visual design. Its laser-cut components carry intricate red and black circular patterns that work both as game mechanics and as decoration. Players move through concentric circles, making tactical decisions that balance skill and chance.</p>
      </Text>

      <Mosaic
        images={[
          { src: "/images/diabolum/D4.webp", alt: "Diabolum in Tabula board" },
          { src: "/images/diabolum/D2.webp", alt: "Diabolum in Tabula pieces" },
          { src: "/images/diabolum/D3.webp", alt: "Diabolum in Tabula detail" },
          { src: "/images/diabolum/D1.webp", alt: "Diabolum in Tabula detail" },
        ]}
      />

      <Skills items={meta.skills} />
    </ProjectLayout>
  )
}
