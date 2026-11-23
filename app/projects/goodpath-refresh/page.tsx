import { ProjectLayout, projectMetadata, Links, Mosaic, Overview, Skills, Text } from "@/components/project"
import { meta } from "./meta"

export const metadata = projectMetadata(meta)

export default function Page() {
  return (
    <ProjectLayout meta={meta}>
      <Overview
        items={[
          { label: "Company", value: "Goodpath" },
          { label: "Worked with", value: "Marketing, Design & Development" },
          { label: "Year", value: "2025" },
        ]}
      />

      <Text>
        <p>As an extension of my work with Goodpath, I worked with the Marketing, Design and Development teams to refresh the Goodpath website. The project began with brainstorming sessions to outline a clear, refreshed brand identity and user experience goals. From there, I collaborated closely with designers to create wireframes and high-fidelity mockups that aligned with the new vision. After multiple iterations and feedback rounds, the Development team and I implemented the designs using React and Tailwind CSS, ensuring responsiveness and accessibility across devices. The end result was a modern, user-friendly website that effectively communicated Goodpath's mission and services.</p>
      </Text>

      <Mosaic
        columns={1}
        images={[
          { src: "/images/goodpath/Refresh-1.png", alt: "Goodpath website refresh 1" },
          { src: "/images/goodpath/Refresh-2.png", alt: "Goodpath website refresh 2" },
          { src: "/images/goodpath/Refresh-3.webp", alt: "Goodpath website refresh 3" },
        ]}
      />

      <Links links={[{ label: "Visit goodpath.com", href: "https://goodpath.com" }]} />

      <Skills items={meta.skills} />
    </ProjectLayout>
  )
}
